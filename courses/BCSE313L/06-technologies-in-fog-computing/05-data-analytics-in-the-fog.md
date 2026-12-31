---
title: "Data Analytics in the Fog"
summary: "Big data characteristics, kinds of analytics, stream and batch processing, and which analytics belong in the fog."
---

# Data Analytics in the Fog

## The idea in plain language

**Analytics** turns data into answers. Fog analytics answers the **urgent, local** questions on the way to the cloud; the cloud answers the **big, historical** ones.

## Big data characteristics

**Volume** (amount), **Velocity** (speed), **Variety** (formats), **Veracity** (trustworthiness), **Value** (usefulness).

## Kinds of analytics

| Kind | Question | Example | Usual place |
|---|---|---|---|
| Descriptive | What happened? | Average temperature this hour | Fog |
| Diagnostic | Why? | Which machine caused the peak | Fog or cloud |
| Predictive | What will happen? | Failure within a week | Model trained in cloud, scored in fog |
| Prescriptive | What should we do? | Lower speed, schedule repair | Fog for urgent actions, cloud for plans |

## Batch and stream processing

| | Batch | Stream |
|---|---|---|
| Input | Stored, finite data | Continuous flow |
| Latency | Minutes to hours | Milliseconds to seconds |
| Tools | Hadoop MapReduce, Spark | Spark streaming, Storm, Flink |
| Place | Cloud | Fog |

Stream processing uses **windows**: a **tumbling** window does not overlap; a **sliding** window does.

## Why analytics in the fog

Lower latency, less bandwidth, privacy, resilience and location awareness. Limits: little memory and storage, only local view, harder management.

## Worked example 1: windows

Readings each second: 4, 6, 8, 10, 12, 14.

- Tumbling window of 3: means $6$ and $12$.
- Sliding window of 3, step 1: means $6, 8, 10, 12$.

## Worked example 2: MapReduce-style combining

Three fog nodes count vehicle types locally.

| Node | Car | Bus |
|---|---|---|
| 1 | 40 | 5 |
| 2 | 25 | 2 |
| 3 | 35 | 8 |

Each node sends two numbers, and the cloud reduces to cars $= 100$, buses $= 15$. Sending counts instead of 115 images saves almost all the bandwidth.

## Worked example 3: combining averages correctly

Node 1: mean 20 from 10 readings. Node 2: mean 30 from 30 readings.

$$\bar{x} = \frac{20 \times 10 + 30 \times 30}{40} = 27.5$$

Averaging the two means would give 25, which is wrong. Fog nodes should send **sum and count**.

## Splitting analytics

```mermaid
flowchart LR
    S["Stream"] --> F["Fog: filter, window, detect events"]
    F -->|"events and summaries"| C["Cloud: join, history, training"]
    C -->|"rules and models"| F
```

## Reacting to events with simple rules

Fog analytics often looks for a **pattern over time**, not one reading. "Temperature above 70 in three consecutive windows **and** vibration above limit" raises far fewer false alarms than a single threshold. For the window means 68, 71, 72, 74 and a limit of 70, the three-in-a-row condition first becomes true at the fourth window.

## Fog against cloud analytics

| | Fog | Cloud |
|---|---|---|
| Data seen | Local, recent | Global, historical |
| Response | Immediate | Delayed |
| Capacity | Small | Large |
| Typical output | Alerts, control, summaries | Reports, trained models |

The two are partners: the cloud learns what "normal" looks like across all sites, and each fog node applies that knowledge to its own stream.

## Worked example 4: choosing the window

A sensor gives 10 readings a second. A rule needs the mean over a window, updated once a second.

| Window | Readings held | Time until a step change fully shows |
|---|---|---|
| 2 s | 20 | 2 s |
| 10 s | 100 | 10 s |

If the true value jumps from 50 to 90 and the alarm limit is 70 on the window mean, the mean crosses 70 when more than half the window holds the new value: just after 1 s for the short window and just after 5 s for the long one. The longer window resists noise but is five times slower to react. Choose the window from the deadline first and then check the false alarm rate.

## Late and missing data

Messages may arrive out of order. A stream engine uses the **event time** stamped by the sensor, waits a short allowed lateness before closing a window, and counts how many readings each window received, so that a half-empty window is not trusted blindly.

## Common mistakes

- Averaging averages.
- Running a heavy batch job on a tiny gateway.
- Confusing predictive with prescriptive.

## Exam notes

**Memorise**

- [ ] Five Vs; four analytics kinds
- [ ] Batch versus stream; tumbling versus sliding

**Likely questions**

1. **Which analytics suit the fog?**
   Real-time filtering, detection and short-window summaries.
2. **Difference between predictive and prescriptive?**
   Forecasting versus recommending action.
3. **Why send sum and count?**
   So that global means can be combined correctly.
