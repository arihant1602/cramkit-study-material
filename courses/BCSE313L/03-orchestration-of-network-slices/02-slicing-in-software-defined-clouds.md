---
title: "Network Slicing in Software-Defined Clouds"
summary: "Network-aware VM management, VM migration planning and VNF management, with the classification of objectives and techniques."
---

# Network Slicing in Software-Defined Clouds

## The idea in plain language

A **Software-Defined Cloud (SDC)** extends virtualisation to everything: compute, storage **and network** are all controlled by software. To give applications good slices inside data centres, we must decide **where VMs go**, **when and how to move them**, and **how to chain network functions**.

## Taxonomy of network-aware VM and VNF management

| Dimension | Categories |
|---|---|
| **Objective** | Minimise cost, save energy, minimise communication cost, minimise interference, guarantee bandwidth, satisfy SLA |
| **Approach** | VM or VNF migration, placement, flow scheduling (traffic engineering), service function chaining |
| **Technique** | Heuristic, integer linear programming, framework design, meta-heuristic |
| **Evaluation** | Simulation, prototype, analytical modelling |

## Three perspectives

### 1. Network-aware VM management

Put VMs that talk a lot close together, and switch off unused links and switches. Examples from the literature: live migration using time-based network information to lower network cost; placement that reduces hop count and network power; using SDN to detect congested links and migrate VMs away; joint placement and routing as an ILP; VMPlanner, which groups VMs with heavy mutual traffic.

### 2. VM migration planning

When many VMs must move, the **order** matters. Plans minimise total migration time using remaining bandwidth after each step, keep bandwidth guarantees during migration, or limit interference between co-located VMs.

### 3. VNF management

Instantiate, place and migrate VNFs and chains. Examples: VNF-P handles bursts with an ILP; Cloud4NFV offers Network Function as a Service; multi-objective genetic algorithms place VNFs for several stakeholders; VNF migration shortens service chains; T-NOVA builds a marketplace for VNFs.

## Worked example 1: placement and network traffic

Four VMs, two per host. Traffic in Mbps: A-B 200, C-D 150, A-C 10, B-D 10. Traffic between VMs on the **same** host does not use the network.

| Placement | Pairs split across hosts | Network load |
|---|---|---|
| (A,B) and (C,D) | A-C, B-D | 20 Mbps |
| (A,C) and (B,D) | A-B, C-D | 350 Mbps |

The first placement cuts network load by more than 17 times.

## Worked example 2: migration order

VM1 (8 GB) and VM2 (2 GB) must move over a 10 Gbps link, one at a time, assuming no dirtied pages.

- Time for VM1: $8 \times 8 / 10 = 6.4$ s. VM2: $1.6$ s.
- VM1 first: VM1 finishes at 6.4 s, VM2 at 8.0 s. Sum 14.4 s.
- VM2 first: VM2 at 1.6 s, VM1 at 8.0 s. Sum 9.6 s.

The total span is the same, but moving the small one first lowers average completion time and relieves a host earlier. Real live migration takes longer because memory changes while it is copied.

## Service function chaining

```mermaid
flowchart LR
    U["User traffic"] --> FW["Firewall VNF"] --> IDS["Intrusion detector VNF"] --> LB["Load balancer VNF"] --> S["Servers"]
```

Placing consecutive VNFs on the same or neighbouring hosts reduces hops and helps meet the SLA.

## Open issues

Optimising **host and network cost together** (optimising one can hurt the other), complexity of optimal methods, and QoS-aware VNF placement and migration.

## How SDN helps each perspective

| Perspective | What the controller provides |
|---|---|
| VM placement | A map of link loads, so that chatty VMs are placed where bandwidth is free |
| VM migration | Spare capacity estimates, a reserved path for copying memory, and instant rerouting afterwards |
| VNF management | Rules that steer each flow through its chain in the correct order |

## Worked example 3: consolidation and power

Three hosts each run at 25% CPU. A host draws 100 W idle and 200 W fully loaded, linearly.

- Spread out: each draws $100 + 100 \times 0.25 = 125$ W, total 375 W.
- Consolidated on one host at 75% with the other two off: $100 + 75 = 175$ W.

The saving is 200 W, about 53%. The price: more contention between VMs, traffic concentrated on one link and less headroom for bursts, so the SLA must be checked before consolidating.

## Common mistakes

- Ignoring migration cost when proposing frequent migration.
- Consolidating so tightly that SLAs are broken by interference.
- Treating VM placement and routing as unrelated problems.

## Exam notes

**Memorise**

- [ ] SDC meaning
- [ ] Three perspectives: VM management, migration planning, VNF management
- [ ] Objectives and techniques in the taxonomy

**Likely questions**

1. **What is a software-defined cloud?**
   A cloud in which compute, storage and network resources are all virtualised and software controlled.
2. **Why is VM placement network-aware?**
   To cut communication cost and congestion between cooperating VMs.
3. **What is service function chaining?**
   Passing a flow through VNFs in a required order.
