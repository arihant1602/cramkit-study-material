---
title: "Iterative Deepening A* (IDA*)"
summary: "Depth first search with a growing f-cost bound, traced iteration by iteration."
---

# Iterative Deepening A* (IDA*)

## The idea in plain language

A* runs out of memory. **IDA\*** does repeated depth first searches, cutting off any node whose $f = g + h$ exceeds a **bound**. Each new bound is the smallest $f$ that was cut off last time.

## Algorithm

```text
bound = h(start)
loop:
    next = infinity
    DFS from start:
        f = g + h
        if f > bound: next = min(next, f); backtrack
        if node is goal: return path
        else explore children (skip states already on the current path)
    if next == infinity: return failure
    bound = next
```

It is different from iterative deepening, which bounds **depth**; IDA* bounds **f**.

## Worked example

Edges: S-A 1, S-B 4, A-B 2, A-C 5, A-D 12, B-C 2, C-D 3, C-G 7, D-G 3. Heuristic: S=9, A=8, B=7, C=5, D=2, G=0.

### Iteration 1, bound = h(S) = 9

| Node (path) | g | h | f | Action |
|---|---|---|---|---|
| S | 0 | 9 | 9 | expand |
| S A | 1 | 8 | 9 | expand |
| S A B | 3 | 7 | 10 | cut |
| S A C | 6 | 5 | 11 | cut |
| S A D | 13 | 2 | 15 | cut |
| S B | 4 | 7 | 11 | cut |

Smallest cut value: **10**.

### Iteration 2, bound = 10

| Node (path) | g | f | Action |
|---|---|---|---|
| S | 0 | 9 | expand |
| S A | 1 | 9 | expand |
| S A B | 3 | 10 | expand |
| S A B C | 5 | 10 | expand |
| S A B C D | 8 | 10 | expand |
| S A B C D G | 11 | 11 | cut |
| S A B C G | 12 | 12 | cut |
| S A C | 6 | 11 | cut |
| S A D | 13 | 15 | cut |
| S B | 4 | 11 | cut |

Smallest cut value: **11**.

### Iteration 3, bound = 11

The search follows S, A, B, C, D, G, all with $f \le 11$. **Goal found, cost 11.**

Bounds used: 9, 10, 11.

## Code

```python
import math

G = {"S": [("A", 1), ("B", 4)], "A": [("B", 2), ("C", 5), ("D", 12)],
     "B": [("C", 2)], "C": [("D", 3), ("G", 7)], "D": [("G", 3)], "G": []}
h = {"S": 9, "A": 8, "B": 7, "C": 5, "D": 2, "G": 0}

def search(path, g, bound):
    n = path[-1]
    f = g + h[n]
    if f > bound:
        return f, None
    if n == "G":
        return g, path
    smallest = math.inf
    for m, c in G[n]:
        if m not in path:
            t, found = search(path + [m], g + c, bound)
            if found:
                return t, found
            smallest = min(smallest, t)
    return smallest, None

def ida_star():
    bound = h["S"]
    while bound < math.inf:
        t, found = search(["S"], 0, bound)
        if found:
            return t, found
        bound = t

print(ida_star())
```

Output: `(11, ['S', 'A', 'B', 'C', 'D', 'G'])`.

## Properties

| Property | Value |
|---|---|
| Complete | Yes, under the same conditions as A* |
| Optimal | Yes, with admissible $h$ |
| Space | $O(bd)$, only the current path |
| Time | Good when many nodes share $f$ values; poor when every node has a different $f$ (then each iteration adds only one node) |

A common fix for the poor case is to raise the bound by at least a fixed amount $\delta$, giving a solution within $\delta$ of optimal.

## A* versus IDA*

| | A* | IDA* |
|---|---|---|
| Memory | Exponential | Linear |
| Data structure | Priority queue plus closed set | Recursion stack |
| Repeated expansions | Few | Many |
| Best for | Moderate problems | Large puzzles with integer costs, such as 15-puzzle |

## Common mistakes

- Setting the new bound to old bound + 1 instead of the smallest exceeded $f$.
- Cutting nodes with $f$ equal to the bound. Only $f > \text{bound}$ is cut.
- Carrying visited lists between iterations.

## Exam notes

**Memorise**

- [ ] Initial bound $h(start)$; new bound is the minimum exceeded $f$
- [ ] Linear space, optimal with admissible $h$

**Likely questions**

1. **Why use IDA\*?** A* quality with little memory.
2. **What is the worst case?** All $f$ values distinct, causing many iterations.
3. **How is it different from IDDFS?** The cutoff is on $f$, not depth.
4. **What is stored?** The current path.
