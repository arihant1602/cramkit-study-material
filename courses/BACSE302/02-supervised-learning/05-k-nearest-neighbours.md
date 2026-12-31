---
title: "K-Nearest Neighbours"
summary: "Instance-based classification and regression, distance metrics, choosing k, and a customer classification lab."
---

# K-Nearest Neighbours (KNN)

To label a new point, look at the $k$ most similar training points and let them vote. KNN is **lazy** (no real training), **non-parametric** and **supervised**: the neighbours must already have labels.

## 1. Algorithm

1. Store the training data.
2. For a query $q$, compute the distance to every stored point.
3. Take the $k$ smallest.
4. Classification: majority class. Regression: mean of their targets.
5. Optionally weight each vote by $1/d$ or $1/d^2$.

## 2. Distances

| Metric | Formula | Note |
|---|---|---|
| Euclidean | $\sqrt{\sum (a_j-b_j)^2}$ | default |
| Manhattan | $\sum\lvert a_j-b_j\rvert$ | less dominated by one large difference |
| Minkowski | $(\sum\lvert a_j-b_j\rvert^r)^{1/r}$ | $r=1,2$ give the two above |
| Chebyshev | $\max_j\lvert a_j-b_j\rvert$ | limit $r\to\infty$ |
| Cosine distance | $1 - \dfrac{a\cdot b}{\lVert a\rVert\lVert b\rVert}$ | text vectors |
| Hamming | number of differing positions | categorical |

**Scale the features.** An income in rupees would otherwise swamp an age in years. Fit the scaler on the training data only.

## 3. Choosing $k$

| Small $k$ | Large $k$ |
|---|---|
| jagged boundary | smooth boundary |
| low bias, high variance | high bias, low variance |
| sensitive to noise | ignores local detail |

At $k = 1$ training error is zero (with no duplicate conflicting points). At $k = n$ it always predicts the majority class. Choose $k$ by cross-validation; an odd $k$ avoids ties with two classes.

Theory: as $n \to \infty$, the 1-NN error is at most twice the Bayes error.

## 4. Worked example

| Point | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| Coordinates | (1,1) | (2,1) | (4,3) | (5,4) | (3,4) | (1,3) |
| Class | Red | Red | Blue | Blue | Blue | Red |

Query $q = (3.2, 2)$.

| Point | $d^2$ | $d$ | Rank |
|---|---|---|---|
| C | $0.8^2 + 1^2 = 1.64$ | 1.281 | 1 |
| B | $1.2^2 + 1^2 = 2.44$ | 1.562 | 2 |
| E | $0.2^2 + 2^2 = 4.04$ | 2.010 | 3 |
| A | $2.2^2 + 1^2 = 5.84$ | 2.417 | 4 (tie) |
| F | $2.2^2 + 1^2 = 5.84$ | 2.417 | 4 (tie) |
| D | $1.8^2 + 2^2 = 7.24$ | 2.691 | 6 |

- $k=1$: C, so **Blue**.
- $k=3$: C, B, E give 2 Blue, 1 Red: **Blue**.
- $k=5$: add A and F: 3 Red, 2 Blue: **Red**.
- $k=5$ weighted by $1/d^2$: Blue $= 1/1.64 + 1/4.04 = 0.6098 + 0.2475 = 0.857$. Red $= 1/2.44 + 2/5.84 = 0.4098 + 0.3425 = 0.752$. **Blue**.

![The query point with the circle containing its three nearest neighbours](knn-neighbours.svg)

```python
import numpy as np
from sklearn.neighbors import KNeighborsClassifier

X = [[1, 1], [2, 1], [4, 3], [5, 4], [3, 4], [1, 3]]
y = ["Red", "Red", "Blue", "Blue", "Blue", "Red"]
q = [[3.2, 2]]
for k, w in [(1, "uniform"), (3, "uniform"), (5, "uniform")]:
    print(k, w, KNeighborsClassifier(k, weights=w).fit(X, y).predict(q)[0])
sq = lambda d: 1 / d ** 2
print(5, "1/d^2", KNeighborsClassifier(5, weights=sq).fit(X, y).predict(q)[0])
```

Output:

```text
1 uniform Blue
3 uniform Blue
5 uniform Red
5 1/d^2 Blue
```

## 5. Cost and the curse of dimensionality

Training costs nothing but memory $O(nd)$; each brute-force query costs $O(nd)$. KD-trees and ball trees speed up low-dimensional search; approximate neighbour indexes help in high dimensions.

In many dimensions, distances from a point to all others become similar, so "nearest" loses meaning. Reduce dimensions or select features.

## Lab 6: Classifying customers

**Task wording and an important point.** The lab asks to use KNN "to classify customers into distinct groups". KNN is **supervised**: it can only assign a new customer to groups that **already have labels**. If your data has no segment column, first create segments (by business rules or k-means, as in Lab 12), then KNN assigns new customers to them.

The data below is **synthetic** with three labelled segments. For a real CSV, read age, income, spending score and a segment column with `pd.read_csv`.

```python
import numpy as np
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(6)
centres = np.array([[25, 30000, 75], [45, 90000, 60], [55, 45000, 25]])
X = np.vstack([rng.normal(c, [7, 14000, 12], (150, 3)) for c in centres])
y = np.repeat(["young spender", "affluent", "saver"], 150)
Xtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)

raw = KNeighborsClassifier(5).fit(Xtr, ytr)
print(f"unscaled test accuracy: {raw.score(Xte, yte):.3f}")
pipe = Pipeline([("sc", StandardScaler()), ("knn", KNeighborsClassifier())])
gs = GridSearchCV(pipe, {"knn__n_neighbors": [1, 3, 5, 9, 15, 25],
                         "knn__p": [1, 2]}, cv=5).fit(Xtr, ytr)
print("best:", gs.best_params_)
print(f"scaled test accuracy: {gs.score(Xte, yte):.3f}")
new = [[30, 40000, 70]]
print("new customer ->", gs.predict(new)[0])
```

Output:

```text
unscaled test accuracy: 0.717
best: {'knn__n_neighbors': 5, 'knn__p': 1}
scaled test accuracy: 0.991
new customer -> young spender
```

Unscaled, only income matters and accuracy drops. Scaling inside the pipeline lets all three attributes count, with no leakage during cross-validation.

## Common mistakes

- Confusing KNN with k-means. KNN is supervised and $k$ counts neighbours; k-means is unsupervised and $k$ counts clusters.
- Forgetting to scale.
- Choosing $k$ on the test set.
- Calling KNN cheap: prediction is the expensive part.

## Exam notes

**Memorise:** algorithm, distance formulas, effect of $k$.

**Likely questions**

1. **Why lazy?** No model is built until a query arrives.
2. **How does $k$ affect bias and variance?** Larger $k$: more bias, less variance.
3. **How to break ties?** Weighted voting, smaller $k$, or a fixed rule.
4. **Why does KNN suffer in high dimensions?** Distances concentrate and data become sparse.
