---
title: "Breadth First Search and Depth First Search"
summary: "The two basic uninformed strategies, traced on one graph, with their properties."
---

# Breadth First Search and Depth First Search

## The idea in plain language

**Uninformed (blind)** search uses only the problem definition: it cannot tell which state looks closer to the goal. **BFS** explores level by level. **DFS** goes as deep as it can before backing up.

## The graph used here

Directed edges with costs. Start S, goal G. BFS and DFS ignore the costs.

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

Neighbours are taken in alphabetical order.

## Breadth first search

Frontier is a **FIFO queue**. The goal test is applied **when a child is generated**, which saves a level of work.

| Step | Expand | Children added | Queue after |
|---|---|---|---|
| 1 | S | A, B | A, B |
| 2 | A | C, D (B already reached) | B, C, D |
| 3 | B | none (C already reached) | C, D |
| 4 | C | G is generated: stop | |

Path: **S, A, C, G**, 3 edges, cost 13. This has the fewest edges but is not the cheapest (cost 11 exists).

## Depth first search

Frontier is a **LIFO stack** (or recursion). Goal test on expansion.

| Step | Expand | Stack after, top first |
|---|---|---|
| 1 | S | A, B |
| 2 | A | B, C, D, B |
| 3 | B | C, C, D, B |
| 4 | C | D, G, C, D, B |
| 5 | D | G, G, C, D, B |
| 6 | G | goal |

(The stack keeps older duplicate entries; they are skipped if their state was already expanded.) Path: **S, A, B, C, D, G**, cost 11. That it is optimal here is luck; DFS gives no such guarantee.

## Code

```python
from collections import deque

G = {"S": "AB", "A": "BCD", "B": "C", "C": "DG", "D": "G", "G": ""}

def bfs(start, goal):
    q = deque([[start]])
    reached = {start}
    while q:
        path = q.popleft()
        for n in G[path[-1]]:
            if n == goal:
                return path + [n]
            if n not in reached:
                reached.add(n)
                q.append(path + [n])

def dfs(node, goal, seen):
    if node == goal:
        return [node]
    seen.add(node)
    for n in G[node]:
        if n not in seen:
            rest = dfs(n, goal, seen)
            if rest:
                return [node] + rest

print(bfs("S", "G"))
print(dfs("S", "G", set()))
```

Output: `['S', 'A', 'C', 'G']` and `['S', 'A', 'B', 'C', 'D', 'G']`.

## Properties

| Property | BFS | DFS (tree search) |
|---|---|---|
| Complete | Yes, if $b$ is finite | No: can follow an infinite path or loop. Graph search on a finite space is complete |
| Optimal | Yes if all step costs are equal | No |
| Time | $O(b^d)$ | $O(b^m)$ |
| Space | $O(b^d)$ | $O(bm)$ |

## Why BFS memory hurts

Take $b = 10$. Nodes up to depth $d$ number $1 + 10 + \dots + 10^d$. For $d = 5$ this is 111,111; for $d = 10$ it is about $1.1\times10^{10}$. At 1 KB per node that is around 11 TB. DFS would hold only about $b \times m$ = 100 nodes for the same depth.

**Backtracking search** is a DFS variant that generates one child at a time and needs only $O(m)$ memory.

## When to use

| Use BFS | Use DFS |
|---|---|
| Shortest number of steps wanted | Memory is tight |
| Solutions are shallow | Many solutions, deep |
| Small branching factor | Search space is finite without cycles |

## Common mistakes

- Saying BFS is optimal with unequal costs.
- Forgetting to skip visited states, so the trace loops.
- Not stating the neighbour order; a different order gives a different trace.

## Exam notes

**Memorise**

- [ ] BFS: queue, $O(b^d)$ time and space
- [ ] DFS: stack, $O(b^m)$ time, $O(bm)$ space

**Likely questions**

1. **Which uses less memory?** DFS.
2. **Is DFS complete?** Not in infinite or cyclic spaces without checks.
3. **When is BFS optimal?** When every action costs the same.
4. **What data structure does each use?** Queue for BFS, stack for DFS.
