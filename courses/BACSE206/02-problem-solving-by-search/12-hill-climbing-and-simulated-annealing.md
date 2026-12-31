---
title: "Local Search: Hill Climbing and Simulated Annealing"
summary: "Improving a single current state, the problems of local maxima and plateaus, and escaping by random downhill moves."
---

# Local Search: Hill Climbing and Simulated Annealing

## The idea in plain language

In many optimisation problems only the final state matters. **Local search** keeps one current state and moves to neighbours. It needs almost no memory. Picture climbing a hill in thick fog.

The **state space landscape** plots an objective value over states. We may maximise an objective or minimise a cost.

## Hill climbing

```text
current = initial state
loop:
    best = highest valued neighbour of current
    if value(best) <= value(current): return current
    current = best
```

This is **steepest ascent**, also called greedy local search.

### Example 1: a one dimensional landscape

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| f(x) | 3 | 5 | 8 | 10 | 9 | 6 | 4 | 7 | 11 | 14 | 18 | 15 | 9 | 5 |

```mermaid
xychart-beta
  x-axis [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
  y-axis "f(x)" 0 --> 20
  line [3, 5, 8, 10, 9, 6, 4, 7, 11, 14, 18, 15, 9, 5]
```

| Start | Path | Result |
|---|---|---|
| 1 | 1, 2, 3 | 10, a **local maximum** |
| 6 | 6, 7, 8, 9, 10 | 18, the global maximum |
| 13 | 13, 12, 11, 10 | 18 |

### Problems

| Problem | Meaning |
|---|---|
| Local maximum | All neighbours lower, but not the best overall |
| Plateau / shoulder | Flat region, no direction |
| Ridge | Rising line that single moves cannot follow |

### Variants

- **Sideways moves** (limited number) to cross shoulders.
- **Stochastic** hill climbing: random choice among uphill moves.
- **First choice**: take the first random neighbour that is better.
- **Random restart**: repeat from random starts. With success probability $p$ per run, expected runs are $1/p$.
- **Local beam search**: keep $k$ states and take the best $k$ of all their successors.

### Example 2: 4-queens

One queen per column; state lists the row of each column. Cost $h$ = number of attacking pairs. A move changes one queen's row.

| Step | State | $h$ | Move chosen | New $h$ |
|---|---|---|---|---|
| 1 | (1,2,3,4) | 6 | column 1 to row 2 | 4 |
| 2 | (2,2,3,4) | 4 | column 2 to row 1 | 2 |
| 3 | (2,1,3,4) | 2 | best neighbour is also 2 | stuck |

Strict hill climbing stops at $h = 2$ without solving it. Sideways moves or a restart are needed. A solution is (2,4,1,3).

## Simulated annealing

Borrowed from cooling metal. Allow some **bad moves**, often at first and rarely later.

```text
current = initial
for t = 1, 2, ...:
    T = schedule(t)
    if T == 0: return current
    next = random neighbour
    delta = value(next) - value(current)
    if delta > 0: current = next
    else: current = next with probability exp(delta / T)
```

### Acceptance probability

For maximisation, a worsening move ($\Delta E < 0$) is accepted with probability $e^{\Delta E / T}$.

| $\Delta E$ | $T$ | Probability |
|---|---|---|
| -2 | 10 | 0.819 |
| -5 | 10 | 0.607 |
| -5 | 2 | 0.082 |
| -2 | 1 | 0.135 |
| -10 | 1 | 0.000045 |

High $T$ behaves like a random walk; low $T$ behaves like hill climbing.

### Example 3

At $x = 3$ (value 10) with $T = 10$, the random neighbour is $x = 4$ (value 9): $\Delta E = -1$, probability $e^{-0.1} = 0.905$. A random number 0.40 is below that, so move. This is how the search can leave the local maximum and reach the slope up to 18.

**Schedule** examples: $T_{k+1} = \alpha T_k$ with $\alpha$ near 0.95. If $T$ is lowered slowly enough, the probability of ending in a global optimum approaches 1, but such schedules can be impractically slow.

## Comparison

| | Hill climbing | Simulated annealing |
|---|---|---|
| Bad moves | Never | Sometimes |
| Local optima | Gets stuck | Can escape |
| Parameters | None | Temperature schedule |
| Memory | Constant | Constant |

## Common mistakes

- Using $e^{-\Delta E/T}$ with the wrong sign. The probability must be below 1 for bad moves; for minimisation use $e^{-\Delta C/T}$ with $\Delta C > 0$.
- Saying local search is complete and optimal. In general it is neither.

## Exam notes

**Memorise**

- [ ] Local maximum, plateau, ridge
- [ ] $P = e^{\Delta E/T}$

**Likely questions**

1. **Why does hill climbing fail?** It never moves downhill, so it stops at local maxima.
2. **Role of temperature?** Controls how likely bad moves are.
3. **What is random restart?** Repeat from new starts and keep the best.
4. **What is beam search?** Keeping the best $k$ states from all successors.
