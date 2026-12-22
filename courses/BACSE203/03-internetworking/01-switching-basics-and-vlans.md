---
title: "Switching Basics and VLANs"
summary: "Covers circuit vs datagram vs virtual-circuit switching with a VCI swapping trace, self-learning Ethernet switches and Spanning Tree Protocol (STP), source routing, switch fabrics, and IEEE 802.1Q VLANs, trunking, and inter-VLAN routing."
---

# Switching Basics and VLANs

Direct links connect only nearby machines. **Switching** joins links into large, multi-hop fabrics across switches and routers, while **VLANs** slice one physical switch fabric into isolated logical broadcast domains without buying separate hardware.

---

## 1. Three Switching Paradigms

- **Circuit Switching (Layer 1):**
  - Reserves a dedicated physical or FDM/TDM channel end-to-end **before** data flows.
  - Three phases: **Setup → Data Transfer → Teardown**.
  - Fixed delay, zero per-packet header; wastes capacity during silent pauses (classic telephone network).

- **Datagram Packet Switching (Layer 3):**
  - **Connectionless** — no setup, no teardown, no per-flow switch state.
  - Every packet carries the full **global destination address** and is routed independently.
  - Packets may follow different paths and arrive out of order (IP / the Internet).

- **Virtual-Circuit (VC) Switching (Layer 2 / 2.5):**
  - Hybrid combining a **3-phase fixed path** with **on-demand packet multiplexing** (ATM, Frame Relay, MPLS).
  - Uses global addresses *only* during setup; data frames carry a tiny local **VCI (Virtual Circuit Identifier)** that changes at **every hop**!

### Three-Way Comparison Table (3 Links, 2 Switches, 1 Packet)

| Parameter | Circuit Switching | Datagram Switching | Virtual-Circuit Switching |
| --- | --- | --- | --- |
| **Primary OSI layer** | Layer 1 (Physical) | Layer 3 (Network) | Layer 2 (Data Link) |
| **Connection setup?** | Yes (dedicated reserve) | **No** | Yes (VC table setup) |
| **Resource allocation** | Reserved fixed | On-demand (stat. mux) | Reserved or on-demand |
| **Header address** | None during transfer | Full global dst IP | Small local **VCI** |
| **Path & ordering** | Fixed; in-order | Dynamic; may reorder | Fixed; **in-order** |
| **Switch failure impact** | Kills circuit immediately | Reroutes dynamically | Kills VC (must rebuild) |
| **1-packet total delay** | $T_{\text{setup}} + 3T + 3\tau + T_{\text{tear}}$ | $3T + 3\tau + W_1 + W_2$ | $T_{\text{setup}} + 3T + 3\tau + T_{\text{tear}}$ |

*(Where $T = L/R$ is transmission delay, $\tau = d/s$ is propagation delay, and $W_i$ is queuing delay at switch $i$.)*

---

## 2. Virtual-Circuit (VC) Switching & VCI Swapping Trace

**Why swap VCIs at every hop?** Because VCIs have **link-local scope** only — keeping the field tiny (e.g., 16–20 bits) without needing global coordination!

### 2.1 Setup, Transfer, and Teardown Trace (`A -> SW1 -> SW2 -> B`)

```mermaid
flowchart LR
    A["Host A"] -->|"VCI 14"| SW1["Switch 1"]
    SW1 -->|"VCI 22"| SW2["Switch 2"]
    SW2 -->|"VCI 77"| B["Host B"]
```

- **Step 1 — Setup Request (Forward `A -> B`):**
  - Carries global addresses `(A, B)`.
  - `SW1` receives on port `1`, picks unused incoming `VCI = 14`, chooses outgoing port `3`, leaves `Out VCI` **blank**.
  - `SW2` receives on port `1`, picks unused incoming `VCI = 22`, chooses outgoing port `2`, leaves `Out VCI` **blank**.
  - `Host B` picks incoming `VCI = 77` for frames from `A`.

- **Step 2 — Setup Acknowledgment (Backward `B -> A`):**
  - `B` replies to `SW2` with `77` $\implies$ `SW2` fills `Out VCI = 77`.
  - `SW2` replies to `SW1` with `22` $\implies$ `SW1` fills `Out VCI = 22`.
  - `SW1` replies to `A` with `14` $\implies$ `A` stamps outgoing frames with **`VCI = 14`**.

- **Step 3 — Data Transfer (Completed Switching Tables):**

| Switch | In Port | In VCI | Out Port | Out VCI | Action on Frame |
| --- | --- | --- | --- | --- | --- |
| **SW1** | `1` | `14` | `3` | `22` | Rewrite `14 -> 22`, send port `3` |
| **SW2** | `1` | `22` | `2` | `77` | Rewrite `22 -> 77`, send port `2` |

- **Step 4 — Teardown:** Source sends a teardown request; destination confirms; both switches delete their table rows.

---

## 3. Source Routing (Brief Alternative)

- **Idea:** Instead of switches maintaining lookup tables, the **sender embeds the entire ordered list of output ports** directly inside the packet header.
- **At each hop:** The switch reads the *top* port entry, strips/rotates it, and forwards the packet out that port.
- **Trade-off:** Ultra-simple switches with zero table lookups, but variable header length and the sender must know the full network topology upfront.

---

## 4. Ethernet Switches, Self-Learning, and STP

### 4.1 Self-Learning MAC Table (Backward Learning)

A Layer-2 switch starts with an **empty MAC forwarding table** and learns dynamically from **Source MAC** addresses:

- **1. Learn:** On receiving a frame on port `P` from `Src MAC`, record `(Src MAC -> P)` with an aging timer (typically 300 s).
- **2. Forward decision (lookup `Dst MAC`):**
  - **Unknown unicast** (not in table) $\rightarrow$ **Flood** out *all* ports except `P`.
  - **Broadcast / Multicast** $\rightarrow$ **Flood** out *all* ports except `P` (within the VLAN).
  - **Known unicast on port `P`** (same segment) $\rightarrow$ **Filter (drop)**.
  - **Known unicast on port `Q != P`** $\rightarrow$ **Forward** *solely* out port `Q`!

### 4.2 Spanning Tree Protocol (STP — IEEE 802.1D)

Redundant Layer-2 links improve reliability **but create catastrophic loops**: a single ARP broadcast circulates endlessly (**broadcast storm**), thrashing MAC tables and crashing every switch!

**STP** automatically disables redundant links to form a **loop-free tree**, re-enabling them if an active link fails:

- **Step 1 — Elect Root Bridge:**
  - Switches exchange **BPDUs** carrying their **Bridge ID** = `(Priority [default 32768], MAC address)`.
  - **Lowest Bridge ID wins** (lowest priority first; lowest MAC breaks ties).

- **Step 2 — Pick Root Port (1 per non-root switch):**
  - Port offering the **lowest cumulative path cost** back to the Root Bridge (tie-breakers: lowest sender Bridge ID → lowest sender Port ID).

- **Step 3 — Pick Designated Port (1 per LAN segment):**
  - Port on each link closest to the Root Bridge forwards traffic onto that segment.

- **Step 4 — Block Remaining Ports:**
  - Any port that is neither Root nor Designated moves to **Blocking** state, breaking all loops!

### Worked STP Loop-Breaking Example

Three switches connected in a triangle (all link costs = `4` for 1 Gbps):
- `SW-A`: Priority `32768`, MAC `00:00:00:00:00:01` (**lowest ID → Root Bridge!**).
- `SW-B`: Priority `32768`, MAC `00:00:00:00:00:02`.
- `SW-C`: Priority `32768`, MAC `00:00:00:00:00:03`.

- **Root Bridge:** **`SW-A`** (all of `SW-A`'s ports become **Designated [Forwarding]**).
- **Root Ports:**
  - `SW-B` picks port to `SW-A` (cost `4` vs `8` via C).
  - `SW-C` picks port to `SW-A` (cost `4` vs `8` via B).
- **Segment `SW-B — SW-C`:**
  - Both `SW-B` and `SW-C` have root cost `4`. Tie-breaker = lowest Bridge ID $\implies$ **`SW-B` wins!**
  - `SW-B`'s port to `SW-C` = **Designated (Forwarding)**.
  - **`SW-C`'s port to `SW-B` = BLOCKED!** (Triangle loop cleanly broken!)

*(Note: Classic STP states transition `Blocking → Listening → Learning → Forwarding` over `30–50 s`; **RSTP [802.1w]** cuts recovery to `< 1 s`.)*

---

## 5. Switch Fabrics (Internal Architecture)

Inside a high-speed switch/router, packets move from input ports to output ports through one of three fabric designs:

| Fabric Type | How It Transfers Packets | Throughput Limit |
| --- | --- | --- |
| **Switching via Memory** | CPU copies packet from input buffer into RAM, then to output | Capped by **RAM bandwidth** (2 bus crossings per pkt) |
| **Switching via Shared Bus** | Input transfers packet straight across a single shared bus | Capped by **bus speed** (1 packet at a time across fabric) |
| **Switching via Crossbar** | $N \times N$ grid of electronic crosspoints | **Multiple simultaneous transfers** on non-conflicting ports! |

*(**Head-of-Line (HOL) Blocking** occurs on input-queued switches when a packet at the front of input queue `A` waits for busy output `X`, blocking a packet behind it heading to idle output `Y`!)*

---

## 6. Virtual Local Area Networks (VLANs — IEEE 802.1Q)

### 6.1 Plain Intuition: Collision vs. Broadcast Domains

- **Hub (L1):** 1 collision domain, 1 broadcast domain.
- **Switch without VLANs (L2):** $N$ collision domains (1 per port), **still 1 broadcast domain** (all ports receive broadcasts).
- **Switch WITH VLANs (L2):** Splits **one physical switch** (or many linked switches) into **multiple isolated broadcast domains** — e.g., `CSE` (VLAN 10) and `ECE` (VLAN 20) cannot see each other's broadcasts even on the same box!
- **Router (L3):** Splits **both** collision and broadcast domains.

### 6.2 VLAN Membership Methods

- **Port-based (Static):** Admin assigns switch ports directly to a VLAN (most common; e.g., `Fa0/1-2 -> VLAN 10`).
- **MAC-based (Dynamic):** Central server maps source MAC to VLAN (follows user across ports).
- **Protocol / Subnet-based:** Assigns frames based on EtherType or IP subnet.

### 6.3 IEEE 802.1Q Frame Tagging & Trunking

A **trunk link** carries frames for *multiple* VLANs across a single cable between switches (or switch to router) by inserting a **4-byte (32-bit) 802.1Q header** between `Src MAC` and `Len/Type` (raising max Ethernet frame from `1,518 B` to **`1,522 B`**):

```text
+---------+---------+--------------------+----------+----------+---------+
| Dst MAC | Src MAC |   802.1Q Tag (4B)  | Len/Type | Payload  |   FCS   |
+---------+---------+--------------------+----------+----------+---------+
                    | TPID |PCP|DEI| VID |
                    | 16b  |3b |1b | 12b |
                    |0x8100|
```

- **TPID (16 bits):** Always **`0x8100`** (identifies 802.1Q tagged frame).
- **PCP (3 bits):** IEEE 802.1p QoS priority (`0`–`7`).
- **DEI (1 bit):** Drop Eligible Indicator (marks lower-priority frames droppable under congestion).
- **VID (12 bits):** VLAN ID ($2^{12} = 4{,}096$; `0` and `4095` reserved $\implies$ **`4,094` usable VLANs**; default native = VLAN `1`).

- **Access vs. Trunk Ports:**
  - **Access port:** Connects to an end host (PC/printer). Belongs to **1 VLAN**; carries **untagged** frames.
  - **Trunk port:** Connects switch-to-switch or switch-to-router. Carries **multiple VLANs** tagged with 802.1Q — *except* the **Native VLAN**, which travels **untagged**!

### 6.4 Inter-VLAN Routing

Because each VLAN is its own Layer-2 broadcast domain and IP subnet, moving packets *between* VLAN 10 and VLAN 20 requires **Layer-3 routing**:

- **Router-on-a-Stick:** One router link connected to a switch trunk port, split into 802.1Q logical sub-interfaces (e.g., `Gig0/0.10` gateway for VLAN 10, `Gig0/0.20` gateway for VLAN 20).
- **Layer-3 Multilayer Switch:** Routes internally at ASIC wire speed via **SVIs** (*Switched Virtual Interfaces*, e.g., `interface vlan 10`).

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Assuming a VCI stays constant from source to destination.**
  - *Fix:* VCIs are **link/switch-local** and are **swapped** at every switch (`14 -> 22 -> 77`).

- **Mistake 2: Thinking a standard Layer-2 switch breaks up broadcast domains.**
  - *Fix:* Only **VLANs** and **routers** break up broadcast domains. Plain switches isolate *collision* domains only.

- **Mistake 3: Forgetting that 802.1Q adds 4 bytes to Ethernet (`1,522 B` max frame) and leaves the Native VLAN untagged.**
  - *Fix:* `1518 + 4 = 1522 B`; usable VIDs are `1–4094` (`0` and `4095` reserved).

- **Mistake 4: Thinking highest Bridge ID wins STP root election.**
  - *Fix:* **Lowest** Bridge ID (`Priority` first, then `MAC`) wins the Root Bridge election!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Circuit (L1, fixed reserve) vs. Datagram (L3, connectionless, global IP) vs. VC (L2, 3-phase, local VCI swap)
- [ ] Self-learning switch: learn from **Src MAC**; forward by **Dst MAC** (flood unknown/bcast, filter same-port)
- [ ] STP (802.1D): **lowest** `(Priority, MAC)` = Root Bridge; 1 Root Port/switch; 1 Designated Port/segment; rest Blocked
- [ ] Switch fabrics: Memory (RAM bottleneck), Bus (1 pkt at a time), Crossbar (parallel paths; HOL blocking on input queues)
- [ ] IEEE 802.1Q tag (4 B): `TPID=0x8100` (16b), `PCP` (3b), `DEI` (1b), `VID` (12b → **4,094 usable VLANs**)
- [ ] Access (untagged, 1 VLAN) vs. Trunk (802.1Q tagged, multi-VLAN; native untagged); inter-VLAN via Router-on-a-Stick or L3 SVI

### Likely Exam Questions & Short Answers

1. **Why do Virtual-Circuit switches swap the VCI at every hop instead of keeping one global VCI?**
   Local VCIs eliminate global coordination across switches, keeping the VCI field small and allowing thousands of independent switches to reuse the same small numbers simultaneously.

2. **How does a self-learning Ethernet switch handle an incoming frame whose destination MAC is not in its table?**
   First it records `(Source MAC, ingress port)` into its table; then it **floods** the frame out every active port *except* the ingress port (within the same VLAN).

3. **Why is Spanning Tree Protocol (STP) necessary when connecting switches redundantly?**
   Physical loops cause broadcast frames to circulate endlessly (**broadcast storms**), saturating links and destabilizing MAC learning tables. STP blocks redundant ports to create a loop-free logical tree.

4. **List the four fields of an IEEE 802.1Q VLAN tag and the usable VLAN ID range.**
   `TPID` (16 bits, `0x8100`), `PCP` (3 bits, QoS priority), `DEI` (1 bit, drop eligibility), and `VID` (12 bits). Excluding reserved `0` and `4095`, usable IDs span **`1–4094`**.

5. **Why can't PC0 in VLAN 10 ping PC2 in VLAN 20 on the same switch without a router?**
   Each VLAN is an isolated Layer-2 broadcast domain mapped to its own Layer-3 subnet; traffic cannot cross VLAN boundaries without a Layer-3 device (Router-on-a-Stick or L3 switch SVI).
