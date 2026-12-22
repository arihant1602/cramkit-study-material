---
title: "Heuristics, Greedy Best First and A* Search"
summary: "Heuristic functions, greedy best first search, A* with admissibility and consistency, optimality proof and traced examples."
---

# Heuristics, Greedy Best First and A* Search

**Informed search** uses extra knowledge about the problem to decide which node looks most promising.

A **heuristic** $h(n)$ is an estimate of the cheapest cost from node $n$ to a goal, with $h(\text{goal}) = 0$.

Best-first search expands the frontier node with the smallest **evaluation function** $f(n)$:

| Algorithm | $f(n)$ | Looks at |
| :--- | :--- | :--- |
| UCS | $g(n)$ | Cost so far |
| Greedy best-first | $h(n)$ | Estimated cost ahead |
| A* | $g(n) + h(n)$ | Both |

---

## 1. Example Graph and Heuristic

```mermaid
flowchart LR
    S(("S h=7")) -->|1| A(("A h=6"))
    S -->|4| B(("B h=4"))
    A -->|2| B
    A -->|5| C(("C h=2"))
    A -->|12| D(("D h=1"))
    B -->|2| C
    C -->|3| D
    C -->|7| G(("G h=0"))
    D -->|2| G
```

| Node | S | A | B | C | D | G |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $h(n)$ | 7 | 6 | 4 | 2 | 1 | 0 |
| True cost to goal | 10 | 9 | 7 | 5 | 2 | 0 |

**Rules:** ties broken alphabetically; goal test when a node is popped.

---

## 2. Greedy Best-First Search

Expand the node that **looks** closest to the goal.

| Step | Expanded | Frontier after (node:h) | Explored |
| :---: | :---: | :--- | :--- |
| 1 | S | B:4, A:6 | S |
| 2 | B | C:2, A:6 | S, B |
| 3 | C | G:0, D:1, A:6 | S, B, C |
| 4 | G | goal popped | |

Path **S-B-C-G**, cost **13**. Fast (3 expansions) but **not optimal**.

- Not optimal: it ignores the cost already paid.
- Complete on finite graphs with an explored set. Tree search can loop between two states.
- Worst-case time and space $O(b^m)$.

---

## 3. A* Search

$$f(n) = g(n) + h(n)$$

$f(n)$ is the estimated cost of the cheapest solution **through** $n$.

| Step | Expanded (g) | Frontier after (node:f) | Explored |
| :---: | :--- | :--- | :--- |
| 1 | S (0) | A:7, B:8 | S |
| 2 | A (1) | B:7, C:8, D:14 | S, A |
| 3 | B (3) | C:7, D:14 | S, A, B |
| 4 | C (5) | D:9, G:12 | S, A, B, C |
| 5 | D (8) | G:10 | S, A, B, C, D |
| 6 | G | goal popped, g = 10 | |

Path **S-A-B-C-D-G**, cost **10**: optimal.

Sample calculation at step 2: B via A has $g = 1 + 2 = 3$, so $f = 3 + 4 = 7$, replacing the old $f = 4 + 4 = 8$.

## 4. Code

```python
import heapq

G = {'S': {'A': 1, 'B': 4}, 'A': {'B': 2, 'C': 5, 'D': 12},
     'B': {'C': 2}, 'C': {'D': 3, 'G': 7}, 'D': {'G': 2}, 'G': {}}
H = {'S': 7, 'A': 6, 'B': 4, 'C': 2, 'D': 1, 'G': 0}

def search(name, key):
    fr = [(key(0, 'S'), 'S', 0, 'S')]   # (priority, node, g, path)
    best, explored = {'S': 0}, []
    print(name)
    while fr:
        f, n, g, p = heapq.heappop(fr)
        if n in explored:
            continue
        if n == 'G':
            print(f"  pop G: path {p}, cost {g}, expanded {len(explored)}")
            return
        explored.append(n)
        for m, c in G[n].items():
            if m not in explored and g + c < best.get(m, 1e9):
                best[m] = g + c
                heapq.heappush(fr, (key(g + c, m), m, g + c, p + '-' + m))
        shown = [f"{m}:{v}" for v, m, d, _ in sorted(fr) if d == best[m]]
        print(f"  expand {n} (g={g}): frontier={shown} explored={explored}")

search("Greedy best-first, f = h", lambda g, n: H[n])
search("A*, f = g + h", lambda g, n: g + H[n])

# check the heuristic
true = {'G': 0, 'D': 2}
for n in ['C', 'B', 'A', 'S']:
    true[n] = min(c + true[m] for m, c in G[n].items())
print("true cost to goal:", {n: true[n] for n in 'SABCDG'})
print("admissible:", all(H[n] <= true[n] for n in G))
print("consistent:", all(H[n] <= c + H[m] for n in G for m, c in G[n].items()))
```

Output:

```text
Greedy best-first, f = h
  expand S (g=0): frontier=['B:4', 'A:6'] explored=['S']
  expand B (g=4): frontier=['C:2', 'A:6'] explored=['S', 'B']
  expand C (g=6): frontier=['G:0', 'D:1', 'A:6'] explored=['S', 'B', 'C']
  pop G: path S-B-C-G, cost 13, expanded 3
A*, f = g + h
  expand S (g=0): frontier=['A:7', 'B:8'] explored=['S']
  expand A (g=1): frontier=['B:7', 'C:8', 'D:14'] explored=['S', 'A']
  expand B (g=3): frontier=['C:7', 'D:14'] explored=['S', 'A', 'B']
  expand C (g=5): frontier=['D:9', 'G:12'] explored=['S', 'A', 'B', 'C']
  expand D (g=8): frontier=['G:10'] explored=['S', 'A', 'B', 'C', 'D']
  pop G: path S-A-B-C-D-G, cost 10, expanded 5
true cost to goal: {'S': 10, 'A': 9, 'B': 7, 'C': 5, 'D': 2, 'G': 0}
admissible: True
consistent: True
```

---

## 5. Admissible and Consistent Heuristics

**Admissible:** never overestimates.

$$h(n) \le h^*(n) \quad \text{for all } n$$

**Consistent (monotone):** obeys the triangle inequality for every edge.

$$h(n) \le c(n, n') + h(n')$$

- Consistent implies admissible (with $h(\text{goal}) = 0$). The reverse is not always true.
- **Tree-search A\*** is optimal with an admissible $h$.
- **Graph-search A\*** that never re-opens explored nodes needs a consistent $h$.

### Proof that tree-search A* is optimal

1. Let $C^*$ be the optimal cost. Suppose a worse goal $G_2$ with $g(G_2) > C^*$ is about to be popped.
2. Some node $n$ on an optimal path is still on the frontier.
3. $f(n) = g(n) + h(n) \le g(n) + h^*(n) = C^*$ by admissibility.
4. $f(G_2) = g(G_2) + 0 > C^*$.
5. So $f(n) < f(G_2)$, and $n$ is popped first. Contradiction.

With a consistent $h$, $f$ never decreases along a path:

$$f(n') = g(n) + c(n,n') + h(n') \ge g(n) + h(n) = f(n)$$

### What an overestimate does

Change only $h(D)$ from 1 to **10** (true cost 2).

1. After S, A, B and C are expanded as before, the frontier holds D with $f = 8 + 10 = 18$ and G with $f = 12 + 0 = 12$.
2. A* pops G first and returns **S-A-B-C-G, cost 12**.
3. The route through D costs 10 but was hidden by the overestimate.

---

## 6. Building Heuristics

**Relaxed problem:** remove a restriction and use the exact cost of the easier problem.

| Problem | Heuristic | Relaxation |
| :--- | :--- | :--- |
| Road map | Straight-line distance | Fly directly |
| 4-way grid | Manhattan $\lvert \Delta r \rvert + \lvert \Delta c \rvert$ | No walls |
| 8-puzzle | Misplaced tiles $h_1$ | Teleport a tile |
| 8-puzzle | Sum of tile Manhattan distances $h_2$ | Tiles may overlap |

**Dominance:** if $h_2(n) \ge h_1(n)$ everywhere and both are admissible, $h_2$ never expands more nodes (apart from ties). The maximum of several admissible heuristics is admissible.

### Worked example: 8-puzzle

Current `1 2 3 / 4 0 6 / 7 5 8`, goal `1 2 3 / 4 5 6 / 7 8 0` (0 is the blank).

- Misplaced tiles: 5 and 8, so $h_1 = 2$.
- Tile 5 needs 1 move up, tile 8 needs 1 move left, so $h_2 = 2$.
- The true cost is 2 (blank down, then right). Both are exact here.

---

## 7. Properties of A*

| Property | A* |
| :--- | :--- |
| Complete | Yes, with finite $b$ and step costs $\ge \varepsilon$ |
| Optimal | Yes, under the conditions above |
| Time | Exponential in the worst case; depends on heuristic error |
| Space | Keeps all generated nodes: the usual limit |

- $h = 0$ turns A* into UCS.
- A perfect $h = h^*$ walks straight to the goal (with suitable ties).
- Memory-bounded variants: IDA*, recursive best-first search, SMA*.

## 8. Common Mistakes

- Adding the parent's $h$ to the child's cost. Use $g(\text{child}) + h(\text{child})$.
- Accumulating $h$ along the path. Only $g$ accumulates.
- Stopping when the goal is first generated.
- Saying greedy search is optimal because $h$ is admissible.

## Exam notes

**Memorise**

- $f = g + h$; admissible $h \le h^*$; consistent $h(n) \le c + h(n')$.
- A* is optimal and optimally efficient among algorithms using the same heuristic and extending paths from the start.

**Likely questions**

1. **Compare greedy and A* on the graph.** Greedy: S-B-C-G, 13. A*: S-A-B-C-D-G, 10.
2. **Is this heuristic admissible?** Compute true costs backwards from the goal and compare.
3. **Why is A* memory hungry?** It stores every generated node.
4. **What is A* with $h = 0$?** Uniform cost search.
