---
title: "Alpha-Beta Pruning"
summary: "Skipping branches that cannot change the minimax decision, with alpha and beta bounds, traced prunings and the effect of move ordering."
---

# Alpha-Beta Pruning

**Alpha-beta pruning** gives the **same root value as minimax** while looking at fewer nodes. Once a move is known to be worse than one already found, there is no need to learn exactly how much worse.

---

## 1. The Two Bounds

| Symbol | Meaning | Starts at | Updated by |
| :---: | :--- | :---: | :--- |
| $\alpha$ | Best (highest) value MAX is already sure of on the path to the root | $-\infty$ | MAX nodes |
| $\beta$ | Best (lowest) value MIN is already sure of on the path to the root | $+\infty$ | MIN nodes |

**Pruning rule:** stop examining the children of a node as soon as

$$\alpha \ge \beta$$

- Cut at a MIN node: an **alpha cut** (its value fell to $\alpha$ or below).
- Cut at a MAX node: a **beta cut** (its value rose to $\beta$ or above).

A node passes its $\alpha, \beta$ **down** to children. Values come back **up**. A MAX node changes only $\alpha$; a MIN node changes only $\beta$.

---

## 2. Algorithm

1. Do a depth-first minimax search, carrying $\alpha$ and $\beta$.
2. At a MAX node, after each child: $v = \max(v, child)$, $\alpha = \max(\alpha, v)$.
3. At a MIN node, after each child: $v = \min(v, child)$, $\beta = \min(\beta, v)$.
4. If $\alpha \ge \beta$, skip the remaining children and return $v$.

---

## 3. Worked Example 1

```mermaid
flowchart TD
    A["A: MAX"] --> B["B: MIN"]
    A --> C["C: MIN"]
    A --> D["D: MIN"]
    B --> b1["b1=5"]
    B --> b2["b2=9"]
    B --> b3["b3=7"]
    C --> c1["c1=3"]
    C --> c2["c2=12 pruned"]
    C --> c3["c3=8 pruned"]
    D --> d1["d1=6"]
    D --> d2["d2=2"]
    D --> d3["d3=14 pruned"]
```

| Step | Node | Sees | $\alpha$ | $\beta$ | Action |
| :---: | :---: | :--- | :---: | :---: | :--- |
| 1 | B | 5, 9, 7 | $-\infty$ | 5 | B returns 5 |
| 2 | A | B = 5 | 5 | $+\infty$ | |
| 3 | C | c1 = 3 | 5 | 3 | $\alpha \ge \beta$: **prune c2, c3** |
| 4 | D | d1 = 6 | 5 | 6 | continue |
| 5 | D | d2 = 2 | 5 | 2 | **prune d3** |
| 6 | A | D returns 2 | 5 | | root = 5 |

**Why pruning c2 and c3 is safe:** C is at most 3, and A already has 5 available. Whatever c2 and c3 hold, A will not choose C.

Note d1 = 6 did **not** cause a cut, because 6 is still above $\alpha = 5$.

---

## 4. Worked Example 2: Cutting a Whole Subtree

MAX at A, MIN at B and C, MAX at D, E, F, G.

```mermaid
flowchart TD
    A["A MAX"] --> B["B MIN"]
    A --> C["C MIN"]
    B --> D["D MAX"]
    B --> E["E MAX"]
    C --> F["F MAX"]
    C --> G["G MAX pruned"]
    D --> L1["L1=4"]
    D --> L2["L2=7"]
    E --> L3["L3=8"]
    E --> L4["L4=2 pruned"]
    F --> L5["L5=1"]
    F --> L6["L6=3"]
    G --> L7["L7=9"]
    G --> L8["L8=5"]
```

1. D = max(4, 7) = 7. So at B, $\beta = 7$.
2. E receives $\beta = 7$. L3 = 8 makes $\alpha = 8 \ge 7$: **prune L4**. E returns 8.
3. B = min(7, 8) = 7. So at A, $\alpha = 7$.
4. F = max(1, 3) = 3. At C, $\beta = 3 \le \alpha = 7$: **prune G** (with L7, L8).
5. C returns 3, A = max(7, 3) = **7**.

5 of 8 leaves evaluated.

## 5. Code

The program prints each cut. The last two runs repeat Example 1 with different child orders.

```python
def alphabeta(node, a, b, is_max, name, log):
    if not isinstance(node, dict):
        log.append(name)
        return node
    v = -99 if is_max else 99
    kids = list(node.items())
    for i, (k, child) in enumerate(kids):
        x = alphabeta(child, a, b, not is_max, k, log)
        if is_max:
            v = max(v, x); a = max(a, v)
        else:
            v = min(v, x); b = min(b, v)
        if a >= b and i + 1 < len(kids):
            print(f"  at {name}: alpha={a} >= beta={b}, prune {[c for c, _ in kids[i+1:]]}")
            break
    print(f"  {name} returns {v}")
    return v

def run(title, tree):
    print(title)
    log = []
    v = alphabeta(tree, -99, 99, True, 'A', log)
    print(f"  root = {v}, leaves evaluated = {len(log)}: {log}")

t1 = {'B': {'b1': 5, 'b2': 9, 'b3': 7}, 'C': {'c1': 3, 'c2': 12, 'c3': 8},
      'D': {'d1': 6, 'd2': 2, 'd3': 14}}
run("Example 1: three-way tree", t1)

t2 = {'B': {'D': {'L1': 4, 'L2': 7}, 'E': {'L3': 8, 'L4': 2}},
      'C': {'F': {'L5': 1, 'L6': 3}, 'G': {'L7': 9, 'L8': 5}}}
run("Example 2: depth-3 binary tree (MAX, MIN, MAX)", t2)

t3 = {'D': {'d2': 2, 'd1': 6, 'd3': 14}, 'B': {'b1': 5, 'b2': 9, 'b3': 7},
      'C': {'c1': 3, 'c2': 12, 'c3': 8}}
run("Example 1 with a poor order (D first)", t3)
t4 = {'B': t1['B'], 'C': t1['C'], 'D': {'d2': 2, 'd1': 6, 'd3': 14}}
run("Example 1 with the best order", t4)
```

Output:

```text
Example 1: three-way tree
  B returns 5
  at C: alpha=5 >= beta=3, prune ['c2', 'c3']
  C returns 3
  at D: alpha=5 >= beta=2, prune ['d3']
  D returns 2
  A returns 5
  root = 5, leaves evaluated = 6: ['b1', 'b2', 'b3', 'c1', 'd1', 'd2']
Example 2: depth-3 binary tree (MAX, MIN, MAX)
  D returns 7
  at E: alpha=8 >= beta=7, prune ['L4']
  E returns 8
  B returns 7
  F returns 3
  at C: alpha=7 >= beta=3, prune ['G']
  C returns 3
  A returns 7
  root = 7, leaves evaluated = 5: ['L1', 'L2', 'L3', 'L5', 'L6']
Example 1 with a poor order (D first)
  D returns 2
  B returns 5
  at C: alpha=5 >= beta=3, prune ['c2', 'c3']
  C returns 3
  A returns 5
  root = 5, leaves evaluated = 7: ['d2', 'd1', 'd3', 'b1', 'b2', 'b3', 'c1']
Example 1 with the best order
  B returns 5
  at C: alpha=5 >= beta=3, prune ['c2', 'c3']
  C returns 3
  at D: alpha=5 >= beta=2, prune ['d1', 'd3']
  D returns 2
  A returns 5
  root = 5, leaves evaluated = 5: ['b1', 'b2', 'b3', 'c1', 'd2']
```

---

## 6. Move Ordering

| Order | Leaves evaluated (of 9) |
| :--- | :---: |
| D first, bad order | 7 |
| Original order | 6 |
| Best order | 5 |

The best case examines the best move for the player to move first at every node.

| | Nodes examined | Effective branching factor |
| :--- | :--- | :--- |
| Minimax | $O(b^m)$ | $b$ |
| Alpha-beta, perfect order | $O(b^{m/2})$ | $\sqrt{b}$ |
| Alpha-beta, random order | about $O(b^{3m/4})$ for moderate $b$ | about $b^{3/4}$ |

So with perfect ordering we can search **about twice as deep** in the same time.

Ordering methods used in practice:

- Try captures and threats first.
- **Killer moves:** moves that caused cuts elsewhere at this depth.
- **Iterative deepening:** order by the results of the shallower search.
- **Transposition table:** remember positions already evaluated.

---

## 7. Common Mistakes

- Comparing a value with the wrong bound. A MIN node cuts when its value $\le \alpha$; a MAX node cuts when its value $\ge \beta$.
- Passing values of $\alpha, \beta$ **up** from a child. Only the returned value goes up.
- Cutting on equality in one place and not another. With rule $\alpha \ge \beta$, equality cuts.
- Claiming pruning changes the answer. It never changes the root value.
- Treating the returned value of a pruned node as exact. It is only a bound.

## Exam notes

**Memorise**

- $\alpha$: MAX's lower bound. $\beta$: MIN's upper bound. Cut when $\alpha \ge \beta$.
- Best case $O(b^{m/2})$.

**Likely questions**

1. **Trace alpha-beta and list pruned nodes.** Show $\alpha, \beta$ at each node as above.
2. **Does pruning affect the result?** No.
3. **Why does ordering matter?** Early good moves tighten the bounds sooner.
4. **Can the first leaf ever be pruned?** No. The leftmost path is always evaluated.
