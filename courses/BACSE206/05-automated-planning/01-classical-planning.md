---
title: "Classical Planning and PDDL"
summary: "The planning problem, its assumptions, states as fluents and action schemas with preconditions and effects."
---

# Classical Planning and PDDL

## The idea in plain language

**Planning** is finding a sequence of actions that achieves a goal. Search can do this, but planning describes states and actions in a **structured logical form**, so that general algorithms and heuristics can exploit it.

## Classical assumptions

The environment is **fully observable, deterministic, static, discrete**, with a **single agent**, and actions have no duration.

## Representation (STRIPS and PDDL)

- **State**: a set of ground, function free atoms (**fluents**) that are true, such as $At(P1, Pune)$.
- **Closed world assumption**: anything not listed is false.
- **Unique names**: different constants are different objects.
- **Action schema**: name, parameters, **precondition**, **effect**.
- **Goal**: a conjunction of literals; variables are existentially quantified.

A ground action $a$ is **applicable** in state $s$ if $s$ satisfies its preconditions. Result:

$$\text{RESULT}(s,a) = (s - \text{DEL}(a)) \cup \text{ADD}(a)$$

where DEL holds the negated effects and ADD the positive ones. Unmentioned fluents persist, which handles the **frame problem** simply.

## Worked example: a delivery robot

```text
Action(Move(r, a, b),
  PRECOND: At(r, a) ∧ Path(a, b)
  EFFECT:  At(r, b) ∧ ¬At(r, a))

Action(Pick(r, p, a),
  PRECOND: At(r, a) ∧ PkgAt(p, a) ∧ Free(r)
  EFFECT:  Holding(r, p) ∧ ¬PkgAt(p, a) ∧ ¬Free(r))

Action(Drop(r, p, a),
  PRECOND: At(r, a) ∧ Holding(r, p)
  EFFECT:  PkgAt(p, a) ∧ Free(r) ∧ ¬Holding(r, p))
```

Initial: $At(R, A)$, $PkgAt(P, A)$, $Free(R)$, $Path(A,B)$, $Path(B,A)$. Goal: $PkgAt(P, B)$.

| Step | Action | State after (static Path facts omitted) |
|---|---|---|
| 0 | | At(R,A), PkgAt(P,A), Free(R) |
| 1 | Pick(R,P,A) | At(R,A), Holding(R,P) |
| 2 | Move(R,A,B) | At(R,B), Holding(R,P) |
| 3 | Drop(R,P,B) | At(R,B), PkgAt(P,B), Free(R) |

The goal holds: a plan of length 3, and no shorter plan exists.

## Complexity

**PlanSAT** asks whether any plan exists; **Bounded PlanSAT** asks for one of length at most $k$. For propositional STRIPS style planning both are decidable and **PSPACE-complete**. With function symbols PlanSAT becomes only semi-decidable.

## Why not just use logic or plain search?

| Approach | Drawback |
|---|---|
| Atomic state search | Heuristics must be hand made for each problem |
| Theorem proving with situation calculus | Frame axioms, very large search |
| Factored planning | Domain independent heuristics from the action descriptions |

## Second example: air cargo

```text
Action(Load(c, p, a),   PRECOND: At(c,a) ∧ At(p,a),  EFFECT: In(c,p) ∧ ¬At(c,a))
Action(Unload(c, p, a), PRECOND: In(c,p) ∧ At(p,a),  EFFECT: At(c,a) ∧ ¬In(c,p))
Action(Fly(p, from, to), PRECOND: At(p,from),        EFFECT: At(p,to) ∧ ¬At(p,from))
```

Initially cargo C1 is at Pune, C2 at Delhi and the plane at Pune. Goal: C1 at Delhi and C2 at Pune.

| Step | Action |
|---|---|
| 1 | Load(C1, P, Pune) |
| 2 | Fly(P, Pune, Delhi) |
| 3 | Unload(C1, P, Delhi) |
| 4 | Load(C2, P, Delhi) |
| 5 | Fly(P, Delhi, Pune) |
| 6 | Unload(C2, P, Pune) |

Each cargo needs a load and an unload, and the plane must fly both ways, so 6 is the minimum. When writing schemas, add conditions such as $from \ne to$ to avoid actions like flying from a city to itself.

## Common mistakes

- Forgetting delete effects, so the robot is in two rooms.
- Using variables in the initial state.
- Writing $\lnot$ fluents in the initial state; false facts are simply omitted.

## Exam notes

**Memorise**

- [ ] Precondition, add list, delete list; RESULT formula
- [ ] Closed world assumption

**Likely questions**

1. **What is a fluent?** A fact whose truth can change.
2. **What is the closed world assumption?** Unlisted facts are false.
3. **What is an action schema?** A lifted description covering many ground actions.
4. **What are the classical assumptions?** Observable, deterministic, static, discrete, single agent.
