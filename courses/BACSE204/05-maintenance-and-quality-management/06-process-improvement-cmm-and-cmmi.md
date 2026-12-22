---
title: "Process Improvement Models: CMM and CMMI"
summary: "The five CMM maturity levels, CMMI staged and continuous representations, process areas and how to improve."
---

# Process Improvement Models: CMM and CMMI

## The idea in plain language

A team that succeeds only because of heroes cannot repeat it. A **process maturity model** describes stages from chaos to controlled, measured improvement, so an organisation can see where it is and what to fix next.

## Software process improvement (SPI)

```mermaid
flowchart LR
  A["Assess current process"] --> E["Educate and justify"] --> S["Select actions"] --> I["Install changes"] --> V["Evaluate"] --> A
```

Critical success factors: management commitment, staff involvement, process integration and a tailored approach.

## CMM (Capability Maturity Model, SEI)

| Level | Name | Characteristic | Key process areas |
|---|---|---|---|
| 1 | Initial | Ad hoc, success depends on people | none |
| 2 | Repeatable | Basic project management | requirements management, project planning, tracking, subcontract management, SQA, SCM |
| 3 | Defined | Documented standard process across organisation | process focus and definition, training, integrated management, product engineering, coordination, peer reviews |
| 4 | Managed | Quantitative measurement and control | quantitative process management, software quality management |
| 5 | Optimizing | Continuous improvement | defect prevention, technology change management, process change management |

A higher level includes all lower ones.

```mermaid
flowchart LR
  L1["1 Initial"] --> L2["2 Repeatable"] --> L3["3 Defined"] --> L4["4 Managed"] --> L5["5 Optimizing"]
```

## CMMI (Integration)

CMMI replaced CMM and merged models for systems, software and integrated product development. Version 1.3 (for development) is what most textbooks describe; versions 2.0 and 3.0 are newer and use different names (practice areas).

### Two representations (version 1.3)

| | Staged | Continuous |
|---|---|---|
| Unit of rating | Whole organisation: maturity level | Each process area: capability level |
| Levels | Maturity 1 to 5 | Capability 0 to 3 |
| Use | Benchmarking | Targeted improvement |

| Maturity level | Name | Process areas (CMMI-DEV 1.3) |
|---|---|---|
| 1 | Initial | none |
| 2 | Managed | REQM, PP, PMC, SAM, MA, PPQA, CM |
| 3 | Defined | RD, TS, PI, VER, VAL, OPF, OPD, OT, IPM, RSKM, DAR |
| 4 | Quantitatively Managed | OPP, QPM |
| 5 | Optimizing | OPM, CAR |

That is $7 + 11 + 2 + 2 = 22$ process areas.

Abbreviations: requirements management, project planning, project monitoring and control, supplier agreement management, measurement and analysis, process and product quality assurance, configuration management, requirements development, technical solution, product integration, verification, validation, organisational process focus and definition, organisational training, integrated project management, risk management, decision analysis and resolution, organisational process performance, quantitative project management, organisational performance management, causal analysis and resolution.

**Capability levels:** 0 incomplete, 1 performed, 2 managed, 3 defined.

Each process area has **goals** (specific and generic) achieved by **practices**.

## Worked example 1: rate an organisation

| Observation | Level indicated |
|---|---|
| Schedules depend on one expert | 1 |
| Every project has a plan, tracks progress, uses version control | 2 |
| Same documented design review process in all projects | 3 |
| Defect rates predicted statistically and controlled | 4 |
| Root causes analysed to prevent recurrence, process updated | 5 |

A firm with plans and version control but different review methods per team is level 2; to reach 3 it needs an organisation wide defined process and training.

## Worked example 2: continuous representation

| Process area | Capability |
|---|---|
| Configuration management | 3 |
| Project planning | 2 |
| Verification | 1 |
| Risk management | 0 |

Improvement target: verification to 2 and risk management to 1 first. The staged rating would be level 1, because level 2 requires all its areas to reach their goals.

## Other models

- **SPICE / ISO/IEC 15504**, now the ISO/IEC 33000 series: process assessment.
- **ISO 9001**: quality management system certification.
- **People CMM**: workforce practices.
- **PSP and TSP**: personal and team software process.

## Generic practices

Capability levels come from **generic goals** that apply to any process area.

| Capability | What is true |
|---|---|
| 1 Performed | The work gets done and the specific goals are met |
| 2 Managed | It is planned, resourced, monitored and controlled for the project |
| 3 Defined | It is tailored from the organisation's standard process and improvements are fed back |

## Improvement roadmap example

A level 1 startup with missed dates:

1. Write requirements and track changes (REQM).
2. Plan each release and compare actuals (PP, PMC).
3. Put everything under version control with a change procedure (CM).
4. Add simple measures and reviews of process use (MA, PPQA).

These are level 2 areas. Attempting statistical control before stable processes exist gives meaningless numbers.

## Common mistakes

- Using CMM names (Repeatable, Managed at 4) for CMMI levels (Managed at 2, Quantitatively Managed at 4).
- Skipping levels in the staged view.
- Pursuing certification instead of improvement.

## Exam notes

**Memorise**

- [ ] CMM five level names; CMMI names
- [ ] Staged versus continuous
- [ ] Capability levels 0 to 3

**Likely questions**

1. **Name CMM levels.**
   Initial, repeatable, defined, managed, optimizing.
2. **What is level 3 in CMMI?**
   Defined: a standard organisational process is tailored by projects.
3. **Staged versus continuous?**
   Staged gives one maturity level; continuous rates each process area.
4. **What is added at level 5?**
   Continuous optimisation using causal analysis and performance management.
