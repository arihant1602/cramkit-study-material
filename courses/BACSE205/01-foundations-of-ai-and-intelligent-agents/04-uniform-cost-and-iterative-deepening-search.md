---
title: "Uniform Cost and Iterative Deepening Search"
summary: "Cheapest-first search with a priority queue, and depth-limited search repeated with growing limits, both traced with node counts and proofs of their properties."
---

# Uniform Cost and Iterative Deepening Search

Two fixes for the weak points of BFS and DFS:

- **Uniform cost search (UCS)** stays optimal when step costs differ.
- **Iterative deepening search (IDS)** gets BFS's guarantees with DFS's small memory.

The example graph:

```mermaid
flowchart LR
    S((S)) -->|1| A((A))
    S -->|4| B((B))
    A -->|2| B
    A -->|5| C((C))
    A -->|12| D((D))
    B -->|2| C
    C -->|3| D
    C -->|7| G((G))
    D -->|2| G
```

---

## 1. Uniform Cost Search

**Idea:** always expand the frontier node with the **smallest path cost** $g(n)$. The frontier is a **priority queue**.

1. Start with $g(S) = 0$.
2. Pop the node with least $g$ (ties: alphabetical).
3. If it is the goal, stop.
4. Add it to explored. For each neighbour not explored, compute $g(n) + c(n, m)$. Insert it, or **replace** its entry if this is cheaper.
5. Repeat.

> [!IMPORTANT]
> UCS tests for the goal **when the node is popped**, never when generated. The first time G is generated may be by an expensive path.

### Trace

| Step | Expanded (g) | Frontier after (node:g) | Explored |
| :---: | :--- | :--- | :--- |
| 1 | S (0) | A:1, B:4 | S |
| 2 | A (1) | B:3, C:6, D:13 | S, A |
| 3 | B (3) | C:5, D:13 | S, A, B |
| 4 | C (5) | D:8, G:12 | S, A, B, C |
| 5 | D (8) | G:10 | S, A, B, C, D |
| 6 | G (10) | goal popped | |

Cheapest path **S-A-B-C-D-G**, cost 10. Notice B improved from 4 to 3, C from 6 to 5, D from 13 to 8 and G from 12 to 10.

### Why UCS is optimal

- Step costs are positive, so path cost never falls along a path.
- UCS pops nodes in non-decreasing order of $g$.
- Suppose a cheaper path to the goal existed. Some node on it would be on the frontier with a smaller $g$ than the goal entry, so it would be popped first. Contradiction.

It is **complete** if every step cost is at least some $\varepsilon > 0$. With $C^*$ the optimal cost:

$$\text{time and space} = O\!\left(b^{1 + \lfloor C^*/\varepsilon \rfloor}\right)$$

With all step costs equal, UCS behaves like BFS that tests on expansion. It is the same idea as Dijkstra's algorithm, stopped at the goal.

---

## 2. Depth-Limited Search

DFS that does not go below depth $\ell$. It returns one of three results:

| Result | Meaning |
| :--- | :--- |
| Solution | Goal found within the limit |
| Cutoff | No goal within the limit, but the limit stopped us |
| Failure | No goal at all |

It is incomplete when $\ell < d$, and not optimal.

## 3. Iterative Deepening Search

Run depth-limited search with $\ell = 0, 1, 2, \dots$ until a goal is found.

**Rule used here:** a node is skipped only if it is already on the **current path**. No global explored set is kept, so memory stays linear.

### Trace

| Limit | Nodes visited, in order | Count | Result |
| :---: | :--- | :---: | :--- |
| 0 | S | 1 | cutoff |
| 1 | S A B | 3 | cutoff |
| 2 | S A B C D B C | 7 | cutoff |
| 3 | S A B C C D G | 7 | found S-A-C-G |

Total **18** visits. The answer has the fewest edges (3), with cost 13.

At limit 3, the order is S, A, B (under A), C (under B, depth 3), then C (under A), D, G. The path through C to G has depth 3.

---

## 4. Code

```python
import heapq

G = {'S': {'A': 1, 'B': 4}, 'A': {'B': 2, 'C': 5, 'D': 12},
     'B': {'C': 2}, 'C': {'D': 3, 'G': 7}, 'D': {'G': 2}, 'G': {}}

def ucs():
    fr = [(0, 'S', 'S')]            # (g, node, path); ties broken by node name
    best, explored = {'S': 0}, []
    while fr:
        g, n, p = heapq.heappop(fr)
        if n in explored:
            continue                # stale, more expensive entry
        if n == 'G':
            print(f"  pop G with g={g}: path {p}, expanded {len(explored)}")
            return
        explored.append(n)
        for m, c in G[n].items():
            if m not in explored and g + c < best.get(m, 1e9):
                best[m] = g + c
                heapq.heappush(fr, (g + c, m, p + '-' + m))
        shown = [f"{m}:{d}" for d, m, _ in sorted(fr) if d == best[m]]
        print(f"  expand {n} (g={g}): frontier={shown} explored={explored}")

def dls(n, limit, path, seen):
    seen.append(n)                  # nodes visited, in order
    if n == 'G':
        return path
    if limit == 0:
        return None
    for m in sorted(G[n]):
        if m not in path:           # only avoid cycles on the current path
            r = dls(m, limit - 1, path + [m], seen)
            if r:
                return r
    return None

print("Uniform cost search"); ucs()
print("\nIterative deepening search")
total = 0
for d in range(6):
    seen = []
    r = dls('S', d, ['S'], seen)
    total += len(seen)
    print(f"  limit {d}: visited {' '.join(seen)} ({len(seen)})", "-> found " + '-'.join(r) if r else "-> cutoff")
    if r:
        break
print("  total node visits:", total)
```

Output:

```text
Uniform cost search
  expand S (g=0): frontier=['A:1', 'B:4'] explored=['S']
  expand A (g=1): frontier=['B:3', 'C:6', 'D:13'] explored=['S', 'A']
  expand B (g=3): frontier=['C:5', 'D:13'] explored=['S', 'A', 'B']
  expand C (g=5): frontier=['D:8', 'G:12'] explored=['S', 'A', 'B', 'C']
  expand D (g=8): frontier=['G:10'] explored=['S', 'A', 'B', 'C', 'D']
  pop G with g=10: path S-A-B-C-D-G, expanded 5

Iterative deepening search
  limit 0: visited S (1) -> cutoff
  limit 1: visited S A B (3) -> cutoff
  limit 2: visited S A B C D B C (7) -> cutoff
  limit 3: visited S A B C C D G (7) -> found S-A-C-G
  total node visits: 18
```

---

## 5. Is Repeating Work Wasteful

Nodes near the top are generated many times, but there are few of them. In a tree with branching factor $b$ and goal depth $d$:

$$N_{IDS} = (d)b + (d-1)b^2 + \dots + (1)b^d$$

$$N_{BFS} = b + b^2 + \dots + b^d$$

**Worked count** for $b = 10$, $d = 5$:

| Depth | BFS nodes | IDS times generated | IDS total |
| :---: | ---: | :---: | ---: |
| 1 | 10 | 5 | 50 |
| 2 | 100 | 4 | 400 |
| 3 | 1,000 | 3 | 3,000 |
| 4 | 10,000 | 2 | 20,000 |
| 5 | 100,000 | 1 | 100,000 |
| **Sum** | **111,110** | | **123,450** |

Only about 11% more work, and memory drops from $O(b^d)$ to $O(bd)$.

---

## 6. Comparison of Uninformed Searches

| Algorithm | Complete | Optimal | Time | Space |
| :--- | :--- | :--- | :--- | :--- |
| BFS | Yes (finite $b$) | Unit costs | $O(b^d)$ | $O(b^d)$ |
| DFS (tree) | No | No | $O(b^m)$ | $O(bm)$ |
| Depth-limited | If $\ell \ge d$ | No | $O(b^\ell)$ | $O(b\ell)$ |
| IDS | Yes (finite $b$) | Unit costs | $O(b^d)$ | $O(bd)$ |
| UCS | Costs $\ge \varepsilon$ | Yes | $O(b^{1+\lfloor C^*/\varepsilon \rfloor})$ | Same |

**IDS is the usual choice** when the state space is large, the depth is unknown and step costs are equal.

## 7. Common Mistakes

- Stopping UCS when G first enters the frontier (cost 12 here instead of 10).
- Keeping both the old and new entry of a node in the frontier table. Show only the cheaper one.
- Saying IDS finds the cheapest path. It finds the **shallowest**.
- Carrying a global explored set across IDS iterations.

## Exam notes

**Memorise**

- UCS: priority queue on $g$, goal test on pop, optimal.
- IDS: DFS with limits 0, 1, 2; space $O(bd)$, time $O(b^d)$.
- The overhead of repetition is small for large $b$.

**Likely questions**

1. **Why test the goal on expansion in UCS?** A cheaper path may still be found before the goal is popped.
2. **Trace UCS on the graph.** Expansion S, A, B, C, D, then G at cost 10.
3. **Why is IDS preferred over BFS?** Same completeness and optimality for unit costs, far less memory.
4. **What happens to UCS with zero-cost loops?** Without an explored set it can cycle for ever. Negative costs break optimality.
