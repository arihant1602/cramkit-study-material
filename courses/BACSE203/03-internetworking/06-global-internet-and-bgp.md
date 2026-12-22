---
title: "Global Internet and BGP"
summary: "Covers hierarchical routing via Autonomous Systems and OSPF Areas (Area 0, ABR, ASBR, stub areas), IGP vs EGP, BGP-4 path-vector mechanics over TCP 179, eBGP vs iBGP, message types, AS-PATH loop prevention, attributes and best-path order, valley-free policy, and BGP hijacking."
---

# Global Internet and BGP

Running OSPF across the entire planet would crash every router — millions of links flooding globally every second, plus competing ISPs **refuse** to reveal their internal topology or accept shortest-path routes that cost them money! The global Internet solves both **scalability** and **commercial policy** via **two-level hierarchical routing**: **IGPs inside ASes**, and **BGP-4 between ASes**.

---

## 1. Hierarchical Routing: Autonomous Systems & OSPF Areas

### 1.1 Three Types of Autonomous Systems (ASes)

- **Stub AS:** Connects to **only 1** other AS (e.g., small college or business); traffic only starts or ends inside it.
- **Multihomed AS:** Connects to **2+ ASes** for redundancy, **refuses to carry transit traffic** between external ASes (e.g., bank, large enterprise).
- **Transit AS:** Connects to 2+ ASes and **carries third-party traffic** for money or peering (Tier-1/Tier-2 ISP backbones).

### 1.2 OSPF Routing Areas (Intra-AS Hierarchy)

Even *inside* one huge ISP AS, flooding one flat LSDB gets expensive — so OSPF splits the AS into **Areas**:

```mermaid
flowchart LR
    subgraph A1["Area 1 (Stub Area)"]
        R1["Internal Router"]
    end
    subgraph A0["Area 0 (Backbone Area)"]
        ABR1["ABR"] --- BB["Backbone Router"] --- ASBR["ASBR"]
    end
    subgraph A2["Area 2"]
        R2["Internal Router"]
    end
    EXT["External AS (via BGP)"]

    R1 --- ABR1
    BB --- ABR2["ABR"] --- R2
    ASBR <-->|"eBGP"| EXT
```

- **Area 0 (Backbone Area):** Mandatory central transit area; **every other area must connect to Area 0** (physically or via a Virtual Link).
- **ABR (Area Border Router):** Sits on boundary between Area 0 and another area; keeps full LSDBs per area and injects **summarized routes** across areas.
- **ASBR (AS Boundary Router):** Connects the OSPF AS to an external routing domain (e.g., BGP or RIP).
- **Stub Area:** Contains only 1 exit point — blocks external route floods and uses a single default route (`0.0.0.0/0`) to save RAM/CPU!

---

## 2. IGP vs. EGP Comparison Table

| Dimension | IGP *(Interior Gateway Protocol)* | EGP *(Exterior Gateway Protocol)* |
| --- | --- | --- |
| **Scope** | **Intra-AS** (inside one organization) | **Inter-AS** (between independent ASes) |
| **Examples** | RIP, **OSPF**, IS-IS, EIGRP | **BGP-4** (the sole global Internet EGP) |
| **Primary goal** | **Performance** (shortest / fastest path) | **Policy & Business Rules** (cost, peering, legality) |
| **Scale** | Tens to hundreds of routers | **~100,000+ ASes; ~950,000+ IPv4 prefixes** |
| **Trust level** | High (single admin owns all routers) | **Low** (competing/untrusted networks) |

---

## 3. BGP-4: Path-Vector Routing (RFC 4271)

**BGP (Border Gateway Protocol)** is a **path-vector** protocol — an evolution of Distance-Vector that replaces bare hop counts with the **entire ordered list of ASNs** (`AS-PATH`) leading to a prefix!

- **Transport:** Persistent **TCP Port `179`** connections (reliable, ordered, incremental updates — sends **only changes**, not full tables every 30 s!).
- **Two session types:**
  - **eBGP (External BGP):** Between border routers in **different** ASes (usually directly connected; prepends own ASN to `AS-PATH`).
  - **iBGP (Internal BGP):** Between routers inside the **same** AS (disseminates externally learned routes; **rule:** iBGP does *not* re-advertise an iBGP-learned route to another iBGP peer — needs full mesh, Route Reflectors, or Confederations to stay loop-free!).

### 3.1 BGP Common Header (19 Bytes) & Four Message Types

- **Header (19 B):** `Marker (16 B, all 1s) | Length (2 B, 19–4096 B) | Type (1 B)`.

| Type | Message | Purpose |
| --- | --- | --- |
| **`1`** | **OPEN** | Negotiates BGP version (`4`), sender ASN, Hold Time, and Router ID |
| **`2`** | **UPDATE** | Announces **new feasible routes** (Attributes + NLRI prefixes) and/or **withdrawn routes** |
| **`3`** | **KEEPALIVE** | 19-byte header-only ping (~every 1/3 Hold Time) confirming peer is alive |
| **`4`** | **NOTIFICATION** | Reports protocol error and immediately closes the TCP session |

### 3.2 AS-PATH Loop Prevention

Suppose `AS3` receives an UPDATE for `198.51.100.0/24` with **`AS-PATH = [AS2, AS3, AS1]`**.
- `AS3` sees **its own ASN (`AS3`) already listed** in `AS-PATH`!
- **`AS3` immediately rejects the route** — mathematically preventing inter-AS routing loops regardless of topology!

---

## 4. Key BGP Path Attributes & Best-Path Selection Order

| Attribute | Category | Meaning |
| --- | --- | --- |
| **`LOCAL_PREF`** | Well-known discretionary | Local AS preference (**higher wins**); controls **outbound** traffic inside the AS |
| **`AS-PATH`** | Well-known mandatory | Ordered list of ASNs traversed (**shorter wins**); prevents loops |
| **`ORIGIN`** | Well-known mandatory | How prefix entered BGP: `IGP < EGP < Incomplete` |
| **`NEXT_HOP`** | Well-known mandatory | IP address of next router to reach the prefix |
| **`MED`** *(Multi-Exit Discriminator)* | Optional non-transitive | Hint to a *neighbor* AS on which entry link to prefer (**lower wins**) |

### BGP Best-Path Selection Order (Top Steps — Highest Priority First!)

- **1.** Highest **Weight** *(Cisco-local only, optional vendor step)*.
- **2.** Highest **`LOCAL_PREF`** (commercial policy: prefer customer > peer > provider!).
- **3.** Locally originated routes first.
- **4.** Shortest **`AS-PATH`** length.
- **5.** Lowest **`ORIGIN`** code (`IGP` < `EGP` < `?`).
- **6.** Lowest **`MED`** (between routes from the same neighbor AS).
- **7.** **eBGP** preferred over **iBGP** (*hot-potato routing* — exit your own AS as soon as possible!).
- **8.** Lowest internal **IGP cost** to `NEXT_HOP`.
- **9.** Lowest **BGP Router ID** (deterministic final tie-breaker).

---

## 5. Policy Routing: Gao–Rexford Valley-Free Model

Economic relationships dictate **both** route export and route preference:

- **Preference order (`LOCAL_PREF`):** **Customer routes > Peer routes > Provider routes** (making money beats free beats paying money!).

- **Valley-Free Export Rules:**
  - From a **Customer:** Advertise to **everyone** (customers, peers, providers — you get paid to carry their traffic!).
  - From a **Peer** or **Provider:** Advertise **only to your own paying Customers** (never leak peer/provider routes to another peer or provider!).

---

## 6. BGP Hijacking Intuition (Why Security Matters)

Because original BGP **blindly trusts** `AS-PATH` advertisements without cryptographic signatures:
- A rogue (or misconfigured) AS can announce a **more specific prefix** (e.g., `/24` inside someone else's `/22`) or forge a fake short `AS-PATH`.
- Because **Longest-Prefix Match** wins globally, Internet routers divert victim traffic to the hijacker!
- **Modern defenses:** **RPKI** (*Resource Public Key Infrastructure*) with **ROV** (*Route Origin Validation*) cryptographically verifies which ASN is authorized to originate each prefix.

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Thinking BGP always picks the shortest `AS-PATH` first.**
  - *Fix:* **`LOCAL_PREF` (business policy)** beats `AS-PATH`! An ISP prefers a 4-hop *customer* route over a 2-hop *paid provider* route.

- **Mistake 2: Thinking BGP uses UDP or runs directly over IP like OSPF.**
  - *Fix:* BGP uses **TCP Port `179`**.

- **Mistake 3: Forgetting the difference between MED and `LOCAL_PREF`.**
  - *Fix:* `LOCAL_PREF` = **higher wins**, stays inside your AS, picks **outbound** exit. `MED` = **lower wins**, sent to neighbor AS, suggests **inbound** entry.

- **Mistake 4: Thinking iBGP routers automatically re-advertise iBGP routes to all other iBGP routers.**
  - *Fix:* They don't (loop prevention) — hence iBGP requires a **full mesh** or **Route Reflectors**.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] AS types: **Stub** (1 link), **Multihomed** (2+, no transit), **Transit** (carries 3rd-party traffic)
- [ ] OSPF areas: **Area 0** (backbone), **ABR** (summarizes between areas), **ASBR** (external AS link), **Stub Area** (default route only)
- [ ] BGP-4: **path-vector**, **TCP 179**, **eBGP** (between ASes) vs **iBGP** (inside AS)
- [ ] 4 BGP messages: `OPEN`, `UPDATE` (announce + withdraw), `KEEPALIVE` (19 B), `NOTIFICATION`
- [ ] Best-path priority: **`LOCAL_PREF` (highest) → `AS-PATH` (shortest) → `ORIGIN` → `MED` (lowest) → eBGP > iBGP → IGP cost → Router ID**
- [ ] Valley-free: prefer Customer > Peer > Provider; export peer/provider routes **only** to customers
- [ ] Hijacking defense: **RPKI / ROV**

### Likely Exam Questions & Short Answers

1. **Why can't the global Internet use OSPF as its single routing protocol?**
   OSPF floods link-state changes globally (unscalable for ~950k+ prefixes), exposes private internal topologies, and optimizes shortest cost rather than commercial peering/transit policies.

2. **How does BGP guarantee loop-free inter-AS paths?**
   Each UPDATE carries the complete `AS-PATH` list of traversed ASNs. If a receiving router sees its own ASN already inside `AS-PATH`, it discards the advertisement immediately.

3. **Distinguish between `LOCAL_PREF` and `MED` in BGP.**
   `LOCAL_PREF` (*higher wins*) is shared internally via iBGP to pick which *outbound* exit the local AS uses. `MED` (*lower wins*) hints to an adjacent neighbor AS which *inbound* link to choose.

4. **Name the four BGP-4 message types and the transport protocol/port BGP uses.**
   `OPEN`, `UPDATE`, `KEEPALIVE`, and `NOTIFICATION`, running over **TCP Port `179`**.

5. **State the Gao–Rexford valley-free export rule for routes learned from a peer or provider.**
   Routes learned from a peer or upstream provider are advertised *only* to paying customers — never to another peer or another provider.
