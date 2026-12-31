---
title: "Classical Process Models: Waterfall, V, Incremental and RAD"
summary: "The prescriptive linear and incremental models, when each fits, and how to justify a choice."
---

# Classical Process Models: Waterfall, V, Incremental and RAD

## The idea in plain language

A **process model** is a plan for ordering the work. Classical (prescriptive) models lay the order down in advance.

## Waterfall (linear sequential)

```mermaid
flowchart TB
  R["Requirements"] --> D["Design"] --> C["Coding"] --> T["Testing"] --> M["Deployment and maintenance"]
```

Each stage finishes and is signed off before the next.

**Use when** requirements are clear and stable, technology is known, and documents are required (a payroll rewrite, a fixed government contract).

**Weaknesses:** working software appears late, change is expensive, errors in requirements surface in testing, and teams wait on each other ("blocking states").

## V model

A waterfall where every development level has a matching test level, planned at the same time.

```mermaid
flowchart LR
  A["Requirements"] --> B["System design"] --> C["Module design"] --> D["Code"]
  D --> E["Unit test"] --> F["Integration and system test"] --> G["Acceptance test"]
  A -.-> G
  B -.-> F
  C -.-> E
```

**Use when** safety or reliability is critical and verification must be traceable.

## Incremental model

The system is delivered in **increments**, each running through communication, planning, modeling, construction and deployment. Increment 1 is the **core product**.

Example: an e-mail client. Increment 1: send and receive. Increment 2: folders and search. Increment 3: calendar.

**Use when** an early usable version matters, staff are limited, or requirements are mostly known but can be split by priority.

## RAD (Rapid Application Development)

A high speed form of the linear model that builds in **60 to 90 days** using reusable components and code generation, with several teams working in parallel.

Phases: business modeling, data modeling, process modeling, application generation, testing and turnover.

**Use when** the system can be **modularised**, components exist, skilled developers and committed users are available. **Avoid** when technical risk is high, high performance needs tuning of interfaces, or it cannot be modularised.

## Comparison

| Criterion | Waterfall | V | Incremental | RAD |
|---|---|---|---|---|
| Requirements | Fixed | Fixed | Mostly known | Well understood scope |
| Early working software | No | No | Yes | Yes |
| Change handling | Poor | Poor | Good between increments | Moderate |
| Testing focus | End | Every level | Per increment | Per component |
| Team need | Normal | Testers early | Small teams fine | Several skilled teams |
| Risk handling | Weak | Better verification | Reduces delivery risk | Weak for technical risk |

## Staged delivery

A variant of incremental: requirements and architecture for **all** releases are written first, then design and code proceed release by release in sequence.

## Worked example: choose and justify

**Scenario.** A clinic needs appointment and billing software in 3 months. Staff want to see early versions, billing rules change often, and the team has reusable scheduling and billing components.

**Answer.**

1. Choose **RAD** delivered in increments.
2. Why: 3 month window matches RAD's 60 to 90 days, reusable components exist, developers are experienced, users are willing to give feedback, the system splits into modules (registration, appointments, billing).
3. Why not waterfall: no early version and poor change handling.
4. Why not spiral: risk is moderate and there is no time for heavy risk cycles.
5. Steps: business model the clinic flow, model patient, doctor, slot and invoice data, define processes, generate and assemble components in parallel teams, test and hand over.

If the same question had frequent change **and** no reusable components, an agile model would be the better answer.

### A five part answer template

Model name, two or three scenario facts that point to it, diagram, phases applied to **this** system, and one reason against the nearest alternative.

## Variations of waterfall

| Variation | Change |
|---|---|
| Waterfall with feedback | Allows going back one stage when problems appear |
| Sashimi | Stages overlap |
| V model | Adds a test level for each development level |

## A second worked choice

| System | Choice | Reason |
|---|---|---|
| A 4 month ERP with clearly defined requirements for a small firm | Waterfall | Stable requirements and a fixed schedule; explain each phase for finance, HR, supply chain and customer modules |
| A citizen service portal delivered in phases (petitions first, land records later) | Incremental | The customer asks for phased delivery; each service is an increment |
| Payroll software for a hospital under audit | V | Calculations must be verified against each requirement |

For the portal: increment 1 is petition registration and status tracking, increment 2 certificate printing, increment 3 land transfer with SMS alerts. Each increment passes through all five framework activities and is used before the next begins.

## Common mistakes

- Naming a model without tying it to facts in the scenario.
- Calling incremental and evolutionary the same: incremental delivers finished slices, evolutionary refines the whole.
- Recommending RAD for high risk, unmodularised systems.

## Exam notes

**Memorise**

- [ ] Phases of waterfall and RAD
- [ ] V model pairs: requirements with acceptance, design with integration, module design with unit
- [ ] One "use when" for each model

**Likely questions**

1. **Main drawback of waterfall?**
   Late working software and costly change.
2. **What is the first increment called?**
   The core product.
3. **RAD time frame?**
   About 60 to 90 days.
