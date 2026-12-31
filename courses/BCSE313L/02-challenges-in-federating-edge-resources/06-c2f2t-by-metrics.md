---
title: "C2F2T Literature by Metrics"
summary: "Energy, performance, resource consumption, cost, quality of service and security metrics with formulas."
---

# C2F2T Literature by Metrics

## The idea in plain language

The third view asks what each model **measures**. A metric turns "this design is better" into a number.

## Main metric groups

| Group | Typical measures | Better when |
|---|---|---|
| **Energy consumption** | Joules per task, average power, battery life | Lower |
| **Performance** | Latency, response time, throughput, execution time | Delay lower, throughput higher |
| **Resource consumption** | CPU, memory, storage, bandwidth use | Within limits |
| **Cost** | Capital and operating expense, price per use | Lower |
| **Quality of service and dependability** | Availability, reliability, packet loss, deadline misses | Higher availability, lower loss |
| **Security and privacy** | Trust level, exposure of data, attack resistance | Higher protection |

Energy and performance are the ones modelled most often; security is comparatively neglected.

## Key formulas

**End-to-end latency**

$$T = T_{transmit} + T_{propagate} + T_{queue} + T_{compute}$$

**Energy** is power multiplied by time: $E = P \times t$.

**Linear power model** of a server with utilisation $u$ between 0 and 1:

$$P(u) = P_{idle} + (P_{max} - P_{idle})\, u$$

**Availability**

$$A = \frac{MTBF}{MTBF + MTTR}$$

MTBF is mean time between failures (used here as mean working time) and MTTR is mean time to repair.

## Worked example 1: energy of a fog node

A node draws 2 W idle and 6 W at full load and runs at 50% utilisation.

$$P = 2 + (6 - 2) \times 0.5 = 4 \text{ W}$$

Over 24 hours it uses $4 \times 24 = 96$ Wh. Of that, $2 \times 24 = 48$ Wh is idle power, spent whether or not it does work. This is why **consolidating** tasks and switching off unused nodes saves energy.

## Worked example 2: availability

A gateway works 500 hours on average between failures and takes 5 hours to repair:

$$A = \frac{500}{505} = 0.9901$$

Cutting repair time to 1 hour (remote restart) gives $500/501 = 0.998$. Faster repair can help more than better hardware.

## Trade-offs between metrics

| Improve | Often worsens |
|---|---|
| Latency (more fog nodes) | Cost and energy |
| Availability (replication) | Cost, resource use |
| Security (encryption) | Latency, device energy |
| Device energy (offloading) | Network use, privacy exposure |

## Choosing metrics for a study

1. Start from the user's requirement (for example, alarm within 1 s).
2. Turn it into a **constraint**.
3. Pick one or two metrics to **optimise** under that constraint.
4. Report how others change, so hidden trade-offs are visible.

## Worked example 3: latency breakdown

A 500 kB image goes to a fog node over 40 Mbps, 2 ms away. The queue wait is 15 ms and inference takes 45 ms.

| Part | Value |
|---|---|
| Transmission | $500 \times 8 / 40000 = 0.1$ s = 100 ms |
| Propagation | 2 ms |
| Queuing | 15 ms |
| Computation | 45 ms |
| **Total** | **162 ms** |

Transmission dominates, so a faster processor would hardly help. Compressing the image to 100 kB cuts transmission to 20 ms and the total to 82 ms. Always find the largest term before proposing an improvement.

## Cost metric

Total cost over a period is capital cost plus operating cost. A node costing \$600 with \$10 a month of power and upkeep costs $600 + 36 \times 10 = $ \$960 over three years, about \$26.67 a month, which can be compared directly with a rented service.

## Common mistakes

- Confusing power (watts) with energy (joules or watt-hours).
- Reporting averages only; a deadline system needs worst-case or percentile latency.
- Forgetting idle power.

## Exam notes

**Memorise**

- [ ] Metric groups
- [ ] Latency sum, $E = Pt$, linear power model, availability
- [ ] Two trade-offs

**Likely questions**

1. **Which metrics dominate C2F2T modelling?**
   Energy consumption and performance.
2. **Find availability for MTBF 99 h and MTTR 1 h.**
   0.99.
3. **Why does consolidation save energy?**
   Idle nodes still draw a large share of their power.
4. **Give a latency versus cost trade-off.**
   Extra fog sites shorten delay but cost more.
