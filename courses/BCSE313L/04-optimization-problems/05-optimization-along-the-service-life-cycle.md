---
title: "Optimization Opportunities along the Service Life Cycle"
summary: "Design-time, deployment-time and run-time optimization, what is known at each stage and what algorithms fit."
---

# Optimization Opportunities along the Service Life Cycle

## The idea in plain language

A fog service is designed, then deployed, then run. You know **more** as you go, but have **less time** to think.

## The three stages

```mermaid
flowchart LR
    A["Design time"] --> B["Deployment time"] --> C["Run time"]
    C -->|"monitoring data"| A
```

| Stage | Known | Typical decisions | Algorithm needs |
|---|---|---|---|
| **Design time** | Device **types**, not the actual instances; some cloud and edge facts | Architecture, which components may run where, capacity planning | Can be slow and exact |
| **Deployment time** | The actual resources and their capacity | Split of tasks between cloud and edge, initial placement | Moderate time |
| **Run time** | Live load, mobility, failures | Offloading, scheduling, migration, scaling | Must be **fast**; adapt an existing setup, counting the cost of change |

The two features that make run time special: **time is very limited**, and you are **adapting**, not building from scratch.

## Worked example 1: a video analytics service

| Stage | Decision |
|---|---|
| Design | Detection runs near cameras, recognition on fog servers, archive in cloud |
| Deployment | This campus has 3 fog servers of known GPU size: put 8, 8 and 6 cameras on them |
| Run time | One server overloads at lunch: move 2 camera streams to a neighbour |

## Worked example 2: is a run-time change worth it?

A task running on node A takes 200 ms per request. Node B would take 120 ms. Migration causes a 6 s pause.

The gain per request is 80 ms. Counting the pause as lost time that must be recovered:

$$n > \frac{6000}{80} = 75 \text{ requests}$$

Migrate only if more than 75 further requests are expected. At 5 requests per second that is 15 s of continued load.

## Heuristics at run time

Exact optimisation is often too slow. Common choices:

| Method | Idea |
|---|---|
| Greedy | Put each task on the best current node |
| Threshold rules | Act when utilisation crosses a limit |
| Meta-heuristics | Genetic algorithm, particle swarm (better for design or deployment time) |
| Learning-based | Predict load or learn a policy |

## Worked example 3: greedy scheduling

Tasks of length 6, 5, 4, 3 go to two identical fog nodes, longest first, each to the currently least loaded node:

- 6 to N1 (6), 5 to N2 (5), 4 to N2 (9), 3 to N1 (9).

Both finish at 9, which is optimal here since the total is 18.

## Feedback between the stages

Run-time monitoring is not only for run-time decisions. It improves the next design: if a component is migrated to the cloud every evening, the designer may size the edge tier differently, and the next deployment starts from a better placement.

## Proactive against reactive run-time control

| | Reactive | Proactive |
|---|---|---|
| Trigger | A threshold is already crossed | A predicted future load or movement |
| Benefit | Simple, no false predictions | Acts before quality drops |
| Cost | Users feel the delay | Wasted moves if the prediction is wrong |

**Example:** if migration takes 6 s and load can double in 3 s, a reactive rule is always late. Predicting the lunchtime peak and moving streams a few minutes early avoids it.

## Common mistakes

- Proposing a slow exact solver for millisecond decisions.
- Ignoring the cost of migration.
- Assuming device instances are known at design time.

## Exam notes

**Memorise**

- [ ] Design, deployment, run time and what is known at each
- [ ] Run time: fast and adaptive

**Likely questions**

1. **Why can design-time optimisation not cover end devices fully?**
   Only device types are known, not the actual instances.
2. **State two constraints on run-time optimisation.**
   Short execution time and the cost of changing a running system.
3. **Which stage decides initial placement on known hardware?**
   Deployment time.
