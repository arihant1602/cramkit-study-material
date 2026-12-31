---
title: "A* Search"
summary: "Combining path cost and heuristic, a full trace, and why A* is optimal."
---

# A* Search

## The idea in plain language

Greedy search looks only ahead, uniform cost only behind. **A\*** adds both: the cost already paid plus the estimated cost to go.

$$f(n) = g(n) + h(n)$$

$g(n)$ is the cost from the start to $n$, $h(n)$ the estimated cost from $n$ to a goal, so $f(n)$ estimates the cheapest solution through $n$.

## Algorithm

```text
open = priority queue on f, containing start
while open not empty:
    n = node with smallest f
    if n is goal: return path
    move n to closed
    for each successor m:
        g_new = g(n) + cost(n, m)
        if m is unseen or g_new < g(m):
            g(m) = g_new; parent(m) = n
            put m in open (re-open it if it was closed)
return failure
```

## Worked example

```mermaid
flowchart LR
  S -- 1 --> A
  S -- 4 --> B
  A -- 2 --> B
  A -- 5 --> C
  A -- 12 --> D
  B -- 2 --> C
  C -- 3 --> D
  C -- 7 --> G
  D -- 3 --> G
```

| Node | S | A | B | C | D | G |
|---|---|---|---|---|---|---|
| $h$ | 9 | 8 | 7 | 5 | 2 | 0 |

Each open entry is node: $g + h = f$.

| Step | Expand | New or improved entries | Open after |
|---|---|---|---|
| 1 | S (f=9) | A: 1+8=9, B: 4+7=11 | A(9), B(11) |
| 2 | A (f=9) | B: 3+7=10, C: 6+5=11, D: 13+2=15 | B(10), C(11), D(15) |
| 3 | B (f=10) | C improves: 5+5=10 | C(10), D(15) |
| 4 | C (f=10) | D improves: 8+2=10, G: 12+0=12 | D(10), G(12) |
| 5 | D (f=10) | G improves: 11+0=11 | G(11) |
| 6 | G (f=11) | goal | |

**Solution: S, A, B, C, D, G, cost 11**, which is optimal. Greedy search on the same data returned cost 13.

Note the $f$ values of expanded nodes never decrease (9, 9, 10, 10, 10, 11). That happens because this $h$ is consistent.

## Why A* is optimal

**Tree search with admissible $h$.** Suppose a suboptimal goal $G_2$ is in the open list. Some node $n$ on an optimal path is also there. Then

$$f(n) = g(n) + h(n) \le g(n) + h^*(n) = C^*$$

and $f(G_2) = g(G_2) > C^*$. So $f(n) < f(G_2)$ and $n$ is expanded first. A suboptimal goal is never chosen.

**Graph search** that never reopens closed nodes needs **consistency**. With consistency, for successor $n'$:

$$f(n') = g(n) + c + h(n') \ge g(n) + h(n) = f(n)$$

so $f$ is non-decreasing along paths, and a node is closed only when its cheapest $g$ is known.

## Properties

| Property | Value |
|---|---|
| Complete | Yes, with finite $b$ and step costs at least $\epsilon > 0$ |
| Optimal | Admissible (tree search), consistent (graph search without reopening) |
| Time | Exponential in the worst case |
| Space | Keeps all generated nodes: the main limitation |
| Optimally efficient | With consistent $h$, no other optimal algorithm using the same information is guaranteed to expand fewer nodes (up to ties) |

A* expands all nodes with $f < C^*$, some with $f = C^*$, and none with $f > C^*$.

## Variants

- **Weighted A\***: $f = g + W h$ with $W > 1$. Faster; with admissible $h$ the cost is at most $W C^*$.
- **IDA\***, **RBFS**, **SMA\***: reduce memory.

| $f$ | Algorithm |
|---|---|
| $g$ | Uniform cost |
| $h$ | Greedy best first |
| $g+h$ | A* |

## Common mistakes

- Adding $h$ values along the path. Only $g$ accumulates; use $h$ of the current node once.
- Stopping when G first enters open (here at f = 12).
- Not updating parent pointers when a cheaper path appears.

## Exam notes

**Memorise**

- [ ] $f = g + h$; admissible and consistent definitions
- [ ] Optimality proof with $f(n) \le C^* < f(G_2)$

**Likely questions**

1. **When is A\* optimal?** Admissible heuristic for tree search; consistent for graph search.
2. **What if $h = 0$?** It becomes uniform cost search.
3. **What if $h = h^*$?** It goes straight along optimal paths.
4. **Main drawback?** Memory.
