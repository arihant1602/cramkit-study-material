---
title: "IP Internetwork, Service Model, and Forwarding"
summary: "Covers the IPv4 connectionless best-effort service model, the complete 20-to-60-byte IPv4 header format, fragmentation and reassembly with 8-byte offset rules and two worked numericals (including nested fragmentation), routing table flags, and longest-prefix match forwarding."
---

# IP Internetwork, Service Model, and Forwarding

An **internetwork** links heterogeneous physical networks (Ethernet, Wi-Fi, optical fiber, PPP) into a single logical network. The **Internet Protocol (IPv4, RFC 791)** provides universal 32-bit logical addressing and hop-by-hop datagram forwarding across those diverse links.

---

## 1. The IPv4 Service Model

IPv4 deliberately implements the simplest possible service model (keeping core routers ultra-fast and stateless):

- **Connectionless:** Every datagram carries its own full destination IP and is routed independently — packets in one flow can take different paths.

- **Best-Effort (Unreliable):** Makes an honest attempt to deliver, with **zero guarantee** against packet loss, duplication, out-of-order arrival, or variable delay.

- **No error recovery:** Reliability, ordering, and flow control live at Layer 4 (**TCP**), honoring the **end-to-end principle**.

- **Node roles:**
  - **Source host:** Wraps L4 segment in IPv4 header, chooses next hop (or default gateway), fragments if needed.
  - **Intermediate router:** Looks up dst IP, decrements `TTL`, recomputes **header checksum**, fragments if outgoing MTU is too small, wraps in new L2 frame.
  - **Destination host:** Verifies dst IP, **reassembles fragments**, hands payload to L4 using `Protocol` field.

---

## 2. Complete IPv4 Header Format (20–60 Bytes)

```text
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 0
|Version|  IHL  |   DSCP    |ECN|         Total Length          |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 4
|         Identification        |Flags|     Fragment Offset     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 8
|  Time to Live |   Protocol    |        Header Checksum        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 12
|                       Source IP Address                       |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 16
|                    Destination IP Address                     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 20
|                    Options (0 - 40 bytes)                     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+  Byte 20..60
```

| Field | Bits | Byte Offset | Function & Key Limits |
| --- | --- | --- | --- |
| **Version** | `4` | `0` | Always `4` (`0100`) for IPv4 |
| **IHL (HLEN)** | `4` | `0` | Header length in **4-byte (32-bit) words**: min `5` ($\mathbf{20\text{ B}}$), max `15` ($\mathbf{60\text{ B}}$) |
| **DSCP / ECN** *(ex-TOS)* | `6 + 2` | `1` | QoS traffic class (**DSCP**) + Explicit Congestion Notification (**ECN**) |
| **Total Length** | `16` | `2` | **Header + Data** in bytes; max $2^{16}-1 = \mathbf{65{,}535\text{ B}}$ |
| **Identification** | `16` | `4` | Unique packet ID copied into every fragment for reassembly |
| **Flags** | `3` | `6` | Bit 0: `0` (reserved); Bit 1: **DF** (Don't Fragment); Bit 2: **MF** (More Fragments) |
| **Fragment Offset** | `13` | `6` | Byte start position divided by **8** ($\text{Offset} = \text{Byte Pos} / 8$) |
| **Time to Live (TTL)** | `8` | `8` | Hop limit decremented by `1` per router; dropped at `0` (kills loops!) |
| **Protocol** | `8` | `9` | Demux key: `1` ICMP, `2` IGMP, `6` TCP, `17` UDP, `89` OSPF, `132` SCTP |
| **Header Checksum** | `16` | `10` | Ones'-complement checksum of **header only**; recomputed **every hop** (TTL changes!) |
| **Source IP** | `32` | `12` | Originating host IPv4 address |
| **Destination IP** | `32` | `16` | Final destination IPv4 address |
| **Options** | `0–320` | `20` | Record route, timestamp, source routing; padded to 4-byte multiple |

> [!TIP]
> **Remember the 3 Scaling Factors in IPv4 Headers (classic exam trap!):**
> - **IHL** counts in **4-byte** words (`IHL × 4 = header bytes`).
> - **Total Length** counts in **1-byte** units (`header + payload`).
> - **Fragment Offset** counts in **8-byte** blocks (`Offset × 8 = payload byte index`).

---

## 3. IPv4 Fragmentation and Reassembly

When an IPv4 packet exceeds the outgoing link's **MTU** (e.g., `1,500 B` Ethernet, `620 B` link, `296 B` PPP):

- **If `DF = 1` (Don't Fragment):** Router **drops** the packet and returns `ICMP Type 3, Code 4` (*Fragmentation Needed & DF Set*) — enabling **Path MTU Discovery (PMTUD)**.

- **If `DF = 0`:** Router splits the **IP payload** (NOT the header!) into fragments:
  - Maximum payload per non-final fragment must be **rounded DOWN to a multiple of 8**:

$$\text{Max Data per Fragment} = \left\lfloor \frac{\text{MTU} - \text{IP Header}}{8} \right\rfloor \times 8$$

  - Every fragment receives a **copy of the IP header** with updated `Total Length`, `MF`, `Fragment Offset`, and `Header Checksum` (same `Identification`!).
  - **`MF = 1`** on every fragment *except* the very last fragment of the **original** datagram (**`MF = 0`**).
  - **Nested fragmentation:** A fragment can be fragmented *again* later! Crucially, every sub-fragment of a fragment that had `MF = 1` **keeps `MF = 1`** (even the sub-fragment at the tail of that intermediate piece!).

- **Reassembly:** Routers **NEVER reassemble** fragments (fragments can take different routes). **Only the final destination host** reassembles them using `(Src IP, Dst IP, Protocol, Identification)` plus offsets and `MF = 0`. If *any single fragment* is lost, the **entire datagram is discarded** when the reassembly timer expires!

---

### Worked Fragmentation Numerical 1 (Single Stage)

**Problem:** A `4,000 B` IPv4 datagram (`20 B` header + `3,980 B` data, `DF = 0, MF = 0, Offset = 0`) enters an Ethernet link with **`MTU = 1,500 B`**. Compute all fragment fields.

**Solution:**
- Max data per fragment: $\lfloor (1500 - 20) / 8 \rfloor \times 8 = 185 \times 8 = \mathbf{1{,}480\text{ B}}$.

| Fragment | Total Length | Data Size | Original Byte Range | `MF` Bit | Offset ($\text{Start}/8$) |
| --- | --- | --- | --- | --- | --- |
| **Frag 1** | `1,500 B` | `1,480 B` | `0 – 1,479` | **`1`** | $0 / 8 = \mathbf{0}$ |
| **Frag 2** | `1,500 B` | `1,480 B` | `1,480 – 2,959` | **`1`** | $1480 / 8 = \mathbf{185}$ |
| **Frag 3** | `1,040 B` | `1,020 B` | `2,960 – 3,979` | **`0`** | $2960 / 8 = \mathbf{370}$ |

- **Sanity check:** $1480 + 1480 + 1020 = \mathbf{3{,}980\text{ B}}$ (matches original payload!). Notice the last fragment (`1,020 B`) does *not* need to be divisible by 8!

---

### Worked Fragmentation Numerical 2 (Nested / Re-Fragmentation!)

**Problem:** **Frag 1** from Example 1 (`1,480 B` payload, original bytes `0–1,479`, `MF = 1`, `Offset = 0`) subsequently hits a narrower link with **`MTU = 620 B`**. Show the resulting sub-fragments!

**Solution:**
- Max data per sub-fragment: $\lfloor (620 - 20) / 8 \rfloor \times 8 = 75 \times 8 = \mathbf{600\text{ B}}$.

| Sub-Fragment | Total Length | Data Size | Original Byte Range | `MF` Bit | Offset ($\text{Start}/8$) |
| --- | --- | --- | --- | --- | --- |
| **Frag 1.1** | `620 B` | `600 B` | `0 – 599` | **`1`** | $0 / 8 = \mathbf{0}$ |
| **Frag 1.2** | `620 B` | `600 B` | `600 – 1,199` | **`1`** | $600 / 8 = \mathbf{75}$ |
| **Frag 1.3** | `300 B` | `280 B` | `1,200 – 1,479` | **`1`** *(stays 1!)* | $1200 / 8 = \mathbf{150}$ |

> [!WARNING]
> **Classic Exam Trap:** Sub-fragment `1.3` gets **`MF = 1` (NOT `0`!)**, because its parent **Frag 1** already had `MF = 1` (Frag 2 and Frag 3 are still coming later!). Setting `MF = 0` on `1.3` would trick the destination into reassembling prematurely and truncating bytes `1,480–3,979`.

---

## 4. Datagram Forwarding & Longest-Prefix Match (LPM)

### 4.1 Direct vs. Indirect Delivery & Routing Table Fields

- **Direct delivery:** Destination IP shares the same directly connected subnet as one of the router/host interfaces $\rightarrow$ send straight via ARP + L2 frame.
- **Indirect delivery:** Destination sits on a remote network $\rightarrow$ forward to the **Next-Hop Router IP** (never skips directly to the final destination's MAC!).

- **Classic routing-table columns & 5 flags:**
  - Columns: `Mask | Network Prefix | Next-Hop | Interface | Flags | Ref | Use`
  - **`U` (Up):** Route active.
  - **`G` (Gateway):** Indirect delivery via next-hop router (absent = direct).
  - **`H` (Host-specific):** Full `/32` route to one exact host.
  - **`D` (Dynamic redirect):** Added by an ICMP Redirect message.
  - **`M` (Modified redirect):** Modified by an ICMP Redirect message.

### 4.2 Longest-Prefix Match (LPM) Rule

In classless (CIDR) networks, **multiple routing-table prefixes can match the same destination IP** simultaneously! A router **always** chooses the matching entry with the **longest (most specific) prefix length `/n`**.

### Worked Longest-Prefix Match Lookup

Given this router forwarding table:

| Prefix | Next-Hop / Action |
| --- | --- |
| `0.0.0.0/0` | Default GW `R0` |
| `203.0.113.0/24` | Direct `eth0` |
| `203.0.113.128/25` | Router `R1` |
| `203.0.113.192/26` | Router `R2` |
| `203.0.113.200/30` | Router `R3` |

Check 5 incoming destination IPs:

| Destination IP | All Matching Prefixes | Winner (Longest `/n`) | Forwarded To |
| --- | --- | --- | --- |
| `203.0.113.202` | `/0`, `/24`, `/25`, `/26`, `/30` | **`203.0.113.200/30`** | Router `R3` |
| `203.0.113.210` | `/0`, `/24`, `/25`, `/26` | **`203.0.113.192/26`** | Router `R2` |
| `203.0.113.140` | `/0`, `/24`, `/25` | **`203.0.113.128/25`** | Router `R1` |
| `203.0.113.50` | `/0`, `/24` | **`203.0.113.0/24`** | Direct `eth0` |
| `8.8.8.8` | `/0` only | **`0.0.0.0/0`** | Default GW `R0` |

*(Notice `203.0.113.202` matched **five** rows at once — LPM picks `/30` because 30 matching bits is the most specific!)*

---

## 5. Common Mistakes and Misconceptions

- **Mistake 1: Dividing `MTU / 8` without subtracting the 20 B IP header first.**
  - *Fix:* Subtract header first, then floor to a multiple of 8: $\lfloor (\text{MTU} - \text{IHL bytes}) / 8 \rfloor \times 8$.

- **Mistake 2: Assuming IPv4's Header Checksum covers the TCP/UDP payload too.**
  - *Fix:* It protects **only the IPv4 header** (`20–60 B`). That is why routers must recompute it every hop when `TTL` decrements!

- **Mistake 3: Setting `MF = 0` on the last sub-fragment during nested fragmentation.**
  - *Fix:* It inherits `MF = 1` from its parent fragment!

- **Mistake 4: Picking the first matching row in a CIDR routing table instead of the longest prefix.**
  - *Fix:* Always evaluate **all** matching entries (conceptually via TCAM hardware) and choose the largest `/n`.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] IPv4 service model: *connectionless, best-effort, unreliable*
- [ ] Header scaling: `IHL` = 4 B words (`5–15` → `20–60 B`), `Total Length` = 1 B (max `65,535 B`), `Frag Offset` = 8 B units
- [ ] Key `Protocol` values: `1` ICMP, `2` IGMP, `6` TCP, `17` UDP, `89` OSPF, `132` SCTP
- [ ] Max fragment payload: $\lfloor (\text{MTU} - 20)/8 \rfloor \times 8$; routers fragment, **only destination reassembles**
- [ ] Routing flags: `U` Up, `G` Gateway, `H` Host `/32`, `D` added by redirect, `M` modified by redirect
- [ ] Forwarding rule: **Longest-Prefix Match (LPM)**; `0.0.0.0/0` is default route

### Likely Exam Questions & Short Answers

1. **Why must every IPv4 router recompute the Header Checksum at each hop?**
   Because every router decrements the `TTL` field by 1 (and may modify fragmentation/DSCP fields), invalidating the old header checksum.

2. **Explain the roles of `Identification`, `DF`, `MF`, and `Fragment Offset` in IPv4.**
   `Identification` groups fragments belonging to the same original datagram; `DF` forbids fragmentation; `MF = 1` marks non-final fragments; `Fragment Offset` records the fragment's starting payload byte divided by 8.

3. **A 3,000 B IPv4 packet (20 B header) crosses an MTU = 1,000 B link. Find fragment lengths and offsets.**
   Max data $= \lfloor 980/8 \rfloor \times 8 = 976\text{ B}$. Payload $= 2,980\text{ B}$. Fragments: (1) `996 B` total (`976 B` data, `MF=1`, `Offset=0`); (2) `996 B` (`976 B`, `MF=1`, `Offset=122`); (3) `996 B` (`976 B`, `MF=1`, `Offset=244`); (4) `72 B` (`52 B`, `MF=0`, `Offset=366`). *(Verify: $976 \times 3 + 52 = 2,980$; $2928/8 = 366$!)*

4. **Why do routers never reassemble IPv4 fragments?**
   Fragments of one datagram may traverse different paths through the Internet, so an intermediate router may never see all fragments; reassembly also wastes router RAM and CPU. Only the destination host reassembles.

5. **What is Longest-Prefix Match, and when is it used?**
   When multiple CIDR routes match a packet's destination IP (e.g., `/16`, `/24`, `/26`), the router always selects the matching prefix with the largest prefix length `/n` (most specific route).
