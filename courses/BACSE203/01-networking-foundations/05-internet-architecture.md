---
title: "Internet Architecture"
summary: "Covers internetworking, Autonomous Systems, Tier-1/2/3 ISPs, IXPs, peering vs transit, multi-homing, Internet flattening by CDNs and clouds, the end-to-end principle, fate sharing, best-effort stateless core, and global Internet governance."
---

# Internet Architecture

Notice the capital **I**: a small-*i* **internetwork** (or *internet*) is any collection of distinct networks interconnected via routers so hosts on different technologies can exchange packets. The capital-*I* **Internet** is the specific, global public internetwork built around TCP/IP, linking tens of thousands of independently owned networks across every continent — with **no single central owner or CEO**.

---

## 1. From ARPANET to the Global Internetwork

```mermaid
flowchart LR
    A["1969: ARPANET (DoD ARPA research packet network)"] --> B["1974-1983: TCP/IP Invented & Adopted (Flag Day: Jan 1, 1983)"]
    B --> C["1986: NSFNET Backbone Connects US Universities"]
    C --> D["1995: NSFNET Decommissioned; Commercial ISPs Take Over"]
    D --> E["2000s-Present: Cloud, CDNs, IXPs & Flat Global Mesh"]
```

Key historical milestones:
- **1969 (ARPANET):** Early packet-switched network funded by ARPA (U.S. Department of Defense), connecting universities and defense labs.
- **1983 (TCP/IP Flag Day):** ARPANET switched from NCP to TCP/IP on January 1, 1983 — creating the modern Internet architecture *before* the ISO OSI model was finished.
- **1995 (Commercialization):** Government-funded NSFNET retired; private **Internet Service Providers (ISPs)** interconnected commercially at exchange points, giving rise to today's multi-tier ecosystem.

---

## 2. Network Edge, Access, Core, and Backbone

Architecturally, the global Internet splits into three physical regions:

| Region | What Lives Here | Examples | Primary Role |
| --- | --- | --- | --- |
| **Network Edge** | Hosts / end systems (clients, servers, IoT, smartphones) | Laptops, web/cloud servers, smart cameras | Run applications, TCP/UDP, TLS; handle end-to-end intelligence |
| **Access Networks** | "Last-mile" links tying edge devices to the first ISP router | FTTH/PON, cable broadband (DOCSIS), DSL, campus Ethernet, Wi-Fi, 4G/5G cellular | Aggregate local subscribers into the regional provider network |
| **Network Core & Backbone** | High-speed packet-switched routers and long-haul fiber trunks | Subsea fiber cables, national DWDM backbones, IXP fabrics | Move packets rapidly between networks without storing application state |

---

## 3. Autonomous Systems (AS)

The Internet is far too huge for every router to know every individual laptop or office switch globally. Instead, it is organized into **Autonomous Systems (ASes)**.

**Formal definition:** An **Autonomous System (AS)** is a collection of IP address prefixes (networks and routers) operated under a **single administrative domain** presenting a single, coherent routing policy to the rest of the Internet.

- Each AS receives a globally unique **ASN (Autonomous System Number)** allocated by IANA/RIRs: originally **16-bit** (up to $65{,}536$), extended to **32-bit** (over $4.2$ billion values, RFC 6793). Examples: major ISPs, universities, banks, cloud providers (Google `AS15169`, Cloudflare `AS13335`, Amazon `AS16509`).
- **Intra-AS routing (IGP — Interior Gateway Protocol):** Finds shortest paths *inside* a single AS (e.g., **OSPF**, **RIP**, **IS-IS**).
- **Inter-AS routing (EGP — Exterior Gateway Protocol):** Exchanges reachability and commercial *policy* routes *between* different ASes using **BGP (Border Gateway Protocol)** (detailed in Module 3).

---

## 4. The ISP Hierarchy: Tier-1, Tier-2, Tier-3, and IXPs

Commercial ISPs organize roughly into a hierarchy (often called a *"tier structure"*), interconnected both via **customer–provider** relationships and **exchange points**:

```mermaid
flowchart TB
    subgraph T1["Tier-1 ISPs (Global, Transit-Free Full Mesh of Peering)"]
        T1A["Tier-1 ISP A"] <-->|"Settlement-Free Peering"| T1B["Tier-1 ISP B"]
        T1B <-->|"Settlement-Free Peering"| T1C["Tier-1 ISP C"]
        T1A <-->|"Settlement-Free Peering"| T1C
    end

    subgraph T2["Tier-2 ISPs (Regional / National)"]
        T2A["Tier-2 ISP X"]
        T2B["Tier-2 ISP Y"]
    end

    IXP["IXP (Internet Exchange Point — Layer-2 Switch Fabric)"]

    subgraph T3["Tier-3 / Access ISPs (Local / Last-Mile)"]
        T3A["Access ISP 1"]
        T3B["Access ISP 2"]
    end

    CDN["CDN / Content Provider (Google, Netflix, Cloudflare)"]

    T2A -->|"Buys Transit"| T1A
    T2A -->|"Buys Transit (Multi-homing)"| T1B
    T2B -->|"Buys Transit"| T1B
    T2B -->|"Buys Transit"| T1C

    T2A <-->|"Peering"| IXP
    T2B <-->|"Peering"| IXP
    CDN <-->|"Direct Peering"| IXP
    T3A <-->|"Peering"| IXP

    T3A -->|"Buys Transit"| T2A
    T3B -->|"Buys Transit"| T2B
    CDN -->|"Direct Private Peering"| T3B
```

### 4.1 ISP Tiers and Key Interconnection Concepts

- **Tier-1 ISP (Transit-Free Backbone):** Owns global fiber networks and can reach **every** destination on the Internet *solely* via its own customers and **settlement-free peering** with *every other* Tier-1 ISP — it pays **zero** money for IP transit. (Examples: Lumen, NTT, Cogent, Arelion, Tata Communications.)
- **Tier-2 ISP (Regional / National):** Connects major cities or countries; **buys transit** from one or more Tier-1 ISPs to reach the global Internet, while peering directly with other Tier-2s to cut transit bills.
- **Tier-3 / Access ISP (Local / Last-Mile):** Connects homes, campuses, and small businesses; buys transit from Tier-2 (or Tier-1) ISPs.
- **PoP (Point of Presence):** A physical facility (router cluster inside a colocation data center) where an ISP's backbone connects to customers and peer networks.
- **IXP (Internet Exchange Point):** A neutral, physical high-speed **Layer-2 Ethernet switch fabric** inside a colocation facility where dozens to hundreds of ISPs, CDNs, and enterprises plug in to exchange traffic **directly**, avoiding expensive upstream transit fees and shaving hops/latency (e.g., DE-CIX Frankfurt, AMS-IX Amsterdam, NIXI India).
- **Multi-homing:** A customer network (say, a university, bank, or Tier-2 ISP) connects simultaneously to **two or more** upstream providers for:
  1. **Redundancy:** If Provider A cuts a fiber, traffic automatically fails over through Provider B.
  2. **Load Balancing & Latency:** Send traffic toward destinations via whichever upstream offers the better path.
  3. **Commercial Leverage:** Negotiate lower transit prices.

### 4.2 Peering vs. Transit

| Aspect | IP Transit (Customer → Provider) | Peering (Peer ↔ Peer) |
| --- | --- | --- |
| **Financial Flow** | Customer **pays** provider (typically per Mbps/Gbps billed, e.g., 95th-percentile) | Usually **settlement-free** (free bilateral exchange); sometimes paid peering for asymmetric traffic |
| **Routes Announced** | Provider gives customer the **entire global routing table** | Each peer announces **only its own and its customers' routes** (never another peer's or provider's!) |
| **Business Rationale** | Guarantees universal global reachability | Lowers transit cost, cuts hop count and RTT, keeps local traffic local |
| **Typical Example** | A university paying a Tier-2 ISP for Internet access | Two regional ISPs (or an ISP and Cloudflare) linking at an IXP |

> [!NOTE]
> **Valley-Free Routing Rule:** Because peers do not pay each other to carry third-party traffic, a network **never** forwards traffic received from one peer or provider out to *another* peer or provider — it only forwards such traffic to its own *paying customers*! Violating this turns a network into a free transit backbone for competitors.

---

## 5. Flattening of the Internet Hierarchy (Cloud & CDN Evolution)

The classic textbook diagram depicts a tall tree: `Home -> Tier-3 -> Tier-2 -> Tier-1 -> Tier-2 -> Tier-3 -> Server`. **Today's real Internet looks much flatter:**

1. **Hyperscale Content Providers & CDNs:** Companies like Google, Meta, Netflix, Microsoft, Amazon, Akamai, and Cloudflare generate a huge fraction of global Internet traffic. Instead of paying Tier-1s to haul video bytes across continents, they build their **own private global fiber WANs and subsea cables**, place caching edge servers directly inside Access ISPs (e.g., Netflix Open Connect, Google Global Cache), and **peer directly at IXPs** worldwide.
2. **Economic Shift:** Traffic often flows `User -> Access ISP -> IXP (or local cache) -> Content Provider`, bypassing Tier-1 and Tier-2 backbones completely!
3. **Result:** Average AS-path length has flattened to just **2–4 AS hops** for most web traffic, dramatically cutting both transit costs and end-to-end latency.

---

## 6. Core Architectural Design Principles

Why has the Internet scaled from **4 hosts in 1969** to **tens of billions of devices today** without collapsing? Five enduring design principles (documented by Saltzer, Reed, Clark, and Cerf/Kahn) explain its success:

### 6.1 The Hourglass Principle (Narrow Waist)

IP sits as the single thin interoperability layer connecting diverse transports/apps above to diverse physical links below (covered fully in Topic 03). Keeping IP tiny made it easy to implement on everything from supercomputers to \$2 microcontrollers, though today it faces **ossification** (slow changes to the waist itself, e.g., IPv4 → IPv6 migration).

### 6.2 The End-to-End Principle (Saltzer, Reed & Clark, 1984)

**Plain-language intuition:** Suppose you ask a warehouse worker to carry a fragile vase across town. Even if the warehouse promises to handle every box *very carefully* on each forklift transfer, the vase could still get dropped on your doorstep — so **you** have to inspect it when it arrives anyway!

**Formal statement:** A function (such as error-free delivery, encryption, or duplicate suppression) can be implemented **completely and correctly only with the knowledge and help of the application standing at the communication endpoints**. Putting a partial version of that function inside lower layers or intermediate routers cannot guarantee correctness and often wastes resources for applications that do not even need it.

#### Classic Example: Reliable File Transfer
Suppose Host A transfers a file from disk to Host B's disk across five routers. Even if **every single link** ran hop-by-hop CRC checks and retransmissions:
- A cosmic ray could flip a bit inside a router's **RAM**,
- A buggy device driver could swap two packets inside the OS, or
- A disk write error could corrupt the file before leaving Host A.

Therefore, **Host A and Host B MUST run an end-to-end file checksum / verification** at the endpoints regardless of what links do!
- **When *is* an in-network helper justified?** Strictly as a **performance optimization** (not for correctness!). For example, Wi-Fi (802.11) performs local link-layer retransmissions because wireless error rates are so high that waiting for end-to-end TCP timeouts across a continent would cripple throughput — *yet TCP/TLS still verifies integrity end to end*.

### 6.3 Best-Effort Service Model

IP offers a deliberately minimal promise called **best effort**: routers *try* to deliver packets toward their destination, with **no guarantee** of delivery, ordering, freedom from duplicates, latency bound, or minimum bandwidth.
- **Why?** A simple, dumb network core stays blazingly fast, cheap, and easy to scale.
- Applications needing reliability layer **TCP** on top; applications preferring low latency layer **UDP**.

### 6.4 Stateless Core (vs. Hard State in Circuits)

In a traditional circuit-switched or virtual-circuit network, every core router stores **per-flow state** (*hard state*: flow ID, reserved rate, next hop). If one router crashes, every active connection crossing it dies immediately until signaling rebuilds circuits.

In the Internet's **datagram IP core**, routers keep **no per-connection state** — each packet carries its own destination IP address and is forwarded independently using routing tables. If a router fails, routing protocols converge around the hole and *ongoing* packets simply flow down an alternate path!

### 6.5 Fate Sharing (David Clark, 1988)

**Definition:** **Fate sharing** places all critical connection state exclusively inside the **communicating end hosts**, never inside intermediate network nodes.

- **Consequence:** A TCP connection fails **only** if one of the communicating endpoints itself crashes (at which point the conversation would be meaningless anyway — they *"share fate"*). If an intermediate router explodes, packets re-route around it and the TCP connection **survives**!
- **Trade-off with modern middleboxes:** Stateful NATs, firewalls, and proxies violate fate sharing — if a NAT box reboots, its translation table vanishes and *every* active TCP session passing through it breaks!

### 6.6 Summary of "Dumb Core, Smart Edge"

| Principle | Placed Where? | Benefit | Trade-off / Modern Tension |
| --- | --- | --- | --- |
| **End-to-End** | Endpoints | Correctness without bloating core; supports new apps freely | Endpoints must implement TCP/TLS/app checks |
| **Best-Effort** | Core (IP) | Ultra-fast, cheap, scalable forwarding | Harder to enforce strict real-time QoS |
| **Stateless Core** | Core routers | Survives link/node crashes seamlessly | Packet headers carry full IP addresses per packet |
| **Fate Sharing** | Endpoints | Connection dies only if an endpoint dies | NATs & stateful firewalls break this invariant |

---

## 7. Internet Governance and Standards Bodies

Because no single government or corporation owns the Internet, cooperation relies on open technical bodies and globally coordinated registries:

| Organization | Role & Governance Scope | Key Artifacts / Examples |
| --- | --- | --- |
| **IETF** *(Internet Engineering Task Force)* | Primary open body developing core Internet protocols; guided by David Clark's maxim: *"We reject kings, presidents, and voting. We believe in rough consensus and running code."* | **RFCs** (Request for Comments): IP (`RFC 791`, `RFC 8200`), TCP (`RFC 9293`), HTTP, DNS, BGP |
| **IRTF** *(Internet Research Task Force)* | Long-term research groups exploring future networking topics | Congestion control, privacy, quantum networking research |
| **IAB** *(Internet Architecture Board)* | Architectural oversight of IETF/IRTF and RFC series | Strategic guidance on Internet evolution |
| **ISOC** *(Internet Society)* | Non-profit advocacy, funding, and organizational home for IETF/IAB | Global Internet openness and policy |
| **ICANN** *(Internet Corporation for Assigned Names and Numbers)* | Coordinates global DNS root, domain names (`.com`, `.org`, `.in`), and unique identifiers | Contracts with registrars & DNS root management |
| **IANA** *(Internet Assigned Numbers Authority)* | Department operated under ICANN allocating unique **protocol numbers** | IP blocks to RIRs, ASNs, TCP/UDP ports, IP `Protocol` IDs, DNS root zone |
| **RIRs** *(5 Regional Internet Registries)* | Allocate IPv4/IPv6 blocks and ASNs regionally under IANA | **ARIN** (N. America), **RIPE NCC** (Europe/Middle East/Central Asia), **APNIC** (Asia-Pacific, incl. India), **LACNIC** (Latin America/Caribbean), **AFRINIC** (Africa) |
| **IEEE** | LAN/MAN Layer-1 & Layer-2 standards | `802.3` Ethernet, `802.11` Wi-Fi, `802.1Q` VLAN |
| **W3C** | World Wide Web application standards | HTML, CSS, DOM, WebRTC |
| **3GPP** | Cellular mobile telecom standards | 3G, 4G LTE, 5G NR |
| **ITU-T** | Optical telecom infrastructure & codecs | SONET/SDH, H.264/H.265 video |

### IETF RFC Process (Brief)

Despite the humble name *"Request for Comments,"* RFCs are the authoritative technical documents of the Internet. Key tracks include:
- **Standards Track:** *Proposed Standard* → *Internet Standard* (requires thorough review, running code, and interoperable implementations — note: Draft Standard was retired by RFC 6410).
- **Non-Standards Tracks:** *Informational*, *Experimental*, *Best Current Practice (BCP)*, and *Historic*.

---

## 8. Fully Worked Analysis Scenarios

### Example 1: Peering vs. Transit Economics for a University

**Scenario:** A university AS (`AS-UNI`) connects to `Tier-2 ISP A` and `Tier-2 ISP B` (multi-homed) and also joins a city IXP where a major video platform (`CDN-V`) is present.
1. **Why is `AS-UNI` multi-homed to two Tier-2 ISPs?** For **redundancy** (if ISP A's fiber is cut, BGP shifts outbound/inbound traffic to ISP B), **load balancing**, and **price negotiation**.
2. **A student streams a 4K lecture from `CDN-V`. Which path should BGP prefer?** The **direct peering link at the IXP**, because it is settlement-free (saves per-Mbps transit charges), crosses fewer AS hops, and yields lower RTT.
3. **Should `AS-UNI` announce `Tier-2 ISP A`'s routes to `Tier-2 ISP B`?** **Never.** Doing so would invite ISP B to send third-party global traffic *through* the university campus network for free, violating the **valley-free routing rule** and saturating campus links.

### Example 2: Applying the End-to-End Principle to Secure File Transfer

**Scenario:** A developer argues: *"Since every fiber link under our app uses CRC-32 checksums and our office Wi-Fi encrypts traffic with WPA3, my banking app doesn't need TLS encryption or an end-to-end integrity check."* Evaluate this claim using Saltzer–Reed–Clark.

**Analysis:** The claim is **false** for three reasons:
1. WPA3 protects only the **first wireless hop** between laptop and access point; packets travel in *plaintext* across campus switches, ISP routers, and backbone fibers.
2. Link-layer CRC checks protect only individual wires — they cannot catch a bit flip inside a router's memory buffer, a software bug, or deliberate tampering by an attacker on an intermediate node.
3. Only **end-to-end TLS** (between the browser process and bank server process) guarantees confidentiality, authenticity, and integrity across the entire path. Hop-by-hop WPA3 and CRC remain valuable *performance/hygiene* optimizations locally, never substitutes for end-to-end security.

### Example 3: Fate Sharing During a Backbone Fiber Cut

**Scenario:** A student is downloading a 2 GB dataset over TCP when a construction crew cuts a fiber trunk linking Router R2 to Router R3 inside an ISP core.
- **In a pure IP stateless core (fate sharing):** No per-connection TCP state lives on R2 or R3. Within seconds, OSPF/BGP detects the dead link and updates forwarding tables to route packets via `R2 -> R4 -> R3`. Meanwhile the student's laptop and the remote server still hold the complete TCP state (sequence numbers, window). After a brief pause and retransmission of any dropped packets, **the download finishes seamlessly without resetting**.
- **Contrast with a stateful middlebox:** If the box between R2 and R3 had been a stateful firewall/NAT that *rebooted*, its connection state table would be wiped — **resetting the TCP connection even though both endpoints stayed alive**, violating fate sharing.

---

## 9. Common Mistakes and Misconceptions

1. **"Tier-1 ISPs pay each other fees when exchanging traffic."**
   - *Reality:* True Tier-1 ISPs are **transit-free**: they exchange traffic with one another via **settlement-free peering** and earn revenue from downstream Tier-2/Tier-3/enterprise customers.
2. **"The End-to-End Principle forbids adding error checks or retransmissions inside the network."**
   - *Reality:* It allows them strictly as **performance optimizations** (like Wi-Fi local retransmissions on noisy radio links), while warning they cannot replace end-to-end checks for **correctness**.
3. **"Every router in the core stores a table of every active TCP connection."**
   - *Reality:* Standard core routers are **stateless** with respect to TCP flows; they forward each IP packet independently using destination-prefix routing tables.
4. **"ICANN designs TCP and HTTP standards."**
   - *Reality:* **IETF** specifies TCP, IP, DNS, BGP, and HTTP via RFCs. **ICANN/IANA** manages unique *identifiers and namespaces* (DNS root, IP address allocations via RIRs, port numbers, protocol IDs).
5. **"The modern Internet is still a strict 3-tier pyramid where all traffic crosses Tier-1 backbones."**
   - *Reality:* Direct peering at **IXPs**, **CDNs**, and private cloud WANs have dramatically **flattened** the Internet; most user traffic reaches content providers in just 2–4 AS hops without crossing Tier-1 transit.

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] Internetwork (generic) vs. Internet (global TCP/IP); Edge vs. Access vs. Core/Backbone
- [ ] Autonomous System (AS) = IP prefixes under single admin/routing policy; 16-bit & 32-bit ASNs; IGP (OSPF/RIP) vs. EGP (BGP)
- [ ] Tier-1 (transit-free, settlement-free peering mesh), Tier-2 (buys transit + peers), Tier-3 (access/last-mile)
- [ ] IXP = shared L2 switch fabric; PoP = ISP colocation point; Multi-homing = ≥ 2 upstreams
- [ ] Peering (own+customer routes, usually free) vs. Transit (full global table, paid); valley-free rule
- [ ] Internet flattening = CDNs, cloud WANs, IXPs reducing Tier-1 dependence
- [ ] End-to-End Principle (Saltzer, Reed & Clark 1984): correctness at endpoints; in-network strictly for performance
- [ ] Best-effort IP, stateless core, fate sharing (David Clark 1988)
- [ ] Governance: IETF (RFCs, "rough consensus and running code"), IANA/ICANN, 5 RIRs (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC), IEEE, W3C, 3GPP, ITU-T

### Likely Exam Questions & Short Answers

1. **What defines an Autonomous System (AS)?**
   A group of IP networks and routers managed by a single administrative organization presenting a unified routing policy to the outside world, identified by a globally unique 16-bit or 32-bit ASN.
2. **Differentiate between IP transit and peering.**
   In *transit*, a customer pays a provider to obtain routes to the entire global Internet. In *peering*, two networks exchange traffic directly (usually settlement-free), announcing *only* their own and their customers' prefixes — never third-party routes.
3. **Why do enterprises and Tier-2 ISPs use multi-homing?**
   To gain fault tolerance (automatic failover if one ISP fails), load-balance traffic across better-performing paths, and preserve bargaining leverage on transit pricing.
4. **How have CDNs and IXPs changed ("flattened") the Internet hierarchy?**
   Major content providers build private global backbones, place caches inside access ISPs, and peer directly at IXPs — routing traffic straight from access ISPs to content networks in fewer hops without traversing Tier-1 transit providers.
5. **State the End-to-End Principle (Saltzer, Reed & Clark) and give one example.**
   Functions like reliability, ordering, and security can be ensured completely only at the application endpoints; placing them inside intermediate nodes is redundant for correctness and justified only for performance. Example: even if links perform CRC checks, endpoints must still run end-to-end file checksums/TLS to catch router-memory flips or driver bugs.
6. **Explain "fate sharing" and why NAT/stateful firewalls weaken it.**
   Fate sharing keeps connection state solely inside the communicating endpoints so a connection dies only if an endpoint dies, surviving intermediate router crashes. NATs and stateful firewalls store per-connection state inside the network; if they reboot, active connections drop even though both endpoints are healthy.
7. **Distinguish between the roles of IETF, IANA, and APNIC.**
   IETF standardizes Internet protocols via RFCs; IANA (under ICANN) globally coordinates unique protocol numbers, ports, DNS root, and IP pools; APNIC is the Regional Internet Registry allocating IP blocks and ASNs in the Asia-Pacific region (including India).
8. **What does "rough consensus and running code" mean in the IETF?**
   Standards are adopted based on broad technical agreement (not rigid formal voting) backed by actual, tested, interoperable software implementations proving the specification works in practice.
