---
title: "Adversarial Search, Minimax and Board Games"
summary: "Game trees, the minimax algorithm, cutoffs, evaluation functions and how board game programs work."
---

# Adversarial Search, Minimax and Board Games

## The idea in plain language

In a game an **opponent** also chooses moves, and wants you to lose. **Minimax** assumes both play their best: you pick the move that is best even after the opponent's strongest reply.

## Game definition

For deterministic, two player, turn taking, **zero sum**, perfect information games:

| Element | Meaning |
|---|---|
| $S_0$ | Initial state |
| TO-MOVE(s) | Whose turn |
| ACTIONS(s), RESULT(s, a) | Legal moves and effects |
| IS-TERMINAL(s) | Game over? |
| UTILITY(s, p) | Payoff, such as +1, 0, -1 |

MAX moves first and maximises; MIN minimises.

$$\text{MINIMAX}(s) = \begin{cases} \text{UTILITY}(s) & \text{terminal} \\ \max_a \text{MINIMAX}(\text{RESULT}(s,a)) & \text{MAX to move} \\ \min_a \text{MINIMAX}(\text{RESULT}(s,a)) & \text{MIN to move} \end{cases}$$

## Worked example 1

```mermaid
flowchart TD
  R["MAX root"] --> B["MIN B"]
  R --> C["MIN C"]
  R --> D["MIN D"]
  B --> B1["4"]
  B --> B2["9"]
  B --> B3["6"]
  C --> C1["3"]
  C --> C2["8"]
  C --> C3["1"]
  D --> D1["7"]
  D --> D2["5"]
  D --> D3["11"]
```

- B = min(4, 9, 6) = **4**
- C = min(3, 8, 1) = **1**
- D = min(7, 5, 11) = **5**
- Root = max(4, 1, 5) = **5**, so MAX moves to **D**.

Though D contains 11, MIN would never give it; MAX is only sure of 5.

## Properties

| Property | Minimax |
|---|---|
| Complete | Yes on finite trees |
| Optimal | Yes against an optimal opponent |
| Time | $O(b^m)$ |
| Space | $O(bm)$ |

Chess has $b \approx 35$ and games of about 80 plies (half moves), so full search is impossible.

## Cutoff and evaluation functions

Stop at a depth limit and estimate the position: **H-minimax** uses EVAL(s) at the cutoff. A common form is a weighted sum:

$$\text{EVAL}(s) = w_1 f_1(s) + w_2 f_2(s) + \dots + w_n f_n(s)$$

In chess, material features commonly use pawn 1, knight 3, bishop 3, rook 5, queen 9.

Problems:

- **Quiescence**: do not evaluate in the middle of a capture exchange; search until the position is quiet.
- **Horizon effect**: a bad event is delayed past the depth limit and so is not seen.

## Worked example 2: tic-tac-toe evaluation

EVAL = (lines still open for X) minus (lines still open for O), where a line is one of the 8 rows, columns and diagonals. X moves first; look 2 plies (X then O).

| X opening | O replies give values | MIN value |
|---|---|---|
| Centre | 1 or 2 | **1** |
| Corner | -1, 0 or 1 | **-1** |
| Edge | -2, -1 or 0 | **-2** |

MAX picks the **centre**. Because of symmetry only these three openings need checking.

## Board games in practice

| Technique | Purpose |
|---|---|
| Alpha-beta pruning | Skip irrelevant branches |
| Move ordering, iterative deepening | Make pruning effective and respect the clock |
| Transposition table | Reuse positions reached by different move orders |
| Opening and endgame tables | Play known positions perfectly |
| Monte Carlo tree search | Estimate value by many simulations; strong in Go |

**Monte Carlo tree search** repeats: selection, expansion, simulation, backpropagation. Selection often uses UCB1: $\dfrac{U(n)}{N(n)} + C\sqrt{\dfrac{\ln N(\text{parent})}{N(n)}}$, balancing good moves against little tried ones.

**Games with chance** (backgammon) add chance nodes and use **expectiminimax**: a chance node's value is the probability weighted average of its children. Example: outcomes 3 with probability 0.25 and 7 with probability 0.75 give 6.

## Common mistakes

- Taking max at MIN levels. Label each level first.
- Returning the value but not the move.
- Applying minimax where the opponent is random; use expected values instead.

## Exam notes

**Memorise**

- [ ] Minimax recursion; $O(b^m)$ time, $O(bm)$ space
- [ ] Quiescence and horizon effect

**Likely questions**

1. **What is a zero sum game?** One player's gain is the other's loss.
2. **Why an evaluation function?** The tree is too deep to reach terminals.
3. **What is a ply?** One move by one player.
4. **What does expectiminimax add?** Chance nodes with expected values.
