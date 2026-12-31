---
title: "Metrics and Further Quality Attributes"
summary: "Performance, resource usage, energy, cost, and the harder-to-measure reliability, security and privacy attributes."
---

# Metrics and Further Quality Attributes

## The idea in plain language

A **metric** is something you optimise or constrain. Some are easy to measure (time, joules, money). Others (trust, privacy) are harder but still matter. The same metric may be an **objective** in one problem and a **constraint** in another.

## Quantifiable metrics

### Performance
Execution time, latency, throughput. A task often spans several resources; some steps are parallel and some sequential, so total time follows the **critical path**.

### Resource usage
CPU, memory, storage, network bandwidth. It is checked **per node and per link**, unlike performance which is end to end. CPU can be overbooked (the app just runs slower); memory is a harder limit.

### Energy consumption
All resources and links consume energy, even idle. On end devices it is battery life; in the cloud it is a major cost; overall it has environmental impact. A faster machine can use **less energy** even with higher power.

### Financial cost
Fixed or usage-based charges for cloud, edge and network, plus energy.

## Further quality attributes

| Attribute | How it can enter an optimisation |
|---|---|
| **Reliability** | Maximise the number of resources performing the same critical computation |
| **Trust and security** | Prefer resources with high trust or reputation scores |
| **Privacy and isolation** | Minimise the number of tenants sharing a resource |
| **Security of communication** | Put a user's related tasks together to cut network exposure |

These usually **conflict** with cost and performance, which is exactly why they should be included explicitly.

## Worked example 1: critical path

A device captures a frame (5 ms), then in parallel runs a local check (30 ms) and offloads detection: upload 20 ms, compute 25 ms, download 5 ms. Finally it merges results (4 ms).

$$T = 5 + \max(30,\; 20 + 25 + 5) + 4 = 59 \text{ ms}$$

Speeding up the local check does nothing; the offload branch is critical.

## Worked example 2: faster machine, less energy

A task needs $10^{10}$ cycles.

| Machine | Speed | Power | Time | Energy |
|---|---|---|---|---|
| Slow | 1 GHz | 5 W | 10 s | 50 J |
| Fast | 4 GHz | 12 W | 2.5 s | 30 J |

## Worked example 3: replication

Each node returns a correct result in time with probability 0.9, independently. Probability that at least one of $n$ succeeds is $1 - 0.1^n$: 0.9, 0.99, 0.999 for $n = 1, 2, 3$. Cost grows linearly, gain shrinks each time.

## Trade-off between attributes and metrics

For a video surveillance system name pairs such as: reliability against cost, privacy against latency, accuracy against bandwidth, security against energy, availability against resource use.

## What happens if the fog layer is removed?

With only cloud and devices: latency rises and varies, bandwidth use jumps because raw video goes up, the system stops if the WAN fails, privacy exposure rises, and devices must do more or wait longer. Device energy may rise because of longer-range transmission.

## Writing a trade-off answer

For each pair, say what improves, what worsens and how the system can set the balance.

| Attribute | Metric it trades against | Control knob |
|---|---|---|
| Reliability | Cost and energy | Number of replicas |
| Privacy | Latency and accuracy | How much processing stays local |
| Security | Latency and device energy | Strength and frequency of protection |
| Accuracy | Bandwidth and compute | Video resolution, model size |
| Availability | Resource usage | Spare capacity |

**Example:** lowering camera video from 4 Mbps to 1 Mbps saves 75% of bandwidth and, with 20 cameras, frees $20 \times 3 = 60$ Mbps, but small faces or number plates may no longer be recognisable. A sensible design keeps low resolution normally and raises it when an event is detected.

## Common mistakes

- Adding up parallel times instead of taking the maximum.
- Treating reliability as free.
- Listing quality attributes with no way to measure them.

## Exam notes

**Memorise**

- [ ] Performance, resource usage, energy, cost
- [ ] Reliability, security, privacy and how each becomes an objective
- [ ] Critical path rule

**Likely questions**

1. **Which metric is checked per node?**
   Resource usage.
2. **How can privacy be optimised?**
   Limit co-location with other tenants.
3. **Name five quantitative metrics.**
   Latency, throughput, bandwidth use, energy, cost.
