---
title: "Time, Schedules and Resources"
summary: "Critical path method, slack, resource constraints and minimising makespan."
---

# Time, Schedules and Resources

## The idea in plain language

Classical planning says **what** to do and in what order. **Scheduling** says **when**, considering how long each action takes and what equipment or people it needs. A common approach is **plan first, schedule later**.

## Representation

- Each action has a **duration** and may **use** or **consume** resources.
- **Reusable** resources (a machine, a worker) are released after use. **Consumable** resources (screws, fuel) are not.
- Identical units are **aggregated** into a count.
- **Makespan**: total time of the schedule.

## Critical path method

On the ordering graph, compute:

$$ES(\text{Start}) = 0, \qquad ES(B) = \max_{A \prec B}\ [ES(A) + Dur(A)]$$

$$LS(\text{Finish}) = ES(\text{Finish}), \qquad LS(A) = \min_{A \prec B} LS(B) - Dur(A)$$

**Slack** $= LS - ES$. Actions with zero slack form the **critical path**; any delay there delays everything. Complexity $O(Nb)$ for $N$ actions and branching factor $b$.

## Worked example: assembling two computers

Each computer: fit board, then fit cooler, then test.

| Computer | Board | Cooler | Test |
|---|---|---|---|
| 1 | B1 = 15 | C1 = 25 | T1 = 10 |
| 2 | B2 = 40 | C2 = 10 | T2 = 10 |

Project length without resource limits = $\max(50, 60) = 60$ minutes.

| Action | ES | LS | Slack |
|---|---|---|---|
| B1 | 0 | 10 | 10 |
| C1 | 15 | 25 | 10 |
| T1 | 40 | 50 | 10 |
| B2 | 0 | 0 | 0 |
| C2 | 40 | 40 | 0 |
| T2 | 50 | 50 | 0 |

Critical path: **B2, C2, T2**.

## With resources

Now there is only **one** board bench, **one** cooler bench and **one** tester.

B1 and B2 compete for the board bench. Trying every valid order gives a best makespan of **75** minutes:

| Action | Start | End |
|---|---|---|
| B1 | 0 | 15 |
| B2 | 15 | 55 |
| C1 | 15 | 40 |
| T1 | 40 | 50 |
| C2 | 55 | 65 |
| T2 | 65 | 75 |

```text
Board bench:  B1 0-15,   B2 15-55
Cooler bench: C1 15-40,  C2 55-65
Tester:       T1 40-50,  T2 65-75
```

Resource limits turn an easy problem into an **NP-hard** one.

## Heuristic: minimum slack

Repeatedly schedule, at the earliest possible time, the unscheduled action whose predecessors are done and which has the **least slack**; then update ES and LS. It is greedy and not always optimal. Here it picks B2 first, because B2 has zero slack. That keeps the board bench busy until minute 40, so B1 cannot start earlier, and computer 1 still needs $15+25+10 = 50$ minutes. The makespan is therefore at least $40+50 = 90$, much worse than 75.

## Planning with time

| Approach | Idea |
|---|---|
| Plan then schedule | Simple, may miss better plans |
| Interleave | Resolve resources during planning |
| Temporal planners | Actions with start and end points, constraints between them |

## Worked example: a consumable resource

Fitting one wheel uses 4 nuts; a stock holds 18 nuts and a car needs 4 wheels.

- Required: $4 \times 4 = 16$ nuts, leaving 2.
- A second car would need 16 more, so the plan is infeasible however the actions are ordered.

A planner should check such totals **early**: comparing total demand with supply rejects the whole branch without trying every ordering. Unlike a jack or a mechanic (reusable), used nuts never come back.

## Common mistakes

- Taking the minimum instead of the maximum for ES.
- Counting the project length as the sum of all durations.
- Ignoring resources after finding the critical path.

## Exam notes

**Memorise**

- [ ] ES, LS, slack formulas; reusable and consumable

**Likely questions**

1. **What is the critical path?** The longest path; zero slack.
2. **What is makespan?** Finish time of the last action.
3. **Why does aggregation help?** It avoids trying symmetric assignments of identical units.
4. **Is minimum slack optimal?** No.
