---
title: "Graph Colouring Problem"
summary: "Colouring vertices so neighbours differ: CSP model, greedy and Welsh-Powell methods, chromatic number."
---

# Graph Colouring Problem

## The idea in plain language

Colour every vertex of a graph so that two joined vertices never share a colour, using as few colours as possible. The colours can stand for exam slots, radio frequencies or CPU registers.

## Definitions

- A **proper colouring** gives adjacent vertices different colours.
- **k-colouring** (decision problem): can it be done with $k$ colours?
- **Chromatic number** $\chi(G)$: the smallest such $k$.

Deciding 3-colourability is NP-complete. 2-colourability is easy: it holds exactly when the graph is bipartite (no odd cycle).

Bounds: (size of largest clique) $\le \chi(G) \le \Delta + 1$, where $\Delta$ is the maximum degree.

## As a CSP

| CSP part | Graph colouring |
|---|---|
| Variables | Vertices |
| Domains | Colours 1 to k |
| Constraints | $c_u \ne c_v$ for each edge |

To find $\chi$, solve with $k = 1, 2, 3, \dots$ until a solution exists.

## Methods

1. **Backtracking** with MRV and degree heuristic (exact).
2. **Greedy**: take vertices in some order, give each the smallest colour not used by neighbours. Fast, not always optimal.
3. **Welsh-Powell**: greedy after sorting vertices by decreasing degree.
4. **DSATUR**: always pick the vertex whose neighbours already use the most different colours.
5. **Local search / genetic algorithms** for very large graphs.

## Worked example

Edges: 1-2, 1-3, 2-3, 2-4, 3-5, 4-5, 4-6, 5-6, 5-7, 6-7.

```mermaid
flowchart LR
  v1((1)) --- v2((2))
  v1 --- v3((3))
  v2 --- v3
  v2 --- v4((4))
  v3 --- v5((5))
  v4 --- v5
  v4 --- v6((6))
  v5 --- v6
  v5 --- v7((7))
  v6 --- v7
```

| Vertex | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Degree | 2 | 3 | 3 | 3 | 4 | 3 | 2 |

**Welsh-Powell order** (ties by number): 5, 2, 3, 4, 6, 1, 7.

| Vertex | Neighbour colours already used | Colour |
|---|---|---|
| 5 | none | 1 |
| 2 | none | 1 |
| 3 | 1 (from 5 and 2) | 2 |
| 4 | 1 (from 2 and 5) | 2 |
| 6 | 1 (vertex 5), 2 (vertex 4) | 3 |
| 1 | 1 (vertex 2), 2 (vertex 3) | 3 |
| 7 | 1 (vertex 5), 3 (vertex 6) | 2 |

Uses **3 colours**. Is that optimal? Vertices 1, 2, 3 form a triangle, so at least 3 are needed. Hence $\chi = 3$.

**Application:** if vertices are exams and edges join exams with a common student, 3 slots are enough: {5, 2}, {3, 4, 7}, {6, 1}.

## Order matters

Take vertices $a_1, a_2, a_3, b_1, b_2, b_3$ with edges $a_i b_j$ for every $i \ne j$. The graph is bipartite, so $\chi = 2$.

| Greedy order | Colours used |
|---|---|
| $a_1, a_2, a_3, b_1, b_2, b_3$ | 2 |
| $a_1, b_1, a_2, b_2, a_3, b_3$ | 3 |

In the second order each pair $a_i, b_i$ is not adjacent, so both take colour $i$. All degrees are 2, so sorting by degree alone does not help.

## Code: exact backtracking

```python
edges = [(1,2),(1,3),(2,3),(2,4),(3,5),(4,5),(4,6),(5,6),(5,7),(6,7)]
adj = {v: set() for v in range(1, 8)}
for u, v in edges:
    adj[u].add(v)
    adj[v].add(u)

def solve(k, colour):
    if len(colour) == len(adj):
        return colour
    v = max((v for v in adj if v not in colour),
            key=lambda v: (len({colour[n] for n in adj[v] if n in colour}), len(adj[v])))
    for c in range(1, k + 1):
        if all(colour.get(n) != c for n in adj[v]):
            result = solve(k, {**colour, v: c})
            if result:
                return result
    return None

for k in range(1, 8):
    if solve(k, {}):
        print("chromatic number", k)
        break
```

Output: `chromatic number 3`.

## Special cases

| Graph | $\chi$ |
|---|---|
| No edges | 1 |
| Tree with an edge, or bipartite with an edge | 2 |
| Even cycle | 2 |
| Odd cycle | 3 |
| Complete graph $K_n$ | $n$ |
| Planar graph | at most 4 (four colour theorem) |

## Common mistakes

- Claiming greedy gives the minimum.
- Forgetting to justify optimality with a lower bound such as a clique.
- Sorting by increasing degree in Welsh-Powell.

## Exam notes

**Memorise**

- [ ] $\chi$, $\Delta + 1$ bound, clique bound
- [ ] Welsh-Powell and DSATUR rules

**Likely questions**

1. **Model graph colouring as a CSP.** Vertices as variables, colours as domains, inequality constraints on edges.
2. **What is $\chi$ of a cycle with 5 vertices?** 3.
3. **Name two applications.** Exam scheduling, register allocation.
4. **Which heuristic helps backtracking?** Choose the most constrained vertex, tie break by degree.
