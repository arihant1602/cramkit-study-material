---
title: "Design Goals of Fog and Edge Middleware"
summary: "Ad-hoc device discovery, run-time execution environment, minimal task disruption, low overhead, context-aware adaptive design and QoS."
---

# Design Goals of Fog and Edge Middleware

## The idea in plain language

These are the promises a good middleware tries to keep. Exams often give a use case and ask which goal matters and why.

## The goals

### 1. Ad-hoc device discovery
Devices appear and disappear without prior setup. The middleware must find them, learn their capability and keep the list current, over different radios and without depending on a fixed server.

### 2. Run-time execution environment
It must run application code on participating devices: download it (code offloading), execute it remotely, manage inputs and return results, isolated through VMs or containers.

### 3. Minimal task disruption
A device may move away, run out of battery or lose signal mid task. The middleware should **anticipate** this and keep work going.

Anticipatory techniques:
- predict mobility and remaining battery before assigning a task;
- prefer devices likely to stay long enough;
- **checkpoint** progress and migrate before the link drops;
- replicate critical tasks.

### 4. Low overhead of operational parameters
Discovery, monitoring and control messages consume bandwidth, energy and CPU. The overhead must stay small compared with the useful work.

### 5. Context-aware adaptive design
**Context** is any information describing the situation: location, activity, battery, CPU load, signal quality, time, environment. The middleware monitors and predicts it, then **adapts** which devices are used, how often data is sampled and where code runs.

### 6. Quality of service
Meet the application's deadline, accuracy and reliability targets, ideally while balancing energy.

## Why context awareness improves QoS

**Example, a hazardous mine:** normally gas sensors report every 30 s. When gas concentration rises or a worker's heart rate jumps, the middleware raises the sampling rate, gives those streams priority, moves analysis to the nearest node and pauses non-urgent analytics. The same hardware now responds faster where it matters.

```mermaid
flowchart LR
    M["Monitor context"] --> P["Predict"] --> D["Decide"] --> A["Adapt: sampling, placement, priority"] --> M
```

## Matching goals to use cases

| Use case | Most pressing goal | Reason |
|---|---|---|
| Drones joining a monitoring flight | Ad-hoc device discovery | Members change in the air |
| Fitness app on a phone and watch | Low operational overhead | Battery is small |
| Connected vehicles | Minimal task disruption | Vehicles leave range quickly |
| Smart agriculture | Run-time execution | Analysis code must be pushed to scattered gateways and keep running offline |
| Smart traffic system | Context-aware adaptation | Signal plans must follow traffic, weather and incidents |

Several goals apply to every case; choose the **dominant** one and give a reason.

## Worked example: checkpointing

A task runs for 40 s and the device leaves at 36 s.

- **No checkpoint:** 36 s of work is lost; the new device redoes all 40 s. Total elapsed: $36 + 40 = 76$ s.
- **Checkpoint every 10 s** (ignore its cost): progress up to 30 s is saved; 10 s remain. Total: $36 + 10 = 46$ s.

If each checkpoint moves 40 MB over 100 Mbps it takes 3.2 s; sending only 4 MB of changes takes 0.32 s. Checkpoint **small state** to meet the overhead goal too.

## How the goals pull against each other

Frequent beacons find devices faster but raise overhead. Rich context improves decisions but costs energy and exposes private data. Replication reduces disruption but consumes resources that others could use. A design therefore sets **budgets**, for example monitoring traffic below a small share of the link, and adapts the rates: scan often while devices are moving, rarely when the group is stable.

**Worked example:** halving the beacon interval from 2 s to 1 s for 50 devices with 200-byte beacons doubles overhead from 40 kbps to 80 kbps, while the average time to notice a new device falls from about 1 s to 0.5 s.

## Anticipatory selection in one line

Assign a task only if **expected time in range is greater than the task's completion time plus a safety margin**, and the battery after the task stays above the owner's limit.

## Common mistakes

- Confusing discovery (finding devices) with scheduling (assigning work).
- Claiming maximum monitoring is best; it violates the overhead goal.
- Saying context means only location.

## Exam notes

**Memorise**

- [ ] Discovery, run-time execution, minimal disruption, low overhead, context awareness, QoS
- [ ] Anticipatory techniques

**Likely questions**

1. **Why is minimising task disruption important?**
   Restarts waste time and energy and miss deadlines.
2. **How can it be achieved?**
   Prediction, careful selection, checkpointing, migration, replication.
3. **Why is context-aware design critical?**
   Conditions change constantly, and adaptation keeps QoS.
