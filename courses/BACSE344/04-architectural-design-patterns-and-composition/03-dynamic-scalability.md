---
title: "Dynamic Scalability Architecture"
summary: "Allocating IT resources from pools automatically when scaling conditions are met."
---

# Dynamic Scalability Architecture

## The idea in plain language

Write the rules once, such as "if busy, add a server", and let the system follow them day and night.

## Definition

The dynamic scalability architecture is a model based on a system of **predefined scaling conditions** that trigger the **dynamic allocation of IT resources from resource pools**. Unnecessary resources are reclaimed without manual interaction.

The **automated scaling listener** holds workload thresholds that dictate when new resources must be added.

## Three types of dynamic scaling

| Type | What happens |
|---|---|
| **Dynamic horizontal scaling** | Instances are scaled out and in. The listener monitors requests and signals resource replication |
| **Dynamic vertical scaling** | One instance is scaled up or down, for example adding virtual CPUs or memory |
| **Dynamic relocation** | The resource is moved to a host with more capacity, for example a database to storage with higher I/O |

## Flow of horizontal scaling

```mermaid
sequenceDiagram
    participant C as Consumers
    participant L as Scaling listener
    participant I as Instance
    participant R as Replication and VIM
    C->>I: Requests (through listener)
    L->>L: Compare with thresholds
    L->>R: Demand exceeds limit
    R->>R: Create another instance from pool
    R-->>L: Ready
    L->>I: Spread load
```

Also involved: the cloud usage monitor and the pay-per-use monitor, so extra resources are billed.

## Worked example 1: horizontal

Each instance handles 500 rps and should run at 70% (350 rps).

| Demand (rps) | Instances $\lceil d/350 \rceil$ |
|---|---|
| 300 | 1 |
| 900 | 3 |
| 1800 | 6 |
| 600 | 2 |

## Worked example 2: relocation

A virtual disk on a tier giving 3000 IOPS serves a database that needs 7000 IOPS at peak. Scaling horizontally would mean partitioning the data. Dynamic relocation moves the volume to a tier rated 10000 IOPS, leaving 30% headroom.

## Design points

- Set minimum and maximum limits.
- Use different thresholds for adding and removing.
- Allow for start-up time: act before saturation.
- Some systems also **predict** from past patterns or scale on a schedule.

## Worked example 3: cost of following demand

With the instance counts in worked example 1, one hour at each level uses $1+3+6+2 = 12$ instance-hours. Keeping 6 instances all the time uses 24. Dynamic scaling halves the bill for these four hours while still meeting the peak.

## Scaling conditions in words

| Condition | Action |
|---|---|
| Average CPU above 70% for 3 periods | Add one instance |
| Average CPU below 30% for 10 periods | Remove one instance |
| Weekdays at 08:45 | Set minimum to 4 |

Scaling out quickly and scaling in slowly is the safer habit.

## Comparing the three types

| Point | Horizontal | Vertical | Relocation |
|---|---|---|---|
| Instances | More | Same | Same, new host |
| Interruption | None | Possible restart | Brief switch |
| Limit | Pool size | Largest size | Best host or tier |

## Where it goes wrong

A scaling loop with no maximum can respond to a denial of service attack by adding servers until the bill is huge. A database behind the web tier may also saturate first, so adding web servers only makes it worse. Scale the real bottleneck.

## Common mistakes

- Treating vertical scaling as always possible without restart.
- Forgetting the listener in an answer.

## Exam notes

**Memorise**

- [ ] Predefined conditions, automatic allocation from pools
- [ ] Horizontal, vertical, relocation

**Likely questions**

1. **What triggers scaling?**
   Thresholds in the automated scaling listener being crossed.
2. **What is dynamic relocation?**
   Moving an IT resource to a host with more capacity.
