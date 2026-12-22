---
title: "The Course and Team Formation"
summary: "What the project course asks for, how to build a team of 3 to 5 from at least three disciplines, and how to run it."
---

# The Course and Team Formation

> [!NOTE]
> The official syllabus has **one** module: build a working model, in a multidisciplinary team, over two semesters. The split into four modules in these notes is **ours**. Review dates, rubrics, report formats and mark weights come from your **faculty guide**. Ask for them in week one.

---

## 1. What the course asks for

In plain words: a small mixed team finds a real problem, builds something that works, proves how well it works, and writes it up honestly.

| Item | Syllabus requirement |
| :--- | :--- |
| Course | BACSE191, 2 credits, L T P: 0 0 4 (all practical) |
| Duration | First and second semesters (20 hours listed) |
| Kind of work | Experimental setup or model that realises a conceptual prototype |
| Proof | Validate its performance |
| Team | 3 to 5 students from at least **three** different disciplines |
| Submit | **Both** the prototype and a technical report |
| Report must show | Each member's individual contribution |

### Course outcomes, turned into actions

| Outcome (in short) | What you must be able to show |
| :--- | :--- |
| CO1: apply multidisciplinary engineering to design a **sustainable working model** | A model that runs, with work from several disciplines, and a reason it is sustainable |
| CO2: use **tools** and **time management** to design and document, alone or in a team | A plan, a task log, version-controlled files, a report |
| CO3: show **societal impact**, **cost-effectiveness** and **ethics** | Who benefits, what it costs, what could go wrong, honest data |

---

## 2. The example project used in these notes

> [!IMPORTANT]
> **DripMate is an invented example**, not a real or past student project. All its prices, measurements and test results are made up so that the calculations can be followed. Never copy them into your own report.

**DripMate:** a solar-powered drip irrigation unit for a 10 square metre terrace vegetable garden. It reads soil moisture and opens a valve only when the soil is dry.

| Member | Discipline | Main role |
| :--- | :--- | :--- |
| A | Electronics and Communication | Sensing and power |
| B | Computer Science | Firmware and data logging |
| C | Mechanical | Enclosure and plumbing |
| D | Civil | Water demand, layout, field testing |

---

## 3. Forming the team

### The rule, precisely

A team is valid when both hold:

$$3 \le n \le 5 \qquad \text{and} \qquad \text{number of different disciplines} \ge 3$$

A team of 3 therefore needs three **different** disciplines. A team of 5 can repeat two.

### Worked example 1: check candidate teams

```python
# Check candidate teams against the syllabus rule:
# 3 to 5 students from at least three different disciplines.
teams = {
    "T1": ["CSE", "CSE", "ECE", "ECE"],
    "T2": ["CSE", "ECE", "Mechanical"],
    "T3": ["CSE", "ECE", "Mechanical", "Civil"],
    "T4": ["CSE", "CSE", "CSE", "ECE", "Mechanical", "Civil"],
    "T5": ["ECE", "Mechanical"],
}

for name, members in teams.items():
    size, kinds = len(members), len(set(members))
    problems = []
    if not 3 <= size <= 5:
        problems.append(f"size {size} is outside 3 to 5")
    if kinds < 3:
        problems.append(f"only {kinds} discipline(s)")
    print(f"{name}: size={size} disciplines={kinds} ->",
          "valid" if not problems else "invalid: " + "; ".join(problems))
```

Output:

```text
T1: size=4 disciplines=2 -> invalid: only 2 discipline(s)
T2: size=3 disciplines=3 -> valid
T3: size=4 disciplines=4 -> valid
T4: size=6 disciplines=4 -> invalid: size 6 is outside 3 to 5
T5: size=2 disciplines=2 -> invalid: size 2 is outside 3 to 5; only 2 discipline(s)
```

T1 is the common mistake: four friends, only two disciplines.

> [!TIP]
> Whether two specialisations of one school (for example two CSE specialisations) count as different disciplines is for your guide to decide. Confirm before you register the team.

### Worked example 2: find skill gaps

Disciplines on paper are not the same as skills. Each member rates themselves from 0 (none) to 3 (can lead).

```python
# Skill coverage: rate 0 (none) to 3 (can lead). A skill is covered
# when at least one member rates 2 or more.
skills = ["electronics", "programming", "CAD and fabrication",
          "water and site work", "documentation"]
team = {
    "A (ECE)":        [3, 2, 0, 0, 2],
    "B (CSE)":        [1, 3, 0, 0, 2],
    "C (Mechanical)": [1, 1, 3, 1, 1],
    "D (Civil)":      [0, 1, 2, 3, 3],
}

print(f"{'skill':22}{'best':>5}{'people rated 2+':>17}  status")
for i, skill in enumerate(skills):
    ratings = [r[i] for r in team.values()]
    strong = sum(r >= 2 for r in ratings)
    status = "GAP" if strong == 0 else "single point" if strong == 1 else "ok"
    print(f"{skill:22}{max(ratings):>5}{strong:>17}  {status}")
```

Output:

```text
skill                  best  people rated 2+  status
electronics               3                1  single point
programming               3                2  ok
CAD and fabrication       3                2  ok
water and site work       3                1  single point
documentation             3                3  ok
```

Reading the result:

- There is no empty skill, so the team can start.
- **Electronics** and **water and site work** each depend on one person. If A or D is away, that work stops.
- Fix: B learns enough electronics to reassemble the circuit, and C shadows D during site measurements.

---

## 4. Running the team

### Roles

Give each role to one named person, on top of their technical work.

| Role | Keeps |
| :--- | :--- |
| Coordinator | Meeting agenda, guide contact, deadlines |
| Record keeper | Minutes, decision log, weekly hours |
| Purchase and budget | Bills, spending against the budget |
| Integration and test lead | Interfaces between parts, test plan |

### A one-page team charter

Agree these before the first task:

1. Weekly meeting time and length.
2. Where files live (one shared repository or drive).
3. How decisions are made (discuss, then vote; coordinator breaks ties).
4. Reply time for messages.
5. What happens when a task slips: say so early, ask for help, re-plan.

### Interfaces: where multidisciplinary projects break

Each part can work alone and still fail together. Write the interfaces down.

| Between | Agree on |
| :--- | :--- |
| Sensor and firmware | Signal type, voltage range, sampling interval |
| Driver and valve | Voltage, current, protection diode |
| Enclosure and electronics | Board size, mounting holes, cable entry |
| Plumbing and water plan | Tube diameter, number of drippers, flow rate |

```mermaid
flowchart LR
    S["Sensing (A)"] --> F["Firmware (B)"]
    F --> V["Valve driver (A)"]
    V --> P["Plumbing (C)"]
    W["Water plan (D)"] --> P
    W --> F
```

---

## 5. Common mistakes

- Choosing members first by friendship, then discovering the discipline rule.
- One member does the technical work and others "do the report". Individual contribution must be visible for **every** member.
- No record of who did what, so contributions are reconstructed from memory at the end.
- Assuming two semesters is a lot of time. Buying parts and testing take longer than expected.

---

## Exam notes

**Memorise**

- Team: 3 to 5 students, at least three disciplines.
- Deliverables: prototype **and** technical report with individual contributions.
- Duration: two semesters. The work must validate performance.
- Outcomes: sustainable working model, tools and time management, impact, cost and ethics.

**Likely review and viva questions**

1. *Why does the course need different disciplines?* Real problems cross boundaries; our example needs electronics, code, mechanical design and water estimation.
2. *What was your individual contribution?* Name your work package, one decision you made, and one result you produced.
3. *What happens if a member is unavailable?* Point to the backup person, shared files and written interfaces.
4. *How did you resolve a disagreement?* Describe the criteria used and where the decision is recorded.
5. *Which part was hardest to integrate?* Name the interface and how you tested it.
