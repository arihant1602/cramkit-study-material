---
title: "Heuristics and Greedy Best First Search"
summary: "Heuristic functions, admissibility, consistency, dominance and the greedy strategy."
---

# Heuristics and Greedy Best First Search

## The idea in plain language

A **heuristic** is an educated guess of how far a state is from the goal. With it, search can head in a promising direction. On a map, the straight line distance to the destination is a good guess.

## Heuristic function

$h(n)$ = estimated cost of the cheapest path from $n$ to a goal, with $h(\text{goal}) = 0$. **Informed search** uses it. **Best first search** expands the node with the best value of an evaluation function $f(n)$.

## Properties

- **Admissible**: never overestimates, $h(n) \le h^*(n)$, where $h^*$ is the true cost.
- **Consistent (monotone)**: for every successor $n'$ with step cost $c$, $h(n) \le c(n,n') + h(n')$. A triangle inequality.
- Consistent implies admissible. The reverse does not always hold.
- **Dominance**: if $h_2(n) \ge h_1(n)$ everywhere and both are admissible, $h_2$ is better: A* expands no more nodes (apart from ties).
- The maximum of several admissible heuristics, $h = \max(h_1, h_2)$, is admissible and dominates each.

## Inventing heuristics

| Method | Idea | Example |
|---|---|---|
| Relaxed problem | Drop a rule; the optimal cost of the easier problem is a lower bound | 8-puzzle: a tile may move anywhere (misplaced tiles), or to any adjacent square even if occupied (Manhattan) |
| Pattern database | Exact cost of a sub problem, stored in advance | Positions of tiles 1 to 4 |
| Learning from experience | Fit $h$ from solved instances | Weighted features |

## Worked example 1: 8-puzzle heuristics

```text
Start        Goal
2 8 3        1 2 3
1 6 4        8 _ 4
7 _ 5        7 6 5
```

**$h_1$, misplaced tiles** (blank not counted): tiles 2, 8, 1 and 6 are out of place, so $h_1 = 4$.

**$h_2$, Manhattan distance**: tile 1 is 1 move away, tile 2 is 1, tile 8 is 2, tile 6 is 1, the others 0. So $h_2 = 5$.

Both are admissible and $h_2 \ge h_1$.

## Greedy best first search

Expand the node with the smallest $h(n)$; $f(n) = h(n)$. It ignores the cost already paid.

## Worked example 2

Same graph as for uniform cost search, with these heuristic values:

| Node | S | A | B | C | D | G |
|---|---|---|---|---|---|---|
| $h$ | 9 | 8 | 7 | 5 | 2 | 0 |
| true $h^*$ | 11 | 10 | 8 | 6 | 3 | 0 |

Edges: S-A 1, S-B 4, A-B 2, A-C 5, A-D 12, B-C 2, C-D 3, C-G 7, D-G 3.

| Step | Expand | $h$ | Frontier after, node($h$) |
|---|---|---|---|
| 1 | S | 9 | B(7), A(8) |
| 2 | B | 7 | C(5), A(8) |
| 3 | C | 5 | G(0), D(2), A(8) |
| 4 | G | 0 | goal |

Path **S, B, C, G**, cost $4+2+7 = 13$. The optimal cost is 11, so greedy search is **not optimal**.

## Properties of greedy search

| Property | Value |
|---|---|
| Complete | No in tree form (can loop); yes for graph search in finite spaces |
| Optimal | No |
| Time and space | $O(b^m)$ worst case; far better with a good $h$ |

## Effective branching factor

If A* generates $N$ nodes and finds a solution at depth $d$, then $b^*$ solves $N+1 = 1 + b^* + (b^*)^2 + \dots + (b^*)^d$. A good heuristic has $b^*$ near 1.

Example: $N = 52$ at $d = 5$ gives $b^* \approx 1.92$.

## Common mistakes

- Thinking admissible means "close to the true value". It only means never above it; $h = 0$ is admissible but useless.
- Counting the blank in misplaced tiles.
- Using $g$ in greedy search.

## Exam notes

**Memorise**

- [ ] Admissible: $h \le h^*$. Consistent: $h(n) \le c + h(n')$
- [ ] Greedy: $f = h$, not optimal

**Likely questions**

1. **Give two admissible heuristics for the 8-puzzle.** Misplaced tiles and Manhattan distance.
2. **Which is better and why?** Manhattan, because it dominates.
3. **Is greedy best first optimal?** No; it ignores path cost.
4. **How do relaxed problems help?** Their exact solution cost is an admissible heuristic.
