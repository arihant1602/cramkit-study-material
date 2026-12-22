---
title: "NETCONF and Telemetry"
summary: "Model-driven network management with NETCONF layers, operations, datastores, YANG and RPC XML, and streaming telemetry with gNMI compared with SNMP polling."
---

# NETCONF and Telemetry

Managing thousands of devices by typing commands into each one is slow and error prone. Industry practice is moving to **structured configuration** (NETCONF with YANG) and **streaming monitoring** (telemetry).

---

## 1. Why Change

| Problem with CLI and SNMP | Model-driven answer |
| --- | --- |
| CLI output is meant for people and differs by vendor | Structured data defined by a schema |
| A failed script can leave a half-configured device | Transactions with validate, commit and rollback |
| SNMP is rarely used to write configuration | NETCONF is designed for configuration |
| Frequent polling loads devices and misses short events | Devices push updates |

---

## 2. NETCONF (RFC 6241)

**Network Configuration Protocol** lets a client (manager) install, change, delete and read configuration on a server (network device) using XML-encoded remote procedure calls.

It normally runs over **SSH on TCP port 830** (RFC 6242). It can also run over TLS (port 6513).

### 2.1 Four layers

| Layer (top to bottom) | Contents | Examples |
| --- | --- | --- |
| **Content** | Configuration and state data | Data described by YANG, notification data |
| **Operations** | Base operations | `<get-config>`, `<edit-config>` |
| **Messages** | RPC framing | `<rpc>`, `<rpc-reply>`, `<notification>` |
| **Secure transport** | Protected connection | SSH, TLS |

### 2.2 Session

```mermaid
sequenceDiagram
    participant M as Manager (client)
    participant D as Device (server)
    M->>D: "SSH connection to port 830"
    D-->>M: "hello with capabilities and session-id"
    M->>D: "hello with capabilities"
    M->>D: "rpc: lock candidate"
    D-->>M: "rpc-reply: ok"
    M->>D: "rpc: edit-config on candidate"
    D-->>M: "rpc-reply: ok"
    M->>D: "rpc: commit"
    D-->>M: "rpc-reply: ok"
    M->>D: "rpc: unlock, then close-session"
    D-->>M: "rpc-reply: ok"
```

Both sides send `<hello>` to announce **capabilities**, so each knows which optional features are supported.

### 2.3 Operations

| Operation | Purpose |
| --- | --- |
| `get` | Read running configuration and state data |
| `get-config` | Read configuration from a chosen datastore |
| `edit-config` | Change part of a datastore |
| `copy-config` | Replace one datastore with another |
| `delete-config` | Delete a datastore (not `running`) |
| `lock` / `unlock` | Stop other sessions from changing a datastore |
| `close-session` | End this session gracefully |
| `kill-session` | Force another session to end |

Capability-based additions: `commit` and `discard-changes` (candidate), `validate`. Event notifications are defined separately in RFC 5277.

`edit-config` takes an `operation` attribute on data nodes:

| Value | Effect |
| --- | --- |
| `merge` (default) | Combine with existing data |
| `replace` | Replace the node |
| `create` | Add; error if it exists |
| `delete` | Remove; error if absent |
| `remove` | Remove if present, no error otherwise |

### 2.4 Datastores

| Datastore | Meaning |
| --- | --- |
| **running** | Configuration currently active. Always present |
| **candidate** | Scratch copy edited safely, then committed. Optional |
| **startup** | Loaded at boot. Optional and separate from running |

```mermaid
flowchart LR
    E["edit-config"] --> C["candidate"]
    C -->|"validate, then commit"| R["running"]
    R -->|"copy-config"| S["startup"]
    C -->|"discard-changes"| R2["candidate reset to running"]
```

With **confirmed commit**, the change is rolled back automatically unless a confirming commit arrives in time (600 s by default). This protects against locking yourself out.

---

## 3. YANG (RFC 7950)

**YANG** is a data modelling language. It describes what data exists, its types and its constraints. NETCONF is the protocol; YANG is the schema.

```yang
module example-interfaces {
  yang-version 1.1;
  namespace "urn:example:interfaces";
  prefix exif;

  container interfaces {
    list interface {
      key "name";
      leaf name { type string; }
      leaf description { type string; }
      leaf enabled { type boolean; default "true"; }
      leaf mtu { type uint16 { range "68..9216"; } }
      leaf in-octets { type uint64; config false; }
    }
  }
}
```

| Statement | Meaning |
| --- | --- |
| `module` | Unit of definition with a namespace |
| `container` | Groups nodes |
| `list` | Repeated entries identified by a `key` |
| `leaf` | One value |
| `leaf-list` | Several values of one type |
| `config false` | Read-only state data |

Here `in-octets` is state: a client can read it but cannot configure it.

---

## 4. Sample RPC XML

This request changes one interface in the candidate datastore, using the example module above.

```xml
<rpc message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <edit-config>
    <target>
      <candidate/>
    </target>
    <config>
      <interfaces xmlns="urn:example:interfaces">
        <interface>
          <name>eth0</name>
          <description>Link to core</description>
          <mtu>9000</mtu>
        </interface>
      </interfaces>
    </config>
  </edit-config>
</rpc>
```

Successful reply:

```xml
<rpc-reply message-id="101" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <ok/>
</rpc-reply>
```

Reading it back with a **subtree filter**:

```xml
<rpc message-id="102" xmlns="urn:ietf:params:xml:ns:netconf:base:1.0">
  <get-config>
    <source>
      <candidate/>
    </source>
    <filter type="subtree">
      <interfaces xmlns="urn:example:interfaces">
        <interface>
          <name>eth0</name>
        </interface>
      </interfaces>
    </filter>
  </get-config>
</rpc>
```

The `message-id` lets the client match each reply to its request. Errors come back in `<rpc-error>` with type, tag and severity.

**RESTCONF** (RFC 8040) offers access to YANG-modelled data using HTTP methods with XML or JSON.

---

## 5. Telemetry

**Telemetry** is the automatic collection of measurements from remote devices. In **streaming telemetry**, a collector subscribes once and the device keeps sending data.

### 5.1 gNMI

**gRPC Network Management Interface** is specified by the OpenConfig community. It uses gRPC over HTTP/2 with Protocol Buffers. Port 9339 is registered for it, though products may use others.

| RPC | Purpose |
| --- | --- |
| `Capabilities` | Ask which models and encodings are supported |
| `Get` | Read a snapshot |
| `Set` | Change configuration |
| `Subscribe` | Receive data updates |

| Subscription mode | Behaviour |
| --- | --- |
| `ONCE` | Send current values once and finish |
| `POLL` | Send values each time the client asks |
| `STREAM` | Keep sending |

| Stream sub-mode | Behaviour |
| --- | --- |
| `SAMPLE` | Send at a fixed interval |
| `ON_CHANGE` | Send when the value changes |
| `TARGET_DEFINED` | Device picks the suitable method |

**Dial-in:** the collector opens the connection and subscribes. **Dial-out:** the device opens the connection to a configured collector.

NETCONF has its own standards-track push mechanism, **YANG-Push** (RFC 8639 and 8641).

### 5.2 Pipeline

```mermaid
flowchart LR
    D["Network devices"] -->|"stream"| C["Collector"]
    C --> B["Message bus"]
    B --> T["Time-series database"]
    T --> V["Dashboards and alerts"]
    V -->|"automation"| A["NETCONF or gNMI Set"]
    A --> D
```

The last arrows form a **closed loop**: measure, analyse, act.

---

## 6. Streaming Telemetry versus SNMP Polling

| Aspect | SNMP polling | Streaming telemetry |
| --- | --- | --- |
| Model | Manager pulls | Device pushes after subscription |
| Schema | MIB, written in SMI | Usually YANG |
| Encoding | BER | Protocol Buffers, JSON or XML |
| Transport | UDP | Commonly TCP with TLS |
| Short events | Can be missed between polls | `ON_CHANGE` reports them promptly |
| Load | A request for every poll | One subscription, then updates |
| Event alerts | Traps or informs, limited set | Any subscribed item |

SNMP is not purely polling, since traps push events, and it remains widely deployed.

### 6.1 Numerical: polling load

A manager polls 200 devices, each with 48 interfaces, reading 10 counters per interface every 60 s.

- Values per cycle: $200 \times 48 \times 10 = 96000$
- Values per second: $96000 / 60 = 1600$
- At an assumed 100 bytes per value: $96000 \times 100 \times 8 / 60 = 1.28$ Mbps

Shortening the interval to 1 s multiplies this by 60, to 76.8 Mbps, plus request processing on each device.

### 6.2 Numerical: missed event

A link fails and recovers within 5 s, between two polls that are 60 s apart. Both polls show status "up", so a poll of the status alone misses it. An `ON_CHANGE` subscription reports both transitions.

---

## 7. Common Mistakes

- **"NETCONF and YANG are the same."** One is the protocol, the other the modelling language.
- **"Every device has a candidate datastore."** It depends on an advertised capability.
- **"edit-config on candidate takes effect immediately."** It needs `commit`.
- **"commit saves to startup."** Not necessarily; a separate startup datastore needs `copy-config`.
- **"Telemetry always means on-change."** Periodic sampling is also common.

---

## 8. Exam Notes

### Checklist

- [ ] NETCONF port 830 over SSH, four layers
- [ ] Main operations and three datastores
- [ ] YANG: container, list, key, leaf, config false
- [ ] gNMI RPCs and subscription modes
- [ ] Telemetry versus SNMP polling

### Likely Questions and Short Answers

1. **List the NETCONF layers.**
   Secure transport, messages, operations and content.

2. **Why use the candidate datastore?**
   To prepare and validate a set of changes and apply them together.

3. **What is YANG used for?**
   To define the structure, types and constraints of configuration and state data.

4. **Give two advantages of streaming telemetry over polling.**
   Finer and more timely data, and no repeated requests.

5. **What does confirmed commit protect against?**
   A change that cuts off management access, because it reverts if not confirmed.
