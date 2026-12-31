---
title: "Exact Inference in Bayesian Networks"
summary: "Inference by enumeration and variable elimination with factors, worked numerically."
---

# Exact Inference in Bayesian Networks

## The idea in plain language

We want the probability of a **query** variable given **evidence**. Other variables are **hidden** and must be summed out. Do it cleverly and you avoid repeating arithmetic.

## Enumeration

$$\mathbf{P}(X\mid e) = \alpha \sum_{y} \mathbf{P}(X, e, y)$$

Replace the joint with the product of CPT entries and push sums inward. For $P(B\mid j, m)$ in the burglary network:

$$\mathbf{P}(B\mid j,m) = \alpha\, \mathbf{P}(B) \sum_e P(e) \sum_a \mathbf{P}(a\mid B,e)\,P(j\mid a)\,P(m\mid a)$$

Enumeration is a depth first evaluation of this expression: $O(2^n)$ time, linear space. It recomputes terms such as $P(j\mid a)P(m\mid a)$ for every value of $e$.

## Variable elimination

Compute each sum once and store the result as a **factor** (a table).

- **Pointwise product**: multiply factors on matching variables.
- **Summing out**: add rows that differ only in the variable.
- Variables that are neither query, evidence nor ancestors of them are **irrelevant** and can be dropped.

### Worked example: P(B | j, m)

**Factor from the two calls** (evidence fixed): $f_4(A) = P(j\mid A)P(m\mid A)$

| A | $f_4$ |
|---|---|
| T | $0.9\times0.7 = 0.63$ |
| F | $0.05\times0.01 = 0.0005$ |

**Sum out A**: $f_6(B,E) = \sum_a P(a\mid B,E)\,f_4(a)$

| B | E | Calculation | $f_6$ |
|---|---|---|---|
| T | T | 0.95(0.63) + 0.05(0.0005) | 0.598525 |
| T | F | 0.94(0.63) + 0.06(0.0005) | 0.592230 |
| F | T | 0.29(0.63) + 0.71(0.0005) | 0.183055 |
| F | F | 0.001(0.63) + 0.999(0.0005) | 0.001130 |

**Sum out E**: $f_7(B) = 0.002\, f_6(B,T) + 0.998\, f_6(B,F)$

- $f_7(b) = 0.592243$
- $f_7(\lnot b) = 0.001493$

**Multiply by the prior**: $\langle 0.001\times0.592243,\ 0.999\times0.001493\rangle = \langle 0.000592,\ 0.001492\rangle$

**Normalise**: $\mathbf{P}(B\mid j,m) = \langle 0.284,\ 0.716\rangle$.

## Complexity

| Network | Time of variable elimination |
|---|---|
| **Polytree** (at most one undirected path between any two nodes) | Linear in size of the CPTs |
| Multiply connected | Exponential in the worst case; NP-hard |

The elimination **order** changes factor sizes. A good heuristic is to eliminate the variable that creates the smallest new factor.

**Clustering (junction tree)** algorithms merge nodes into a polytree of clusters to answer many queries at once.

## Code

```python
from itertools import product

pa = {(1, 1): .95, (1, 0): .94, (0, 1): .29, (0, 0): .001}
pj, pm = {1: .9, 0: .05}, {1: .7, 0: .01}
q = lambda p, x: p if x else 1 - p

score = {}
for b in (1, 0):
    score[b] = sum(q(.001, b) * q(.002, e) * q(pa[b, e], a) * pj[a] * pm[a]
                   for e, a in product((1, 0), repeat=2))
z = sum(score.values())
print(round(score[1] / z, 4), round(score[0] / z, 4))
```

Output: `0.2842 0.7158`.

## Second query: P(B | j)

Only John calls. Mary is neither evidence nor query and is not an ancestor of them, so she is irrelevant and dropped.

The factor from John is $f(A) = (0.90, 0.05)$ for A true and false.

| B | E | $\sum_a P(a\mid B,E)f(a)$ |
|---|---|---|
| T | T | 0.95(0.9) + 0.05(0.05) = 0.8575 |
| T | F | 0.94(0.9) + 0.06(0.05) = 0.8490 |
| F | T | 0.29(0.9) + 0.71(0.05) = 0.2965 |
| F | F | 0.001(0.9) + 0.999(0.05) = 0.0509 |

Summing out E gives 0.849017 for $b$ and 0.051341 for $\lnot b$. Multiply by the priors: 0.000849 and 0.051290. Normalise: $P(b\mid j) = 0.0163$.

One call raises the belief from 0.001 to about 0.016; a second call raises it to 0.284.

## Common mistakes

- Summing out evidence variables. Fix them to their observed values.
- Normalising before summing all hidden variables is complete.
- Mixing up $P(a\mid B,E)$ rows.

## Exam notes

**Memorise**

- [ ] Enumeration formula; factor, product, sum out

**Likely questions**

1. **Why variable elimination?** Avoids repeated computation.
2. **When is exact inference efficient?** On polytrees.
3. **What are hidden variables?** Those neither queried nor observed.
4. **Complexity of general Bayes net inference?** NP-hard.
