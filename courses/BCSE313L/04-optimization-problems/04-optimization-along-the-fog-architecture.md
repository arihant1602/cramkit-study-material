---
title: "Optimization Opportunities along the Fog Architecture"
summary: "Which layers an optimization problem involves, what is being distributed (data, code, tasks), and distributed optimization."
---

# Optimization Opportunities along the Fog Architecture

## The idea in plain language

One way to classify fog optimisation problems is by **which layers take part**. A true fog problem involves **at least two** layers: only cloud is ordinary cloud optimisation, only devices is IoT, mobile or sensor network work.

## The layer combinations

| Layers involved | Typical question | Notes |
|---|---|---|
| **Cloud and edge** | Split workload to minimise total energy subject to capacity and latency | Like a distributed cloud but with far more sites |
| **Edge and end devices** | Which computations should a device offload, and to which edge resource? | Very common; the single-server case is heavily studied; multi-server adds load balancing |
| **All three** | Jointly place work across device, edge and cloud | Rarely studied: large, different technologies, different owners and time scales |

## What is being optimised

| Type | Decision |
|---|---|
| **Data** | Which data are stored and processed where |
| **Code** | Where program code or services are deployed |
| **Task** | How tasks are split among resources |

## Distributed optimisation

Because the system is spread out and autonomous, it may be best to optimise **in a distributed way**: each node decides locally, designed so that local choices add up to good global behaviour.

## The layers and their applications

| Layer | Typical optimisation | Application example |
|---|---|---|
| Device | Sampling rate, local or offload, battery saving | Wearable heart monitor |
| Edge or fog | Task scheduling, caching, load balancing | Video analytics at a camera cluster |
| Cloud | VM consolidation, training, long-term storage | City-wide traffic forecasting |

```mermaid
flowchart LR
    D["Device: offload decision, duty cycle"] --> E["Edge: placement, caching, scheduling"]
    E --> C["Cloud: consolidation, capacity planning"]
```

## Worked example 1: cloud and edge split

A load of 100 requests per second must be served. The edge costs 2 J per request and can take at most 60 per second; the cloud (including transport) costs 3 J per request but has latency 120 ms against 20 ms at the edge. The requirement is average latency at most 70 ms.

Let $x$ be the rate at the edge. Average latency: $(20x + 120(100 - x))/100 \le 70$, so $x \ge 50$. Energy $2x + 3(100-x) = 300 - x$ is lowest at the largest $x = 60$: **240 J per second**, latency 60 ms.

## Worked example 2: caching data

A fog cache holds one of two files. File A (100 MB) gets 30 requests an hour, file B (100 MB) gets 10. A miss fetches from the cloud. Caching A avoids $30 \times 100 = 3000$ MB of cloud traffic an hour; caching B avoids only 1000 MB. Cache A.

## Energy analysis across layers

If a fog system uses too much energy, check:

| Layer | Likely waste | Remedy |
|---|---|---|
| Devices | Sampling and transmitting too often, radio always on | Duty cycling, local filtering, aggregation |
| Fog | Idle nodes powered, poor task distribution, chatter between nodes | Consolidation, energy-aware scheduling, sleep modes |
| Cloud | Raw data processed centrally, over-provisioning | Send summaries, autoscale |
| Network | Large transfers over long paths | Compression, caching |

## Three objectives for a resource-limited site

For crop monitoring on a remote island with unreliable power and a weak link:

1. **Minimise energy**, because power cuts would otherwise stop monitoring.
2. **Minimise alert latency** for irrigation and pest warnings, so action is taken in time.
3. **Maximise availability**, so a node failure does not leave fields unwatched.

A fourth useful one is minimising data sent to the cloud. These conflict: a second fog node raises availability but uses more power. A practical formulation makes alert latency and availability **constraints** and energy the **objective**, using priorities: alerts first, long-term crop analytics only when solar power and link are available.

## Common mistakes

- Calling a pure cloud problem a fog problem.
- Optimising one layer and ignoring the load pushed to another.
- Confusing data, code and task placement.

## Exam notes

**Memorise**

- [ ] Cloud-edge, edge-device, all three
- [ ] Data, code, task
- [ ] Distributed optimisation

**Likely questions**

1. **Why is three-layer optimisation rare?**
   Computational complexity, mixed technical concerns and different stakeholders.
2. **Give one edge-device problem.**
   Computation offloading.
3. **What can cause excess energy in fog?**
   Idle nodes, frequent transmission, unbalanced task allocation.
