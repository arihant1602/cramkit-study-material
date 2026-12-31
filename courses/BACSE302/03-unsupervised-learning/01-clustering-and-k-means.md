---
title: "Clustering and K-Means"
summary: "Types of clustering, Lloyd's algorithm with a hand trace, choosing k and a customer segmentation lab."
---

# Clustering and K-Means

**Clustering** groups unlabelled points so that points in a group are alike and points in different groups are not.

## 1. Families of clustering

| Family | Idea | Example |
|---|---|---|
| Partitional | split into $k$ groups directly | k-means, k-modes |
| Hierarchical | a tree of nested groups | AGNES, DIANA |
| Density-based | dense regions separated by sparse ones | DBSCAN |
| Model-based | fit a probability model | Gaussian mixtures, SOM |
| Graph-based | cut a similarity graph | spectral clustering |

## 2. K-means objective

Choose centroids $\mu_1..\mu_k$ and assignments to minimise the **within-cluster sum of squares**:

$$J = \sum_{j=1}^k\sum_{x\in C_j}\lVert x-\mu_j\rVert^2$$

## 3. Lloyd's algorithm

1. Pick $k$ initial centroids.
2. **Assign** each point to its nearest centroid.
3. **Update** each centroid to the mean of its points.
4. Repeat 2 and 3 until assignments stop changing.

```mermaid
flowchart LR
  A["Initial centroids"] --> B["Assign points"]
  B --> C["Recompute means"]
  C --> D{"Changed?"}
  D -->|Yes| B
  D -->|No| E["Stop"]
```

Neither step can increase $J$ and there are finitely many partitions, so it converges, but possibly to a **local** minimum. Cost is $O(nkdt)$ for $t$ iterations.

**k-means++** picks the first centre at random, then each next one with probability proportional to its squared distance from the nearest chosen centre. Also run several restarts and keep the lowest $J$.

## 4. Worked example

Points A(1,1), B(2,1), C(1,2), D(5,4), E(6,5), F(5,6). $k = 2$, initial centroids A and B.

**Iteration 1** (squared distances):

| Point | to (1,1) | to (2,1) | Cluster |
|---|---|---|---|
| A | 0 | 1 | 1 |
| B | 1 | 0 | 2 |
| C | 1 | 2 | 1 |
| D | 25 | 18 | 2 |
| E | 41 | 32 | 2 |
| F | 41 | 34 | 2 |

New centroids: $\mu_1 = (1, 1.5)$ from A, C; $\mu_2 = (4.5, 4)$ from B, D, E, F.

**Iteration 2:** B is now nearer to $\mu_1$ ($1.25$ against $15.25$). Clusters {A,B,C} and {D,E,F}. Centroids $(1.333, 1.333)$ and $(5.333, 5)$.

**Iteration 3:** no point moves. Stop with $J = 4.0$.

```python
import numpy as np

P = np.array([[1,1],[2,1],[1,2],[5,4],[6,5],[5,6]], float)
c = P[[0, 1]].copy()
while True:
    a = ((P[:, None] - c[None]) ** 2).sum(2).argmin(1)
    new = np.array([P[a == k].mean(0) for k in range(2)])
    print(a.tolist(), np.round(new, 3).tolist())
    if np.allclose(new, c):
        break
    c = new
print("J =", round(float(((P - c[a]) ** 2).sum()), 3))
```

Output:

```text
[0, 1, 0, 1, 1, 1] [[1.0, 1.5], [4.5, 4.0]]
[0, 0, 0, 1, 1, 1] [[1.333, 1.333], [5.333, 5.0]]
[0, 0, 0, 1, 1, 1] [[1.333, 1.333], [5.333, 5.0]]
J = 4.0
```

## 5. Choosing k

- **Elbow:** plot $J$ against $k$; pick where the drop flattens. $J$ always falls as $k$ grows, so its minimum is useless.
- **Silhouette:** pick the $k$ with the highest mean value.
- **Domain need:** for example the number of marketing campaigns possible.

## 6. Limits

K-means assumes round, similar-sized clusters, is pulled by outliers, needs numeric data and needs $k$. **K-medoids** uses real data points as centres and is more robust.

## Lab 12: Customer segmentation

**Synthetic** customers with age, income (thousand) and spending score.

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(12)
centres = [[25, 30, 75], [45, 90, 60], [55, 45, 25]]
X = np.vstack([rng.normal(c, [5, 8, 8], (100, 3)) for c in centres])
Z = StandardScaler().fit_transform(X)
for k in range(2, 6):
    m = KMeans(k, n_init=10, random_state=0).fit(Z)
    print(k, f"J={m.inertia_:.1f} silhouette={silhouette_score(Z, m.labels_):.3f}")
m = KMeans(3, n_init=10, random_state=0).fit(Z)
for j in range(3):
    print(np.round(X[m.labels_ == j].mean(0), 1).tolist(), int((m.labels_ == j).sum()))
```

Output:

```text
2 J=396.9 silhouette=0.553
3 J=102.0 silhouette=0.703
4 J=92.1 silhouette=0.545
5 J=82.4 silhouette=0.396
[44.9, 90.5, 59.7] 100
[55.4, 45.6, 23.7] 100
[25.4, 30.2, 75.1] 100
```

Both the elbow and the silhouette point to 3. Name each segment from its mean age, income and spending.

## Common mistakes

- Confusing k-means with KNN.
- Forgetting to scale.
- Using one random start.
- Averaging points before all of them are assigned.

## Exam notes

**Memorise:** $J$, the two alternating steps.

**Likely questions**

1. **Does k-means always converge?** Yes, to a local minimum.
2. **Why k-means++?** Spread-out starts give better minima.
3. **Why does it fail on rings?** It only forms convex regions around centroids.
4. **Effect of an outlier?** It drags a centroid or takes one for itself.
