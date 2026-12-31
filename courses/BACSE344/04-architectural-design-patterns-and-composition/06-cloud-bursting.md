---
title: "Cloud Bursting Architecture"
summary: "Overflowing from on-premise resources into a public cloud at peak load."
---

# Cloud Bursting Architecture

## The idea in plain language

Run on your own machines normally. When demand overflows, spill the extra into a rented cloud, and come back when it subsides.

## Definition

The cloud bursting architecture establishes a form of dynamic scaling that **scales or "bursts out" on-premise IT resources into a cloud** whenever predefined capacity thresholds are reached. The corresponding cloud-based resources are redundantly pre-deployed but stay **inactive** until bursting occurs. When no longer needed, they are released and the architecture **"bursts in"** back to on-premise.

It is a form of **hybrid cloud**.

## Core mechanisms

- **Automated scaling listener**: decides when to redirect requests to the cloud.
- **Resource replication**: keeps on-premise and cloud resources synchronised (state and data).

Also: cloud usage monitor, pay-per-use monitor, load balancer, VPN or dedicated link.

```mermaid
flowchart LR
    U["Users"] --> L["Scaling listener (on-premise)"]
    L -->|"normal load"| P["On-premise servers"]
    L -->|"overflow"| C["Cloud instances"]
    P <-->|"replication"| C
```

## Design concerns

- Data must be present in the cloud or reachable with low enough delay.
- Sensitive data may be restricted from leaving.
- The same images and configuration must run in both places.
- Data transfer is charged.

## Worked example: cost of a burst day

On-premise capacity is 1000 rps and bursting starts above 80% (800 rps). Each cloud instance handles 200 rps and is run at 80% (160 rps), costing Rs 20 per hour.

| Hour block (1 h each) | Demand | Overflow | Instances $\lceil x/160 \rceil$ |
|---|---|---|---|
| 1 | 600 | 0 | 0 |
| 2 | 900 | 100 | 1 |
| 3 | 1500 | 700 | 5 |
| 4 | 2200 | 1400 | 9 |
| 5 | 1000 | 200 | 2 |

Instance-hours $= 0+1+5+9+2 = 17$, so the day's burst costs $17 \times 20 = 340$ rupees, plus data transfer. Handling the same peak in-house would need $2200/0.8 = 2750$ rps of capacity, which is 2.75 times what is owned, sitting mostly idle.

## Bursting steps

1. Normal traffic is served on-premise; cloud copies exist but are inactive.
2. The listener sees the threshold crossed.
3. Cloud instances are started and checked for health.
4. New requests above the threshold are redirected to the cloud.
5. When load falls, the listener stops sending requests, waits for running ones to finish and releases the instances (burst in).

## Worked example 2: data must be there

The application needs a 500 GB product catalogue in the cloud. Copying it when a spike begins over a 1 Gbps link takes $500 \times 8 / 1 = 4000$ s, over an hour, far too late. So the data is replicated continuously: if 2 GB changes per hour, that needs only about 4.4 Mbps.

## Benefits and risks

Benefits: no hardware bought for rare peaks, and sensitive steady work stays in-house. Risks: a hybrid network to maintain, cloud images drifting out of date and untested bursting failing on the day it is needed. Test it regularly.

## Common mistakes

- Assuming cloud resources start instantly with current data.
- Calling any use of public cloud "bursting". It is overflow from on-premise on a threshold.

## Exam notes

**Memorise**

- [ ] Burst out and burst in; scaling listener and replication
- [ ] Hybrid model

**Likely questions**

1. **Which two mechanisms are essential?**
   Automated scaling listener and resource replication.
2. **Which workload suits bursting?**
   A steady base with short, occasional peaks.
