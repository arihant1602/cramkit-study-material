---
title: "Network Slicing Management in Edge and Fog"
summary: "How SDN and NFV support slicing near the edge, key research architectures, and open problems."
---

# Network Slicing Management in Edge and Fog

## The idea in plain language

In the cloud, slicing happens inside well-controlled data centres. At the edge it must work across **base stations, gateways and routers** that are small, scattered and constantly changing. Managing slices there means deciding which traffic gets which path and which functions run on which node.

## Definition

**Slice management** is the life cycle of a slice: **prepare** (design a template), **instantiate** (reserve resources, start VNFs, install rules), **operate** (monitor, scale, heal) and **decommission** (release).

```mermaid
stateDiagram-v2
    [*] --> Preparation
    Preparation --> Instantiation
    Instantiation --> Operation
    Operation --> Operation: monitor and scale
    Operation --> Decommissioning
    Decommissioning --> [*]
```

## Research approaches surveyed

| Work | Idea |
|---|---|
| Model-driven, service-centric architecture | Integrates NFV, fog and 5G or MEC using ETSI NFV MANO aligned with the OpenFog reference architecture; piloted with street cabinets in Barcelona |
| SDN-based fog architecture for vehicular networks | Uses the controller's central view to manage resources, migrate and replicate services (streaming, lane-change assistance) |
| SDN-based slicing for multi-domain fog and cloud | Builds overlays with non-overlapping OpenFlow rules, needing far fewer unicast rules than a full mesh |
| FogOS | A fog operating system idea with service and device abstraction, resource management, application management, and edge registration and control |
| Mixed SDN and fog | Gives priority to critical flows while keeping fairness for the rest |

Four challenges identified for a fog operating system: **scalability**, **complex inter-networking** across many radio technologies, **dynamics** in topology and QoS needs, and **diversity and heterogeneity** of resources.

## Gaps and future directions

Research integrating SDN and NFV with fog and edge is still young. Needed: joint management of compute and network, end-to-end orchestration across cloud, fog and radio, slice mobility, isolation and security, and standard interfaces between domains.

## Designing slices for an application

1. List the traffic classes.
2. Give each a latency, bandwidth and reliability target.
3. Choose where its functions run (edge, fog or cloud).
4. Define priority and isolation.
5. Monitor and scale.

**Example: city surveillance**

| Traffic | Slice | Where processed | Rule |
|---|---|---|---|
| Alarm signals | Low latency, high reliability | Edge | Strict priority |
| Live video | High bandwidth | Edge detection, fog recognition of faces and number plates | Guaranteed minimum rate |
| Archive footage | Background | Cloud | Off-peak |
| Software updates | Best effort | Cloud to devices | Rate limited |

```mermaid
flowchart LR
    CAM["IP cameras"] --> E["Edge node: detection"]
    E -->|"alarm slice"| CR["Control room"]
    E -->|"video slice"| F["Fog cloudlet: recognition"]
    F -->|"archive slice"| CL["Cloud storage"]
    CL -->|"update slice"| CAM
```

## Worked example: priority on a shared link

A 20 Mbps link sends packets of 1500 bytes. One packet takes $1500 \times 8 / 20 \times 10^6 = 0.6$ ms. An alarm packet arrives behind 50 queued video packets.

- First-come first-served: waits $50 \times 0.6 = 30$ ms.
- Alarm slice with strict priority: waits at most for the one packet already being sent, 0.6 ms.

Isolation turns a wait that depends on video load into a small fixed bound.

## What the orchestrator watches and does

| Observation | Response |
|---|---|
| Edge node CPU above threshold | Start another VNF instance on a neighbour and redirect part of the flow |
| Latency of the critical slice rising | Raise its priority or choose a shorter path |
| Link failure | Install backup rules and relocate functions |
| Users moving to another cell | Migrate or replicate the slice's functions |
| Demand falling at night | Shrink the slice and power down instances |

This is a closed loop of monitor, decide and act. In a multi-domain case each domain runs its own loop and a higher-level orchestrator stitches the end-to-end slice together, asking each domain for its share of the latency budget. For a 30 ms target one might allot 5 ms to radio access, 10 ms to transport and 15 ms to processing.

## Common mistakes

- Designing slices without saying where each function runs.
- Giving every class highest priority.
- Forgetting that strict priority can starve low classes unless limited.

## Exam notes

**Memorise**

- [ ] Prepare, instantiate, operate, decommission
- [ ] FogOS challenges
- [ ] Design steps

**Likely questions**

1. **Why is slicing harder at the edge than in data centres?**
   Limited, heterogeneous, mobile resources and many administrative domains.
2. **Draw slicing for a surveillance system.**
   As in the diagram: alarm, video, archive and update slices.
3. **What enables central control of fog slices?**
   SDN controllers with NFV orchestration.
