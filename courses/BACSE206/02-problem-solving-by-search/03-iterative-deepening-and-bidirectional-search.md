---
title: "Iterative Deepening and Bidirectional Search"
summary: "Depth limited search repeated with growing limits, and searching from both ends at once."
---

# Iterative Deepening and Bidirectional Search

## The idea in plain language

DFS saves memory but may dive forever. **Iterative deepening** runs DFS with a depth limit of 0, then 1, then 2, until a goal appears. **Bidirectional search** grows one search from the start and one from the goal until they meet.

## Depth limited search

DFS that does not expand nodes at depth $L$. It returns one of: solution, **cutoff** (something was cut, a deeper solution may exist) or **failure** (no solution at all). It is incomplete if $L < d$.

## Iterative deepening (IDDFS)

```text
for L = 0, 1, 2, ...:
    result = depth_limited_search(L)
    if result is not cutoff: return result
```

## Worked example

Graph: S to A, B. A to B, C, D. B to C. C to D, G. D to G. Goal G. Tree search, alphabetical order.

| Limit | Nodes visited in order | Result |
|---|---|---|
| 0 | S | cutoff |
| 1 | S, A, B | cutoff |
| 2 | S, A, B, C, D, B, C | cutoff |
| 3 | S, A, B, C, C, D, G | found S, A, C, G |

The solution has the fewest edges (3), the same as BFS.

## Is repeating work wasteful?

Most nodes are at the deepest level, so little is wasted. For $b = 10$, $d = 5$:

$$N_{IDS} = (d)b + (d-1)b^2 + \dots + (1)b^d = 50 + 400 + 3000 + 20000 + 100000 = 123{,}450$$

$$N_{BFS} = 10 + 100 + 1000 + 10000 + 100000 = 111{,}110$$

Only about 11 percent more, with linear memory. (Both counts exclude the root.)

| Property | IDDFS |
|---|---|
| Complete | Yes, for finite $b$ |
| Optimal | Yes if step costs are equal |
| Time | $O(b^d)$ |
| Space | $O(bd)$ |

It is the usual choice when the space is large and the solution depth unknown.

## Bidirectional search

Search forward from the start and backward from the goal; stop when the frontiers meet. Each half only needs depth $d/2$:

$$b^{d/2} + b^{d/2} \ll b^d$$

For $b = 10$, $d = 6$: forward and back give $2 \times (10+100+1000) = 2{,}220$ nodes, against $1{,}111{,}110$ for one BFS.

```mermaid
flowchart LR
  S(("start")) --> F1["forward frontier"]
  F1 --> M(("meet"))
  B1["backward frontier"] --> M
  Gl(("goal")) --> B1
```

### Requirements and difficulties

- You must be able to compute **predecessors** (reverse actions).
- The goal should be explicit. With many goals, add a dummy goal; with a goal described only by a property (no queens attack), backward search is hard.
- At least one frontier must be stored to detect meeting, so memory is $O(b^{d/2})$.
- With costs, the first meeting is not necessarily the cheapest; keep checking until no better path is possible.

| Property | Bidirectional BFS |
|---|---|
| Complete | Yes (finite $b$, both directions BFS) |
| Optimal | Yes with equal step costs and a proper stopping check |
| Time and space | $O(b^{d/2})$ |

### Small meeting example

Chain graph: 1, 2, 3, 4, 5, 6, 7 with edges both ways. Start 1, goal 7. Forward reaches 2, then 3, then 4. Backward reaches 6, then 5, then 4. They meet at 4 after 3 steps from each side; path 1 to 7 has 6 edges.

## Comparison of uninformed strategies

| Strategy | Complete | Optimal | Time | Space |
|---|---|---|---|---|
| BFS | Yes | Equal costs | $O(b^d)$ | $O(b^d)$ |
| Uniform cost | Yes, costs at least $\epsilon$ | Yes | $O(b^{1+\lfloor C^*/\epsilon\rfloor})$ | same |
| DFS | No | No | $O(b^m)$ | $O(bm)$ |
| Depth limited | No if $L<d$ | No | $O(b^L)$ | $O(bL)$ |
| Iterative deepening | Yes | Equal costs | $O(b^d)$ | $O(bd)$ |
| Bidirectional | Yes | Equal costs | $O(b^{d/2})$ | $O(b^{d/2})$ |

## Common mistakes

- Saying IDDFS costs twice as much as BFS. The overhead is small for large $b$.
- Claiming bidirectional search always applies. It needs reverse actions.
- Counting depth from 1 instead of 0 for the start.

## Exam notes

**Memorise**

- [ ] IDDFS: BFS quality with DFS memory
- [ ] Bidirectional: $O(b^{d/2})$

**Likely questions**

1. **Why is IDDFS preferred?** Complete, optimal for unit costs, linear memory.
2. **What is cutoff?** The depth limit stopped expansion, so a solution may lie deeper.
3. **Main difficulty of bidirectional search?** Generating predecessors and handling implicit goals.
4. **Compare the node counts of BFS and IDS for $b=10$, $d=5$.** 111,110 and 123,450.
