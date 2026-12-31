---
title: "Evolutionary Models: Prototyping, Spiral and Concurrent"
summary: "Models that grow the product through repeated cycles, plus how to choose between all models."
---

# Evolutionary Models: Prototyping, Spiral and Concurrent

## The idea in plain language

Requirements often become clear only after people see something. **Evolutionary models** build a version, learn from it and build a better one.

## Prototyping

```mermaid
flowchart LR
  A["Communication"] --> B["Quick plan"] --> C["Quick design"] --> D["Build prototype"] --> E["Customer feedback"]
  E --> A
```

1. Gather the broad objectives.
2. Design the parts the user will see.
3. Build a quick prototype.
4. Let the customer try it and refine.
5. Repeat until requirements are clear.

A **throwaway** prototype is discarded after it clarifies requirements. An **evolutionary** prototype is kept and grown, so it must be built with quality from the start.

**Risks:** the customer may think the prototype is the product and demand it now; quick technical shortcuts become permanent.

## Spiral model (Boehm)

A **risk driven** model. Work goes round a spiral, and each loop passes through these regions.

| Quadrant | Work |
|---|---|
| 1. Determine objectives | Goals, alternatives, constraints |
| 2. Assess and reduce risks | Analyse risks, build prototypes |
| 3. Develop and verify | Design, code, test for this loop |
| 4. Plan the next loop | Review with customer, decide go or stop |

The **radius** represents cumulative cost and the **angle** represents progress in the loop. An **anchor point milestone** is checked after each circuit.

**Use when** the project is large, expensive and risky (spacecraft software, a new banking core). **Drawbacks:** needs real risk expertise, hard to fix a contract price, can seem endless.

## Concurrent development model

All activities exist at the same time, each in a **state** (none, under development, awaiting changes, under review, baselined, done). An event moves an activity from one state to another. Example: modeling is in "under development"; a customer change moves it to "awaiting changes" while construction continues on stable parts. It suits client server and product engineering work.

## Other specialised models

- **Component based development**: assemble from reusable components; strong spiral flavour.
- **Formal methods**: mathematical specification for safety critical systems; costly and needs trained staff.
- **Unified Process**: use case driven, architecture centric, iterative; phases are inception, elaboration, construction, transition.

## Choosing a model

| Situation | Model |
|---|---|
| Stable, clear requirements | Waterfall |
| Safety critical, stable requirements | V |
| Core needed early, the rest later | Incremental |
| Modular system, deadline in weeks, reusable parts | RAD |
| User unsure what they want | Prototyping |
| Large, high risk, costly to fail | Spiral |
| Frequent change, close customer contact | Agile (XP, Scrum) |

## Worked example: four systems

| System | Model | Deciding fact |
|---|---|---|
| Car antilock brake controller | V | Safety critical, fixed physical rules |
| Virtual reality aid for maintenance staff | Prototyping | Nobody can state the interaction in advance |
| Replacement university accounting system | Waterfall | Existing system defines requirements |
| Travel planner that favours low emissions | Incremental or agile | User facing, needs evolve with feedback |

For a system to run a mission where unknowns are large and failure is fatal, argue **spiral**, with V style verification of the flight code.

## Cost of a spiral loop: an example

A team building a flight data recorder runs three loops.

| Loop | Main risk | Action | Decision |
|---|---|---|---|
| 1 | Is the sensor readable at 1 kHz? | Spike prototype | Go |
| 2 | Will storage survive power loss? | Fault injection on a prototype | Change design, go |
| 3 | Can it pass certification? | Early review with an assessor | Go to full build |

Each loop ends with a review where the sponsor can stop before more money is spent. That **go or no go** decision is what waterfall lacks.

## Win-win spiral

A variant in which each loop begins by identifying stakeholders and their **win conditions**, then negotiating. It adds three negotiation activities before the usual planning.

## Comparison of evolutionary models

| | Prototyping | Spiral | Concurrent |
|---|---|---|---|
| Driver | Unclear requirements | Risk | Many activities in different states |
| Planning | Light | Detailed per loop | Event driven |
| Cost control | Weak | Reviewed each loop | Depends on tracking |

## Common mistakes

- Calling the spiral just "iterative". Its distinguishing feature is **risk analysis** in every loop.
- Shipping a throwaway prototype.
- Ignoring the trade off: every justification needs one.

## Exam notes

**Memorise**

- [ ] Spiral's four quadrants and that it is risk driven
- [ ] Throwaway against evolutionary prototype
- [ ] Unified Process phases

**Likely questions**

1. **Which model handles risk explicitly?**
   Spiral.
2. **When is prototyping suitable?**
   When requirements or interface are unclear.
3. **What does a state mean in the concurrent model?**
   The current mode of an activity, changed by events.
