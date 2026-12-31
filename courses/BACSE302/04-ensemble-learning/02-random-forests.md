---
title: "Random Forests"
summary: "Bagged trees with random feature selection, importance measures and a wine quality lab."
---

# Random Forests

Bagged trees look alike, because one strong feature tops nearly every tree. A **random forest** forces variety: at **each split**, only a random subset of features may be considered. This lowers the correlation $\rho$ and so the ensemble variance.

## 1. Algorithm

1. For $b = 1..B$, draw a bootstrap sample.
2. Grow a deep tree. At each node choose $m$ of the $p$ features at random and split on the best among them.
3. Do not prune.
4. Classify by vote, or average for regression.

```mermaid
flowchart LR
  A["Bootstrap rows"] --> B["Random features at each split"]
  B --> C["Deep tree"]
  C --> D["Repeat B times and combine"]
```

| Setting | Usual start |
|---|---|
| $m$ for classification | $\sqrt p$ |
| $m$ for regression | $p/3$ (scikit-learn's default is all features) |
| Trees $B$ | a few hundred; more does not overfit, only costs time |

**Extra Trees** also choose thresholds at random.

## 2. Worked example

With $p = 11$ features, $m = \lfloor\sqrt{11}\rfloor = 3$. The chance a particular strong feature is offered at a node is $3/11 = 0.27$, so most nodes must use something else.

Five trees predict quality: 5, 6, 6, 7, 6. Regression output is the mean, $30/5 = 6$. Treated as classes, the vote is also 6.

## 3. Feature importance

| Measure | How | Caution |
|---|---|---|
| Impurity decrease | total weighted reduction per feature | favours features with many values; uses training data |
| Permutation | shuffle a column on held-out data and see the score drop | correlated features share and hide importance |

## Lab 14: Wine quality

The data is **synthetic**, with quality driven by alcohol, volatile acidity and sulphates. For the UCI wine quality CSV, read it with pandas (separator `;`) and use `quality` as the target.

```python
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.inspection import permutation_importance
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split

names = ["alcohol", "vol_acid", "sulphates", "pH", "sugar"]
rng = np.random.default_rng(14)
X = rng.normal(size=(1500, 5))
y = 5.6 + 0.5 * X[:, 0] - 0.35 * X[:, 1] + 0.2 * X[:, 2] + rng.normal(0, 0.4, 1500)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0)
rf = RandomForestRegressor(300, max_features=2, oob_score=True,
                           random_state=0).fit(Xtr, ytr)
gb = GradientBoostingRegressor(random_state=0).fit(Xtr, ytr)
print(f"OOB R2={rf.oob_score_:.3f}")
for n, m in [("forest", rf), ("boosting", gb)]:
    print(f"{n} MAE={mean_absolute_error(yte, m.predict(Xte)):.3f}")
imp = permutation_importance(rf, Xte, yte, n_repeats=5, random_state=0)
for i in np.argsort(imp.importances_mean)[::-1]:
    print(f"{names[i]:10s}{imp.importances_mean[i]:.3f}")
```

Output:

```text
OOB R2=0.680
forest MAE=0.342
boosting MAE=0.343
alcohol   0.782
vol_acid  0.399
sulphates 0.118
sugar     0.001
pH        0.000
```

The forest recovers the planted order: alcohol, volatile acidity, sulphates. The noise features score near zero.

## 4. Strengths and limits

| Strengths | Limits |
|---|---|
| good with little tuning | large memory, slower prediction |
| no scaling needed | less readable than one tree |
| OOB estimate and importances | cannot extrapolate in regression |

## 5. OOB error by hand

Each row is predicted only by trees that did not train on it.

| Row | True | OOB votes | OOB prediction | Error? |
|---|---|---|---|---|
| 1 | good | good, good, bad | good | no |
| 2 | bad | bad, bad | bad | no |
| 3 | good | bad, bad, good | bad | yes |
| 4 | bad | bad | bad | no |

OOB error $= 1/4 = 0.25$, so OOB accuracy is 0.75. With only a few trees some rows have very few OOB votes, and the estimate is noisy.

## Common mistakes

- Sampling features once per tree instead of at every split.
- Saying a forest overfits as trees are added.
- Reading importance as causation.

## Exam notes

**Memorise:** two sources of randomness, typical $m$.

**Likely questions**

1. **Random forest vs bagging?** Added feature subsampling at splits.
2. **Why deep trees?** Low bias; averaging handles variance.
3. **Effect of small $m$?** Less correlation, weaker individual trees.
4. **How is importance measured?** Impurity decrease or permutation.
