---
title: "Routing Basics, RIP, and OSPF"
summary: "Covers graph modeling, control vs data plane, Distance-Vector routing and RIP with a full multi-round Bellman-Ford trace and count-to-infinity remedies, Link-State routing and OSPF with a full Dijkstra SPF trace, metrics, comparison table, and Packet Tracer CLI notes."
---

# Routing Basics, RIP, and OSPF

Every router has two separate jobs: the **data plane** (*forwarding* each packet in nanoseconds using its local table) and the **control plane** (*routing* — running distributed algorithms to build that table). Modeling the network as a **weighted graph $G = (V, E)$** turns pathfinding into classic computer science.

---

## 1. Network as a Graph, Control vs. Data Plane, and Metrics

- **Graph model:** Routers = vertices ($V$); links = edges ($E$); link weights = **routing metrics** $c(u, v) \ge 0$.

- **Common routing metrics:**
  - **Hop count** (RIP: every link = `1`).
  - **Bandwidth / Cost** (OSPF: $\text{Cost} = \frac{\text{Reference BW}}{\text{Link BW}}$, e.g., `100 Mbps / Link BW`).
  - **Delay / Latency**, **Load**, **Reliability**, **MTU**, and **Policy** (BGP).

- **Static vs. Dynamic routing:**
  - **Static:** Manually entered (`ip route`); zero overhead, zero automatic failover on fiber cuts.
  - **Dynamic:** Routers exchange control messages to adapt automatically (**RIP**, **OSPF**, **BGP**).

---

## 2. Distance-Vector Routing (Bellman-Ford) & RIP

**Intuition ("rumor-based routing"):** Each router knows *only* the cost to its immediate neighbors, periodically tells neighbors its best distance estimates to *every* destination, and updates its own table using the **Bellman–Ford equation**:

$$D_x(y) = \min_{v \in \text{Neighbors}(x)} \{\, c(x, v) + D_v(y) \,\}$$

### 2.1 Three-Step Update Rule (When $A$ Receives Vector from Neighbor $C$)

- **1.** Add link cost $c(A, C)$ to every distance in $C$'s table.
- **2.** Set `Next-Hop = C` on every received entry.
- **3.** Compare row by row against $A$'s existing table:
  - **Different Next-Hop:** Keep whichever has the **smaller cost** (keep old on tie).
  - **Same Next-Hop ($C$):** **ALWAYS replace** with $C$'s new value — *even if worse or $\infty$!*

### 2.2 Complete Multi-Round DV Convergence Trace (Python-Verified)

Undirected 4-node graph: `A—B (1)`, `A—C (5)`, `B—C (2)`, `B—D (6)`, `C—D (1)`.

*(Cell format: `cost(next_hop)`.)*

| Round | Node `A` `(to A, B, C, D)` | Node `B` `(to A, B, C, D)` | Node `C` `(to A, B, C, D)` | Node `D` `(to A, B, C, D)` |
| --- | --- | --- | --- | --- |
| **0 (Init)** | `0(A), 1(B), 5(C), ∞(-)` | `1(A), 0(B), 2(C), 6(D)` | `5(A), 2(B), 0(C), 1(D)` | `∞(-), 6(B), 1(C), 0(D)` |
| **1** | `0(A), 1(B), 3(B), 6(C)` | `1(A), 0(B), 2(C), 3(C)` | `3(B), 2(B), 0(C), 1(D)` | `6(C), 3(C), 1(C), 0(D)` |
| **2** | `0(A), 1(B), 3(B),` **`4(B)`** | `1(A), 0(B), 2(C), 3(C)` | `3(B), 2(B), 0(C), 1(D)` | **`4(C)`**`, 3(C), 1(C), 0(D)` |
| **3** | *No changes — **CONVERGED!*** | *No changes* | *No changes* | *No changes* |

- **Watch how `A -> D` converged:**
  - Round 0: `∞`. Round 1: `A` learned `C->D = 1` via direct link `A-C (5)` $\implies$ `6(C)`.
  - Round 2: `A` learned `B->D = 3` via `A-B (1)` $\implies$ **`4(B)`** (path `A -> B -> C -> D = 1+2+1 = 4`!).

### 2.3 Count-to-Infinity Problem & Remedies

- **The bug ("bad news travels slowly"):**
  - Suppose `A — B — X` (each link = `1`), so `B -> X` is `1` and `A -> X` is `2 (via B)`.
  - Link **`B — X` fails!** `B` wants to mark `X = ∞`, but `A` advertises *"I can reach X in 2!"*
  - `B` believes `A` and sets `B -> X = 3 (via A)` $\rightarrow$ `A` sets `4` $\rightarrow$ `B` sets `5` $\rightarrow$ bounces upward to **$\infty$**!

- **Remedies:**
  - **Define small infinity:** RIP defines **`∞ = 16`** (limits network diameter to **15 hops** max!).
  - **Split Horizon:** Never advertise a route *back out* the interface you learned it from (`A` omits `X` to `B`).
  - **Split Horizon with Poison Reverse:** Still advertise `X` to `B`, **but set cost = `∞ (16)`**! *(Kills 2-node loops instantly; **cannot** prevent all 3-node loops!)*
  - **Hold-down Timers:** Ignore worse-or-alternate rumors for a brief cooldown after a route fails.
  - **Triggered Updates:** Send updates immediately on failure instead of waiting for the 30 s timer.

### 2.4 RIP (Routing Information Protocol): v1 vs. v2

- **Timers:** Periodic update every **`30 s`**; route invalidation = **`180 s`**; garbage collection = **`120 s`**.
- **Transport:** **UDP Port `520`**.

| Feature | RIPv1 | RIPv2 |
| --- | --- | --- |
| **Addressing** | Classful (no subnet masks!) | **Classless (CIDR/VLSM)** |
| **Update destination** | Broadcast (`255.255.255.255`) | Multicast (**`224.0.0.9`**) |
| **Authentication** | None | Plain-text / MD5 auth |

---

## 3. Link-State Routing (Dijkstra SPF) & OSPF

**Intuition ("map-based routing"):** Instead of trusting neighbors' rumors, *every* router broadcasts a signed list of its own direct links (**LSA / LSP**). Every router builds the **exact same complete map (LSDB)** and independently runs **Dijkstra's Shortest Path First (SPF)** algorithm!

### 3.1 Four Phases of Link-State Routing

- **1. Neighbor discovery & LSP/LSA creation:** Each LSP contains `Router ID`, `attached links + costs`, **`Sequence Number`** (freshness), and **`Age`** (expiration). Generated on link change or slow refresh (e.g., 30–60 min).
- **2. Controlled flooding:** Forward every *newer* LSP out **all interfaces except the arrival interface** (discard old/duplicate sequence numbers).
- **3. Build SPT via Dijkstra's algorithm:** Complexity $O(|V|^2)$ basic, or **$O((|V| + |E|)\log |V|)$** with a binary heap.
- **4. Extract forwarding table:** Store `(Destination, Total Cost, First-Hop)` from the tree.

### 3.2 Complete Dijkstra SPF Step-by-Step Trace (Source `A`, Python-Verified)

Undirected graph: `A–B(2)`, `A–C(5)`, `A–D(1)`, `B–C(3)`, `B–D(2)`, `C–D(3)`, `C–E(1)`, `C–F(5)`, `D–E(1)`, `E–F(2)`.

| Step | Picked (Permanent) | Cost | Permanent Set | Remaining Tentative Set `cost(parent)` |
| --- | --- | --- | --- | --- |
| 1 | **`A`** | `0` | `{A}` | `B: 2(A)`, `C: 5(A)`, `D: 1(A)`, `E: ∞`, `F: ∞` |
| 2 | **`D`** | `1` | `{A, D}` | `B: 2(A)`, `C: 4(D)`, `E: 2(D)`, `F: ∞` |
| 3 | **`B`** | `2` | `{A, D, B}` | `C: 4(D)`, `E: 2(D)`, `F: ∞` |
| 4 | **`E`** | `2` | `{A, D, B, E}` | `C: 3(E)`, `F: 4(E)` |
| 5 | **`C`** | `3` | `{A, D, B, E, C}` | `F: 4(E)` |
| 6 | **`F`** | `4` | `{A, D, B, E, C, F}` | *(empty — DONE!)* |

*(Notice `C` improved TWICE: `5(A)` $\to$ `4(D)` via `A-D-C` $\to$ **`3(E)`** via `A-D-E-C`!)*

- **Resulting Routing Table at `A`:**
  - `A -> B`: cost `2`, path `A -> B`, **next-hop `B`**
  - `A -> D`: cost `1`, path `A -> D`, **next-hop `D`**
  - `A -> E`: cost `2`, path `A -> D -> E`, **next-hop `D`**
  - `A -> C`: cost `3`, path `A -> D -> E -> C`, **next-hop `D`**
  - `A -> F`: cost `4`, path `A -> D -> E -> F`, **next-hop `D`**

### 3.3 OSPF (Open Shortest Path First — IP `Protocol = 89`)

- **Five OSPF packet types:**
  - **Hello** (`10 s` neighbor keepalive), **DBD** (Database Description summary), **LSR** (Link-State Request), **LSU** (Link-State Update carrying LSAs), **LSAck** (reliable acknowledgment).

- **Multicast addresses:** `224.0.0.5` (All OSPF routers), `224.0.0.6` (DR/BDR routers).

- **Four OSPF link types:** Point-to-point, **Transient** (multi-access LAN electing a **DR / Designated Router** to cut $N(N-1)$ announcements to $2(N-1)$!), Stub link, and Virtual link.

- **Hierarchical areas:** Backbone **`Area 0`** connects all other areas via **ABRs** (*Area Border Routers*) — keeping LSDBs small and fast (more in Topic 06!).

---

## 4. Comparison: Distance-Vector (RIP) vs. Link-State (OSPF)

| Dimension | Distance-Vector / RIP | Link-State / OSPF |
| --- | --- | --- |
| **Algorithm** | Bellman–Ford | Dijkstra SPF |
| **What is shared?** | Entire table with **neighbors only** | Own direct links (LSA) **flooded to area** |
| **Metric** | Hop count (max **15**; `16 = ∞`) | Cost (inverse bandwidth / delay) |
| **Transport / Proto** | UDP Port `520` | Directly over IP (`Protocol = 89`) |
| **Convergence** | Slow (periodic 30 s, loops) | **Fast** (event-driven LSA flooding) |
| **Steady-state traffic** | High (full table every 30 s) | Low (10 s tiny Hellos; LSA on change) |
| **CPU & RAM** | Very low | Higher (stores full LSDB + runs SPF) |
| **Loop freedom** | Vulnerable to count-to-infinity | Loop-free once LSDBs converge |
| **Scalability** | Tiny LANs ($\le 15$ hops) | Large enterprises (multi-area) |

---

## 5. Cisco Packet Tracer Implementation & Performance Notes

Key IOS CLI commands matching Lab Experiment 6 and Packet Tracer evaluations:

```text
! --- Static Routing (code 'S' in 'show ip route') ---
R0(config)# ip route 192.168.2.0 255.255.255.0 10.0.0.2

! --- VLANs & 802.1Q Trunk (Switch0 / Switch1) ---
SW0(config)# vlan 10
SW0(config-vlan)# name CSE
SW0(config)# interface range fa0/1 - 2
SW0(config-if-range)# switchport mode access
SW0(config-if-range)# switchport access vlan 10
SW0(config)# interface gigabitEthernet 0/1
SW0(config-if)# switchport mode trunk
SW0(config-if)# switchport trunk allowed vlan 10,20

! --- Dynamic RIPv2 (code 'R') ---
R0(config)# router rip
R0(config-router)# version 2
R0(config-router)# no auto-summary
R0(config-router)# network 192.168.1.0
R0(config-router)# passive-interface g0/0

! --- Dynamic OSPF (code 'O') ---
R0(config)# router ospf 1
R0(config-router)# network 192.168.1.0 0.0.0.255 area 0
R0(config-router)# network 10.0.0.0 0.0.0.3 area 0

! --- Verification commands ---
show ip route | show ip ospf neighbor | show vlan brief | show interfaces trunk
```

- **Observed Packet Tracer metrics:**
  - **Static:** Zero control traffic, **manual** recovery if a WAN link is `shutdown`.
  - **RIP:** Noticeable periodic 30 s broadcasts/multicasts; slow convergence (up to 180 s invalidation timer).
  - **OSPF:** Instantaneous LSA flood + SPF reconvergence within seconds when a link drops; higher RAM/CPU.

---

## 6. Common Mistakes and Misconceptions

- **Mistake 1: Ignoring a *worse* update from the *same* Next-Hop in Distance-Vector.**
  - *Fix:* If `C` is your current next-hop for `X`, **always** accept `C`'s new cost — even if it jumped from `3` to `16`!

- **Mistake 2: Assuming Split Horizon with Poison Reverse cures *all* count-to-infinity loops.**
  - *Fix:* It cures **2-node** loops, NOT 3-node (or larger) loops!

- **Mistake 3: Thinking OSPF runs over TCP or UDP.**
  - *Fix:* OSPF rides **directly inside IP (`Protocol = 89`)** with its own `LSAck` reliability! (RIP uses UDP `520`; BGP uses TCP `179`.)

- **Mistake 4: Using subnet masks instead of wildcard masks in Cisco `network` commands for OSPF.**
  - *Fix:* `/24` wildcard mask = `255.255.255.255 - 255.255.255.0 = 0.0.0.255`!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Bellman–Ford: $D_x(y) = \min_v \{ c(x, v) + D_v(y) \}$; RIP `∞ = 16` (max 15 hops), UDP `520`, 30 s / 180 s / 120 s
- [ ] Count-to-infinity fixes: small infinity, split horizon, poison reverse, hold-down timers, triggered updates
- [ ] RIPv1 (classful, broadcast) vs RIPv2 (CIDR, multicast `224.0.0.9`, auth)
- [ ] OSPF: IP `Protocol 89`, Dijkstra SPF ($O((V+E)\log V)$), `224.0.0.5` (all) / `224.0.0.6` (DR/BDR)
- [ ] 5 OSPF packets: Hello, DBD, LSR, LSU, LSAck; DR reduces multi-access adjacencies from $N(N-1)$ to $2(N-1)$
- [ ] Cisco `show ip route` codes: `C` Connected, `S` Static, `R` RIP, `O` OSPF

### Likely Exam Questions & Short Answers

1. **In Distance-Vector routing, why must a router accept a *higher* cost update if it comes from the *same* Next-Hop?**
   Because that neighbor is the router actually carrying the traffic; if its downstream path worsened or failed, clinging to the old smaller cost creates stale routing loops.

2. **Explain the difference between Split Horizon and Poison Reverse.**
   *Split Horizon* omits routes learned from neighbor `A` when advertising back to `A`. *Poison Reverse* explicitly advertises them back to `A` with metric **`∞`**. Neither prevents all 3-node loops.

3. **Why does OSPF elect a Designated Router (DR) on multi-access Ethernet LANs?**
   Without a DR, $N$ routers on one LAN form $N(N-1)/2$ full adjacencies and flood duplicate LSAs. With a DR, every router peers only with the DR (and BDR), slashing flooding announcements linearly.

4. **Contrast how RIP and OSPF react to a sudden link failure.**
   RIP relies on slow 30 s updates and 180 s timers (risking transient loops/count-to-infinity). OSPF immediately floods an updated LSA across the area and reruns Dijkstra SPF for fast, loop-free convergence.

5. **Write the Cisco IOS wildcard mask for a `/30` point-to-point link (`255.255.255.252`).**
   `255.255.255.255 - 255.255.255.252 =` **`0.0.0.3`**.
