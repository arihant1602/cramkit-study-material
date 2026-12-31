---
title: "Gradient Boosting: XGBoost and LightGBM"
summary: "Fitting trees to gradients, the XGBoost leaf weight and split gain, and LightGBM's speed techniques."
---

# Gradient Boosting, XGBoost and LightGBM

**Gradient boosting** adds trees one at a time, each fitted to the direction that most reduces the loss. It is gradient descent where each step is a tree: $F_t(x) = F_{t-1}(x) + \eta f_t(x)$. For squared loss the target of each tree is simply the **residual**.

## 1. XGBoost objective

Each round minimises

$$\sum_i L(y_i, F_{t-1}(x_i)+f_t(x_i)) + \gamma T + \tfrac12\lambda\sum_{j=1}^T w_j^2$$

with $T$ leaves and leaf weights $w_j$. A second-order Taylor expansion uses $g_i = \partial L/\partial F$ and $h_i = \partial^2L/\partial F^2$. With $G_j = \sum g_i$ and $H_j = \sum h_i$ in leaf $j$:

$$w_j^* = -\frac{G_j}{H_j+\lambda}$$

$$\text{Gain} = \tfrac12\left[\frac{G_L^2}{H_L+\lambda}+\frac{G_R^2}{H_R+\lambda}-\frac{(G_L+G_R)^2}{H_L+H_R+\lambda}\right]-\gamma$$

A split with negative gain is pruned away.

| Loss | $g$ | $h$ |
|---|---|---|
| $\tfrac12(y-F)^2$ | $F - y$ | 1 |
| Log loss, $p = \sigma(F)$ | $p - y$ | $p(1-p)$ |

## 2. Worked example

$x = 1,2,3,4$, $y = 2,4,8,10$, initial prediction 6, $\lambda = 1$, $\gamma = 0$, $\eta = 0.5$.

$g = F - y = (4, 2, -2, -4)$, $h = 1$.

| Split | $G_L, H_L$ | $G_R, H_R$ | Gain |
|---|---|---|---|
| 1.5 | 4, 1 | −4, 3 | $\tfrac12(16/2 + 16/4) = 6$ |
| 2.5 | 6, 2 | −6, 2 | $\tfrac12(36/3+36/3) = 12$ |
| 3.5 | 4, 3 | −4, 1 | $6$ |

Choose 2.5. Leaf weights $-6/3 = -2$ and $+2$. New predictions $6 + 0.5w = (5, 5, 7, 7)$.

```python
import numpy as np

y, F, lam = np.array([2, 4, 8, 10.]), np.full(4, 6.0), 1.0
g, h = F - y, np.ones(4)
score = lambda i: g[i].sum() ** 2 / (h[i].sum() + lam)
for k in (1, 2, 3):
    gain = 0.5 * (score(slice(0, k)) + score(slice(k, 4)) - score(slice(0, 4)))
    print("split", k + 0.5, "gain", float(gain))
w = [-g[s].sum() / (h[s].sum() + lam) for s in (slice(0, 2), slice(2, 4))]
print([float(v) for v in w], (F + 0.5 * np.repeat(w, 2)).tolist())
```

Output:

```text
split 1.5 gain 6.0
split 2.5 gain 12.0
split 3.5 gain 6.0
[-2.0, 2.0] [5.0, 5.0, 7.0, 7.0]
```

XGBoost also offers column and row subsampling, parallel split search, sparse-aware handling of missing values (a learned default direction) and early stopping.

## 3. LightGBM

| Idea | What it does |
|---|---|
| Histogram splits | bucket feature values, so fewer thresholds to test |
| **Leaf-wise** growth | split the leaf with the largest gain anywhere; limit with `num_leaves` |
| **GOSS** | keep the large-gradient rows, sample the small ones |
| **EFB** | bundle features that are rarely non-zero together |
| Categorical support | splits categories without one-hot encoding |

**GOSS example:** 1000 rows, top fraction $a = 0.2$, sample fraction $b = 0.1$. Keep 200 large-gradient rows, sample 100 of the remaining 800, and multiply those by $(1-a)/b = 8$. Only 300 rows are used.

```mermaid
flowchart TB
  A["Level-wise: split every node at a depth"] --> C["Balanced tree"]
  B["Leaf-wise: split the best leaf"] --> D["Deeper, uneven tree"]
```

XGBoost grows level-wise by default. Leaf-wise growth lowers loss faster but overfits small data.

## 4. Comparison

| | Random forest | AdaBoost | XGBoost | LightGBM |
|---|---|---|---|---|
| Order | parallel | sequential | sequential | sequential |
| Corrects by | averaging | weights | gradients, Hessians | gradients, Hessians |
| Strength | robust | simple | regularised | very fast on large data |

Key parameters: `learning_rate`, number of trees, `max_depth` or `num_leaves`, `subsample`, `colsample_bytree`, $\lambda$, $\gamma$. A small learning rate needs more trees.

## Common mistakes

- Getting the sign of $g$ wrong.
- Leaving $\lambda$ out of the leaf weight.
- Choosing the number of trees on the test set.
- Setting `num_leaves` near $2^{depth}$ and expecting no overfitting.

## Exam notes

**Memorise:** leaf weight, gain formula, GOSS and EFB.

**Likely questions**

1. **What does $\gamma$ do?** Minimum gain needed to split.
2. **XGBoost vs plain gradient boosting?** Second-order terms and explicit regularisation.
3. **Why is LightGBM fast?** Histograms, GOSS, EFB.
4. **Can boosting overfit?** Yes, with too many rounds.
