---
title: "Prescriptive (Perspective) Process Models"
summary: "Waterfall, V, incremental, prototyping, spiral and concurrent models with when to use each."
---

# Prescriptive (Perspective) Process Models

## The idea in plain language

A **prescriptive model** gives an ordered set of steps to bring discipline to development. The syllabus calls them "perspective" models; textbooks call them prescriptive. Each one is a different answer to: what do we know at the start, and how will we learn the rest?

## Waterfall model

Phases run once, in order, each signed off before the next.

```mermaid
flowchart TD
  R["Requirements"] --> D["Design"] --> C["Coding"] --> T["Testing"] --> M["Deployment and maintenance"]
```

- **Good**: simple, clear milestones, strong documentation.
- **Bad**: working software appears late; changes are expensive; real projects are rarely linear; teams block each other waiting.
- **Use**: requirements are fixed and well understood, for example a small regulatory report change.

## V model

A waterfall that pairs every development level with a test level. Tests are **planned** on the way down and **run** on the way up.

| Development (left arm) | Matching test (right arm) |
|---|---|
| Requirements | Acceptance testing |
| System design | System testing |
| Architectural design | Integration testing |
| Module design | Unit testing |
| Coding (bottom of the V) | |

- **Good**: testing is thought about early.
- **Bad**: still rigid. Used for safety related, well specified systems.

## Incremental model

Deliver the product in slices. Each increment goes through all five activities and adds working function. The first increment is the **core product**.

```mermaid
flowchart LR
  I1["Increment 1: core"] --> I2["Increment 2"] --> I3["Increment 3"] --> F["Full product"]
```

- **Good**: early value, lower risk, fewer staff at the start.
- **Bad**: needs an architecture that can absorb additions.

## Prototyping

Build a quick version to find out what is really wanted.

```mermaid
flowchart LR
  C["Communication"] --> Q["Quick plan and design"] --> B["Build prototype"] --> E["User evaluation"]
  E -->|"needs change"| C
  E -->|"agreed"| P["Engineer the real product"]
```

- **Throwaway** prototype: learn, then discard.
- **Evolutionary** prototype: keep refining into the product.
- **Risk**: the customer sees a working screen and asks to ship it; shortcuts then become permanent.

## Spiral model (Boehm)

An evolutionary, **risk driven** model. Each loop passes through: set objectives, identify and reduce risks (often with a prototype), develop and verify, plan the next loop.

```mermaid
flowchart TD
  O["Set objectives and alternatives"] --> R["Analyse and reduce risk"] --> V["Develop and verify"] --> N["Review and plan next loop"]
  N -->|"go: wider loop"| O
  N -->|"no go"| S["Stop"]
```

- The radius shows cumulative cost; the angle shows progress in the current loop.
- **Good**: suits large, risky projects; risk is handled openly.
- **Bad**: needs risk expertise; hard to fix price and schedule.

## Concurrent model

Activities exist at the same time and each is in a **state** (for example none, under development, awaiting changes, under review, baselined, done). Events move activities between states. It fits client server and teams working in parallel.

```mermaid
stateDiagram-v2
  [*] --> None
  None --> UnderDevelopment : start
  UnderDevelopment --> UnderReview : draft ready
  UnderReview --> AwaitingChanges : defects found
  AwaitingChanges --> UnderDevelopment : revise
  UnderReview --> Baselined : approved
  Baselined --> Done
```

## Comparison

| Model | Requirements | Risk handling | First working software | Customer involvement |
|---|---|---|---|---|
| Waterfall | Fixed | Weak | Late | Start and end |
| V | Fixed | Testing focus | Late | Start and end |
| Incremental | Mostly known | Medium | Early | Each increment |
| Prototyping | Unclear | Requirement risk | Early (mock) | High |
| Spiral | Changing | Strong | Each loop | High |
| Concurrent | Changing | Medium | Varies | Medium |

## Worked example 1: cost of late discovery

Assume (illustrative figures only) a wrong requirement costs 1 unit to fix during requirements, 5 in design, 10 in coding and 100 after release.

- 10 such defects all found in requirements: $10 \times 1 = 10$ units.
- Waterfall without reviews, 6 found in coding and 4 after release: $6 \times 10 + 4 \times 100 = 460$ units.

The lesson is the direction, not the exact numbers: find requirement defects early with prototypes and reviews.

## Worked example 2: pick a model

| Project | Choice | Reason |
|---|---|---|
| Pacemaker firmware, fixed standard | V model | Traceable tests, stable needs |
| New social app, needs unknown | Prototyping then incremental | Learn from users first |
| Large defence system with new technology | Spiral | Technical risk dominates |
| Online shop with core needed by a festival date | Incremental | Core first, extras later |

## Incremental plan in detail

For the restaurant ordering system:

| Increment | Delivers | Usable on its own? |
|---|---|---|
| 1 (core) | Browse menu, place order, pay at counter | Yes, orders reach the kitchen |
| 2 | Online payment and order status | Yes |
| 3 | Delivery assignment and tracking | Yes |
| 4 | Offers and reports | Yes |

If money runs out after increment 2, the chain still has a working product. A waterfall project stopped halfway has documents and half built code.

## Spiral loop, one turn worked

| Quadrant | Content for a railway booking system |
|---|---|
| Objectives | Handle the morning booking rush |
| Alternatives | Bigger server, queue of requests, several small servers |
| Risk analysis | The database may lock up on popular trains |
| Risk reduction | Prototype seat allocation and load test it |
| Develop and verify | Build the queue based design that passed |
| Plan next loop | Add payments; review cost so far; decide go or no go |

## Questions that separate the models

1. Can we list most requirements today? If no, avoid waterfall and V.
2. Must the user see something early? If yes, incremental or prototyping.
3. Is there a risk that could end the project? If yes, spiral.
4. Are several teams working at once on different states of work? Concurrent.

## Common mistakes

- Saying waterfall has no testing. It has a testing phase, just late.
- Calling spiral only iterative. Its defining feature is **risk analysis** each loop.
- Confusing incremental (add new pieces) with iterative (rework the same piece).
- Shipping a throwaway prototype.

## Exam notes

**Memorise**

- [ ] Order of waterfall phases
- [ ] V model pairs: requirements and acceptance, system design and system, architecture and integration, module and unit
- [ ] Spiral loop steps, risk driven
- [ ] Throwaway and evolutionary prototypes

**Likely questions**

1. **Which model suits high risk, large projects?**
   Spiral, because it analyses and reduces risk in every loop.
2. **What problem does the V model solve over waterfall?**
   It plans each level of testing alongside the matching development stage.
3. **State one drawback of prototyping.**
   Stakeholders may treat the prototype as the product.
4. **Incremental versus evolutionary?**
   Incremental delivers planned slices of function; evolutionary refines the product through repeated cycles as understanding grows.
