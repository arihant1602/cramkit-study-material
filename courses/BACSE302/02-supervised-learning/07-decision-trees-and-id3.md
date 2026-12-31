---
title: "Decision Trees and ID3"
summary: "Entropy and information gain, the ID3 algorithm with a full hand-built tree, gain ratio and an employee attrition lab."
---

# Decision Trees and ID3

A **decision tree** classifies by asking a sequence of questions. Each internal node tests an attribute, each branch is an answer and each leaf is a class.

## 1. Measures

For a set $S$ with class proportions $p_c$:

$$H(S) = -\sum_c p_c\log_2 p_c$$

The **information gain** of attribute $A$, where $S_v$ is the subset with $A = v$:

$$Gain(S,A) = H(S) - \sum_{v}\frac{\lvert S_v\rvert}{\lvert S\rvert}H(S_v)$$

## 2. ID3 algorithm

ID3 (Quinlan) grows the tree top-down and greedily.

1. If all examples have one class, return a leaf with that class.
2. If no attributes remain, return a leaf with the majority class.
3. Compute the gain of every remaining attribute.
4. Make the best attribute the node, with **one branch per value** (multiway split).
5. For each branch, recurse on its subset without that attribute. An empty subset becomes a leaf with the parent's majority class.

It never backtracks, so the tree need not be the smallest possible.

## 3. Worked example

Predict whether a student passes.

| # | Attendance | Assignments | Sleep | Pass |
|---|---|---|---|---|
| 1 | High | Done | Good | Y |
| 2 | High | Done | Poor | Y |
| 3 | High | Missed | Good | Y |
| 4 | High | Missed | Poor | N |
| 5 | Low | Done | Good | Y |
| 6 | Low | Done | Poor | N |
| 7 | Low | Missed | Good | N |
| 8 | Low | Missed | Poor | N |
| 9 | High | Done | Poor | Y |
| 10 | Low | Done | Poor | N |

**Root.** 5 Y and 5 N, so $H(S) = 1$.

| Attribute | Branches [Y,N] | Weighted entropy | Gain |
|---|---|---|---|
| Attendance | High [4,1], Low [1,4] | $0.5(0.7219)+0.5(0.7219) = 0.7219$ | **0.2781** |
| Assignments | Done [4,2], Missed [1,3] | $0.6(0.9183)+0.4(0.8113) = 0.8755$ | 0.1245 |
| Sleep | Good [3,1], Poor [2,4] | $0.4(0.8113)+0.6(0.9183) = 0.8755$ | 0.1245 |

Root: **Attendance**.

**High branch** (rows 1, 2, 3, 4, 9; [4,1]; $H = 0.7219$).

- Assignments: Done {1,2,9} is pure, Missed {3,4} is [1,1]. Weighted $0.4(1) = 0.4$, gain **0.3219**.
- Sleep: Good {1,3} pure, Poor {2,4,9} [2,1]. Weighted $0.6(0.9183) = 0.5510$, gain 0.1710.

Choose Assignments. Done is a Y leaf. Missed {3,4} splits on Sleep: Good gives Y, Poor gives N.

**Low branch** (rows 5, 6, 7, 8, 10; [1,4]; $H = 0.7219$).

- Assignments: Done {5,6,10} [1,2], Missed {7,8} pure. Gain $0.7219 - 0.6(0.9183) = 0.1710$.
- Sleep: Good {5,7} [1,1], Poor {6,8,10} pure. Gain $0.7219 - 0.4 = $ **0.3219**.

Choose Sleep. Poor is an N leaf. Good {5,7} splits on Assignments: Done gives Y, Missed gives N.

```mermaid
flowchart TB
  A{"Attendance"} -->|High| B{"Assignments"}
  A -->|Low| C{"Sleep"}
  B -->|Done| L1["Pass Y"]
  B -->|Missed| D{"Sleep"}
  D -->|Good| L2["Pass Y"]
  D -->|Poor| L3["Pass N"]
  C -->|Poor| L4["Pass N"]
  C -->|Good| E{"Assignments"}
  E -->|Done| L5["Pass Y"]
  E -->|Missed| L6["Pass N"]
```

```python
from math import log2

rows = ["HDGY", "HDPY", "HMGY", "HMPN", "LDGY",
        "LDPN", "LMGN", "LMPN", "HDPY", "LDPN"]
names = ["Attendance", "Assignments", "Sleep"]

def H(s):
    p = [sum(r[3] == c for r in s) / len(s) for c in "YN"]
    return -sum(x * log2(x) for x in p if x)

def gain(s, a):
    parts = [[r for r in s if r[a] == v] for v in {r[a] for r in s}]
    return H(s) - sum(len(p) / len(s) * H(p) for p in parts)

def build(s, attrs, depth=0):
    if H(s) == 0 or not attrs:
        return
    g = {a: gain(s, a) for a in attrs}
    best = max(attrs, key=g.get)
    print("  " * depth + f"split on {names[best]} (gain {g[best]:.4f})")
    for v in sorted({r[best] for r in s}):
        build([r for r in s if r[best] == v],
              [a for a in attrs if a != best], depth + 1)

build(rows, [0, 1, 2])
```

Output:

```text
split on Attendance (gain 0.2781)
  split on Assignments (gain 0.3219)
    split on Sleep (gain 1.0000)
  split on Sleep (gain 0.3219)
    split on Assignments (gain 1.0000)
```

## 4. Improvements over ID3

ID3 favours attributes with many values: an ID column gives pure branches and maximal gain but no generalisation. **C4.5** uses the **gain ratio**:

$$SplitInfo = -\sum_v\frac{\lvert S_v\rvert}{\lvert S\rvert}\log_2\frac{\lvert S_v\rvert}{\lvert S\rvert}, \qquad GainRatio = \frac{Gain}{SplitInfo}$$

For Attendance, the split is 5 and 5, so $SplitInfo = 1$ and the ratio is $0.2781$. A 10-valued ID column would have gain 1 but $SplitInfo = \log_2 10 = 3.32$, ratio 0.30.

| Feature | ID3 | C4.5 | CART |
|---|---|---|---|
| Criterion | information gain | gain ratio | Gini or squared error |
| Split | multiway | multiway; binary for numbers | binary |
| Numeric attributes | no | yes | yes |
| Missing values | no | yes | surrogate splits |
| Regression | no | no | yes |

**Overfitting:** stop early (maximum depth, minimum samples per leaf) or prune after growing.

## Lab 3: Employee attrition

The data is **synthetic**. For the IBM HR attrition CSV, read it with pandas, one-hot encode the categorical columns with `pd.get_dummies`, and set `y = (df["Attrition"] == "Yes")`.

> [!NOTE]
> scikit-learn builds **binary CART-style** trees. `criterion="entropy"` uses information gain but is not ID3.

```python
import numpy as np
from sklearn.metrics import classification_report
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text

rng = np.random.default_rng(3)
n = 2000
names = ["satisfaction", "overtime", "years", "income_k"]
sat = rng.uniform(0, 1, n)
over = rng.integers(0, 2, n)
years = rng.integers(0, 15, n)
income = rng.normal(60, 15, n)
p = 0.05 + 0.45 * ((sat < 0.3) & (over == 1)) + 0.25 * (years < 2)
y = (rng.random(n) < p).astype(int)
X = np.column_stack([sat, over, years, income])
Xtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)

gs = GridSearchCV(
    DecisionTreeClassifier(class_weight="balanced", random_state=0),
    {"max_depth": [2, 3, 4, 6], "min_samples_leaf": [10, 30]},
    scoring="f1", cv=5).fit(Xtr, ytr)
print(gs.best_params_)
print(classification_report(yte, gs.predict(Xte), digits=3))
imp = gs.best_estimator_.feature_importances_
print({k: round(float(v), 3) for k, v in zip(names, imp)})
print(export_text(gs.best_estimator_, feature_names=names, max_depth=1))
```

Output:

```text
{'max_depth': 3, 'min_samples_leaf': 10}
              precision    recall  f1-score   support

           0      0.922     0.808     0.861       422
           1      0.377     0.628     0.471        78

    accuracy                          0.780       500
   macro avg      0.649     0.718     0.666       500
weighted avg      0.837     0.780     0.800       500

{'satisfaction': 0.365, 'overtime': 0.244, 'years': 0.353, 'income_k': 0.038}
|--- satisfaction <= 0.28
|   |--- overtime <= 0.50
|   |   |--- truncated branch of depth 2
|   |--- overtime >  0.50
|   |   |--- truncated branch of depth 2
|--- satisfaction >  0.28
|   |--- years <= 1.50
|   |   |--- truncated branch of depth 2
|   |--- years >  1.50
|   |   |--- truncated branch of depth 2

```

**Reading the result.** The tree finds the planted causes (low satisfaction with overtime, and short tenure) and gives income little or no weight. Use predictions to offer support, not to penalise anyone.

## Common mistakes

- Forgetting to weight child entropies by size.
- Reusing an attribute down the same path in ID3.
- Trusting a tree grown until every leaf is pure.

## Exam notes

**Memorise:** $H$, $Gain$, $GainRatio$ and the ID3 steps. $H[1,4] = 0.7219$, $H[1,3] = 0.8113$, $H[1,2] = 0.9183$.

**Likely questions**

1. **Inductive bias of ID3?** Prefers short trees with high-gain attributes near the root.
2. **Why is gain ratio used?** To counter the bias to many-valued attributes.
3. **Is ID3 optimal?** No, it is greedy.
4. **How to reduce overfitting?** Depth limits, minimum leaf size, pruning, or ensembles.
