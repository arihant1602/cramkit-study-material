---
title: "Process and Project Metrics"
summary: "Measures, metrics and indicators, size and function oriented metrics, quality and defect removal efficiency."
---

# Process and Project Metrics

## The idea in plain language

You cannot control what you cannot see. Metrics turn a project into numbers that show whether it is on track and whether the team is improving.

| Term | Meaning | Example |
|---|---|---|
| Measure | A single quantitative value | 12 defects found |
| Measurement | The act of getting a measure | Reviewing and counting |
| Metric | Measures related to each other | Defects per KLOC |
| Indicator | A metric or set that gives insight | Defect rate rising for three sprints |

## Process metrics and project metrics

| | Process metrics | Project metrics |
|---|---|---|
| Scope | Across many projects, long term | One project, now |
| Purpose | Improve the process | Adjust the plan, manage risk |
| Examples | Defects per review hour, rework effort | Effort spent, milestones met, productivity |

**Private metrics** (individual defect rates) stay with the individual or team. **Public metrics** summarise across teams. Never use metrics to punish people, or the data will be distorted.

A **statistical software process improvement** approach records every defect by origin and cost, then attacks the biggest causes (see statistical SQA in Module 5).

## Size oriented metrics

Normalise by size, often **KLOC** (thousand lines of code).

$$\text{Productivity} = \frac{\text{KLOC}}{\text{person-month}} \quad \text{Quality} = \frac{\text{defects}}{\text{KLOC}} \quad \text{Cost} = \frac{\text{money}}{\text{KLOC}}$$

Weakness: LOC depends on the language and rewards verbose code.

## Function oriented metrics

**Function points (FP)** measure delivered functionality, independent of language. Count them from requirements. Calculation is covered in the estimation topic.

$$\text{Productivity} = \frac{FP}{\text{person-month}} \qquad \text{Quality} = \frac{\text{defects}}{FP}$$

## Other useful measures

- **Object oriented**: number of scenario scripts, key classes, support classes, subsystems.
- **Use case oriented**: use case points.
- **Web app**: number of static and dynamic pages, internal links, persistent data objects.

## Quality metrics

| Quality factor | A way to measure it |
|---|---|
| Correctness | Defects per KLOC or per FP after release |
| Maintainability | Mean time to change |
| Integrity | $\sum [1 - \text{threat} \times (1 - \text{security})]$ |
| Usability | Time to learn, task success rate |

### Defect removal efficiency (DRE)

$$DRE = \frac{E}{E + D}$$

$E$ = errors found before delivery, $D$ = defects found after delivery. The ideal is 1.

For one activity $i$: $DRE_i = \dfrac{E_i}{E_i + E_{i+1}}$, where $E_{i+1}$ are errors found in the next activity that were due to activity $i$.

## Worked example 1: project metrics

A team delivered 24 KLOC in 12 person-months at a cost of \$96000. It found 86 defects, 18 of them after release.

- Productivity $= 24/12 = 2$ KLOC per person-month.
- Cost per KLOC $= 96000/24 = 4000$ dollars.
- Defects per KLOC $= 86/24 = 3.58$.
- $DRE = (86-18)/86 = 68/86 = 0.79$.

## Worked example 2: DRE before delivery and by phase

A product had 342 errors found before release and 38 defects after.

$$DRE = \frac{342}{342+38} = 0.90$$

By phase (errors found in the phase, errors that escaped to the next phase):

| Activity | Found $E_i$ | Escaped $E_{i+1}$ | $DRE_i$ |
|---|---|---|---|
| Requirements review | 20 | 5 | $20/25 = 0.80$ |
| Design review | 45 | 15 | $45/60 = 0.75$ |
| Code review and unit test | 90 | 10 | $90/100 = 0.90$ |

Design review is the weakest filter, so improve it first.

## Integrating metrics in a team

1. Decide the questions (goal question metric: goal, then questions, then metrics).
2. Collect data with little effort, from tools such as the issue tracker.
3. Establish a **baseline** from past projects.
4. Compare, act, and repeat.

For small organisations start with a few: effort, defects, and time from change request to release.

## Productivity comparison, worked

Two projects:

| Project | KLOC | FP | Effort (PM) | KLOC per PM | FP per PM |
|---|---|---|---|---|---|
| Alpha (C) | 30 | 240 | 20 | 1.50 | 12.0 |
| Beta (Python) | 10 | 250 | 16 | 0.63 | 15.6 |

By LOC, Alpha looks 2.4 times as productive. By function points, Beta delivered more per month. The language caused the difference in lines, which is why FP is preferred for cross language comparison.

## Integrity, worked

$$\text{Integrity} = \sum \left[1 - \text{threat} \times (1 - \text{security})\right]$$

Here threat is the probability of a given attack and security the probability of repelling it. For one attack type with threat 0.25 and security 0.95: $1 - 0.25 \times 0.05 = 0.9875$. With security 0.50 it falls to $1 - 0.25 \times 0.5 = 0.875$.

## Goal question metric example

| Level | Content |
|---|---|
| Goal | Reduce defects that reach users |
| Question | Which stage lets most defects through? |
| Metrics | DRE per stage, defects by origin |

## Project metrics during the work

- Effort and time per task compared with the estimate.
- Errors found per review hour.
- Changes: number and their effect on the schedule.
- Distribution of effort across activities.

They are used early (to estimate) and continuously (to correct course).

## Common mistakes

- Comparing LOC productivity across languages.
- Confusing errors (before delivery) with defects (after delivery).
- Writing DRE as $D/(E+D)$.
- Ranking individuals by metrics.

## Exam notes

**Memorise**

- [ ] Measure, metric, indicator
- [ ] $DRE = E/(E+D)$
- [ ] Size and function oriented formulas
- [ ] Private and public metrics

**Likely questions**

1. **Difference between process and project metrics?**
   Process metrics look across projects to improve the process; project metrics guide one project.
2. **A team has $E = 90$, $D = 10$. Find DRE.**
   $90/100 = 0.9$.
3. **One advantage of FP over LOC?**
   Language independent and countable from requirements.
4. **Why keep some metrics private?**
   To avoid blame and keep data honest.
