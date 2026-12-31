---
title: "Planning Graphs and Graphplan"
summary: "Levels, mutex relations, heuristics from the graph and the Graphplan algorithm."
---

# Planning Graphs and Graphplan

## The idea in plain language

A **planning graph** is a compact picture of what *could* be true after 1, 2, 3 steps, together with which pairs of things **cannot** be true together. It is built in polynomial time and tells you a lower bound on the plan length.

## Structure

Alternating levels: $S_0, A_0, S_1, A_1, S_2, \dots$

- $S_0$: literals true initially.
- $A_i$: actions whose preconditions appear in $S_i$ without mutex, plus **persistence (no-op)** actions that carry each literal forward.
- $S_{i+1}$: all effects of actions in $A_i$.

It **levels off** when two consecutive literal levels are identical (including mutexes).

## Mutex rules

Two **actions** at a level are mutex if:

1. **Inconsistent effects**: one negates an effect of the other.
2. **Interference**: an effect of one negates a precondition of the other.
3. **Competing needs**: their preconditions are mutex.

Two **literals** are mutex if one is the negation of the other, or **every pair** of actions that could produce them is mutex (**inconsistent support**).

## Worked example: have cake and eat it too

```text
Init(Have(Cake))
Goal(Have(Cake) ∧ Eaten(Cake))
Action(Eat,  PRECOND: Have(Cake),  EFFECT: ¬Have(Cake) ∧ Eaten(Cake))
Action(Bake, PRECOND: ¬Have(Cake), EFFECT: Have(Cake))
```

| Level | Contents |
|---|---|
| $S_0$ | Have, ¬Eaten |
| $A_0$ | Eat, keep Have, keep ¬Eaten |
| $S_1$ | Have, ¬Have, Eaten, ¬Eaten |
| $A_1$ | Eat, Bake, keep Have, keep ¬Have, keep Eaten, keep ¬Eaten |
| $S_2$ | Have, ¬Have, Eaten, ¬Eaten |

```mermaid
flowchart LR
  h0["S0: Have"] --> eat0["A0: Eat"]
  eat0 --> e1["S1: Eaten"]
  eat0 --> nh1["S1: not Have"]
  h0 --> k0["keep Have"]
  k0 --> h1["S1: Have"]
  nh1 --> bake["A1: Bake"]
  bake --> h2["S2: Have"]
  e1 --> ke["keep Eaten"]
  ke --> e2["S2: Eaten"]
```

**Mutex at A0**: Eat with keep Have (inconsistent effects, interference); Eat with keep ¬Eaten.

**Mutex at S1**: (Have, Eaten), because Have comes only from persistence and Eaten only from Eat, and those are mutex. So the goal is **not** achievable in one step.

**At S2**: Bake and keep Eaten are **not** mutex, so Have and Eaten can both hold. Goal level = 2. Plan: **Eat, Bake**.

## Heuristics from the graph

The **level cost** of a literal is the first level where it appears.

| Heuristic | Definition | Cake | Admissible |
|---|---|---|---|
| Max level | Largest level cost of any goal | 1 | Yes |
| Level sum | Sum of level costs | 0 + 1 = 1 | No |
| Set level | First level with all goals present and no pair mutex | 2 | Yes |

For the blocks problem (C on A; goal On(A,B), On(B,C)): level costs are On(A,B) = 2 and On(B,C) = 1, so max = 2, sum = 3, set level = 3 (equal to the true cost).

If a goal is absent, or a pair remains mutex, when the graph levels off, the problem is **unsolvable**. The converse does not hold: non mutex goals may still be impossible (only pairs are checked).

## Graphplan

```text
graph = initial level
nogoods = empty
for t = 0, 1, 2, ...:
    if all goals are in S_t and pairwise non mutex:
        plan = EXTRACT(graph, goals, t)          # backward search
        if plan found: return plan
    if graph and nogoods have levelled off: return failure
    graph = EXPAND(graph)
```

**Extraction**: at the last level choose non mutex actions covering all goals; their preconditions become goals one level earlier; repeat to $S_0$. Record failed goal sets as **no-goods**.

Because non mutex actions at one level may run in any order, a level can hold several actions.

## Size

For $l$ literals and $a$ actions, each $S$ level has at most $l$ nodes and $O(l^2)$ mutex links; each $A$ level at most $a+l$ nodes and $O((a+l)^2)$ links. It levels off because literals and actions only grow and mutexes only shrink.

## Common mistakes

- Omitting persistence actions.
- Checking mutex only between negations.
- Using level sum and calling it admissible.

## Exam notes

**Memorise**

- [ ] Three action mutex types plus inconsistent support
- [ ] Three heuristics; levelling off

**Likely questions**

1. **What is a no-op?** An action that keeps a literal true.
2. **Define interference.** One action deletes another's precondition.
3. **Is the planning graph exponential?** No, polynomial.
4. **What does levelling off without the goals mean?** No plan exists.
