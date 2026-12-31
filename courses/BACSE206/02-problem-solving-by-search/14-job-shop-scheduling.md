---
title: "Job-Shop Scheduling"
summary: "Ordering operations on machines to minimise makespan, with dispatch rules and search."
---

# Job-Shop Scheduling

## The idea in plain language

Several **jobs** must each visit several **machines** in a fixed order. A machine does one operation at a time. Decide the order on each machine so that everything finishes as early as possible.

## Definition

- Each job is a sequence of operations (machine, processing time).
- **Precedence**: operation $k+1$ starts after operation $k$ ends.
- **Capacity**: no two operations overlap on one machine.
- No pre-emption.
- **Makespan** $C_{max}$: the finish time of the last job. Minimise it.

The general problem is NP-hard.

## Ways to model it

| Model | Description |
|---|---|
| Search | State = partial schedule; action = schedule the next operation of some job |
| CSP | Variables = start times; constraints = precedence and no overlap |
| Local search / GA | State = full ordering; swap operations |
| Planning with resources | See Module 5 |

## Instance

| Job | Operation 1 | Operation 2 | Operation 3 |
|---|---|---|---|
| J1 | M1, 3 | M2, 2 | M3, 2 |
| J2 | M1, 2 | M3, 1 | M2, 4 |
| J3 | M2, 4 | M3, 3 | M1, 1 |

### Lower bounds

- Job lengths: J1 = 7, J2 = 7, J3 = 8.
- Machine loads: M1 = 3+2+1 = 6, M2 = 2+4+4 = 10, M3 = 2+1+3 = 6.

So $C_{max} \ge \max(8, 10) = 10$.

## Dispatch rules

At each step, among the operations that can start earliest, pick by a rule.

- **SPT**: shortest processing time.
- **LPT**: longest processing time.
- **MWKR**: most work remaining in the job.
- **FIFO**: first come first served.

On this instance SPT gives makespan **12**, and MWKR (ties by job number) also gives **12**.

## Optimal schedule

Searching all operation orders gives $C_{max} = 11$.

| Operation | Machine | Start | End |
|---|---|---|---|
| J1-1 | M1 | 0 | 3 |
| J2-1 | M1 | 3 | 5 |
| J3-1 | M2 | 0 | 4 |
| J2-2 | M3 | 5 | 6 |
| J1-2 | M2 | 4 | 6 |
| J2-3 | M2 | 6 | 10 |
| J3-2 | M3 | 6 | 9 |
| J3-3 | M1 | 9 | 10 |
| J1-3 | M3 | 9 | 11 |

Gantt chart by machine (each column is one time unit):

```text
time  0  1  2  3  4  5  6  7  8  9  10
M1    J1 J1 J1 J2 J2 .  .  .  .  J3 .
M2    J3 J3 J3 J3 J1 J1 J2 J2 J2 J2 .
M3    .  .  .  .  .  J2 J3 J3 J3 J1 J1
```

## Code: exhaustive search for small instances

```python
from itertools import permutations

jobs = {1: [(1, 3), (2, 2), (3, 2)], 2: [(1, 2), (3, 1), (2, 4)], 3: [(2, 4), (3, 3), (1, 1)]}

def makespan(order):
    next_op = {j: 0 for j in jobs}
    job_free = {j: 0 for j in jobs}
    mac_free = {1: 0, 2: 0, 3: 0}
    for j in order:
        m, p = jobs[j][next_op[j]]
        end = max(job_free[j], mac_free[m]) + p
        job_free[j] = mac_free[m] = end
        next_op[j] += 1
    return max(job_free.values())

print(min(makespan(o) for o in set(permutations([1, 1, 1, 2, 2, 2, 3, 3, 3]))))
```

Output: `11`. There are $9!/(3!)^3 = 1680$ orders here; larger instances need heuristics or branch and bound.

## Heuristic for search

For A* or branch and bound, estimate the final makespan as the larger of (for each job, the time it becomes free plus its remaining work) and (for each machine, the time it becomes free plus its remaining load). Both ignore waiting, so the estimate never exceeds the true best makespan reachable from that partial schedule.

## Common mistakes

- Letting a job run on two machines at once.
- Assuming the best dispatch rule is optimal.
- Confusing **flow shop** (all jobs use the same machine order) with job shop.

## Exam notes

**Memorise**

- [ ] Precedence and capacity constraints; makespan
- [ ] SPT, LPT, MWKR, FIFO

**Likely questions**

1. **Formulate as a CSP.** Start time variables with precedence and disjunctive constraints: $S_a + p_a \le S_b$ or $S_b + p_b \le S_a$ on the same machine.
2. **Give a lower bound.** Maximum of longest job and busiest machine.
3. **Why use heuristics?** The number of orders grows combinatorially.
4. **What is a Gantt chart?** Bars of operations against time.
