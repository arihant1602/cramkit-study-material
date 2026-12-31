---
title: "Minimum Edit Distance"
summary: "Levenshtein distance by dynamic programming, with the full table, backtrace and uses."
---

# Minimum Edit Distance

## The idea in plain language

How different are two strings? Count the fewest single-character edits needed to turn one into the other. It is used in spelling correction, matching names, comparing DNA and scoring speech recognition output.

## Precise definition

The **minimum edit distance** between source $X$ (length $n$) and target $Y$ (length $m$) is the lowest total cost of insertions, deletions and substitutions that changes $X$ into $Y$. In **Levenshtein distance** each insertion and deletion costs 1, and a substitution costs 1 (a common variant uses 2, equal to a delete plus an insert). Matching a character costs 0. State which convention you use.

## Recurrence

$D[i,j]$ is the distance between the first $i$ characters of $X$ and the first $j$ of $Y$.

$$D[i,0] = i \qquad D[0,j] = j$$

$$D[i,j] = \min \begin{cases} D[i-1,j] + 1 & \text{delete } x_i \\ D[i,j-1] + 1 & \text{insert } y_j \\ D[i-1,j-1] + s(x_i, y_j) & \text{substitute or match} \end{cases}$$

where $s = 0$ if the characters are equal, else the substitution cost. Time and space are $O(nm)$.

## Worked example: SPEAK to BREAKS (substitution cost 1)

Rows are the source, columns the target.

| | # | B | R | E | A | K | S |
|---|---|---|---|---|---|---|---|
| **#** | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| **S** | 1 | 1 | 2 | 3 | 4 | 5 | 5 |
| **P** | 2 | 2 | 2 | 3 | 4 | 5 | 6 |
| **E** | 3 | 3 | 3 | 2 | 3 | 4 | 5 |
| **A** | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| **K** | 5 | 5 | 5 | 4 | 3 | 2 | 3 |

The distance is the bottom right cell: **3**.

One cell in detail, $D[\text{E},\text{E}]$: delete gives $D[\text{P},\text{E}]+1 = 4$, insert gives $D[\text{E},\text{R}]+1 = 4$, diagonal gives $D[\text{P},\text{R}]+0 = 2$. Minimum 2.

## Backtrace and alignment

Start at the bottom right and follow the choice that produced each value: diagonal means match or substitute, up means delete, left means insert.

| Source | S | P | E | A | K | (none) |
|---|---|---|---|---|---|---|
| Target | B | R | E | A | K | S |
| Operation | sub | sub | match | match | match | insert |

Cost $1+1+0+0+0+1 = 3$. With substitution cost 2 the same pair has distance 5.

## Code

```python
def edit_distance(x, y, sub=1):
    D = [[0] * (len(y) + 1) for _ in range(len(x) + 1)]
    for i in range(len(x) + 1):
        D[i][0] = i
    for j in range(len(y) + 1):
        D[0][j] = j
    for i in range(1, len(x) + 1):
        for j in range(1, len(y) + 1):
            s = 0 if x[i - 1] == y[j - 1] else sub
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + s)
    return D[-1][-1]

print(edit_distance("SPEAK", "BREAKS"), edit_distance("SPEAK", "BREAKS", 2))
```

Output:

```text
3 5
```

## Variants

| Variant | Extra feature |
|---|---|
| Levenshtein | Insert, delete, substitute |
| Damerau-Levenshtein | Also swapping adjacent characters |
| Weighted | Costs depend on the characters, such as keyboard neighbours |
| Word error rate | Edit distance over words, divided by reference length |

## Common mistakes

- Forgetting to fill row 0 and column 0 with $0,1,2,\ldots$
- Mixing the two substitution costs within one table.
- Reporting the distance without the operations when both are asked.

## Exam notes

**Memorise**

- The recurrence and boundary values.
- Backtrace directions.

**Likely questions**

1. *Compute the distance between two words.* Draw the whole table, box the last cell, then list operations.
2. *Give applications.* Spelling correction, plagiarism and record matching, DNA alignment, speech and translation evaluation.
3. *Why dynamic programming?* Sub-problems overlap; each cell is computed once from three neighbours.
