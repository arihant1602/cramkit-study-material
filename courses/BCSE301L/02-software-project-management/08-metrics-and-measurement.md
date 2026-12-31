---
title: "Metrics and Measurement in Projects"
summary: "Measure, metric and indicator, size and function oriented metrics, and GQM."
---

# Metrics and Measurement in Projects

## The idea in plain language

You cannot control what you cannot see. **Metrics** turn project facts into numbers you can compare.

| Term | Meaning | Example |
|---|---|---|
| Measure | One raw value | 36 defects |
| Measurement | The act of collecting it | Counting defects |
| Metric | Measures related to each other | 1.5 defects per KLOC |
| Indicator | Metric interpreted for a decision | Defect density rising, review more |

## Kinds of metrics

| Type | About | Example | Used to |
|---|---|---|---|
| Process | How we work | Defect removal efficiency | Improve the process long term |
| Project | This project | Schedule variance | Steer now |
| Product | The thing built | Complexity, reliability | Judge quality |

**Direct** measures (LOC, cost, defects) are counted; **indirect** ones (quality, maintainability) are derived.

## Size oriented and function oriented metrics

| Metric | Formula |
|---|---|
| Productivity | size / effort |
| Quality | defects / size |
| Cost per unit | cost / size |
| Documentation | pages / KLOC |

## Worked example

A project: 24 KLOC, 30 person-months, cost ₹4,500,000, 480 pages, 36 defects after delivery.

| Metric | Calculation | Value |
|---|---|---|
| Productivity | 24,000 / 30 | 800 LOC per PM |
| Defect density | 36 / 24 | 1.5 per KLOC |
| Cost | 4,500,000 / 24 | ₹187,500 per KLOC |
| Documentation | 480 / 24 | 20 pages per KLOC |

With function points, use FP in place of LOC: productivity = FP / person-month, quality = defects / FP.

### Defect removal efficiency

$$DRE = \frac{E}{E + D}$$

$E$ errors found before delivery, $D$ defects found after. With $E = 190$, $D = 10$: $DRE = 190/200 = 0.95$.

## Goal Question Metric (GQM)

Choose metrics from goals, not from what is easy to count.

| Level | Example |
|---|---|
| Goal | Improve delivered quality of the billing module |
| Question | How many defects escape testing? |
| Metric | DRE and post release defects per KLOC |

## Good metrics

Simple, objective, consistent in units, language independent where possible and able to give useful feedback. Collect automatically, never use them to punish individuals, and compare trends rather than single points.

## LOC or FP: which estimate is better?

Compare the productivity and defect figures both ways. LOC suits tracking finished code in one language. FP is better for early estimates, cross language comparison and user visible function.

## Measurement process

1. **Formulate** the measures from the goals.
2. **Collect** the data.
3. **Analyse** it into metrics.
4. **Interpret** the results.
5. **Feed back** recommendations to the team.

## Metrics for small organisations

Time from change request to closed change, effort per change, and defects found after release per change. They are cheap to record and point to process problems quickly.

## Worked example: two projects compared

| | Project A | Project B |
|---|---|---|
| Size | 12,000 LOC | 27,000 LOC |
| FP | 200 | 300 |
| Effort (PM) | 20 | 36 |
| Defects | 30 | 45 |
| LOC per PM | 600 | 750 |
| FP per PM | 10.0 | 8.33 |
| Defects per KLOC | 2.50 | 1.67 |
| Defects per FP | 0.15 | 0.15 |

B looks better by LOC but A is more productive per function point, and both have the same defects per FP. B probably uses a more verbose language: the LOC view misleads.

## Integrating metrics into management

Set a **baseline** from past projects, compare the current one with it, and act on large deviations. Without a baseline a number has no meaning.

## Common mistakes

- Comparing LOC productivity across languages.
- Calling a single number an indicator without a target.
- Counting only post delivery defects and calling it DRE.

## Exam notes

**Memorise**

- [ ] Measure, metric, indicator
- [ ] Process, project, product
- [ ] DRE formula, GQM

**Likely questions**

1. **DRE when E = 80, D = 20?**
   0.8.
2. **One product metric?**
   Cyclomatic complexity.
3. **Why normalise by size?**
   To compare projects of different sizes.
