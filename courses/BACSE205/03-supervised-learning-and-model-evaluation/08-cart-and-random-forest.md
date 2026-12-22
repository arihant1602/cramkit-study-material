---
title: "CART and Random Forest"
summary: "Gini based binary splits for classification, variance splits for regression, cost complexity pruning and bagged forests."
---

# CART and Random Forest

**CART** (Classification And Regression Trees) builds **binary** trees. It handles both classes and numbers.

---

## 1. Gini Impurity

$$Gini(S) = 1 - \sum_c p_c^2$$

For two classes $Gini = 2p(1-p)$: 0 when pure, 0.5 at 50 and 50.

A split into $L$ and $R$ is scored by the weighted impurity (smaller is better):

$$Gini_{split} = \frac{n_L}{n}Gini(L) + \frac{n_R}{n}Gini(R)$$

## 2. Algorithm

1. For every feature, sort its values and try thresholds midway between neighbours (for categories, try two-group partitions).
2. Choose the split with the lowest weighted Gini.
3. Recurse on both sides until pure or a stopping rule applies.
4. Prune.

**Tie rule used here:** the smallest threshold.

---

## 3. Worked Example 1: A Numeric Split

| Age | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| At risk | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 1 |

Root: 4 and 4, Gini = 0.5.

**Split at 37.5:** left has 3 rows, all 0 (Gini 0). Right has 5 rows with 4 ones: $1 - (0.8^2 + 0.2^2) = 0.32$. Weighted $= \tfrac58 \times 0.32 = 0.2$.

```python
import numpy as np
age    = np.array([25, 30, 35, 40, 45, 50, 55, 60])
atrisk = np.array([0,  0,  0,  1,  0,  1,  1,  1])

def gini(y):
    if len(y) == 0:
        return 0.0
    p = y.mean()
    return 1 - p * p - (1 - p) ** 2

print(f"root Gini = {gini(atrisk):.4f}")
for i in range(len(age) - 1):
    t = (age[i] + age[i + 1]) / 2
    L, R = atrisk[age <= t], atrisk[age > t]
    g = len(L) / 8 * gini(L) + len(R) / 8 * gini(R)
    print(f"age <= {t}: left {L.sum()}/{len(L)} right {R.sum()}/{len(R)}  weighted Gini = {g:.4f}")

# regression tree split: minimise total squared error
x = np.array([1, 2, 3, 4, 5]); y = np.array([5.0, 7.0, 6.0, 15.0, 17.0])
print("regression splits")
for t in (1.5, 2.5, 3.5, 4.5):
    L, R = y[x <= t], y[x > t]
    print(f"  x <= {t}: means {L.mean():.3f}, {R.mean():.3f}  SSE = {((L-L.mean())**2).sum() + ((R-R.mean())**2).sum():.3f}")
```

Output:

```text
root Gini = 0.5000
age <= 27.5: left 0/1 right 4/7  weighted Gini = 0.4286
age <= 32.5: left 0/2 right 4/6  weighted Gini = 0.3333
age <= 37.5: left 0/3 right 4/5  weighted Gini = 0.2000
age <= 42.5: left 1/4 right 3/4  weighted Gini = 0.3750
age <= 47.5: left 1/5 right 3/3  weighted Gini = 0.2000
age <= 52.5: left 2/6 right 2/2  weighted Gini = 0.3333
age <= 57.5: left 3/7 right 1/1  weighted Gini = 0.4286
regression splits
  x <= 1.5: means 5.000, 11.250  SSE = 92.750
  x <= 2.5: means 6.000, 12.667  SSE = 70.667
  x <= 3.5: means 6.000, 16.000  SSE = 4.000
  x <= 4.5: means 8.250, 17.000  SSE = 62.750
```

Thresholds 37.5 and 47.5 tie at 0.2; by the rule choose **37.5**.

## 4. Worked Example 2: Regression Tree

Leaves predict the **mean**; splits minimise the sum of squared errors. With $x = 1..5$ and $y = 5, 7, 6, 15, 17$, the best split is $x \le 3.5$ (SSE 4): predict 6 on the left and 16 on the right (second part of the output above).

---

## 5. Cost Complexity Pruning

$$R_\alpha(T) = R(T) + \alpha \lvert T \rvert$$

$R(T)$ is the training error and $\lvert T \rvert$ the number of leaves. A larger $\alpha$ gives a smaller tree. Choose $\alpha$ by cross-validation.

## 6. ID3 versus CART

| | ID3 | CART |
| :--- | :--- | :--- |
| Splits | One branch per value | Binary |
| Criterion | Entropy gain | Gini or squared error |
| Target | Classes | Classes or numbers |
| Attribute reuse | No | Yes |

---

## 7. Random Forest

One deep tree has **high variance**. A forest averages many different trees.

1. Draw a **bootstrap** sample (with replacement, size $n$) for each tree.
2. At each split consider only a **random subset** of features (often $\sqrt{p}$ for classification).
3. Grow the tree fully.
4. Predict by majority vote, or average for regression.

About 37% of rows are left out of each bootstrap sample, since $(1-1/n)^n \to e^{-1}$. They give the **out-of-bag** error estimate.

For $B$ trees with variance $\sigma^2$ and pairwise correlation $\rho$, the variance of the average is $\rho\sigma^2 + \frac{1-\rho}{B}\sigma^2$. Random features lower $\rho$.

**Feature importance:** total impurity decrease due to each feature, averaged over trees. It can favour features with many distinct values; permutation importance is a check.

## 8. Comparing Them on Patient Data

Synthetic data: age, blood pressure, cholesterol.

```python
import numpy as np
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, confusion_matrix

rng = np.random.default_rng(0)                      # synthetic patient data
n = 600
age = rng.uniform(25, 75, n); bp = rng.normal(130, 15, n); chol = rng.normal(210, 30, n)
logit = 0.08 * (age - 50) + 0.06 * (bp - 130) + 0.02 * (chol - 210)
y = (rng.random(n) < 1 / (1 + np.exp(-logit))).astype(int)
X = np.column_stack([age, bp, chol]); names = ['age', 'bp', 'chol']
Xa, Xb, ya, yb = train_test_split(X, y, test_size=0.3, random_state=0, stratify=y)

for name, m in [('full tree', DecisionTreeClassifier(random_state=0)),
                ('depth 3 tree', DecisionTreeClassifier(max_depth=3, random_state=0)),
                ('random forest', RandomForestClassifier(n_estimators=100, random_state=0))]:
    m.fit(Xa, ya)
    p = m.predict(Xb)
    print(f"{name:13s} train={m.score(Xa, ya):.3f} test={accuracy_score(yb, p):.3f} "
          f"confusion={confusion_matrix(yb, p).tolist()}")
    print(f"{'':13s} importance " + ', '.join(f"{a}={v:.3f}" for a, v in zip(names, m.feature_importances_)))
small = DecisionTreeClassifier(max_depth=2, random_state=0).fit(Xa, ya)
print(export_text(small, feature_names=names))
```

Output:

```text
full tree     train=1.000 test=0.661 confusion=[[50, 35], [26, 69]]
              importance age=0.379, bp=0.401, chol=0.220
depth 3 tree  train=0.745 test=0.750 confusion=[[65, 20], [25, 70]]
              importance age=0.458, bp=0.488, chol=0.054
random forest train=1.000 test=0.706 confusion=[[55, 30], [23, 72]]
              importance age=0.359, bp=0.369, chol=0.272
|--- age <= 52.99
|   |--- bp <= 142.38
|   |   |--- class: 0
|   |--- bp >  142.38
|   |   |--- class: 1
|--- age >  52.99
|   |--- bp <= 115.63
|   |   |--- class: 0
|   |--- bp >  115.63
|   |   |--- class: 1
```

- The full tree is perfect on training and poor on test: **overfitting**.
- The forest beats the full tree.
- Here the **shallow tree** beats the forest. The true relation is smooth and noisy, so restricting depth helps; a forest is not automatically best.
- Confusion matrices are `[[TN, FP], [FN, TP]]`.

## 9. Common Mistakes

- Mixing up Gini impurity with the Gini coefficient of economics.
- Reporting importance as causation.
- Thinking more trees cause overfitting. They stabilise the estimate; deep trees and noise matter more.
- Forgetting to weight child impurities.

## Exam notes

**Memorise** Gini formula, binary splits, bootstrap plus random features.

**Likely questions**

1. **Compute Gini for 4 and 4, and 4 and 1.** 0.5 and 0.32.
2. **Bagging versus random forest?** A forest also randomises features at each split.
3. **How do regression trees predict?** Leaf mean.
4. **Why prune?** To trade a little training error for less variance.
