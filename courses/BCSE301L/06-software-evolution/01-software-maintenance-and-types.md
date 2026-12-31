---
title: "Software Maintenance and Its Types"
summary: "Why software changes, the four maintenance types, the process, costs and maintainability."
---

# Software Maintenance and Its Types

## The idea in plain language

**Maintenance** is changing software after delivery. It usually takes the **largest share of total life cycle cost**, often quoted as 60 percent or more.

## Why change

Defects, new environments, new requirements and better performance. **Lehman's laws**: a used system must **change continually**, and its **complexity rises** unless work is done to reduce it.

## Four types

| Type | Purpose | Example | Often quoted share |
|---|---|---|---|
| Corrective | Fix defects | Crash on empty cart | About 20% |
| Adaptive | Fit new environment | New OS, new tax law | About 25% |
| Perfective | Add or improve features | Dark mode, faster search | About 50% |
| Preventive | Make future change easier | Refactoring, documentation | About 5% |

The shares are rough survey figures; exams mostly want the types and examples.

## Maintenance process

```mermaid
flowchart LR
  R["Change request"] --> I["Impact analysis"] --> P["Release planning"] --> C["Change implementation"] --> T["Test"] --> D["Release"]
```

**Emergency fixes** may skip steps, but documentation and tests must be caught up afterwards.

## Factors affecting maintainability

Code and design quality, coupling and cohesion, documentation, test suite, staff stability and domain knowledge, age of the system, language and platform, hardware dependence. For an offshore oil system add **safety rules, remote sites with limited connectivity and long asset life**, which make changes slow and costly.

## Measuring maintainability

- **Mean time to change** and **change request backlog**.
- **Software maturity index**:

$$SMI = \frac{M_T - (F_a + F_c + F_d)}{M_T}$$

$M_T$ modules in the current release; $F_a$ added, $F_c$ changed, $F_d$ deleted modules compared with the previous release. As SMI approaches 1 the product stabilises.

**Worked example.** $M_T = 120$, added 6, changed 9, deleted 3: $SMI = (120 - 18)/120 = 0.85$.

## Cost of maintenance

Boehm's annual maintenance estimate:

$$AME = ACT \times SDE$$

$ACT$ annual change traffic (fraction of source changed per year), $SDE$ development effort. With $SDE = 200$ PM and $ACT = 0.15$: $AME = 30$ PM per year.

## Legacy systems

Options: **scrap**, keep maintaining, **re-engineer**, or **replace**, chosen by business value against technical quality.

| | Low quality | High quality |
|---|---|---|
| High value | Re-engineer | Maintain |
| Low value | Scrap | Maintain or keep cheaply |

## Worked example: classify change requests

| Request | Type |
|---|---|
| Fix wrong tax on refunds | Corrective |
| Run on a new database version | Adaptive |
| Add a wish list | Perfective |
| Split a 2,000 line class | Preventive |

## Effort model

$$M = p + K e^{(c - d)}$$

(Belady and Lehman), where $p$ is productive effort, $K$ an empirical constant, $c$ complexity from poor design and documentation, and $d$ familiarity with the software. Effort grows **exponentially** when structure is poor and the team does not know the code.

## Improving maintainability

Modular design, consistent coding standards, automated tests, up to date documentation, version control and regular refactoring.

## Common mistakes

- Calling new features corrective.
- Skipping impact analysis.
- Letting documentation drift.

## Exam notes

**Memorise**

- [ ] Four types with examples
- [ ] SMI and AME

**Likely questions**

1. **Moving to a new database: type?**
   Adaptive.
2. **Which type is largest?**
   Perfective.
3. **Two factors that hurt maintainability?**
   High coupling and poor documentation.
