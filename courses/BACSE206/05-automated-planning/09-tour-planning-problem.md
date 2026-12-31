---
title: "Problems in Planning: Tour Planning"
summary: "Modelling a trip as planning with time windows and budget, using hierarchy and checking schedules."
---

# Problems in Planning: Tour Planning

## The idea in plain language

A tour planner decides **which places to visit, in what order, how to travel and when**, within opening hours, time and budget. It combines planning, scheduling and search.

## Modelling

```text
Action(Travel(a, b),
  PRECOND: At(a) ∧ Road(a, b)
  EFFECT:  At(b) ∧ ¬At(a)
  DURATION: TravelTime(a, b))

Action(Visit(p),
  PRECOND: At(p) ∧ Open(p)
  EFFECT:  Visited(p)
  DURATION: VisitTime(p))

Init(At(Hotel) ∧ ...)
Goal(Visited(Temple) ∧ Visited(Museum) ∧ Visited(Fort) ∧ At(Hotel))
```

## Hierarchical view

```mermaid
flowchart TD
  T["Plan tour"] --> R["Reach city"]
  T --> S["Stay"]
  T --> D["Sightseeing day"]
  T --> H["Return"]
  R --> R1["Book ticket"]
  R --> R2["Travel to station"]
  R --> R3["Board"]
  D --> D1["Order the places"]
  D --> D2["Travel and visit each"]
```

## Worked example: one day itinerary

Start at the hotel at 8:00 and return.

| Place | Open | Visit (h) |
|---|---|---|
| Temple | 6:00 to 11:00 | 1 |
| Museum | 10:00 to 13:00 | 1.5 |
| Fort | 9:00 to 17:00 | 2 |

Travel times in hours: Hotel-Fort 0.5, Hotel-Museum 1, Hotel-Temple 0.5, Fort-Museum 0.5, Fort-Temple 1, Museum-Temple 1. A visit must finish before closing; if you arrive early you wait.

There are $3! = 6$ orders.

| Order | Feasible? | Why / finish |
|---|---|---|
| Fort, Museum, Temple | No | Temple closed |
| Fort, Temple, Museum | No | Temple closed |
| Museum, Fort, Temple | No | Temple closed |
| Museum, Temple, Fort | No | Temple closed |
| Temple, Fort, Museum | No | Museum ends 14:30, after 13:00 |
| **Temple, Museum, Fort** | **Yes** | back at hotel 15:00 |

### The feasible schedule

| Activity | Start | End |
|---|---|---|
| Travel Hotel to Temple | 8:00 | 8:30 |
| Visit Temple | 8:30 | 9:30 |
| Travel to Museum | 9:30 | 10:30 |
| Visit Museum | 10:30 | 12:00 |
| Travel to Fort | 12:00 | 12:30 |
| Visit Fort | 12:30 | 14:30 |
| Return to hotel | 14:30 | 15:00 |

The tightest constraint (the temple closing early) forces it first. This is the **most constrained variable** idea from CSPs.

## Scaling up

With many places, checking all orders is factorial. Use:

- A* with an admissible estimate: remaining visit time plus a minimum spanning tree of travel times (needs travel times obeying the triangle inequality).
- Constraint propagation on time windows.
- Greedy insertion followed by 2-opt.

If not everything fits, maximise total **preference score** within time and budget (the orienteering problem).

## Contingencies

A train may be late or a place closed. Add conditional branches ("if museum closed, visit market") or monitor and replan.

## Worked example: when not everything fits

You have 6 hours. Travel between any two points (hotel included) takes 0.5 h.

| Place | Visit (h) | Preference score |
|---|---|---|
| Fort | 2 | 9 |
| Museum | 1.5 | 7 |
| Lake | 1 | 4 |
| Zoo | 3 | 8 |

| Feasible choice | Time used | Score |
|---|---|---|
| Fort, Museum | 5.0 | **16** |
| Museum, Zoo | 6.0 | 15 |
| Fort, Lake | 4.5 | 13 |
| Lake, Zoo | 5.5 | 12 |

Fort, Museum and Lake would need 6.5 h. Note that taking the highest scoring places one by one is not guaranteed to be best in general; this is a knapsack-like choice combined with routing.

## Common mistakes

- Ignoring travel time between places.
- Treating arrival before closing as enough when the visit must also finish.
- Not returning to the start.

## Exam notes

**Memorise**

- [ ] Actions with preconditions, effects, durations; time windows

**Likely questions**

1. **Which planning technique suits a long tour?** HTN with scheduling.
2. **How is it related to TSP?** It is TSP with time windows and optional stops.
3. **What is a hard versus soft constraint?** Opening hours must hold; preferences are optimised.
4. **How to handle delays?** Execution monitoring and replanning.
