---
title: "Constraint Satisfaction Problems"
summary: "Variables, domains and constraints, backtracking with MRV and forward checking, and AC-3."
---

# Constraint Satisfaction Problems

## The idea in plain language

Sometimes we do not care about the path, only about an assignment that obeys all the rules: a timetable with no clashes, a filled sudoku. Such problems are **CSPs**, and knowing the structure lets us prune early.

## Definition

A CSP is $(X, D, C)$: **variables** $X$, a **domain** $D_i$ of values for each, and **constraints** $C$ on which combinations are allowed. A **consistent** assignment breaks no constraint; a **complete** one gives every variable a value. A **solution** is both.

Constraints are **unary** (one variable), **binary** (two) or higher order (such as all different). A binary CSP has a **constraint graph** with variables as nodes.

## Backtracking search

```text
backtrack(assignment):
    if complete: return assignment
    var = select_unassigned_variable()
    for value in order_values(var):
        if value is consistent:
            assign var = value; do inference
            if no domain is empty:
                result = backtrack(assignment)
                if result: return result
            undo
    return failure
```

Assigning one variable per level works because order does not matter; there are $d^n$ leaves instead of $n!\,d^n$.

## Heuristics

| Heuristic | Rule | Why |
|---|---|---|
| **MRV** (minimum remaining values) | Pick the variable with fewest legal values | Fail early |
| **Degree** | Tie break: most constraints on unassigned variables | Reduces future branching |
| **LCV** (least constraining value) | Try the value that removes the fewest options from neighbours | Keeps flexibility |
| **Forward checking** | After assigning, delete clashing values from neighbours | Detects dead ends early |

## Worked example 1: trace with MRV, degree and forward checking

Variables A to F, colours R, G, B. Adjacent variables must differ.

```mermaid
flowchart LR
  A --- B
  A --- C
  B --- C
  B --- D
  C --- D
  C --- E
  D --- E
  D --- F
  E --- F
```

Ties after degree are broken alphabetically; values are tried in the order R, G, B.

| Step | Choose | Why | Domains of unassigned afterwards |
|---|---|---|---|
| 1 | C = R | highest degree (4) | A: GB, B: GB, D: GB, E: GB, F: RGB |
| 2 | D = G | MRV tie, D has most unassigned neighbours | A: GB, B: B, E: B, F: RB |
| 3 | B = B | only one value left | A: G, E: B, F: RB |
| 4 | E = B | one value left, more unassigned neighbours than A | A: G, F: R |
| 5 | A = G | one value | F: R |
| 6 | F = R | one value | none |

**Solution: A=G, B=B, C=R, D=G, E=B, F=R.** No backtracking was needed.

## Arc consistency (AC-3)

Arc $X \to Y$ is consistent if every value of $X$ has some supporting value in $Y$.

```text
queue = all arcs
while queue not empty:
    (X, Y) = pop
    remove values of X that have no support in Y
    if something was removed:
        if D(X) empty: return failure
        add arcs (Z, X) for every neighbour Z of X except Y
```

Time $O(cd^3)$ for $c$ constraints and domain size $d$.

## Worked example 2: AC-3 on X < Y < Z

All domains {1,2,3,4}. Queue starts with XY, YX, YZ, ZY.

| Arc | Removed | Domains X / Y / Z | Re-added |
|---|---|---|---|
| X to Y | 4 from X | 123 / 1234 / 1234 | none |
| Y to X | 1 from Y | 123 / 234 / 1234 | none (ZY already queued) |
| Y to Z | 4 from Y | 123 / 23 / 1234 | XY |
| Z to Y | 1, 2 from Z | 123 / 23 / 34 | none |
| X to Y | 3 from X | 12 / 23 / 34 | none |

Result: $X \in \{1,2\}$, $Y \in \{2,3\}$, $Z \in \{3,4\}$. AC-3 alone does not pick a solution; search is still needed.

Arc consistency is stronger than forward checking because it propagates between unassigned variables. Interleaving it with search is called **MAC** (maintaining arc consistency).

## Other ideas

- **Min conflicts** local search: start with a full assignment and repeatedly move a conflicted variable to the value with fewest conflicts. Very fast on large n-queens.
- **Tree structured** constraint graphs can be solved in $O(nd^2)$.
- **Cutset conditioning** assigns a few variables to turn the rest into a tree.

## Common mistakes

- Applying forward checking to all arcs; it only checks neighbours of the variable just assigned.
- Confusing MRV (which variable) with LCV (which value).
- Claiming an arc consistent CSP always has a solution. Three variables each needing to differ with only two colours are arc consistent but unsolvable.

## Exam notes

**Memorise**

- [ ] $(X, D, C)$; MRV, degree, LCV, forward checking
- [ ] AC-3 queue rule and $O(cd^3)$

**Likely questions**

1. **Define a CSP.** Variables, domains, constraints; find a consistent complete assignment.
2. **Why MRV?** It fails fast and prunes large subtrees.
3. **Forward checking versus arc consistency?** The latter also checks between unassigned variables.
4. **Is backtracking complete?** Yes for finite domains.
