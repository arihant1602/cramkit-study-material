---
title: "Adversarial Search and the Minimax Algorithm"
summary: "Game trees, the minimax value, the recursive algorithm, depth limits with evaluation functions and worked games."
---

# Adversarial Search and the Minimax Algorithm

In a game, another agent works **against** you. You cannot just pick a path to a good state, because the opponent chooses half the moves. You need a **strategy**: a reply to every move they may make.

The standard setting: two players, turns alternate, deterministic, fully observable, **zero-sum** (one player's gain is the other's loss). The players are **MAX** and **MIN**.

---

## 1. A Game as a Search Problem

| Part | Meaning |
| :--- | :--- |
| $S_0$ | Starting position |
| TO-MOVE(s) | Whose turn it is |
| ACTIONS(s) | Legal moves |
| RESULT(s, a) | Position after the move |
| IS-TERMINAL(s) | Is the game over |
| UTILITY(s) | Score for MAX, such as +1, 0, -1 |

The **game tree** contains every possible play. One move by one player is a **ply**.

---

## 2. The Minimax Value

$$
\text{MINIMAX}(s) =
\begin{cases}
\text{UTILITY}(s) & s \text{ terminal} \\
\max_a \text{MINIMAX}(\text{RESULT}(s,a)) & \text{MAX to move} \\
\min_a \text{MINIMAX}(\text{RESULT}(s,a)) & \text{MIN to move}
\end{cases}
$$

It is the result MAX can **guarantee** if both sides play perfectly from $s$.

### Algorithm

1. Search depth first down to terminal states.
2. Score them.
3. Back the values up: MAX nodes take the largest child, MIN nodes the smallest.
4. At the root, choose the move leading to the best value.

---

## 3. Worked Example 1: Three Moves, Three Replies

```mermaid
flowchart TD
    A["A: MAX = 5"] --> B["B: MIN = 5"]
    A --> C["C: MIN = 3"]
    A --> D["D: MIN = 2"]
    B --> b1["5"]
    B --> b2["9"]
    B --> b3["7"]
    C --> c1["3"]
    C --> c2["12"]
    C --> c3["8"]
    D --> d1["6"]
    D --> d2["2"]
    D --> d3["14"]
```

- MIN at B: $\min(5, 9, 7) = 5$.
- MIN at C: $\min(3, 12, 8) = 3$.
- MIN at D: $\min(6, 2, 14) = 2$.
- MAX at A: $\max(5, 3, 2) = 5$. **Move to B.**

D holds the largest leaf (14), but MIN would never let you reach it.

---

## 4. Worked Example 2: Noughts and Crosses

X to move on this board (squares numbered 0 to 8, row by row):

```text
 X | O | X          0 | 1 | 2
---+---+---        ---+---+---
 . | O | .          3 | 4 | 5
---+---+---        ---+---+---
 . | . | .          6 | 7 | 8
```

O threatens to complete the middle column at square 7. Minimax searches each move to the end of the game.

## 5. Code

```python
TREE = {'A': ['B', 'C', 'D'],
        'B': [5, 9, 7], 'C': [3, 12, 8], 'D': [6, 2, 14]}

def minimax(node, is_max, depth=0):
    if isinstance(node, int):
        return node
    vals = [minimax(c, not is_max, depth + 1) for c in TREE[node]]
    v = max(vals) if is_max else min(vals)
    print("  " * depth + f"{node} ({'MAX' if is_max else 'MIN'}) sees {vals} -> {v}")
    return v

print("root value:", minimax('A', True))

# Second example: noughts and crosses, X to move
def win(b):
    for i, j, k in ((0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)):
        if b[i] != '.' and b[i] == b[j] == b[k]:
            return b[i]

def value(b, p):
    w = win(b)
    if w:
        return 1 if w == 'X' else -1
    if '.' not in b:
        return 0
    vs = [value(b[:i] + p + b[i+1:], 'O' if p == 'X' else 'X') for i in range(9) if b[i] == '.']
    return max(vs) if p == 'X' else min(vs)

board = "XOX.O...."          # O threatens to complete the column 1-4-7
for i in range(9):
    if board[i] == '.':
        print(f"X plays square {i}: value {value(board[:i] + 'X' + board[i+1:], 'O'):+d}")
```

Output:

```text
  B (MIN) sees [5, 9, 7] -> 5
  C (MIN) sees [3, 12, 8] -> 3
  D (MIN) sees [6, 2, 14] -> 2
A (MAX) sees [5, 3, 2] -> 5
root value: 5
X plays square 3: value -1
X plays square 5: value -1
X plays square 6: value -1
X plays square 7: value +0
X plays square 8: value -1
```

The first part is Example 1. In the second, only **square 7** avoids a loss (value 0, a draw). Every other move lets O win.

---

## 6. Properties

| Property | Minimax |
| :--- | :--- |
| Complete | Yes on a finite tree |
| Optimal | Against an optimal opponent |
| Time | $O(b^m)$ |
| Space | $O(bm)$ (depth first) |

If MIN plays badly, MAX gets **at least** the minimax value, though a different move might have exploited the mistakes better.

### Size of real games

| Game | Typical $b$ | Typical plies | Tree size |
| :--- | :---: | :---: | :--- |
| Noughts and crosses | under 9 | at most 9 | at most $9! = 362880$ move sequences |
| Chess | about 35 | about 80 | about $10^{123}$ |

Full minimax is impossible for chess.

---

## 7. Cutting the Search Short

Replace the terminal test with a **cutoff test** and the utility with an **evaluation function** $EVAL(s)$ that estimates the value.

A common form is a weighted sum of features:

$$EVAL(s) = w_1 f_1(s) + w_2 f_2(s) + \dots + w_n f_n(s)$$

**Worked example.** Chess material with weights pawn 1, knight 3, bishop 3, rook 5, queen 9. White has 1 queen, 1 rook, 5 pawns. Black has 2 rooks, 1 bishop, 1 knight, 4 pawns.

- White: $9 + 5 + 5 = 19$.
- Black: $10 + 3 + 3 + 4 = 20$.
- $EVAL = 19 - 20 = -1$: slightly better for Black.

Problems with a fixed depth:

- **Horizon effect:** a bad event is pushed just beyond the search depth and seems to vanish.
- **Quiescence search:** keep searching unstable positions (captures) until they calm down.

### Beyond two-player deterministic games

- **Several players:** back up a vector of utilities; each player maximises their own entry.
- **Chance (dice):** add chance nodes and take the expected value (**expectiminimax**).

For a chance node with equally likely children 4 and 10, the value is $0.5 \times 4 + 0.5 \times 10 = 7$.

## 8. Common Mistakes

- Taking max at a MIN level. Label every level first.
- Choosing the move with the biggest leaf instead of the best backed-up value.
- Saying minimax maximises winnings against **any** opponent. It maximises the worst case.
- Confusing ply with move pair.

## Exam notes

**Memorise**

- The three-case MINIMAX definition.
- Time $O(b^m)$, space $O(bm)$.
- Evaluation function and cutoff test.

**Likely questions**

1. **Compute the root value of a given tree.** Back up level by level.
2. **What assumption does minimax make?** Both players play optimally, zero-sum, perfect information.
3. **How is minimax used in large games?** Depth limit plus evaluation function, with alpha-beta pruning.
4. **What is the horizon effect?** A serious consequence lies just beyond the depth limit and is ignored.
