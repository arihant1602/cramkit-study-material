---
title: "Planning and Time Management"
summary: "Work breakdown, dependencies, the critical path method, slack, Gantt charts, PERT estimates and weekly control."
---

# Planning and Time Management

A plan answers: what must be done, in what order, by whom, and **which delays will move the final date**.

---

## 1. Work breakdown

A **work breakdown structure (WBS)** splits the project into tasks small enough to assign and check. A good task has one owner, a duration of a few weeks at most, and a visible output ("calibration table", not "work on sensor").

A **milestone** is a zero-length point that proves progress: concept approved, first integrated run, test complete, report submitted.

---

## 2. Dependencies

Task X **depends** on task Y when X cannot start until Y has finished.

```mermaid
flowchart LR
    A["A Problem 3w"] --> B["B Concept 2w"]
    B --> C["C Buy parts 4w"]
    B --> E["E Firmware 5w"]
    B --> F["F Plumbing 4w"]
    C --> D["D Calibration 3w"]
    C --> G["G Power 2w"]
    D --> H["H Integration 3w"]
    E --> H
    F --> H
    G --> H
    H --> I["I Field test 5w"]
    I --> J["J Fix and retest 3w"]
    J --> K["K Report 4w"]
```

---

## 3. Critical path method (CPM)

**Forward pass** (earliest times):

$$ES = \max(EF \text{ of all predecessors}), \qquad EF = ES + d$$

**Backward pass** (latest times that keep the end date):

$$LF = \min(LS \text{ of all successors}), \qquad LS = LF - d$$

**Slack** (float): $LS - ES$. Tasks with zero slack form the **critical path**, the longest path through the network. A one week delay on it delays the project by one week.

### Worked example 1: the DripMate plan

Semesters are assumed to give 28 working weeks in total (14 each).

```python
# Critical path method for the DripMate plan (durations in weeks).
tasks = {  # id: (name, duration, predecessors), listed in dependency order
    "A": ("Problem and requirements", 3, ""),
    "B": ("Concept selection",        2, "A"),
    "C": ("Buy components",           4, "B"),
    "D": ("Sensor calibration",       3, "C"),
    "E": ("Firmware",                 5, "B"),
    "F": ("Plumbing and enclosure",   4, "B"),
    "G": ("Power system",             2, "C"),
    "H": ("Integration",              3, "DEFG"),
    "I": ("Field testing",            5, "H"),
    "J": ("Fix and retest",           3, "I"),
    "K": ("Report and presentation",  4, "J"),
}
ES, EF = {}, {}
for t, (_, d, pre) in tasks.items():              # forward pass
    ES[t] = max((EF[p] for p in pre), default=0)
    EF[t] = ES[t] + d
end = max(EF.values())
LS, LF = {}, {}
for t in reversed(tasks):                         # backward pass
    LF[t] = min((LS[s] for s in tasks if t in tasks[s][2]), default=end)
    LS[t] = LF[t] - tasks[t][1]

print("id  dur  ES  EF  LS  LF  slack")
for t, (_, d, _) in tasks.items():
    print(f"{t:3}{d:>4}{ES[t]:>4}{EF[t]:>4}{LS[t]:>4}{LF[t]:>4}{LS[t]-ES[t]:>6}")
print("project length:", end, "weeks")
print("critical path:", " -> ".join(t for t in tasks if LS[t] == ES[t]))

print("\nGantt (# critical, = has slack, . slack) weeks 1 to", end)
for t, (name, d, _) in tasks.items():
    slack = LS[t] - ES[t]
    bar = " " * ES[t] + ("#" if slack == 0 else "=") * d + "." * slack
    print(f"{t} {name:25}|{bar:{end}}|")
```

Output:

```text
id  dur  ES  EF  LS  LF  slack
A     3   0   3   0   3     0
B     2   3   5   3   5     0
C     4   5   9   5   9     0
D     3   9  12   9  12     0
E     5   5  10   7  12     2
F     4   5   9   8  12     3
G     2   9  11  10  12     1
H     3  12  15  12  15     0
I     5  15  20  15  20     0
J     3  20  23  20  23     0
K     4  23  27  23  27     0
project length: 27 weeks
critical path: A -> B -> C -> D -> H -> I -> J -> K

Gantt (# critical, = has slack, . slack) weeks 1 to 27
A Problem and requirements |###                        |
B Concept selection        |   ##                      |
C Buy components           |     ####                  |
D Sensor calibration       |         ###               |
E Firmware                 |     =====..               |
F Plumbing and enclosure   |     ====...               |
G Power system             |         ==.               |
H Integration              |            ###            |
I Field testing            |               #####       |
J Fix and retest           |                    ###    |
K Report and presentation  |                       ####|
```

**Reading it**

- Project length is 27 weeks, leaving only **1 week** of buffer in 28.
- Firmware has 2 weeks of slack, plumbing 3, power 1.
- Buying parts is critical. Order in the first week it is possible.
- Check task D by hand: its only predecessor C finishes at week 9, so $ES=9$ and $EF=12$. H needs $LS=12$, so D has $LF=12$ and zero slack.

In the Gantt chart a task starting at ES = 0 begins in week 1.

---

## 4. PERT: when durations are uncertain

Give three estimates: optimistic $o$, most likely $m$, pessimistic $p$.

$$t_e = \frac{o + 4m + p}{6}, \qquad \sigma^2 = \left(\frac{p - o}{6}\right)^2$$

For a path, add the expected times and add the **variances** (not the standard deviations), assuming tasks are independent. Then treat the total as roughly normal:

$$z = \frac{T - \mu}{\sigma}$$

### Worked example 2: will we finish in time?

```python
# PERT three-point estimate for the critical path (weeks).
from math import sqrt, erf
path = {  # task: (optimistic, most likely, pessimistic)
    "A": (2, 3, 4), "B": (1, 2, 3), "C": (3, 4, 8), "D": (2, 3, 4),
    "H": (2, 3, 5), "I": (4, 5, 7), "J": (2, 3, 4), "K": (3, 4, 5),
}
mean = var = 0
for t, (o, m, p) in path.items():
    te = (o + 4*m + p) / 6
    v = ((p - o) / 6) ** 2
    mean, var = mean + te, var + v
    print(f"{t}: expected={te:.2f}  variance={v:.3f}")
sd = sqrt(var)
print(f"path expected={mean:.2f} weeks, standard deviation={sd:.2f}")
for deadline in (28, 30):
    z = (deadline - mean) / sd
    prob = 0.5 * (1 + erf(z / sqrt(2)))
    print(f"P(finish within {deadline} weeks): z={z:.2f}, p={prob:.2f}")
```

Output:

```text
A: expected=3.00  variance=0.111
B: expected=2.00  variance=0.111
C: expected=4.50  variance=0.694
D: expected=3.00  variance=0.111
H: expected=3.17  variance=0.250
I: expected=5.17  variance=0.250
J: expected=3.00  variance=0.111
K: expected=4.00  variance=0.111
path expected=27.83 weeks, standard deviation=1.32
P(finish within 28 weeks): z=0.13, p=0.55
P(finish within 30 weeks): z=1.64, p=0.95
```

- The single-number plan said 27 weeks, "one week spare".
- With uncertainty, the chance of finishing within 28 weeks is only about **0.55**.
- The cause is task C: a pessimistic delivery of 8 weeks. Its variance 0.694 is the largest.
- Actions: order long-lead parts early, start calibration with one borrowed probe, keep report writing going throughout.

> [!NOTE]
> This looks only at one path and treats it as normal. Near-critical paths can also become critical, so the real chance is somewhat lower than computed.

---

## 5. Weekly control

| Each week | Ask |
| :--- | :--- |
| Done | What output exists now that did not last week? |
| Planned | Which tasks start or end next week? |
| Blocked | What is stopping anyone? |
| Slack | Has a non-critical task used up its slack? |
| Log | Who spent how many hours on what? |

- A **Kanban board** (To do, Doing, Done) with a limit of one or two "Doing" cards per person shows stuck work early.
- Keep a **decision log**: date, decision, reason, who agreed.
- Write the report section for a task in the week the task ends.

---

## 6. Common mistakes

- A Gantt chart made once for the review and never updated.
- Leaving no time between integration and submission.
- Treating 90% done as done.
- Adding standard deviations instead of variances in PERT.
- Forgetting exams and holidays when counting available weeks.

---

## Exam notes

**Memorise**

- Forward pass takes the **maximum**, backward pass the **minimum**.
- Slack $= LS - ES = LF - EF$. Critical path: zero slack, longest path.
- $t_e=(o+4m+p)/6$, $\sigma^2=((p-o)/6)^2$.

**Likely review and viva questions**

1. *What is your critical path?* Name the tasks in order and the total length.
2. *What if parts are three weeks late?* C is critical, so the project slips unless later tasks are shortened or overlapped.
3. *What is slack? Give one task.* Firmware has 2 weeks in the example.
4. *Gantt chart against network diagram?* Gantt shows timing on a calendar; the network shows dependencies.
5. *How did you track progress?* Weekly log, board, milestones and what you changed.
