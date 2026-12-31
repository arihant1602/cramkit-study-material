---
title: "Algorithms and Heuristics for Classical Planning"
summary: "Forward, backward, SAT and partial order planning, and heuristics from relaxed problems."
---

# Algorithms and Heuristics for Classical Planning

## The idea in plain language

You can search from the initial state **forwards**, from the goal **backwards**, or search among **plans** rather than states.

## Forward (progression) search

State = set of fluents. Actions = all applicable ground actions. Goal test = goal fluents included. Any search algorithm works (BFS, A*).

Problem: the **branching factor** can be huge, including many irrelevant actions. A cargo problem with 10 airports, 5 planes each, and 20 packages per airport can have thousands of applicable actions in one state. Good heuristics are essential.

## Backward (regression) search

Start from the goal and regress it through **relevant** actions: those that add at least one goal literal and delete none.

$$g' = (g - \text{ADD}(a)) \cup \text{PRECOND}(a)$$

It considers fewer actions, but works with **sets** of states (partial descriptions), which makes heuristics harder to design.

## Worked example

Delivery: actions Pick(a), Drop(a), Move(a,b); initial {At(A), PkgAt(A), Free}; goal {PkgAt(B)}.

### Progression (breadth first)

| Level | State reached | Via |
|---|---|---|
| 0 | At(A), PkgAt(A), Free | |
| 1 | At(B), PkgAt(A), Free | Move(A,B) |
| 1 | At(A), Holding | Pick(A) |
| 2 | At(B), Holding | Move(A,B) after Pick |
| 3 | At(B), PkgAt(B), Free | Drop(B), goal |

### Regression

| Step | Goal set | Action regressed |
|---|---|---|
| 0 | PkgAt(B) | |
| 1 | At(B), Holding | Drop(B) |
| 2 | At(A), Holding | Move(A,B) |
| 3 | At(A), PkgAt(A), Free | Pick(A) |

The final set is contained in the initial state, so the plan is Pick(A), Move(A,B), Drop(B).

## Planning as satisfiability (SATPlan)

Translate the problem with a horizon $t$ into propositional logic:

1. Initial state at time 0.
2. Goal at time $t$.
3. **Successor state axioms**: a fluent is true at $t+1$ iff an action made it true, or it was true and no action made it false.
4. Precondition axioms and action exclusion axioms.

Call a SAT solver for $t = 0, 1, 2, \dots$; the first satisfiable $t$ gives a shortest plan.

## Partial order planning

Search in **plan space**. Start with only Start and Finish, then fix **flaws**:

- **Open precondition**: add an action or link an existing one that provides it (a causal link $A \xrightarrow{p} B$).
- **Threat**: an action that deletes $p$ could fall between $A$ and $B$; order it before $A$ (demotion) or after $B$ (promotion).

**Least commitment**: order actions only when necessary.

```mermaid
flowchart LR
  S["Start"] --> L["Left sock"]
  S --> R["Right sock"]
  L --> LS["Left shoe"]
  R --> RS["Right shoe"]
  LS --> F["Finish"]
  RS --> F
```

This single partial plan covers $4!/(2!\cdot2!) = 6$ total orders.

## Comparison

| Method | Searches | Strength | Weakness |
|---|---|---|---|
| Progression | States | Strong heuristics available | Large branching |
| Regression | Goal sets | Relevant actions only | Weak heuristics |
| SATPlan | Truth assignments | Uses fast SAT solvers | Large encodings |
| Partial order | Plans | Flexible, explainable | Slower on large problems |
| Graphplan | Planning graph | Good pruning | Propositional only |


## Heuristics for planning

Because actions have a standard form, a computer can **automatically relax** a problem and use the easier problem's cost as a guess, with no domain specific work.

## Relaxations

| Heuristic | Relaxation | Admissible? |
|---|---|---|
| **Ignore preconditions** | Every action always applicable; count actions needed to cover the goals (set cover) | Exact version yes; greedy set cover no |
| **Ignore delete lists** ($h^+$) | Nothing ever becomes false; progress is monotone | Yes, but computing it exactly is NP-hard |
| $h_{max}$ | Cost of a set = cost of its most expensive member | Yes |
| $h_{add}$ | Cost of a set = sum of member costs (assumes independent subgoals) | No |
| **State abstraction** | Drop some fluents or merge states | Yes |
| **Subgoal decomposition** | Solve goals separately | Max yes; sum only if independent |
| **FF heuristic** | Length of a relaxed plan extracted from a planning graph | No |

For $h_{max}$ and $h_{add}$ with delete lists ignored:

$$h(p) = 0 \text{ if } p \in s; \quad\text{else}\quad h(p) = \min_{a \text{ adds } p} \Big(1 + h(\text{PRECOND}(a))\Big)$$

## Worked example: blocks world

Initial: C on A; A and B on the table. Goal: $On(A,B) \land On(B,C)$.

Costs under delete relaxation:

- $On(B,C)$: Move(B, Table, C) is applicable now, cost **1**.
- $On(A,B)$: needs Clear(A), which costs 1 (move C off A). So cost **2**.

| Heuristic | Value | True cost |
|---|---|---|
| $h_{max}$ | 2 | 3 |
| $h_{add}$ | 3 | 3 |

### Using $h_{add}$ to choose the first move

| Move | $h_{add}$ afterwards | True remaining cost |
|---|---|---|
| Move(C, A, Table) | 2 | 2 |
| Move(B, Table, C) | 3 | 4 |
| Move(C, A, B) | 4 | 3 |

$h_{add}$ correctly picks moving C to the table. Stacking B on C first satisfies a goal at once but is a trap.

## Example: ignore preconditions

Goal $On(A,B)\land On(B,C)$ with each move achieving at most one of these: $h = 2$. It is a lower bound on the true cost 3.

## Domain independent pruning

- **Symmetry reduction**: treat interchangeable objects alike.
- **Preferred actions**: try actions from the relaxed plan first.
- **Serialisable subgoals**: an order in which no subgoal needs undoing.

## Common mistakes

- Regressing with an action that deletes part of the goal.
- Ordering all actions in partial order planning.
- Saying $h_{add}$ is admissible. It counts shared steps twice.
- Forgetting that ignoring delete lists still keeps preconditions.

## Exam notes

**Memorise**

- [ ] Regression formula; relevant action
- [ ] Causal link and threat
- [ ] Four relaxations; max versus add

**Likely questions**

1. **Progression versus regression?** From the initial state versus from the goal.
2. **What is a relevant action?** One that achieves some goal literal without undoing another.
3. **How is a threat removed?** Promotion or demotion.
4. **Which is admissible, $h_{max}$ or $h_{add}$?** $h_{max}$.
5. **What does ignoring delete lists mean?** Effects only add facts.
