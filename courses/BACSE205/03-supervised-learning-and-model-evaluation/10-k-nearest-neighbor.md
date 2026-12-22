---
title: "K Nearest Neighbor"
summary: "Instance based classification and regression, distance measures, choosing k, weighted voting, feature scaling and the curse of dimensionality."
---

# K Nearest Neighbor (KNN)

**Idea:** a new point is probably like the training points closest to it.

KNN is **lazy** (instance based): it stores the data and does all the work at prediction time.

---

## 1. Algorithm

1. Choose $k$ and a distance measure.
2. Compute the distance from the query to every training point.
3. Take the $k$ nearest.
4. **Classification:** majority vote. **Regression:** average of their values.

## 2. Distances

| Name | Formula |
| :--- | :--- |
| Euclidean | $\sqrt{\sum (a_j - b_j)^2}$ |
| Manhattan | $\sum \lvert a_j - b_j\rvert$ |
| Minkowski | $\left(\sum \lvert a_j - b_j\rvert^p\right)^{1/p}$ |
| Hamming | Number of attributes that differ |
| Cosine distance | $1 - \dfrac{a \cdot b}{\lVert a\rVert \lVert b\rVert}$ |

---

## 3. Worked Example 1: Voting

Training points: A at (1,1), (2,1), (2,3). B at (5,4), (6,5), (3, 2.5). Query $q = (3,2)$.

| Point | Class | Euclidean distance |
| :--- | :-: | :-: |
| (3, 2.5) | B | 0.500 |
| (2,1) | A | 1.414 |
| (2,3) | A | 1.414 |
| (1,1) | A | 2.236 |
| (5,4) | B | 2.828 |
| (6,5) | B | 4.243 |

**Distance-weighted vote:** weight $1/d^2$, so closer neighbours count more. For $k=3$: B gets $1/0.25 = 4$, A gets $0.5 + 0.5 = 1$.

```python
import numpy as np
from collections import Counter
P = [(1, 1, 'A'), (2, 1, 'A'), (2, 3, 'A'), (5, 4, 'B'), (6, 5, 'B'), (3, 2.5, 'B')]
q = (3, 2)
d = sorted((np.hypot(a - q[0], b - q[1]), abs(a - q[0]) + abs(b - q[1]), (a, b), c) for a, b, c in P)
for e, m, p, c in d:
    print(f"point {p} class {c}: euclidean={e:.3f} manhattan={m}")
for k in (1, 3, 5):
    top = d[:k]
    votes = Counter(c for *_, c in top)
    w = Counter()
    for e, m, p, c in top:
        w[c] += 1 / e ** 2
    print(f"k={k}: votes {dict(votes)} -> {votes.most_common(1)[0][0]};  weighted "
          + str({c: round(float(v), 3) for c, v in w.items()}) + f" -> {w.most_common(1)[0][0]}")
```

Output:

```text
point (3, 2.5) class B: euclidean=0.500 manhattan=0.5
point (2, 1) class A: euclidean=1.414 manhattan=2
point (2, 3) class A: euclidean=1.414 manhattan=2
point (1, 1) class A: euclidean=2.236 manhattan=3
point (5, 4) class B: euclidean=2.828 manhattan=4
point (6, 5) class B: euclidean=4.243 manhattan=6
k=1: votes {'B': 1} -> B;  weighted {'B': 4.0} -> B
k=3: votes {'B': 1, 'A': 2} -> A;  weighted {'B': 4.0, 'A': 1.0} -> B
k=5: votes {'B': 2, 'A': 3} -> A;  weighted {'B': 4.125, 'A': 1.2} -> B
```

The answer depends on $k$ and on weighting: with $k=3$, plain voting says **A**, weighted voting says **B**.

## 4. Worked Example 2: Regression

House sizes (100 sq ft) and prices (lakhs): (10, 40), (12, 50), (15, 62), (20, 80). Predict size 13 with $k = 2$.

1. Distances: 3, 1, 2, 7.
2. Nearest: sizes 12 and 15.
3. Plain average: $(50 + 62)/2 = 56$.
4. Weighted by $1/d$: $(50 \times 1 + 62 \times 0.5)/1.5 = 54$.

---

## 5. Choosing k

| $k$ | Effect |
| :--- | :--- |
| Small (1) | Jagged boundary, sensitive to noise: low bias, high variance |
| Large | Smooth boundary, may ignore local structure: high bias |
| $k = n$ | Always predicts the majority class |

- Choose by **cross-validation**.
- An odd $k$ avoids ties for two classes.

## 6. Scaling Matters

A feature measured in thousands dominates the distance. Standardise first. The wine data set in scikit-learn shows it:

```python
from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_wine(return_X_y=True)
for k in (1, 5, 15):
    raw = cross_val_score(KNeighborsClassifier(k), X, y, cv=5).mean()
    sc = cross_val_score(make_pipeline(StandardScaler(), KNeighborsClassifier(k)), X, y, cv=5).mean()
    print(f"k={k:2d}: raw accuracy {raw:.3f}   scaled accuracy {sc:.3f}")
```

Output:

```text
k= 1: raw accuracy 0.725   scaled accuracy 0.950
k= 5: raw accuracy 0.691   scaled accuracy 0.949
k=15: raw accuracy 0.714   scaled accuracy 0.955
```

## 7. Cost and the Curse of Dimensionality

- Training: almost none. Prediction: $O(nd)$ per query by brute force.
- k-d trees and ball trees speed up low dimensions.
- In **high dimensions** data becomes sparse and the nearest and farthest points become almost equally distant. To capture a fraction $r$ of uniformly spread data in $d$ dimensions, a cube needs side $r^{1/d}$: for $r = 0.01$ and $d = 10$ that is $0.63$ of each axis. Reduce dimensions (PCA, Module 4).

| Strengths | Weaknesses |
| :--- | :--- |
| Simple, no training | Slow prediction |
| Any boundary shape | Needs scaling and memory |
| Multi-class naturally | Poor in high dimensions |

## 8. Common Mistakes

- Confusing KNN with **K-means**. KNN is supervised; K-means is clustering.
- Skipping scaling.
- Choosing $k$ on the test set.
- Forgetting square roots does not change the ranking, but it does change $1/d$ weights.

## Exam notes

**Memorise** the algorithm, distance formulas, effect of $k$.

**Likely questions**

1. **Why is KNN lazy?** No model is built in advance.
2. **Classify a point with k = 3.** Sort distances, take three, vote.
3. **Effect of a very large k?** Underfitting.
4. **Why normalise features?** So no feature dominates the distance.
