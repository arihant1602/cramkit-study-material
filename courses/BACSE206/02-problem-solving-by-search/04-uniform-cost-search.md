---
title: "Uniform Cost Search"
summary: "Expanding the cheapest path first to get an optimal solution with unequal step costs."
---

# Uniform Cost Search

## The idea in plain language

When steps have different costs, the fewest steps is not the cheapest route. **Uniform cost search (UCS)** always expands the frontier node with the **lowest path cost so far**, $g(n)$. It is essentially Dijkstra's algorithm aimed at a goal.

## Algorithm

```text
frontier = priority queue ordered by g, containing start with g = 0
while frontier not empty:
    node = remove lowest g
    if node is goal: return path          (test on EXPANSION, not generation)
    for each child:
        g_new = node.g + step_cost
        if child not reached or g_new < its best g:
            record g_new and parent; insert child
```

Testing the goal on expansion matters: the first time a goal is **generated** it may be via an expensive edge.

## Worked example

Edges: S-A 1, S-B 4, A-B 2, A-C 5, A-D 12, B-C 2, C-D 3, C-G 7, D-G 3 (all directed, left to right).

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

Frontier entries are node(cost). Replaced costlier entries are removed.

| Step | Expand | g | Updates | Frontier after |
|---|---|---|---|---|
| 1 | S | 0 | A=1, B=4 | A(1), B(4) |
| 2 | A | 1 | B improves to 3, C=6, D=13 | B(3), C(6), D(13) |
| 3 | B | 3 | C improves to 5 | C(5), D(13) |
| 4 | C | 5 | D improves to 8, G=12 | D(8), G(12) |
| 5 | D | 8 | G improves to 11 | G(11) |
| 6 | G | 11 | goal | |

**Optimal path: S, A, B, C, D, G with cost 11.** Note that G was first generated with cost 12, and stopping then would have been wrong.

## Code

```python
import heapq

G = {"S": [("A", 1), ("B", 4)], "A": [("B", 2), ("C", 5), ("D", 12)],
     "B": [("C", 2)], "C": [("D", 3), ("G", 7)], "D": [("G", 3)], "G": []}

def ucs(start, goal):
    heap = [(0, start, [start])]
    done = set()
    while heap:
        g, n, path = heapq.heappop(heap)
        if n in done:
            continue
        if n == goal:
            return g, path
        done.add(n)
        for m, c in G[n]:
            if m not in done:
                heapq.heappush(heap, (g + c, m, path + [m]))

print(ucs("S", "G"))
```

Output: `(11, ['S', 'A', 'B', 'C', 'D', 'G'])`.

## Properties

| Property | Value |
|---|---|
| Complete | Yes, if every step costs at least some $\epsilon > 0$ and $b$ is finite |
| Optimal | Yes, with non-negative costs |
| Time and space | $O(b^{1+\lfloor C^*/\epsilon \rfloor})$ |

**Why optimal:** nodes leave the queue in order of increasing $g$. When a goal leaves, every other frontier path already costs at least as much, and extending a path never lowers its cost.

A zero cost cycle could be followed forever in tree search, which is why $\epsilon > 0$ is required. Negative costs break the argument.

## UCS compared with others

| | BFS | UCS | A* |
|---|---|---|---|
| Order key | depth | $g$ | $g + h$ |
| Uses heuristic | No | No | Yes |
| Optimal with unequal costs | No | Yes | Yes (with admissible $h$) |

With equal step costs UCS explores level by level like BFS. UCS is A* with $h = 0$.

## Common mistakes

- Stopping when the goal is first added to the frontier.
- Not updating a frontier node when a cheaper path to it is found.
- Ordering by edge cost instead of total path cost.

## Exam notes

**Memorise**

- [ ] Priority queue on $g(n)$; goal test on expansion
- [ ] Complete and optimal; needs step cost at least $\epsilon$

**Likely questions**

1. **When do BFS and UCS behave the same?** When all step costs are equal.
2. **Why test the goal on expansion?** A cheaper path to the goal may still be in the frontier.
3. **Is UCS informed?** No, it uses no estimate of distance to the goal.
4. **Relation to A*?** A* with a zero heuristic.
