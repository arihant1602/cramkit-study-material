---
title: "Software Maintenance and Its Types"
summary: "Why software changes after release, corrective, adaptive, perfective and preventive maintenance, and effort estimates."
---

# Software Maintenance and Its Types

## The idea in plain language

Delivery is the start of the longest phase. **Maintenance** is every change made after release: fixing, adapting and improving. It commonly takes more money than the original development.

## Why maintenance is needed

- Defects appear in real use.
- The environment changes: new OS, browser, bank interface, law.
- Users want more.
- The code decays and needs cleaning.

## The four types

| Type | Purpose | Example (food delivery) |
|---|---|---|
| Corrective | Fix defects | Total computed wrong with two coupons |
| Adaptive | Keep working in a changed environment | New payment gateway API, new tax rule |
| Perfective | Add or improve features and performance | Add scheduled orders, faster search |
| Preventive | Make future change easier | Refactor the order module, update documents |

A survey often quoted (Lientz and Swanson) found that most maintenance effort goes to perfective and adaptive work, not bug fixing: very roughly half perfective, a quarter adaptive, a fifth corrective.

```mermaid
pie showData
  title "Approximate maintenance effort split (commonly quoted)"
  "Perfective" : 50
  "Adaptive" : 25
  "Corrective" : 21
  "Preventive" : 4
```

## Lehman's laws of evolution (selected)

- **Continuing change**: a used system must change or become less useful.
- **Increasing complexity**: structure degrades unless work is done to reduce it.
- **Continuing growth**: functionality must grow to keep users satisfied.
- **Declining quality**: unless adapted, quality appears to fall.

## Maintenance process

```mermaid
flowchart LR
  R["Change request"] --> A["Impact analysis"] --> D["Approve or reject"] --> I["Design and implement"] --> T["Test and regression"] --> Rel["Release and document"]
```

## Supportability and maintainability

**Maintainability** is how easy software is to understand, correct, adapt and enhance. It is helped by modular design, readable code, tests, documentation and version history. It is hurt by high coupling, no documents and staff turnover.

Measure: **mean time to change (MTTC)**: analysis, design, implementation, test and distribution time for a change.

**Emergency fixes** skip steps under pressure; bring documents and tests up to date afterwards.

## Effort estimation

### Belady and Lehman model

$$M = P + K\,e^{(c - d)}$$

$M$ total effort, $P$ productive effort (analysis, design, coding, testing), $K$ an empirical constant, $c$ complexity from poor design, $d$ familiarity with the software.

### Annual change traffic (COCOMO style)

$$ACT = \frac{KLOC_{added} + KLOC_{modified}}{KLOC_{total}} \qquad AME = ACT \times SDE$$

$SDE$ is the development effort, $AME$ the annual maintenance effort.

## Worked example 1: ACT

A 50000 line system had 2000 lines added and 1500 modified in a year. $ACT = 3500/50000 = 0.07$. With development effort 24 person-months, $AME = 0.07 \times 24 = 1.68$ person-months per year.

## Worked example 2: familiarity

With $P = 12$, $K = 0.8$, complexity $c = 3$:

| Familiarity $d$ | $M = 12 + 0.8\,e^{3-d}$ |
|---|---|
| 0 (new team) | $12 + 0.8 \times 20.09 = 28.07$ |
| 3 (knows it) | $12 + 0.8 \times 1 = 12.80$ |

Losing familiarity more than doubles effort here. Knowledge transfer and documentation pay for themselves.

## Classifying quickly

| Request | Type |
|---|---|
| App crashes on Android 16 | Adaptive (environment changed) |
| Wrong refund amount | Corrective |
| Add dark mode | Perfective |
| Split a 2000 line class before adding features | Preventive |

## Handling a change request: example

Request: "Restaurants want to pause orders when busy."

| Step | Work |
|---|---|
| Log | Ticket with requester, priority, reason |
| Impact analysis | Restaurant portal, order service, customer listing |
| Estimate | Screen 2 days, service 3 days, tests 2 days: 7 days |
| Decide | Approved for next release |
| Implement | Code on a branch, new and regression tests |
| Release | Notes and updated help page |

Type: perfective.

## Supporting maintenance

Keep a defect database, record why decisions were made, keep tests runnable, and measure MTTC: if changes of the same size take longer each quarter, the structure is degrading and preventive work is due.

## MTTC, worked

A change takes analysis 2 days, design 1, implementation 3, testing 2 and distribution 1: total 9 days. With three changes of 9, 6 and 12 days the mean is $27/3 = 9$ days.

## Common mistakes

- Calling adaptive changes corrective just because something stopped working.
- Believing maintenance is mostly bug fixing.
- Skipping regression testing for a tiny fix.
- Not updating documentation.

## Exam notes

**Memorise**

- [ ] Corrective, adaptive, perfective, preventive with one example each
- [ ] Belady and Lehman equation
- [ ] ACT

**Likely questions**

1. **Which type handles a new tax law?**
   Adaptive.
2. **Which type usually takes the most effort?**
   Perfective.
3. **What is preventive maintenance?**
   Changes that improve structure to avoid future problems.
4. **Why is maintenance costly?**
   Understanding unfamiliar code, poor documentation, growing complexity and regression risk.
