---
title: "CART: Classification and Regression Trees"
summary: "Binary splits with Gini impurity or squared error, regression trees and cost-complexity pruning."
---

# CART

**CART** (Breiman and co-authors) builds **binary** trees for both classification and regression.

## 1. Split criteria

**Gini impurity** of a node with class proportions $p_c$:

$$G = 1 - \sum_c p_c^2$$

It is the chance of mislabelling a random item if labels are drawn from the node's own distribution. For two classes $G = 2p(1-p)$, with maximum 0.5.

```plot
y = 2*x*(1-x)
y = -x*log(x)/log(2) - (1-x)*log(1-x)/log(2)
y = min(x, 1-x)
x: 0.001, 0.999
y: 0, 1.1
```

The curves are Gini (lowest at the middle), entropy (highest) and misclassification error (the triangle).

For **regression** the node predicts its mean $\bar y$ and impurity is $SSE = \sum(y_i - \bar y)^2$.

A split sends rows left or right. CART picks the one with the smallest

$$\frac{n_L}{n}I_L + \frac{n_R}{n}I_R$$

(for SSE, simply $SSE_L + SSE_R$).

## 2. Algorithm

1. For every feature, form candidate splits: midpoints between sorted numeric values, or two-group partitions of categories ($2^{k-1}-1$ of them for $k$ categories).
2. Choose the split with the largest impurity decrease.
3. Recurse on both children. The same feature may be used again.
4. Stop at a depth or size limit, or when pure.
5. Prune.

```mermaid
flowchart TB
  A["Node"] --> B["Try every feature and threshold"]
  B --> C["Keep the split with least weighted impurity"]
  C --> D["Left child"]
  C --> E["Right child"]
  D --> A
  E --> A
```

## 3. Worked example: classification

Use the ten students from the ID3 note (5 pass, 5 fail). Parent $G = 1 - 0.25 - 0.25 = 0.5$.

| Split | Children [Y,N] | Child Gini | Weighted | Decrease |
|---|---|---|---|---|
| Attendance | [4,1], [1,4] | 0.32, 0.32 | 0.32 | **0.18** |
| Assignments | [4,2], [1,3] | 0.4444, 0.375 | 0.4167 | 0.0833 |
| Sleep | [3,1], [2,4] | 0.375, 0.4444 | 0.4167 | 0.0833 |

For [4,1]: $1 - 0.64 - 0.04 = 0.32$. CART also puts Attendance at the root.

## 4. Worked example: regression tree

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $y$ | 5 | 6 | 7 | 15 | 16 | 18 |

Parent: mean $67/6 = 11.167$, $SSE = 915 - 67^2/6 = 166.83$.

| Threshold | Left mean | Right mean | $SSE_L + SSE_R$ |
|---|---|---|---|
| 1.5 | 5.00 | 12.40 | $0 + 121.2 = 121.2$ |
| 2.5 | 5.50 | 14.00 | $0.5 + 70 = 70.5$ |
| 3.5 | 6.00 | 16.33 | $2 + 4.67 = 6.67$ |
| 4.5 | 8.25 | 17.00 | $62.75 + 2 = 64.75$ |
| 5.5 | 9.80 | 18.00 | $110.8 + 0 = 110.8$ |

Split at **3.5**. The tree predicts 6 for $x \le 3.5$ and 16.33 otherwise: a step function.

```python
import numpy as np
from sklearn.tree import DecisionTreeRegressor, export_text

x = np.arange(1, 7).reshape(-1, 1)
y = np.array([5, 6, 7, 15, 16, 18.])
for t in [1.5, 2.5, 3.5, 4.5, 5.5]:
    L, R = y[x[:, 0] <= t], y[x[:, 0] > t]
    sse = ((L - L.mean()) ** 2).sum() + ((R - R.mean()) ** 2).sum()
    print(t, round(float(sse), 2))
tree = DecisionTreeRegressor(max_depth=1).fit(x, y)
print(export_text(tree, feature_names=["x"], decimals=2))
```

Output:

```text
1.5 121.2
2.5 70.5
3.5 6.67
4.5 64.75
5.5 110.8
|--- x <= 3.50
|   |--- value: [6.00]
|--- x >  3.50
|   |--- value: [16.33]

```

## 5. Cost-complexity pruning

Penalise leaves: $R_\alpha(T) = R(T) + \alpha\lvert T\rvert$, where $R(T)$ is the tree's training error and $\lvert T\rvert$ its number of leaves. For an internal node $t$ with subtree $T_t$, collapsing it is break-even at

$$\alpha_{eff}(t) = \frac{R(t) - R(T_t)}{\lvert T_t\rvert - 1}$$

**Weakest-link pruning:** collapse the node with the smallest $\alpha_{eff}$, recompute, repeat; pick $\alpha$ from this sequence by cross-validation.

**Worked:** node P has $R(t) = 0.30$, subtree error 0.15 with 3 leaves: $\alpha = 0.15/2 = 0.075$. Node Q has $R(t) = 0.10$, subtree error 0.04 with 2 leaves: $\alpha = 0.06/1 = 0.06$. **Q is pruned first.**

In scikit-learn the parameter is `ccp_alpha`, and `cost_complexity_pruning_path` lists the values.

## 6. Strengths and weaknesses

| Strengths | Weaknesses |
|---|---|
| readable rules | high variance: small data changes alter the tree |
| no feature scaling needed | axis-aligned splits approximate slanted boundaries poorly |
| handles interactions | regression trees cannot extrapolate |
| mixed feature types in principle | greedy |

scikit-learn's trees do not split on category strings directly; encode them first.

## Common mistakes

- Making multiway splits in CART.
- Using unweighted average of child impurities.
- Choosing $\alpha$ on training error, which always gives $\alpha = 0$.

## Exam notes

**Memorise:** Gini formula, SSE criterion, $\alpha_{eff}$.

**Likely questions**

1. **Gini vs entropy?** Both peak at equal proportions; Gini needs no logarithm and usually gives similar trees.
2. **What does a regression leaf predict?** The mean of its targets (the median for absolute error).
3. **ID3 vs CART?** Multiway with entropy, against binary with Gini or SSE plus pruning.
4. **Number of binary splits of a 4-value category?** $2^3 - 1 = 7$.
