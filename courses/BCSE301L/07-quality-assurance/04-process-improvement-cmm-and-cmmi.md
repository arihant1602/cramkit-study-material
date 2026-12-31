---
title: "Process Improvement Models: CMM and CMMI"
summary: "Maturity and capability levels, process areas, and how to move an organisation to level 3."
---

# Process Improvement Models: CMM and CMMI

## The idea in plain language

A **maturity model** describes how controlled an organisation's processes are and gives a path to improve. **SEI** created the CMM (about 1991); **CMMI** (Integration) replaced it, combining several disciplines. CMMI is now run by ISACA.

## CMM five levels

| Level | Name | Character | Key process areas |
|---|---|---|---|
| 1 | Initial | Ad hoc, depends on heroes | None |
| 2 | Repeatable | Basic project management | Requirements management, planning, tracking, subcontracts, SQA, SCM |
| 3 | Defined | Standard processes across organisation | Organisation process focus and definition, training, integrated management, product engineering, coordination, peer reviews |
| 4 | Managed | Measured and controlled | Quantitative process management, software quality management |
| 5 | Optimising | Continuous improvement | Defect prevention, technology and process change management |

## CMMI

Two representations:

- **Staged**: maturity levels 1 to 5 for the organisation: Initial, Managed, Defined, Quantitatively Managed, Optimising.
- **Continuous**: **capability levels** per process area: 0 Incomplete, 1 Performed, 2 Managed, 3 Defined (older versions add 4 Quantitatively Managed and 5 Optimising).

> [!WARNING]
> CMMI V2.0 and V3.0 rename and regroup process areas (as "practice areas"). Courses commonly teach version 1.3 names, used here.

### Levels and example process areas (v1.3)

| Level | Areas |
|---|---|
| 2 | REQM, PP, PMC, SAM, MA, PPQA, CM |
| 3 | RD, TS, PI, VER, VAL, OPF, OPD, OT, IPM, RSKM, DAR |
| 4 | OPP, QPM |
| 5 | OPM, CAR |

## Improvement cycle: IDEAL

Initiating, Diagnosing, Establishing, Acting, Learning.

## Worked example: a team with no formal process wants level 3

1. **Appraise** current practice (gap analysis).
2. Reach **level 2 first**: requirements baseline, project plans and tracking, configuration management, QA audits, measurement. (6 to 12 months is a plausible planning figure.)
3. For **level 3**: define an organisation standard process and tailoring rules, train staff, require peer reviews, do verification and validation, manage risk, keep a process asset library.
4. Pilot on one project, measure, roll out.
5. Formal **appraisal** (SCAMPI for v1.3).

**Impact:** more predictable delivery and fewer defects, better team onboarding, and client confidence for large government contracts. Cost: documentation and overhead; keep tailoring light for small projects.

### Using CMMI on a quality problem

Library system with outages and bugs: apply REQM (capture load and reliability needs), VER and VAL (load testing), CM (controlled releases), CAR (root cause of outages).

## CMM against CMMI and ISO

| | CMM | CMMI | ISO 9001 |
|---|---|---|---|
| Scope | Software | Systems, services, acquisition | Any organisation |
| Result | Level | Level or capability profile | Certified or not |
| Improvement path | Staged | Staged or continuous | Continual improvement clause |

## Benefits and criticisms

| Benefits | Criticisms |
|---|---|
| Predictable schedules and quality | Heavy documentation |
| Shared vocabulary | Cost, especially for small firms |
| Contract requirement met | Focus on the badge rather than value |

## Level 3 evidence an appraiser looks for

A documented organisation process, tailoring guidelines, training records, peer review records, risk logs, verification and validation results, and measurement data collected consistently across projects.

## People and team maturity

**P-CMM** applies the same idea to managing people, and the older **PSP** and **TSP** (Watts Humphrey) apply it to individuals and teams.

## Worked question

A firm plans and tracks every project but each manager works differently. It is at **level 2**; to reach level 3 it needs one organisation-wide standard process with tailoring rules and training.

## Common mistakes

- Skipping levels.
- Saying level 4 is "Managed" in CMMI (it is Quantitatively Managed; CMMI level 2 is Managed).
- Treating a level as a product quality guarantee.

## Exam notes

**Memorise**

- [ ] Five names for CMM and CMMI
- [ ] Staged against continuous

**Likely questions**

1. **What defines level 3?**
   A documented standard process used across the organisation.
2. **Level of a hero driven company?**
   1.
3. **Name two level 2 areas.**
   Requirements management and configuration management.
