---
title: "Hierarchical Planning"
summary: "Hierarchical task networks: high level actions, refinements and search over them."
---

# Hierarchical Planning

## The idea in plain language

You do not plan a holiday muscle movement by muscle movement. You plan "go to Goa", then "book train", then "reach station". **Hierarchical planning** works with abstract actions and refines them step by step.

## Concepts

- **Primitive action**: directly executable.
- **High level action (HLA)**: has one or more **refinements** into a sequence of HLAs or primitives, each with preconditions.
- An **implementation** is a refinement made of primitives only.
- **Hierarchical task network (HTN)**: tasks plus methods for decomposing them.

A high level plan achieves the goal if **at least one** of its implementations does. The agent chooses the implementation (angelic semantics).

## Worked example

```text
Refinement(Travel(a, b),
  PRECOND: Distance(a, b) <= 3 km
  STEPS:   [Walk(a, b)])

Refinement(Travel(a, b),
  STEPS:   [Taxi(a, station), Train(station, city_b), Taxi(city_b, b)])

Refinement(Travel(a, b),
  STEPS:   [Taxi(a, airport), Fly(airport, city_b), Taxi(city_b, b)])
```

```mermaid
flowchart TD
  T["Travel(Home, Venue)"] --> W["Walk"]
  T --> R["Rail method"]
  T --> F["Air method"]
  R --> R1["Taxi to station"]
  R --> R2["Train"]
  R --> R3["Taxi to venue"]
```

Choosing between methods with costs (in rupees):

| Method | Legs | Total |
|---|---|---|
| Rail | 150 + 900 + 200 | 1250 |
| Air | 600 + 3500 + 500 | 4600 |

With a budget of 2000 the rail method is chosen.

## Hierarchical search

```text
frontier = [[Act]]                      # the single top level HLA
while frontier not empty:
    plan = pop
    hla = first non primitive step in plan
    if none:
        if plan reaches goal from the initial state: return plan
    else:
        for each applicable refinement of hla:
            push plan with hla replaced by the refinement
```

## Why it is faster

Suppose a plan has $d$ primitive steps, each with $b$ choices: non hierarchical search costs $O(b^d)$. If each HLA has $r$ refinements of $k$ steps, the number of refinement nodes is $(d-1)/(k-1)$, giving about $r^{(d-1)/(k-1)}$ plans.

Example: $b=10$, $d=9$, $r=2$, $k=3$: flat $10^9$; hierarchical $2^4 = 16$.

## Angelic search

Describe each HLA by **reachable sets**: an optimistic set (may be reachable) and a pessimistic set (surely reachable). If even the optimistic set misses the goal, discard the plan; if the pessimistic set hits it, commit and refine. This gives the **downward refinement property**: a plan proven at the high level has a working implementation.

## Classical versus hierarchical

| | Classical | HTN |
|---|---|---|
| Actions | Primitive only | Abstract and primitive |
| Knowledge needed | Action descriptions | Also methods |
| Search size | Large | Much smaller |
| Flexibility | Finds unexpected plans | Limited to written methods |

## Worked search trace

Task: get from Home to the Venue in another city with at most 2000 rupees.

| Step | Plan taken from the frontier | What happens |
|---|---|---|
| 1 | [Act] | refine into [Travel(Home, Venue)] |
| 2 | [Travel(Home, Venue)] | walking method fails its distance precondition; push rail plan and air plan |
| 3 | [Taxi, Train, Taxi] | all primitive; cost 1250 is within budget: return it |
| 4 | [Taxi, Fly, Taxi] | never examined; it would cost 4600 |

The search never considered individual roads or seats. Those belong to lower levels, refined only when that leg is about to be executed (or checked).

## Common mistakes

- Thinking every refinement must work. One suffices.
- Forgetting preconditions on methods.
- Confusing HTN with partial order planning.

## Exam notes

**Memorise**

- [ ] HLA, refinement, implementation, downward refinement

**Likely questions**

1. **What is an HTN?** Tasks decomposed into subtasks by methods until primitive.
2. **Main benefit?** Exponential reduction in search.
3. **Main cost?** A person must write the hierarchy.
4. **When does a high level plan work?** When some implementation achieves the goal.
