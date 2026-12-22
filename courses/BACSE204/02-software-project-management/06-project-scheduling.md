---
title: "Project Scheduling: Task Networks, CPM, PERT and Gantt Charts"
summary: "Scheduling principles, effort distribution, critical path method, PERT probability and timeline charts."
---

# Project Scheduling: Task Networks, CPM, PERT and Gantt Charts

## The idea in plain language

A schedule says which tasks happen when and who does them. The key insight is that some tasks control the finish date (the **critical path**) and others can slip a little without harm (**slack**).

## Scheduling principles

- **Compartmentalise**: split into manageable activities.
- **Interdependency**: record what depends on what.
- **Time allocation**: give each task a start, end and effort.
- **Effort validation**: never assign more people than exist on any day.
- **Defined responsibilities** and **outcomes**: every task has an owner and a product.
- **Defined milestones**: tasks end at checkable points.

### People and effort

Effort and time trade poorly. The Putnam, Norden, Rayleigh curve suggests that squeezing time raises effort sharply; a schedule much below about 75 percent of the estimated optimum is practically infeasible.

A common rule of thumb for effort: **40-20-40**, that is 40 percent on front end analysis and design, 20 percent coding, 40 percent testing.

## Critical path method (CPM)

For each activity compute:

| Symbol | Meaning | Formula |
|---|---|---|
| ES | Earliest start | largest EF of predecessors |
| EF | Earliest finish | ES + duration |
| LF | Latest finish | smallest LS of successors |
| LS | Latest start | LF minus duration |
| Slack | Room to slip | LS minus ES |

The **critical path** is the chain with zero slack; its length is the project duration.

## PERT

When durations are uncertain, give three estimates:

$$t_e = \frac{a + 4m + b}{6} \qquad \sigma^2 = \left(\frac{b-a}{6}\right)^2$$

Along the critical path, add the $t_e$ and add the **variances**. Then, assuming the total is roughly normal:

$$Z = \frac{T_{deadline} - T_{expected}}{\sigma_{path}}$$

## Worked example 1: food delivery platform

| Activity | Task | a | m | b (weeks) | After |
|---|---|---|---|---|---|
| A | Requirements | 2 | 3 | 4 | none |
| B | Backend design | 3 | 5 | 13 | A |
| C | UI design | 4 | 6 | 8 | A |
| D | Backend code | 5 | 8 | 11 | B |
| E | App screens | 2 | 3 | 10 | C |
| F | Integration and test | 3 | 4 | 5 | D, E |
| G | Deployment | 1 | 2 | 3 | F |

```mermaid
flowchart LR
  A["A 3"] --> B["B 6"] --> D["D 8"] --> F["F 4"] --> G["G 2"]
  A --> C["C 6"] --> E["E 4"] --> F
```

```python
# name: (optimistic, likely, pessimistic, predecessors)  -- listed in dependency order
acts = {"A": (2, 3, 4, ""), "B": (3, 5, 13, "A"), "C": (4, 6, 8, "A"),
        "D": (5, 8, 11, "B"), "E": (2, 3, 10, "C"), "F": (3, 4, 5, "DE"),
        "G": (1, 2, 3, "F")}
te = {k: (a + 4 * m + b) / 6 for k, (a, m, b, _) in acts.items()}
var = {k: ((b - a) / 6) ** 2 for k, (a, m, b, _) in acts.items()}
ES, EF, LS, LF = {}, {}, {}, {}
for k, v in acts.items():                       # forward pass
    ES[k] = max((EF[p] for p in v[3]), default=0)
    EF[k] = ES[k] + te[k]
end = max(EF.values())
for k in reversed(list(acts)):                  # backward pass
    LF[k] = min((LS[s] for s, v in acts.items() if k in v[3]), default=end)
    LS[k] = LF[k] - te[k]
print("act  te    var    ES  EF  LS  LF  slack")
for k in acts:
    print(f"{k:3s}{te[k]:4.0f}{var[k]:7.3f}{ES[k]:6.0f}{EF[k]:4.0f}"
          f"{LS[k]:4.0f}{LF[k]:4.0f}{LS[k] - ES[k]:5.0f}")
path = [k for k in acts if abs(LS[k] - ES[k]) < 1e-9]
v = sum(var[k] for k in path)
print("critical path:", "-".join(path))
print(f"duration = {end:.0f} weeks, variance = {v:.3f}, sigma = {v ** 0.5:.3f}")

from statistics import NormalDist
for deadline in (24, 26):
    z = (deadline - end) / v ** 0.5
    print(f"P(finish <= {deadline}) : z = {z:.2f}, p = {NormalDist().cdf(z):.3f}")
```

Output:

```text
act  te    var    ES  EF  LS  LF  slack
A     3  0.111     0   3   0   3    0
B     6  2.778     3   9   3   9    0
C     6  0.444     3   9   7  13    4
D     8  1.000     9  17   9  17    0
E     4  1.778     9  13  13  17    4
F     4  0.111    17  21  17  21    0
G     2  0.111    21  23  21  23    0
critical path: A-B-D-F-G
duration = 23 weeks, variance = 4.111, sigma = 2.028
P(finish <= 24) : z = 0.49, p = 0.689
P(finish <= 26) : z = 1.48, p = 0.931
```

- Critical path A-B-D-F-G: $3+6+8+4+2 = 23$ weeks.
- C and E have 4 weeks of slack each, but it is **shared**: if C slips 4 weeks, E has none left.
- $\sigma^2 = 0.111 + 2.778 + 1.0 + 0.111 + 0.111 = 4.111$.
- Chance of finishing within 24 weeks is about 69 percent, within 26 weeks about 93 percent.
- For 95 percent confidence plan $23 + 1.645 \times 2.028 = 26.3$ weeks.

## Worked example 2: crashing

Suppose D can be shortened by one week for 30000 and B by one week for 50000 (assumed). Shorten a task **on the critical path**, choosing the cheapest: D. Shortening E or C gains nothing because they are not critical. Crash D by up to 4 weeks before the other path (C-E, 10 weeks against B-D, 14) becomes critical too. After that, both paths must be shortened together.

## Gantt (timeline) chart

A bar per task on a calendar. It shows overlap and progress at a glance but shows dependencies poorly.

| Task | Start week | End week |
|---|---|---|
| A | 0 | 3 |
| B | 3 | 9 |
| C | 3 | 9 |
| D | 9 | 17 |
| E | 9 | 13 |
| F | 17 | 21 |
| G | 21 | 23 |

```text
week    0  3  6  9  12 15 18 21
A       ###
B          ######
C          ======
D                ########
E                ====
F                        ####
G                            ##
(# critical, = has slack; one character is one week)
```

## Tracking the schedule

- Hold regular status meetings.
- Check milestones met against planned dates.
- Compare actual and planned start dates.
- Use earned value (next topic).
- Time box tasks in agile work: fix the time, adjust scope.

## Common mistakes

- Adding standard deviations instead of variances.
- Taking the shortest path as critical. It is the **longest**.
- Ignoring slack shared along a path.
- Using ES of one predecessor instead of the maximum.

## Exam notes

**Memorise**

- [ ] ES, EF, LS, LF, slack
- [ ] $t_e$ and $\sigma^2$
- [ ] 40-20-40 rule

**Likely questions**

1. **Define critical path.**
   The longest path through the network; it sets project duration and has zero slack.
2. **For $a=2, m=5, b=14$, find $t_e$ and variance.**
   $t_e = 36/6 = 6$, variance $= (12/6)^2 = 4$.
3. **Difference between PERT and CPM?**
   PERT uses probabilistic three point times; CPM uses deterministic times and often considers time cost trade off.
4. **What is total slack?**
   How long a task can be delayed without delaying the project.
