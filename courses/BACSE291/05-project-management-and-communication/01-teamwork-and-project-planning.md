---
title: "Teamwork and Project Planning"
summary: "Team roles and agreements, work breakdown, critical path scheduling, estimates, risk register and earned value tracking."
---

# Teamwork and Project Planning

## The idea in plain language

A one-year project fails more often from poor coordination than from hard physics. Plan who does what, by when, and notice slippage early.

The syllabus asks for teams of **2 to 3 students** and 120 hours.

## Teamwork

| Stage (Tuckman) | What happens | What helps |
| :--- | :--- | :--- |
| Forming | Polite, unclear | Agree goals and roles |
| Storming | Disagreements | Argue about evidence, not people |
| Norming | Routines form | Written agreements |
| Performing | Smooth delivery | Protect focus |
| Adjourning | Closing | Hand over and reflect |

**Team agreement:** meeting time, response time, how decisions are made, where files live, what happens when work is late.

**Meetings:** agenda, short, end with action items (who, what, by when), keep minutes.

### RACI chart

**R** does the work, **A** answers for it (exactly one), **C** is consulted, **I** is informed.

| Task | Member 1 | Member 2 | Member 3 | Guide |
| :--- | :---: | :---: | :---: | :---: |
| Electronics | A, R | C | I | C |
| Firmware | C | A, R | I | I |
| Enclosure and testing | I | R | A, R | C |
| Report | R | R | A | C |

Roles are not walls: everyone should be able to explain the whole project.

## Work breakdown structure

Break the project into packages small enough to estimate (roughly one to three weeks each). Each has an output that can be checked.

## Scheduling with the critical path method

- **ES, EF:** earliest start and finish. $EF = ES + d$, and $ES$ is the largest $EF$ of the predecessors.
- **LF, LS:** latest finish and start without delaying the project. $LS = LF - d$, and $LF$ is the smallest $LS$ of the successors.
- **Slack** $= LS - ES$. Zero slack tasks form the **critical path**.

## Worked example 1: AirCue schedule (weeks, invented)

```mermaid
flowchart LR
  A["A needs 3"] --> C["C specs 2"]
  B["B research 4"] --> C
  C --> D["D concepts 3"]
  D --> E["E model 4"]
  D --> F["F electronics 6"]
  D --> H["H firmware 5"]
  E --> G["G enclosure 4"]
  F --> I["I integrate 3"]
  G --> I
  H --> I
  I --> J["J test 5"]
  J --> K["K optimize 4"]
  K --> L["L report 4"]
```

```python
tasks = {"A": (3, []), "B": (4, []), "C": (2, ["A", "B"]), "D": (3, ["C"]),
         "E": (4, ["D"]), "F": (6, ["D"]), "G": (4, ["E"]), "H": (5, ["D"]),
         "I": (3, ["F", "G", "H"]), "J": (5, ["I"]), "K": (4, ["J"]), "L": (4, ["K"])}
ES, EF = {}, {}
for t, (d, preds) in tasks.items():
    ES[t] = max((EF[p] for p in preds), default=0)
    EF[t] = ES[t] + d
end = max(EF.values())
LS, LF = {}, {}
for t in reversed(list(tasks)):
    succ = [s for s, (_, preds) in tasks.items() if t in preds]
    LF[t] = min((LS[s] for s in succ), default=end)
    LS[t] = LF[t] - tasks[t][0]
print("task ES EF LS LF slack")
for t in tasks:
    print(f"{t:4s} {ES[t]:2d} {EF[t]:2d} {LS[t]:2d} {LF[t]:2d} {LS[t] - ES[t]:3d}")
print("duration", end, "critical", "-".join(t for t in tasks if LS[t] == ES[t]))
```

```text
task ES EF LS LF slack
A     0  3  1  4   1
B     0  4  0  4   0
C     4  6  4  6   0
D     6  9  6  9   0
E     9 13  9 13   0
F     9 15 11 17   2
G    13 17 13 17   0
H     9 14 12 17   3
I    17 20 17 20   0
J    20 25 20 25   0
K    25 29 25 29   0
L    29 33 29 33   0
duration 33 critical B-C-D-E-G-I-J-K-L
```

The project takes **33 weeks** on the critical path B, C, D, E, G, I, J, K, L. Electronics (F) has 2 weeks of slack and firmware (H) has 3.

Two semesters may not give 33 clear working weeks once exams and breaks are removed, so check your real calendar and keep a **buffer**.

> [!NOTE]
> CPM assumes people are available. With three members, tasks that are parallel on paper may still queue behind the same person.

## Estimating with three points (PERT)

$$t_e = \frac{o + 4m + p}{6}, \qquad \sigma \approx \frac{p - o}{6}$$

For the electronics prototype with optimistic 4, most likely 6, pessimistic 11 weeks: $t_e = 39/6 = 6.5$ weeks, $\sigma = 7/6 = 1.17$ weeks.

## Gantt chart

A bar chart of tasks against time. Keep it current; a plan drawn once and never updated is decoration.

```text
Week      0    5    10   15   20   25   30
A needs   ###
B survey  ####
C specs       ##
D concept       ###
E model            ####
F elect            ######
G shell                ####
H firm             #####
I join                     ###
J test                        #####
K optim                            ####
L report                               ####
```

## Risk register

| Risk | Likelihood (1-5) | Impact (1-5) | Score | Response | Owner |
| :--- | :---: | :---: | :---: | :--- | :--- |
| Sensor delivery late | 3 | 4 | 12 | Order early; develop with simulated data | M1 |
| Member unavailable | 2 | 4 | 8 | Shared repository and notes | All |
| Battery target missed | 3 | 3 | 9 | Model early; duty cycling | M2 |
| No reference meter | 2 | 5 | 10 | Arrange lab access in first month | M3 |

Responses: avoid, reduce, transfer, accept.

## Worked example 2: earned value

Budget: 3 students x 120 h = **360 person-hours** (assuming the 120 hours is per student; confirm with your guide). At a checkpoint: planned value $PV = 200$ h, earned value $EV = 170$ h (planned hours of work actually completed), actual cost $AC = 190$ h.

| Measure | Formula | Value | Meaning |
| :--- | :--- | :---: | :--- |
| Schedule variance | $EV - PV$ | -30 h | Behind |
| Cost variance | $EV - AC$ | -20 h | Over effort |
| SPI | $EV/PV$ | 0.85 | 85% of planned progress |
| CPI | $EV/AC$ | 0.89 | 0.89 h of value per hour spent |
| Estimate at completion | $BAC/CPI$ | 402 h | 42 h over if the trend holds |

**Action:** cut optional features (not tests), move effort to the critical path and tell the guide now.

## Common mistakes

- "90% done" for weeks. Use finished deliverables instead.
- No buffer for exams, delivery and rework.
- One person holds all the knowledge.
- Two people "responsible", so nobody is.
- Hiding delays until the review.

## Exam notes

**Memorise**

- Tuckman stages, RACI, WBS.
- Forward and backward pass; slack; critical path.
- $t_e = (o + 4m + p)/6$. SPI and CPI below 1 are bad.

**Likely review and viva questions**

1. **What was your role?**
   - State your own deliverables and one decision you made.
2. **What is your critical path?**
   - The chain of zero slack tasks; delaying any delays the project.
3. **How did you handle a disagreement?**
   - Criteria, data or a quick test.
4. **What risk actually happened?**
   - Say what you did about it.
5. **o=2, m=3, p=10. Expected time?**
   - $(2 + 12 + 10)/6 = 4$.
