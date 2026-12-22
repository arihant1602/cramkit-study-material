---
title: "Infrastructure Applications: DNS and SNMP"
summary: "DNS hierarchy, recursive and iterative resolution, resource records and caching, followed by SNMP operations, SMI, MIB and protocol versions."
---

# Infrastructure Applications: DNS and SNMP

These protocols are used less by people directly than by the network itself. **DNS** turns names into addresses, and **SNMP** lets administrators monitor devices.

---

## 1. DNS Basics (RFC 1034 and 1035)

People remember names; routers forward using addresses. Early networks kept one shared `HOSTS.TXT` file, which did not scale. **DNS** is a distributed, hierarchical database.

- Uses **UDP port 53** for most queries.
- Uses **TCP port 53** for large answers (truncated flag set) and zone transfers.
- Plain DNS over UDP is limited to 512 bytes unless the EDNS extension is used.

### 1.1 Hierarchy

```mermaid
flowchart TD
    R["Root"] --> C["com"]
    R --> E["edu"]
    R --> I["in"]
    E --> P["princeton"]
    P --> CS["cs"]
    CS --> H["penguins"]
```

A name is read from right to left in the tree. A **zone** is the part of the tree one administration manages; a parent **delegates** child zones with NS records.

| Server | Knows |
| --- | --- |
| **Root** | Where the top-level domain servers are. There are 13 named root server identities, each replicated using anycast |
| **TLD** | Which servers are authoritative for names under `com`, `edu`, `in` and others |
| **Authoritative** | The actual records of a zone |
| **Local resolver** | Does the lookup for clients and caches results |

---

## 2. Resolution

- **Recursive query:** "give me the final answer". The asked server does the remaining work.
- **Iterative query:** "give me the best you know". The server may answer with a **referral**.

Normally the host asks its local resolver recursively, and the resolver queries other servers iteratively.

```mermaid
sequenceDiagram
    participant H as Host
    participant L as Local resolver
    participant R as Root
    participant T as TLD edu
    participant A as Authoritative server
    H->>L: "1. A record for www.example.edu?"
    L->>R: "2. Query"
    R-->>L: "3. Referral to edu servers"
    L->>T: "4. Query"
    T-->>L: "5. Referral to example.edu server"
    L->>A: "6. Query"
    A-->>L: "7. A = 192.0.2.10"
    L-->>H: "8. Answer"
```

This gives 8 messages for an empty cache.

A referral includes NS records and often **glue** A or AAAA records, needed when the name server's name lies inside the zone being delegated.

---

## 3. Resource Records

A record has: name, value, type, class (`IN`) and TTL.

| Type | Value | Example |
| --- | --- | --- |
| `A` | IPv4 address | `www.example.edu. 3600 IN A 192.0.2.10` |
| `AAAA` | IPv6 address | `www.example.edu. 3600 IN AAAA 2001:db8::10` |
| `NS` | Authoritative server for a zone | `example.edu. IN NS ns1.example.edu.` |
| `CNAME` | Canonical name of an alias | `web.example.edu. IN CNAME www.example.edu.` |
| `MX` | Mail server with preference | `example.edu. IN MX 10 mail.example.edu.` |
| `PTR` | Name for an address | `10.2.0.192.in-addr.arpa. IN PTR www.example.edu.` |
| `SOA` | Zone's primary server, serial and timers | One per zone |
| `TXT` | Free text, used by SPF and others | `example.edu. IN TXT "v=spf1 mx -all"` |
| `SRV` | Host and port of a service | Used by SIP, LDAP and others |

- For `MX`, a **lower** preference number is tried first.
- An `MX` target must not be a `CNAME`.
- Reverse lookup of IPv4 uses `in-addr.arpa` with the octets reversed; IPv6 uses `ip6.arpa`.

### 3.1 Message format

A DNS message has a 12-byte header (identification, flags, and four counts) followed by question, answer, authority and additional sections.

---

## 4. Caching

Resolvers store answers until the **TTL** expires. This cuts delay and load on root and TLD servers. **Negative caching** also remembers that a name does not exist (RFC 2308).

A long TTL means fewer queries but slower propagation of changes.

### 4.1 Numerical

Host to local resolver RTT is 2 ms. Resolver to any other server RTT is 50 ms. The cache starts empty.

| Lookup | External queries | Time |
| --- | --- | --- |
| `www.cs.example.edu` first time | Root, edu, example.edu, cs.example.edu: 4 | $2 + 4 \times 50 = 202$ ms |
| Same name again | 0 | 2 ms |
| `mail.cs.example.edu` | cs.example.edu only: 1 | $2 + 50 = 52$ ms |
| `www.other.edu` | edu, then other.edu: 2 | $2 + 2 \times 50 = 102$ ms |

Total is 358 ms. With no caching at all, four lookups costing 202 ms each would take 808 ms.

> [!NOTE]
> DNS answers are not authenticated by default, which allows cache poisoning. **DNSSEC** adds signatures (origin authentication and integrity, not confidentiality). DNS over TLS (port 853) and DNS over HTTPS encrypt the query path.

---

## 5. SNMP

**Simple Network Management Protocol** reads and changes management information on devices.

| Component | Role |
| --- | --- |
| **Manager (NMS)** | Station that queries and receives alerts |
| **Agent** | Software on the managed device |
| **MIB** | Structured collection of managed objects |
| **SMI** | Rules for defining and naming those objects |

```mermaid
flowchart LR
    M["Manager"] -->|"Requests to agent UDP 161"| A["Agent on router"]
    A -->|"Response"| M
    A -->|"Trap or Inform to UDP 162"| M
    A --- B["MIB objects"]
```

UDP keeps management light and usable when the network is congested.

### 5.1 PDUs

| PDU | Direction | Purpose | Introduced |
| --- | --- | --- | --- |
| `GetRequest` | Manager to agent | Read named objects | v1 |
| `GetNextRequest` | Manager to agent | Read the next object in order | v1 |
| `SetRequest` | Manager to agent | Write objects | v1 |
| `Response` | Agent to manager (or answer to Inform) | Reply | v1 (`GetResponse`) |
| `Trap` | Agent to manager | Unacknowledged event | v1, new format in v2 |
| `GetBulkRequest` | Manager to agent | Fetch many rows efficiently | v2 |
| `InformRequest` | To a manager | **Acknowledged** notification | v2 |
| `Report` | Between SNMP engines | Internal error reporting | v2 and v3 |

**GetBulk numerical:** a request has 5 variables, `non-repeaters = 1` and `max-repetitions = 10`. The first variable is read once and each of the other 4 up to 10 times, so at most $1 + 4 \times 10 = 41$ variable bindings return.

### 5.2 SMI (SMIv2, RFC 2578)

SMI uses a subset of **ASN.1** to define objects; messages are encoded with **BER** (tag, length, value).

| Type | Meaning |
| --- | --- |
| `Integer32` | Signed 32-bit number |
| `OCTET STRING` | Byte string |
| `OBJECT IDENTIFIER` | Name of an object |
| `IpAddress` | IPv4 address |
| `Counter32` / `Counter64` | Only increases, wraps to zero |
| `Gauge32` | Can rise and fall |
| `TimeTicks` | Hundredths of a second |

```text
sysUpTime OBJECT-TYPE
    SYNTAX      TimeTicks
    MAX-ACCESS  read-only
    STATUS      current
    DESCRIPTION "Time since the management system was last restarted."
    ::= { system 3 }
```

### 5.3 MIB and object identifiers

Objects form a tree. The path gives the **OID**.

```text
1.3.6.1.2.1 = iso.org.dod.internet.mgmt.mib-2
```

| Object | OID |
| --- | --- |
| `system` group | 1.3.6.1.2.1.1 |
| `sysUpTime.0` | 1.3.6.1.2.1.1.3.0 |
| `interfaces` group | 1.3.6.1.2.1.2 |
| `ifInOctets` | 1.3.6.1.2.1.2.2.1.10 |
| `ip` group | 1.3.6.1.2.1.4 |
| `ipInReceives.0` | 1.3.6.1.2.1.4.3.0 |
| Vendor (enterprise) subtree | 1.3.6.1.4.1 |

A scalar object ends in instance `.0`; a table column is followed by a row index.

BER encoding of the OID `1.3.6.1.2.1.1.3.0` is `06 08 2B 06 01 02 01 01 03 00`: tag 06, length 8, and the first two numbers combined as $40 \times 1 + 3 = 43$ (hex `2B`).

### 5.4 Walking with GetNext

```text
GetNext 1.3.6.1.2.1.1.3    ->  sysUpTime.0
GetNext sysUpTime.0        ->  sysContact.0
GetNext sysContact.0       ->  sysName.0
```

Repeating until the returned OID leaves the subtree is called a **walk**.

### 5.5 Rate from a counter

`ifInOctets` reads 4294000000, then 10 s later reads 11532704. The Counter32 has wrapped:

$$\Delta = (11532704 - 4294000000) \bmod 2^{32} = 12500000 \text{ octets}$$

$$\text{Rate} = \frac{12500000 \times 8}{10} = 10 \text{ Mbps}$$

At a full 1 Gbps a Counter32 of octets wraps in about 34 s, so fast interfaces use `ifHCInOctets` (Counter64).

### 5.6 Versions

| Version | Security | Features |
| --- | --- | --- |
| **SNMPv1** | Community string in clear text | Basic Get, GetNext, Set, Trap |
| **SNMPv2c** | Community string in clear text | GetBulk, Inform, Counter64, better errors |
| **SNMPv3** (RFC 3411 to 3418) | Authentication, encryption, access control | User-based security model (USM) and view-based access control (VACM) |

SNMPv3 security levels: `noAuthNoPriv`, `authNoPriv`, `authPriv`.

---

## 6. Common Mistakes

- **Saying DNS uses only UDP.** It also uses TCP.
- **Saying the root server returns the final address.** It normally returns a referral.
- **Mixing up SMI and MIB.** SMI is the grammar; MIB is the set of objects written in it.
- **Swapping ports.** Requests go to the agent on 161; notifications go to the manager on 162.
- **Thinking SNMPv2c is secure.** Only v3 adds real authentication and privacy.
- **Ignoring counter wrap.** Subtract modulo $2^{32}$.

---

## 7. Exam Notes

### Checklist

- [ ] Root, TLD, authoritative and local servers
- [ ] Recursive versus iterative
- [ ] A, AAAA, NS, CNAME, MX, PTR, SOA
- [ ] TTL, caching, negative caching
- [ ] SNMP manager, agent, MIB, SMI
- [ ] PDUs, ports 161 and 162, v1, v2c, v3

### Likely Questions and Short Answers

1. **Differentiate recursive and iterative resolution.**
   In recursive resolution the queried server returns the final answer; in iterative it returns a referral for the requester to follow.

2. **Why is caching important in DNS?**
   It shortens lookups and reduces load on upper servers, limited by TTL.

3. **Trap versus Inform?**
   A trap is not acknowledged; an inform is answered by the manager and can be retransmitted.

4. **What is an OID?**
   A numeric path that names an object uniquely in the management tree.

5. **What does SNMPv3 add?**
   Message authentication, encryption, anti-replay timeliness checks and access control.
