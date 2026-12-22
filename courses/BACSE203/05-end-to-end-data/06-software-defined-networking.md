---
title: "Software Defined Networking"
summary: "Introduction to SDN: separating control and data planes, the controller architecture, OpenFlow match-action tables and a worked flow example."
---

# Software Defined Networking

In a traditional network every router decides for itself using its own software. **SDN** moves that decision making into a separate controller and leaves switches to forward packets as instructed.

---

## 1. Planes

| Plane | Job | Time scale | Examples |
| --- | --- | --- | --- |
| **Data (forwarding)** | Move each packet | Nanoseconds to microseconds | Table lookup, header rewrite, queueing |
| **Control** | Build the forwarding rules | Milliseconds to seconds | OSPF, BGP, controller applications |
| **Management** | Configure and monitor | Seconds or longer | CLI, SNMP, NETCONF |

**Forwarding** is the local action on one packet. **Routing** is the network-wide computation that decides what that action should be.

---

## 2. What SDN Is

SDN is an architecture with these features:

- **Separation** of the control plane from the data plane.
- **Logically centralised** control with a network-wide view.
- **Open interfaces** between controller and switches.
- **Programmability:** network behaviour is written as software.

"Logically centralised" does not mean one machine. Production controllers are replicated for reliability and scale.

### 2.1 Traditional versus SDN

| Aspect | Traditional | SDN |
| --- | --- | --- |
| Control plane | Inside every router | In the controller |
| View | Each node builds its own from protocol messages | Controller holds a global view |
| Forwarding basis | Mostly destination address | Many header fields |
| Change | Configure devices one by one | Change the controller program |
| Vendor coupling | Hardware and software bundled | Can be mixed through open interfaces |
| Main risk | Slow, inconsistent configuration | Controller failure or compromise |

---

## 3. Architecture

```mermaid
flowchart TD
    A["Applications: routing, firewall, load balancer, monitoring"]
    C["Controller (network operating system)"]
    S1["Switch s1"]
    S2["Switch s2"]
    S3["Switch s3"]
    A -->|"Northbound API"| C
    C -->|"Southbound API, for example OpenFlow"| S1
    C -->|"Southbound"| S2
    C -->|"Southbound"| S3
```

| Layer | Contents |
| --- | --- |
| **Application** | Programs that express policy |
| **Control** | Controller that keeps topology and state (ONOS, OpenDaylight, Ryu) |
| **Infrastructure** | Switches that apply rules |

- **Northbound API:** between applications and controller, often REST.
- **Southbound API:** between controller and switches, such as OpenFlow or P4Runtime.
- **East-west:** between controllers.

---

## 4. OpenFlow

OpenFlow is a standard southbound protocol published by the Open Networking Foundation. The switch and controller communicate over TCP, usually protected by TLS, on port 6653.

### 4.1 Flow entry

| Part | Purpose |
| --- | --- |
| **Match fields** | Ingress port, MAC addresses, Ethernet type, VLAN, IP addresses, IP protocol, TCP or UDP ports |
| **Priority** | Higher value wins when several entries match |
| **Counters** | Packets and bytes matched |
| **Instructions / actions** | Forward, drop, modify, go to another table |
| **Timeouts** | Idle and hard expiry |
| **Cookie** | Controller's own label |

### 4.2 Messages

| Message | Direction | Meaning |
| --- | --- | --- |
| `Packet-In` | Switch to controller | A packet needs a decision |
| `Flow-Mod` | Controller to switch | Add, change or delete an entry |
| `Packet-Out` | Controller to switch | Send this particular packet |
| `Flow-Removed` | Switch to controller | An entry expired or was deleted |
| `Port-Status` | Switch to controller | A port changed |

---

## 5. Worked Match-Action Table

Switch `s1`: port 1 connects to host h1 (`10.0.0.1`), port 2 to h2 (`10.0.0.2`), port 3 to a server h3 (`10.0.0.3`).

| Priority | Match | Action |
| --- | --- | --- |
| 300 | IPv4, TCP, destination port 23 | Drop |
| 200 | IPv4, destination `10.0.0.3`, TCP destination port 80 | Output port 3 |
| 150 | IPv4, source `10.0.0.2`, destination `10.0.0.3` | Drop |
| 100 | IPv4, destination `10.0.0.1` | Output port 1 |
| 100 | IPv4, destination `10.0.0.2` | Output port 2 |
| 100 | ARP | Flood |
| 0 | Anything (table-miss) | Send to controller |

### 5.1 Applying it

| Packet | Matching entries | Winner and result |
| --- | --- | --- |
| h1 to h3, TCP 80 | 200, 0 | 200: port 3 |
| h2 to h3, TCP 80 | 200, 150, 0 | 200: port 3 |
| h2 to h3, TCP 22 | 150, 0 | 150: drop |
| h2 to h3, TCP 23 | 300, 150, 0 | 300: drop |
| h3 to h1, TCP source port 80 | 100, 0 | 100: port 1 |
| h1 to h3, TCP 22 | 0 | Controller decides |

The second row is the point to notice: the web request from h2 is allowed although a lower rule blocks h2, because priority 200 beats 150.

> [!NOTE]
> From OpenFlow 1.3, a switch with no table-miss entry drops unmatched packets by default.

One switch can act as a router, switch, firewall or load balancer simply by changing the match fields and actions.

---

## 6. Reactive and Proactive Flow Setup

```mermaid
sequenceDiagram
    participant H1 as h1
    participant S as Switch s1
    participant C as Controller
    participant H2 as h2
    H1->>S: "First packet to h2"
    S->>C: "Packet-In (table miss)"
    C->>S: "Flow-Mod: destination h2, output port 2"
    C->>S: "Packet-Out: forward the held packet"
    S->>H2: "Packet delivered"
    H1->>S: "Later packets"
    S->>H2: "Forwarded in the switch"
```

| Aspect | Reactive | Proactive |
| --- | --- | --- |
| Rules installed | When traffic arrives | In advance |
| First packet delay | Extra controller round trip | None |
| Table usage | Only active flows | May be large |
| Controller load | Higher | Lower |

Numerical: switch-to-controller RTT is 4 ms, controller processing 1 ms. A reactive setup adds about $4 + 1 = 5$ ms to the first packet of a flow at each switch that has to ask. With 3 such switches one after another, the addition is 15 ms.

---

## 7. Benefits, Challenges and Uses

**Benefits:** central policy, faster innovation, traffic engineering, automation and cheaper generic hardware.

**Challenges:**

- The controller is a high-value target and a possible bottleneck.
- Switch flow tables are limited.
- Keeping state consistent across replicated controllers is hard.
- Migration from existing networks takes time.

**Uses:** data centres, wide-area links between data centres, cloud virtual networks and network virtualisation.

**Related but different:** **NFV** (network functions virtualisation) runs functions such as firewalls as software on general servers. It can be used with or without SDN.

**Lab tool:** Mininet emulates hosts, switches and a controller on one Linux machine. A command such as `sudo mn --topo single,3 --controller remote` creates one switch with three hosts.

---

## 8. Common Mistakes

- **"SDN is the same as OpenFlow."** OpenFlow is one southbound protocol.
- **"The controller forwards all packets."** Switches forward; only some packets reach the controller.
- **Confusing northbound and southbound.** Applications are north, switches are south.
- **Choosing the first matching entry.** OpenFlow uses **priority**, not listing order.

---

## 9. Exam Notes

### Checklist

- [ ] Data, control and management planes
- [ ] Three-layer architecture and both APIs
- [ ] Flow entry parts
- [ ] Packet-In, Flow-Mod, Packet-Out
- [ ] Reactive versus proactive

### Likely Questions and Short Answers

1. **What is the main idea of SDN?**
   Separate control from forwarding and program the network from a logically centralised controller.

2. **What happens on a table miss?**
   The table-miss entry applies, typically sending a `Packet-In` to the controller.

3. **How can a switch act as a firewall?**
   Install high-priority entries matching unwanted traffic with a drop action.

4. **Distinguish forwarding and routing.**
   Forwarding applies a rule to one packet; routing computes the rules.

5. **State two risks of SDN.**
   Controller failure or compromise, and limited switch table capacity.
