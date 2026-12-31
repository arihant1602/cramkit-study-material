---
title: "Alpha-Beta Pruning"
summary: "Cutting branches that cannot change the minimax decision, with two full traces."
---

# Alpha-Beta Pruning

## The idea in plain language

If you already know a move that guarantees you 4, and you find that another move lets the opponent force you down to 3, stop studying that second move. **Alpha-beta** gives the same answer as minimax while skipping such branches.

## Definitions

- $\alpha$: best (highest) value MAX is already sure of along the current path. Starts at $-\infty$.
- $\beta$: best (lowest) value MIN is already sure of. Starts at $+\infty$.
- **Prune when $\alpha \ge \beta$.**

MAX nodes update $\alpha$; MIN nodes update $\beta$. Values of $\alpha, \beta$ are passed **down** to children.

```text
maxvalue(s, a, b):
    if terminal(s): return utility(s)
    v = -inf
    for child: v = max(v, minvalue(child, a, b)); a = max(a, v); if a >= b: break
    return v
minvalue(s, a, b):
    if terminal(s): return utility(s)
    v = +inf
    for child: v = min(v, maxvalue(child, a, b)); b = min(b, v); if a >= b: break
    return v
```

## Trace 1: two levels

MIN children B = (4, 9, 6), C = (3, 8, 1), D = (7, 5, 11), evaluated left to right.

| Node | Event | $\alpha$ | $\beta$ | Value |
|---|---|---|---|---|
| B | sees 4, 9, 6 | $-\infty$ | 4 | B = 4 |
| Root | after B | 4 | $+\infty$ | at least 4 |
| C | sees 3 | 4 | 3 | $\alpha \ge \beta$: **prune 8 and 1** |
| D | sees 7 | 4 | 7 | |
| D | sees 5 | 4 | 5 | |
| D | sees 11 | 4 | 5 | D = 5 |
| Root | after D | 5 | | **5** |

Leaves pruned: 2 (the 8 and the 1). C is reported as 3, which is only an upper bound; its true value is 1, and it does not matter.

## Trace 2: three levels of choice (MAX, MIN, MAX)

```mermaid
flowchart TD
  R["MAX"] --> B["MIN B"]
  R --> C["MIN C"]
  B --> D["MAX D"]
  B --> E["MAX E"]
  C --> F["MAX F"]
  C --> G["MAX G"]
  D --> d1["5"]
  D --> d2["6"]
  E --> e1["7"]
  E --> e2["4"]
  F --> f1["3"]
  F --> f2["2"]
  G --> g1["8"]
  G --> g2["1"]
```

| Step | Node | Action | $\alpha, \beta$ at node | Result |
|---|---|---|---|---|
| 1 | D | leaf 5, then 6 | $\alpha = 6$, $\beta = \infty$ | D = 6 |
| 2 | B | after D | $\beta = 6$ | |
| 3 | E | leaf 7 | $\alpha = 7 \ge \beta = 6$ | **prune leaf 4** |
| 4 | B | min(6, at least 7) | | B = 6 |
| 5 | Root | after B | $\alpha = 6$ | |
| 6 | F | leaves 3, 2 | $\alpha = 6$, $\beta = \infty$ | F = 3 |
| 7 | C | after F | $\beta = 3 \le \alpha = 6$ | **prune whole subtree G** |
| 8 | Root | max(6, at most 3) | | **6** |

Pruned: leaf 4 and G with its leaves 8 and 1. So 5 of 8 leaves were evaluated.

## Effect of move ordering

| Ordering | Nodes examined |
|---|---|
| Worst (no pruning) | $O(b^m)$ |
| Perfect (best move first) | $O(b^{m/2})$ |
| Random | about $O(b^{3m/4})$ for moderate $b$ |

Perfect ordering lets the search go about **twice as deep** in the same time; effective branching factor $\sqrt{b}$. Good orderings: captures first, moves that were best in a shallower iterative deepening pass (**killer moves**), and transposition tables.

**Reordering example:** in trace 1, if C were listed as (8, 3, 1), only the leaf 1 would be pruned. If D were searched first ($\alpha = 5$), then B's first leaf 4 is at most 5, pruning 9 and 6, and C's first leaf 3 prunes 8 and 1: four leaves pruned.

## Common mistakes

- Pruning using the value of a sibling leaf instead of the ancestor bounds.
- Updating $\alpha$ at a MIN node.
- Forgetting equality: prune when $\alpha \ge \beta$.
- Believing pruning can change the root decision. It cannot.

## Exam notes

**Memorise**

- [ ] $\alpha$ for MAX, $\beta$ for MIN, cut when $\alpha \ge \beta$
- [ ] Best case $O(b^{m/2})$

**Likely questions**

1. **Does alpha-beta change the minimax value?** No.
2. **What controls its efficiency?** Order of examining moves.
3. **What is an alpha cut?** Stopping at a MIN node whose value fell to $\alpha$ or below.
4. **What is a beta cut?** Stopping at a MAX node whose value reached $\beta$ or above.
