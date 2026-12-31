---
title: "Analysis of Planning Approaches"
summary: "Comparing state space, SAT, graph based, partial order, hierarchical and nondeterministic planning."
---

# Analysis of Planning Approaches

## The idea in plain language

No planner is best everywhere. Choose by the **environment** (certain or not) and the **structure** of the problem (independent subgoals, known decompositions, time and resources).

## Comparison

| Approach | Core idea | Strengths | Weaknesses | Suits |
|---|---|---|---|---|
| Forward search with heuristics | A* over states | Strong automatic heuristics | Big branching | Most classical problems |
| Backward search | Regress goals | Ignores irrelevant actions | Hard to guide | Few relevant actions |
| Graphplan | Graph with mutex | Polynomial structure, lower bounds | Ground, propositional | Parallel actions |
| SATPlan | Encode as SAT | Very good solvers | Encoding grows with horizon | Short, constrained plans |
| Partial order | Refine plans | Flexible ordering, explainable | Weak heuristics | Loosely coupled subgoals |
| HTN | Decompose tasks | Scales very well | Needs hand written methods | Logistics, manufacturing |
| CSP / scheduling | Time and resource constraints | Handles deadlines | Usually after planning | Job shops |
| Contingent / online | Branch or replan | Handles uncertainty | Large trees | Robots |

## Planning and search

```mermaid
flowchart TD
  Q{"Outcomes certain and fully observed?"}
  Q -- "yes" --> H{"Known task decompositions?"}
  Q -- "no" --> S{"Can it sense?"}
  H -- "yes" --> HTN["HTN planning"]
  H -- "no" --> F["Heuristic search, SATPlan or Graphplan"]
  S -- "yes" --> C["Contingent or online planning"]
  S -- "no" --> CF["Sensorless planning"]
```

## Properties to compare

- **Soundness**: returned plans really work.
- **Completeness**: finds a plan if one exists.
- **Optimality**: shortest or cheapest.
- **Efficiency**: time and memory.
- **Expressiveness**: time, resources, uncertainty.

## Subgoal interaction

Subgoals are **serialisable** if they can be achieved in some order without undoing earlier ones. Non-serialisable subgoals, as in the Sussman anomaly, make naive goal by goal planning fail.

## Worked example: choose an approach

| Problem | Choice | Reason |
|---|---|---|
| Stacking 5 blocks | Heuristic search or Graphplan | Small, deterministic |
| Organising a conference | HTN | Known task structure |
| Exam timetable | CSP | Constraints, no action sequence |
| Robot on an uneven floor | Online replanning | Actions can fail |
| Factory with shared machines | Planning plus scheduling | Time and resources |

## Limits of classical planning

It cannot express probabilities (use Markov decision processes), continuous change, other agents, or preferences beyond step cost without extensions.

## Worked example: subgoal interaction

A room must be painted and its floor polished. Painting drips onto the floor and spoils a polish.

| Order | Result |
|---|---|
| Polish, then paint | Polish is undone; polish again (3 actions) |
| Paint, then polish | Both goals hold (2 actions) |

The subgoals are serialisable, but only in one order. A goal by goal planner that picks the wrong order does extra work. In the Sussman anomaly, finishing either goal completely before starting the other is wrong in both orders.

The delete list reveals this: painting deletes $Polished$, so a planner should order it first. A heuristic that ignores delete lists cannot see the problem.

## Common mistakes

- Comparing approaches without naming the criteria.
- Claiming SATPlan cannot find optimal length plans; incremental horizons give the shortest.
- Using classical planning for an uncertain problem without comment.

## Exam notes

**Memorise**

- [ ] One strength and one weakness for each approach
- [ ] Serialisable subgoals

**Likely questions**

1. **Which planner for known procedures?** HTN.
2. **Is planning easy?** No, PSPACE-complete for classical STRIPS.
3. **Which handles uncertainty?** Contingent and online planning; MDPs for probabilities.
4. **Why are heuristics important?** State spaces are exponential in the number of fluents.
