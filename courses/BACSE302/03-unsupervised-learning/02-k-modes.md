---
title: "K-Modes"
summary: "Partitional clustering for categorical data using mismatch distance and modes."
---

# K-Modes

The mean of "red" and "blue" has no meaning, so k-means cannot handle categories. **K-modes** keeps the same loop but changes two parts: distance counts **mismatches**, and each centre is the **mode** (most frequent value) of each attribute.

## 1. Definitions

For records with $m$ categorical attributes:

$$d(x,q) = \sum_{j=1}^m \delta(x_j,q_j), \qquad \delta = \begin{cases}0 & x_j = q_j\\1 & x_j\ne q_j\end{cases}$$

Objective: minimise $P = \sum_{l=1}^k\sum_{x\in C_l}d(x,q_l)$.

A mode need not be an actual record, and it may not be unique.

## 2. Algorithm

1. Choose $k$ initial modes (often $k$ distinct records).
2. Assign each record to the mode with the fewest mismatches.
3. Recompute each mode attribute by attribute.
4. Repeat until no record moves.

```mermaid
flowchart LR
  A["Pick k modes"] --> B["Count mismatches"]
  B --> C["Assign records"]
  C --> D["Take most frequent values"]
  D --> B
```

## 3. Worked example

| Record | Colour | Size | Shape |
|---|---|---|---|
| 1 | red | S | round |
| 2 | red | M | round |
| 3 | red | S | square |
| 4 | blue | L | square |
| 5 | blue | L | round |
| 6 | green | L | square |

$k=2$, initial modes $Q_1$ = record 1, $Q_2$ = record 4.

| Record | $d(Q_1)$ | $d(Q_2)$ | Cluster |
|---|---|---|---|
| 1 | 0 | 3 | 1 |
| 2 | 1 | 3 | 1 |
| 3 | 1 | 2 | 1 |
| 4 | 3 | 0 | 2 |
| 5 | 2 | 1 | 2 |
| 6 | 3 | 1 | 2 |

**Update.** Cluster 1 {1,2,3}: red (3 of 3), S (2 of 3), round (2 of 3). Cluster 2 {4,5,6}: blue (2 of 3), L (3 of 3), square (2 of 3).

The modes are unchanged, so stop. Cost $P = 0+1+1+0+1+1 = 4$.

```python
from collections import Counter

R = [("red","S","round"), ("red","M","round"), ("red","S","square"),
     ("blue","L","square"), ("blue","L","round"), ("green","L","square")]
d = lambda a, b: sum(x != y for x, y in zip(a, b))
modes = [R[0], R[3]]
while True:
    lab = [min((0, 1), key=lambda k: d(r, modes[k])) for r in R]
    new = [tuple(Counter(col).most_common(1)[0][0]
           for col in zip(*[r for r, l in zip(R, lab) if l == k])) for k in (0, 1)]
    if new == modes:
        break
    modes = new
print(lab, modes, sum(d(r, modes[l]) for r, l in zip(R, lab)))
```

Output:

```text
[0, 0, 0, 1, 1, 1] [('red', 'S', 'round'), ('blue', 'L', 'square')] 4
```

## 4. Related methods

| | K-means | K-modes | K-prototypes |
|---|---|---|---|
| Data | numeric | categorical | mixed |
| Centre | mean | mode | mean and mode |
| Distance | squared Euclidean | mismatches | $d_{num} + \gamma\,d_{cat}$ |

One-hot encoding followed by k-means is another option, but the centres become fractions and many columns appear.

## 5. Worked example: k-prototypes

A record is (age 30, colour red). Prototype A is (25, red) and prototype B is (31, blue). The distance is the squared age difference plus $\gamma$ for a colour mismatch.

| $\gamma$ | $d(A)$ | $d(B)$ | Assigned |
|---|---|---|---|
| 10 | $25 + 0 = 25$ | $1 + 10 = 11$ | B |
| 40 | $25 + 0 = 25$ | $1 + 40 = 41$ | A |

A large $\gamma$ lets the categories dominate. Scale numeric columns first, or $\gamma$ has no stable meaning.

## Common mistakes

- Taking the most frequent **whole record** instead of the mode of each attribute.
- Encoding categories as 1, 2, 3 and running k-means, which invents an order.
- Ignoring ties: state how you broke them.

## Exam notes

**Memorise:** mismatch distance, mode update.

**Likely questions**

1. **Why not k-means for categories?** Means and Euclidean distance are undefined.
2. **Does it converge?** Yes, to a local minimum of $P$.
3. **What is $\gamma$ in k-prototypes?** The weight of categorical against numeric distance.
4. **Is the result sensitive to starts?** Yes; try several.
