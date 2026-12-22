---
title: "IP Multicast and DVMRP"
summary: "Covers IPv4 Class D multicast addressing and well-known groups, Ethernet 01:00:5E MAC mapping and the 32-to-1 aliasing trap with worked bit proof, IGMPv1/v2/v3, SPT vs RPT trees, RPF/RPB/RPM, DVMRP flood-prune-graft with a worked tree trace, and PIM/MOSPF comparison."
---

# IP Multicast and DVMRP

Suppose a university live-streams a lecture to 5,000 students. **Unicast** forces the server to send 5,000 identical copies down the campus uplink; **broadcast** wastes bandwidth pushing video to everyone *not* watching. **IP Multicast** sends **one single stream**, and routers duplicate packets *only* where paths split toward interested receivers!

---

## 1. IPv4 Multicast Addresses (`224.0.0.0/4`, Class D)

Identified by leading 4 bits **`1110`**, spanning **`224.0.0.0` to `239.255.255.255`** ($2^{28}$ group IDs). Multicast addresses appear **only as Destination IPs** — never as a Source IP!

| Range | Scope / Block Name | Key Well-Known Examples |
| --- | --- | --- |
| **`224.0.0.0 – 224.0.0.255`** | Local Network Control (`TTL = 1`, never routed) | `224.0.0.1` All Hosts, `224.0.0.2` All Routers, `224.0.0.5` OSPF, `224.0.0.6` OSPF DR, `224.0.0.9` RIPv2 |
| **`224.0.1.0 – 238.255.255.255`** | Global / Internet-wide scoped | Dynamic global streaming / conferencing |
| **`239.0.0.0 – 239.255.255.255`** | Administratively scoped (private org) | Enterprise IPTV / internal clusters |

---

## 2. Mapping IPv4 Multicast → Ethernet MAC (32-to-1 Aliasing!)

Ethernet multicast frames use a reserved 25-bit prefix **`01:00:5E`** followed by a **`0`** bit (`01:00:5E:00:00:00` – `01:00:5E:7F:FF:FF`), leaving **23 bits** for the group ID:

```text
IPv4 Class D (32 bits): [ 1110 ] [ x x x x x ] [ <------- Lower 23 bits -------> ]
                         4 bits   5 IGNORED!            copied directly!
                                                               |
Ethernet MAC (48 bits): [ 01:00:5E  +  0 ]     [ <------- Lower 23 bits -------> ]
                             25 bits                        23 bits
```

- **Why 32-to-1 aliasing occurs:**
  - Class D has `32 - 4 = 28` variable bits, but Ethernet leaves only **`23`** bits!
  - The **5 middle bits** (bits 4–8 from MSB) are **discarded**.
  - Therefore **$2^5 = \mathbf{32}$ different IPv4 multicast addresses map to the EXACT same Ethernet MAC!**
  - *Consequence:* A host NIC filters coarsely by MAC, and the **OS IP layer must inspect the full 32-bit Destination IP** to drop unwanted aliased groups!

### Worked Bit-Mapping & Aliasing Example (Python-Verified)

- **`224.0.0.5` (OSPF All Routers):**
  - Low 23 bits = `00.00.05` $\implies$ **`01:00:5E:00:00:05`**.

- **Three distinct IPs colliding onto ONE MAC:**
  - `224.128.64.32`: `224 = 1110 0000`, `128 = 1000 0000` (keep low 7 bits = `000 0000` = `0x00`) $\implies$ **`01:00:5E:00:40:20`**.
  - `225.0.64.32`: `225 = 1110 0001`, `0 = 0000 0000` (low 7 bits = `0x00`) $\implies$ **`01:00:5E:00:40:20`**.
  - `239.128.64.32`: `239 = 1110 1111`, `128 = 1000 0000` (low 7 bits = `0x00`) $\implies$ **`01:00:5E:00:40:20`**.
  - **All three** (plus 29 more!) produce the identical Ethernet MAC **`01:00:5E:00:40:20`**!

---

## 3. IGMP (Internet Group Management Protocol — IP `Protocol = 2`)

**IGMP** runs **locally** between end hosts and their *attached multicast router* (NOT end-to-end across the Internet!) so the router knows which groups have listeners on each LAN.

| Version | Key Messages & Behavior | Big Improvement |
| --- | --- | --- |
| **IGMPv1** | *Membership Query* (to `224.0.0.1`), *Membership Report* (to group `G`) | Silent leave only (waits for timeout!) |
| **IGMPv2** | Adds explicit **`Leave Group`** (to `224.0.0.2`) + **Group-Specific Query** | Fast leave latency (~1–2 s); querier election |
| **IGMPv3** | Adds **Source-Specific Multicast (SSM)** filters (`INCLUDE` / `EXCLUDE` source `S`) | Lets host pick *which* senders to receive |

- **Report suppression (v1/v2):** To stop 500 LAN hosts from flooding reports simultaneously, each waits a random timer; if one host sends a Report for `G`, everyone else cancels theirs!

---

## 4. Multicast Trees: SPT vs. RPT

| Feature | Source-Based Tree (**SPT**) | Group-Shared Tree (**RPT / CBT**) |
| --- | --- | --- |
| **State notation** | **`(S, G)`** — one tree **per source** per group | **`(*, G)`** — one shared tree **for all sources** |
| **Root of tree** | Originating source `S`'s router | Central **Core / Rendezvous Point (RP)** |
| **Router state memory** | High: $O(|S| \times |G|)$ | **Low:** $O(|G|)$ |
| **Path latency** | **Optimal** (shortest path from `S`) | Sub-optimal (detours via RP!) |
| **Protocols** | **DVMRP**, MOSPF, PIM-DM | PIM-SM (default), CBT |

---

## 5. RPF → RPB → RPM and DVMRP

Multicast builds loop-free delivery trees without flooding duplicates via three progressive ideas:

- **1. RPF (Reverse Path Forwarding):**
  - When a packet from source `S` arrives on interface `I`, accept and forward it **IF AND ONLY IF `I` is the exact interface used to send a unicast packet *back* to `S`** (shortest reverse path!). Otherwise **drop** it immediately.
  - Stops loops effortlessly — **no** per-source global map required!

- **2. RPB (Reverse Path Broadcasting):**
  - Stops *duplicate* copies onto shared LANs by picking **one single Parent Router** (closest to `S`) per downstream subnet.

- **3. RPM (Reverse Path Multicasting) = RPB + Prune + Graft:**
  - Adds **Pruning** (shutting off empty branches) and **Grafting** (re-opening branches immediately on IGMP join).

### DVMRP (Distance Vector Multicast Routing Protocol — Flood-and-Prune)

Builds **source-based `(S, G)` trees** using RIP-style distance-vector tables and **RPM**:

```mermaid
flowchart TB
    S["Source S to Group G"] --> R1["Router R1"]
    R1 --> R2["Router R2 (has Receiver!)"]
    R1 -.->|"1. Flood, then 2. PRUNE"| R3["Router R3 (NO Receivers)"]
    R3 -.->|"Prune"| R4["Leaf R4 (no IGMP)"]
    R3 -.->|"Prune"| R5["Leaf R5 (no IGMP)"]
    R5 -.->|"3. Later IGMP Join: GRAFT!"| R3
```

- **Worked tree trace:**
  - **Phase 1 (Initial Flood):** `S` starts sending to `G`. `R1` forwards via RPF/RPB down to `R2`, `R3`, `R4`, and `R5`.
  - **Phase 2 (Prune):** `R4` and `R5` have **zero IGMP members** for `G` — both send **`PRUNE (S, G)`** up to `R3`. Having *no* interested children left, `R3` recursively sends **`PRUNE (S, G)`** up to `R1`. Now `R1` forwards **only to `R2`**!
  - **Phase 3 (Graft):** Five minutes later, a laptop on `R5` sends an IGMP Report joining `G`. Rather than waiting for the prune timer to expire, `R5` sends **`GRAFT (S, G)`** up to `R3`, which grafts upward to `R1` — **video starts instantly!**

- **Multicast Tunneling:** Wraps multicast packets inside unicast IP (`IP-in-IP`) to cross legacy unicast-only routers.

- **Scalability limit:** Periodically re-floods the whole network whenever prune states expire — **awful** if receivers are sparse across a huge WAN!

---

## 6. Comparison: DVMRP vs. MOSPF vs. PIM-DM vs. PIM-SM

| Protocol | Tree Type | Strategy | Unicast Dependency | Best Suited For |
| --- | --- | --- | --- | --- |
| **DVMRP** | Source-based `(S, G)` | Flood-and-prune (RPM) | Own built-in DV tables | Dense small LANs/campus |
| **PIM-DM** *(Dense Mode)* | Source-based `(S, G)` | Flood-and-prune | Any unicast table | Dense high-receiver nets |
| **MOSPF** | Source-based `(S, G)` | Link-state Dijkstra | OSPF LSDB | Intra-AS OSPF nets |
| **PIM-SM** *(Sparse Mode)* | Shared `(*, G)` → opt. `(S, G)` | **Explicit Join** toward RP | Any unicast table | **Internet / WAN (dominant!)** |

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Assuming every IPv4 multicast IP gets a unique Ethernet MAC.**
  - *Fix:* 5 middle bits are ignored $\implies$ **$2^5 = 32$ IPv4 multicast IPs share each `01:00:5E` MAC**.

- **Mistake 2: Thinking IGMP routes multicast packets between routers across the Internet.**
  - *Fix:* **IGMP** runs strictly between **hosts and their local router**. **DVMRP / PIM** route multicast *between routers*.

- **Mistake 3: Using a multicast IP (`224.x.x.x`) as a packet's *Source* IP.**
  - *Fix:* Multicast addresses are **destination-only** group identifiers.

- **Mistake 4: Confusing the RPF check direction.**
  - *Fix:* RPF checks the route back to the **SOURCE `S`**, *never* toward the destination group `G`!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Class D: `224.0.0.0/4` (`224–239`); `224.0.0.1` all hosts, `224.0.0.2` all routers, `224.0.0.5` OSPF, `224.0.0.9` RIPv2
- [ ] MAC mapping: prefix `01:00:5E` + `0` + **low 23 bits** of IPv4 $\implies$ **32-to-1 aliasing**
- [ ] IGMP (`Protocol = 2`): host-to-router; v2 adds **Leave Group**, v3 adds **SSM source filters**
- [ ] SPT `(S, G)` (shortest path, more state) vs RPT `(*, G)` (shared RP, less state)
- [ ] RPF check = packet arrived on shortest unicast interface back to **source `S`**
- [ ] DVMRP: Flood → **Prune** (empty leaves) → **Graft** (instant re-attach on new IGMP join); `IP-in-IP` tunneling
- [ ] Sparse WANs prefer **PIM-SM** (explicit join, no global flooding!)

### Likely Exam Questions & Short Answers

1. **Map `224.192.1.1` to its Ethernet multicast MAC and explain 32-to-1 aliasing.**
   `192 = 1100 0000` (low 7 bits = `100 0000 = 0x40`) $\implies$ **`01:00:5E:40:01:01`**. Because Class D has 28 variable bits and Ethernet uses only 23, the 5 dropped bits let $2^5 = 32$ IPs share one MAC.

2. **How does the Reverse Path Forwarding (RPF) check stop multicast loops?**
   A router accepts and forwards a packet from source `S` only if it arrived on the exact interface matching the router's shortest unicast route back to `S`; packets arriving on any other interface are dropped.

3. **Distinguish between `Prune` and `Graft` messages in DVMRP.**
   *Prune* flows upstream from leaf routers with no active IGMP receivers to cut off wasted multicast traffic. *Graft* flows upstream immediately when a new host joins via IGMP on a previously pruned branch, restoring delivery without waiting for timer expiry.

4. **Contrast Source-Based Trees (SPT) and Group-Shared Trees (RPT).**
   SPT builds one `(S, G)` tree per source (shortest latency, $O(|S||G|)$ state). RPT builds one `(*, G)` tree per group rooted at a Rendezvous Point (minimal $O(|G|)$ state, slightly longer paths).

5. **Why does PIM-SM scale far better than DVMRP on sparse wide-area networks?**
   DVMRP periodically floods the entire network and prunes unwanted branches, wasting bandwidth when few receivers exist. PIM-SM uses **explicit joins** toward a Rendezvous Point, sending packets *only* to routers that ask for them.
