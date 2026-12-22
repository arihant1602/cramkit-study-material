---
title: "ARP, DHCP, ICMP, and NAT"
summary: "Covers ARP packet structure, cache, Proxy/Gratuitous ARP and spoofing, DHCP DORA sequence diagram and lease timers, ICMP error/query types with ping and traceroute mechanics, and NAT/NAPT translation tables, end-to-end trade-offs, and traversal techniques."
---

# ARP, DHCP, ICMP, and NAT

IPv4 cannot operate alone — four indispensable helper protocols keep every LAN and router working: **ARP** translates IP to MAC, **DHCP** auto-configures hosts, **ICMP** reports errors and runs diagnostics, and **NAT/NAPT** lets billions of private devices share scarce public IPv4 addresses.

---

## 1. Address Resolution Protocol (ARP — RFC 826)

IP packets carry **logical 32-bit IPv4 addresses**, but Ethernet frames need **48-bit physical MAC addresses** to cross the *next link*. **ARP** dynamically maps an on-link IPv4 address to its MAC address.

- **Core rule:**
  - **ARP Request** = **Layer-2 Broadcast** (`FF:FF:FF:FF:FF:FF`) — *"Who has `192.168.1.1`? Tell `192.168.1.10`!"*
  - **ARP Reply** = **Layer-2 Unicast** directly to requester — *"I am `192.168.1.1`, my MAC is `AA:BB:CC:DD:EE:FF`."*

- **ARP Packet Format (28 bytes for IPv4-over-Ethernet; `EtherType = 0x0806`):**

| Field | Size | Value / Purpose |
| --- | --- | --- |
| **Hardware Type (`HTYPE`)** | `16 b` | `1` = Ethernet |
| **Protocol Type (`PTYPE`)** | `16 b` | `0x0800` = IPv4 |
| **HW Len / Proto Len** | `8 b + 8 b` | `6` (MAC bytes) / `4` (IPv4 bytes) |
| **Operation (`OPER`)** | `16 b` | `1` = Request, `2` = Reply |
| **Sender MAC / Sender IP** | `48 b + 32 b` | Requester (or replier) addresses |
| **Target MAC / Target IP** | `48 b + 32 b` | `00:00:00:00:00:00` in Request; target IP being queried |

- **Step-by-step lookup (same vs. remote subnet):**
  - **1.** Check local **ARP cache** (entries expire after ~2–20 min; view with `ip neigh` or `arp -a`).
  - **2.** If destination IP is on the **same subnet**, ARP for the **destination host's IP**.
  - **3.** If destination IP is on a **remote subnet**, ARP for the **Default Gateway's IP** (NOT the remote server's IP — ARP never crosses routers!).
  - **4.** Cache the reply (target also learns requester's mapping for free) and send the queued frame.

- **Special ARP variants & security note:**
  - **Gratuitous ARP:** Host broadcasts an ARP Request for its *own* IP — detects duplicate IP conflicts and updates neighbors' caches on failover.
  - **Proxy ARP:** A router answers ARP requests on behalf of another subnet so hosts without a gateway can reach it.
  - **ARP Spoofing (Poisoning):** ARP is **stateless and unauthenticated** — an attacker sends fake ARP Replies claiming to own the gateway's IP to mount Man-in-the-Middle attacks! Mitigated by **DAI** (*Dynamic ARP Inspection*).

---

## 2. Dynamic Host Configuration Protocol (DHCP — RFC 2131)

Manually configuring IP, subnet mask, default gateway, and DNS on every phone and laptop is impossible. **DHCP** automates host setup over **UDP Port `67` (server)** and **UDP Port `68` (client)**.

### 2.1 The Four-Step DORA Exchange

```mermaid
sequenceDiagram
    participant C as Client (UDP 68)
    participant S1 as DHCP Server 1 (UDP 67)
    participant S2 as DHCP Server 2 (UDP 67)

    C->>S1: 1. DISCOVER (Broadcast, Src 0.0.0.0 -> Dst 255.255.255.255)
    C->>S2: 1. DISCOVER (Broadcast)
    S1-->>C: 2. OFFER (proposed IP, mask, GW, DNS, lease T)
    S2-->>C: 2. OFFER (proposed IP, mask, GW, DNS, lease T)
    C->>S1: 3. REQUEST (Broadcast, picks Server 1's offer!)
    C->>S2: 3. REQUEST (Broadcast -> Server 2 releases its offer)
    S1-->>C: 4. ACK (commits lease, or NAK if invalid)
```

- **Why is Step 3 (`DHCPREQUEST`) broadcast even after picking Server 1?**
  - So **other** DHCP servers (like Server 2) see they were *not* selected and immediately return their offered IPs back to the pool!

- **Lease Lifecycle & Timers (lease duration $T$):**
  - **$T_1 = 0.5\,T$ (Renewal Timer):** Client sends **unicast** `DHCPREQUEST` directly to the original server to extend the lease.
  - **$T_2 = 0.875\,T$ (Rebinding Timer):** If original server didn't reply, client **broadcasts** `DHCPREQUEST` to *any* available server.
  - **At $1.0\,T$:** Lease expires; client must drop the IP and restart DORA!

- **DHCP Relay Agent (`ip helper-address`):**
  - Routers drop local broadcasts (`255.255.255.255`) by default. A relay agent on each subnet catches client broadcasts and forwards them as **unicast** to one centralized enterprise DHCP server!

---

## 3. Internet Control Message Protocol (ICMP — RFC 792)

Encapsulated directly inside IPv4 (**`Protocol = 1`**), **ICMP** acts as IP's companion for **error reporting** and **diagnostic queries**.

- **Header format:** `Type (8b) | Code (8b) | Checksum (16b) | Rest of Header (32b)`
- **Error payload:** Every ICMP error message includes the **offending IPv4 header + first 8 bytes of payload** (exposing TCP/UDP ports so the sender identifies which socket failed!).

### Key ICMP Types and Codes

| Type | Name | Category | Important Codes / Meaning |
| --- | --- | --- | --- |
| **`0`** | **Echo Reply** | Query | `0`: Answer to `ping` |
| **`3`** | **Destination Unreachable** | Error | `0` Net, `1` Host, `2` Protocol, `3` Port, **`4` Frag needed & DF=1** |
| **`4`** | **Source Quench** *(deprecated)* | Error | Legacy congestion signal (RFC 6633 deprecated) |
| **`5`** | **Redirect** | Error | Tells LAN host of a better next-hop router (sets `D`/`M` flag) |
| **`8`** | **Echo Request** | Query | `0`: Sent by `ping` to test reachability & RTT |
| **`11`** | **Time Exceeded** | Error | **`0` TTL hit `0` in transit**, `1` Fragment reassembly timeout |
| **`12`** | **Parameter Problem** | Error | Bad/corrupted IPv4 header field |
| **`13 / 14`** | **Timestamp Req / Reply** | Query | Measures one-way / round-trip delays |

### How `ping` and `traceroute` Use ICMP

- **`ping`:** Sends `ICMP Echo Request (Type 8)` and times arrival of `Echo Reply (Type 0)` to measure **packet loss** and **RTT**.
- **`traceroute`:** Sends probes with **`TTL = 1`**, then **`TTL = 2`**, **`TTL = 3`**, incrementing by 1:
  - Hop `k` decrements `TTL` to `0`, drops the probe, and returns **`ICMP Time Exceeded (Type 11, Code 0)`** — revealing Router `k`'s IP and RTT!
  - Stops when the destination answers with `Echo Reply` (ICMP mode) or `Port Unreachable (Type 3, Code 3)` (Linux UDP mode).

- **Four Golden Rules — ICMP NEVER generates an error for:**
  - Another ICMP **error** message (prevents infinite error storms!).
  - Any IP fragment *other* than the **first fragment** (`Offset = 0`).
  - A **multicast** or **broadcast** destination.
  - Special non-unique addresses (e.g., `127.0.0.0/8`, `0.0.0.0`).

---

## 4. Network Address Translation (NAT & NAPT / PAT)

**NAT** lets an entire home or campus using **RFC 1918 private IPs** (`10/8`, `172.16/12`, `192.168/16`) reach the public Internet through one (or a few) global public IPv4 addresses — buying IPv4 decades of extra life!

### 4.1 Three NAT Variants

| Variant | Mapping | Public IPs Needed | Concurrent Private Hosts |
| --- | --- | --- | --- |
| **Static NAT** | Fixed `1 private <-> 1 public` | 1 per host | Equal to public IPs |
| **Dynamic NAT** | Pool `private <-> next free public` | Pool of $K$ | At most $K$ active at once |
| **NAPT / PAT** *(Port Address Translation)* | **`(Private IP, Port) <-> (Public IP, Unique Port)`** | **Just `1` public IP!** | Up to ~65,535 flows per IP |

### 4.2 Worked NAPT / PAT Translation Trace

Home NAT router public IP = **`203.0.113.5`**. Two laptops open HTTPS to **`93.184.216.34:443`**:
- Laptop A (`192.168.1.10:50001`) and Laptop B (`192.168.1.11:50001`) — notice **identical source port `50001`!**

| Direction | Action by NAT Router | Packet Src | Packet Dst |
| --- | --- | --- | --- |
| **Outbound (A)** | Rewrites src IP + port; adds row `40001` | `203.0.113.5:40001` | `93.184.216.34:443` |
| **Outbound (B)** | Colliding port `40001` taken → assigns `40002`! | `203.0.113.5:40002` | `93.184.216.34:443` |
| **Inbound reply** | Matches `dst port 40002` → restores Laptop B! | `93.184.216.34:443` | `192.168.1.11:50001` |

*(Router also recomputes **IPv4 header checksum** AND **TCP/UDP checksum** because addresses and ports changed!)*

### 4.3 NAT Architectural Trade-Offs & Traversal

- **Benefits:** Conserves public IPv4 space; lets organizations swap ISPs without renumbering internal LANs; hides internal topology incidentally (not a substitute for a real firewall!).

- **Critiques (End-to-End Violations):**
  - Breaks **stateless Layer-3 routing** and **fate sharing** (NAT reboot drops all active TCP connections!).
  - Violates strict layering by rewriting **Layer-4 ports**.
  - Breaks apps embedding IPs inside payload (e.g., FTP, SIP) — needs ALGs.
  - Blocks unsolicited **inbound** connections (hosting servers, P2P, VoIP).

- **Traversal fixes:** Static **Port Forwarding** (DNAT), **UPnP**, **STUN** (discover external mapping), **TURN** (relay fallback), and **ICE**.

---

## 5. Common Mistakes and Misconceptions

- **Mistake 1: Thinking a host sends an ARP Request for a remote server's IP across the Internet.**
  - *Fix:* Hosts ARP **only** for on-link destinations — for remote IPs, they ARP for their **Default Gateway's** MAC.

- **Mistake 2: Mixing up ARP's cast modes.**
  - *Fix:* Request = **broadcast**; Reply = **unicast**.

- **Mistake 3: Thinking `DHCPREQUEST` is unicast during initial DORA.**
  - *Fix:* Initial `DHCPREQUEST` is **broadcast** so rejected DHCP servers withdraw their offers. Only the `T1` lease renewal (`0.5T`) is unicast!

- **Mistake 4: Thinking NAT only rewrites Layer-3 IP headers.**
  - *Fix:* **NAPT/PAT** rewrites **both** Layer-3 IP addresses and Layer-4 port numbers (plus both checksums).

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] ARP: `EtherType 0x0806`, 28 B, Request = **broadcast**, Reply = **unicast**; Gratuitous & Proxy ARP; spoofing risk
- [ ] DHCP: UDP `67` (srv) / `68` (cli); **DORA** (`DISCOVER → OFFER → REQUEST → ACK`); `T1 = 0.5T` (unicast), `T2 = 0.875T` (broadcast); relay agent
- [ ] ICMP (`Protocol = 1`): Type `8/0` Echo Req/Reply (`ping`), Type `3` Dest Unreach (`Code 4` = DF fragmentation), Type `11` Time Exceeded (`Code 0` = TTL 0 for `traceroute`), Type `5` Redirect
- [ ] Never ICMP error for: ICMP error, non-first fragment, multicast/broadcast, special addrs
- [ ] NAPT/PAT: maps `(private IP, port) <-> (public IP, port)`; violates E2E & fate sharing; port forwarding / STUN / TURN

### Likely Exam Questions & Short Answers

1. **Why is `DHCPREQUEST` broadcast in Step 3 of DORA instead of unicast?**
   To inform *all* DHCP servers that offered an address which single offer the client accepted, so unselected servers immediately reclaim their reserved IPs.

2. **Explain how `traceroute` discovers every router IP along a path.**
   It sends probes with `TTL = 1, 2, 3` incrementing by 1. Each router whose decrement hits `0` discards the probe and returns `ICMP Time Exceeded (Type 11, Code 0)`, exposing its IP address and RTT.

3. **How does NAPT allow two LAN hosts using the same source port `50001` to talk to the same web server simultaneously?**
   The NAT router maps them to *distinct* external source ports (e.g., `40001` vs `40002`) on its public IP and stores both mappings in its translation table to demultiplex incoming replies accurately.

4. **List three situations in which ICMP must NOT send an error message.**
   (1) In response to another ICMP error message; (2) for any fragment with `Offset > 0`; (3) for datagrams addressed to broadcast or multicast destinations.

5. **What is the difference between Gratuitous ARP and Proxy ARP?**
   *Gratuitous ARP* broadcasts a query for a host's *own* IP to detect IP conflicts and refresh neighbor caches. *Proxy ARP* lets a router reply with its own MAC for an IP residing on a different network.
