---
title: "Planning in Nondeterministic Domains"
summary: "Sensorless, contingency and online planning, belief states and AND-OR search."
---

# Planning in Nondeterministic Domains

## The idea in plain language

The world may be **partly hidden** and actions may have **several possible outcomes**. A fixed list of actions is then not enough. The agent either makes plans that work in every case, plans that branch on what it sees, or plans as it goes.

## Approaches

| Approach | Sensing | Plan form |
|---|---|---|
| **Sensorless (conformant)** | None | A sequence that works from every possible state |
| **Contingency (conditional)** | Yes | A tree: if observation then ... else ... |
| **Online with replanning** | During execution | Plan, act, monitor, repair |

A **belief state** is the set of physical states the agent thinks it may be in.

## The vacuum world

Two squares A and B, each dirty or clean; the agent is in one of them: $2\times2\times2 = 8$ states. Actions: Left, Right, Suck.

## Sensorless plan

Deterministic actions, no sensors. Start belief: all 8 states.

| Action | Belief after | Size |
|---|---|---|
| start | all states | 8 |
| Right | agent in B, any dirt | 4 |
| Suck | agent in B, B clean | 2 |
| Left | agent in A, B clean | 2 |
| Suck | agent in A, both clean | 1 |

The sequence **Right, Suck, Left, Suck** reaches the goal without ever sensing. Actions **coerce** the world into a known state.

## Erratic actions and AND-OR search

Suppose Suck on a dirty square cleans it and **sometimes** the other too; on a clean square it sometimes deposits dirt.

In an **AND-OR tree**, **OR nodes** are the agent's choices and **AND nodes** are the possible outcomes, all of which must be handled.

Start: agent in A, both dirty.

```text
Suck;
if B is clean:  done
else:           Right; Suck
```

Check: after the first Suck, A is clean. If B also became clean we are done; otherwise move right and Suck the dirty square, which cleans B (and possibly A, already clean).

```mermaid
flowchart TD
  S0["OR: A, both dirty"] --> a["AND: Suck"]
  a --> g1["both clean: goal"]
  a --> s2["OR: A clean, B dirty"]
  s2 --> r["Right"]
  r --> s3["OR: in B, B dirty"]
  s3 --> a2["AND: Suck"]
  a2 --> g2["goal"]
```

## Cyclic plans

If moving can **fail** (slippery floor), no acyclic plan is guaranteed. A **while** loop, "while still in A: Right", works if every outcome eventually happens.

## Contingency planning with sensing

PDDL is extended with **percept schemas**, for example "if at a square, perceive whether it is dirty". Belief update after action $a$ and percept $o$: **predict** the states reachable by $a$, then keep those consistent with $o$.

## Online planning

```mermaid
flowchart LR
  P["Plan"] --> E["Execute next action"]
  E --> M["Monitor"]
  M -- "as expected" --> E
  M -- "failure" --> R["Repair or replan"]
  R --> E
```

Monitoring levels: **action** (preconditions hold?), **plan** (will the rest still work?), **goal** (is there now a better goal?).

## Common mistakes

- Treating AND nodes like OR nodes: every outcome needs a subplan.
- Assuming no sensing means no solution.
- Confusing nondeterministic (set of outcomes) with stochastic (probabilities).

## Exam notes

**Memorise**

- [ ] Sensorless, contingent, online; belief state
- [ ] AND versus OR nodes

**Likely questions**

1. **What is a conformant plan?** One that works without observations.
2. **How many belief states for 8 physical states?** $2^8 = 256$ including the empty set.
3. **When is replanning useful?** When the model is imperfect or failures are rare.
4. **What is a cyclic solution?** A plan with a loop that retries until success.
