---
title: "Scheduling: Network Diagrams, Critical Path and Gantt Charts"
summary: "Forward and backward pass, slack, critical path and time line charts with a worked network."
---

# Scheduling: Network Diagrams, Critical Path and Gantt Charts

## The idea in plain language

A schedule turns tasks into dates. The **critical path** is the longest chain of dependent tasks; it fixes the project length. A delay on it delays the project.

## Terms

| Term | Formula |
|---|---|
| Earliest start ES | Largest EF of predecessors (0 for first tasks) |
| Earliest finish EF | ES + duration |
| Latest finish LF | Smallest LS of successors (project end for last tasks) |
| Latest start LS | LF - duration |
| Total float (slack) | LS - ES |
| Free float | Smallest ES of successors - EF |

Critical tasks have **zero total float**.

## Method

1. Draw the network from the predecessor list.
2. **Forward pass** for ES and EF.
3. **Backward pass** for LF and LS.
4. Compute float and mark the critical path.

## Worked example

| Task | Predecessor | Days |
|---|---|---|
| A Requirements | none | 3 |
| B Design | A | 5 |
| C Test planning | A | 4 |
| D Coding | B | 6 |
| E Test data | C | 3 |
| F User manual | C | 7 |
| G Integration testing | D, E | 4 |
| H Release | F, G | 2 |

```mermaid
flowchart LR
  A["A 3"] --> B["B 5"] --> D["D 6"] --> G["G 4"] --> H["H 2"]
  A --> C["C 4"] --> E["E 3"] --> G
  C --> F["F 7"] --> H
```

| Task | ES | EF | LS | LF | Total float | Free float |
|---|---|---|---|---|---|---|
| A | 0 | 3 | 0 | 3 | 0 | 0 |
| B | 3 | 8 | 3 | 8 | 0 | 0 |
| C | 3 | 7 | 7 | 11 | 4 | 0 |
| D | 8 | 14 | 8 | 14 | 0 | 0 |
| E | 7 | 10 | 11 | 14 | 4 | 4 |
| F | 7 | 14 | 11 | 18 | 4 | 4 |
| G | 14 | 18 | 14 | 18 | 0 | 0 |
| H | 18 | 20 | 18 | 20 | 0 | 0 |

**Critical path: A, B, D, G, H. Duration 20 days.**

C has total float 4 but free float 0: delaying C does not move the end date (up to 4 days) but does move E and F.

### Which activity can be delayed?

Any with positive float. F can slip 4 days. C can slip 4 days but uses up the float of E and F.

## Gantt (time line) chart

Bars against a calendar. `#` is scheduled work at earliest start, `-` is float.

```text
Day    0    5    10   15   20
A      ###
B         #####
C         ####----
D              ######
E             ###----
F             #######----
G                    ####
H                        ##
```

| Gantt chart | Network diagram |
|---|---|
| Shows when | Shows what depends on what |
| Good for tracking progress | Good for finding the critical path |

## Effort, people and time

Work is not freely divisible. Each added person adds communication paths. The Putnam-Norden-Rayleigh curve says compressing a schedule below about 75 percent of the ideal is practically impossible. A common effort split is **40-20-40**: 40 percent analysis and design, 20 percent code, 40 percent testing.

To shorten a project: **crash** critical tasks (add resources at extra cost) or **fast track** (overlap them, with rework risk). Recheck the path afterwards, another may become critical.

## Second example: finding which tasks can slip

Activities: P (4 days, first), Q (6, after P), R (3, after P), S (2, after Q and R).

| Task | ES | EF | LS | LF | Float |
|---|---|---|---|---|---|
| P | 0 | 4 | 0 | 4 | 0 |
| Q | 4 | 10 | 4 | 10 | 0 |
| R | 4 | 7 | 7 | 10 | 3 |
| S | 10 | 12 | 10 | 12 | 0 |

Critical path P, Q, S = 12 days. R may start as late as day 7.

## Crashing with costs

If Q can be shortened from 6 to 4 days at ₹3,000 per day, crashing 2 days costs ₹6,000 and the project becomes 10 days: P, Q, S is $4+4+2 = 10$ and P, R, S is $4+3+2 = 9$, so Q is still critical. Crashing Q further would make R critical after 1 more day.

## Scheduling principles

Compartmentalise the work, state interdependencies, allocate time to each task, validate effort against staff, define responsibilities, outcomes and milestones. **Time boxing** fixes the date and flexes the content.

## Common mistakes

- Taking the minimum instead of the maximum in the forward pass.
- Using the maximum in the backward pass.
- Shortening a non critical task and expecting an earlier finish.

## Exam notes

**Memorise**

- [ ] ES, EF, LS, LF rules
- [ ] Float = LS - ES
- [ ] Critical path = longest path

**Likely questions**

1. **What is slack?**
   Time a task may slip without delaying the project.
2. **Can there be two critical paths?**
   Yes, both must be watched.
3. **Crashing against fast tracking?**
   Adding resources against overlapping tasks.
