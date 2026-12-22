---
title: "K-Means Clustering"
summary: "Unsupervised learning and clustering, the K-means objective and algorithm, convergence, initialisation and a fully worked run."
---

# K-Means Clustering

**Unsupervised learning** finds structure in data with **no labels**. **Clustering** puts similar points in the same group and dissimilar points in different groups.

**K-means** is a **partitional** method: it splits the data into $k$ non-overlapping clusters, each represented by its **mean** (centroid).

---

## 1. Families of Clustering

| Family | Idea | Example |
| :--- | :--- | :--- |
| Partitional | Split into $k$ groups at once | K-means, K-modes |
| Hierarchical | Tree of nested groups | AGNES, DIANA |
| Density based | Dense regions are clusters | DBSCAN |
| Model based | Data from a mixture of distributions | EM |

## 2. Objective

Minimise the within-cluster sum of squared errors (SSE, also called inertia):

$$J = \sum_{j=1}^k \sum_{x \in C_j} \lVert x - \mu_j\rVert^2$$

## 3. Algorithm (Lloyd)

1. Choose $k$ and $k$ starting centroids.
2. **Assign** every point to the nearest centroid.
3. **Update** each centroid to the mean of its points.
4. Repeat until assignments stop changing.

**Tie rule used here:** the lower cluster number.

### Why it converges

- Assignment cannot increase $J$ (each point goes to its closest centre).
- Update cannot increase $J$: setting $\partial J/\partial\mu_j = -2\sum_{x\in C_j}(x - \mu_j) = 0$ shows the **mean** is the best centre.
- There are finitely many partitions, so it stops. It may stop at a **local** minimum.

---

## 4. Worked Example 1

Points: P1(1,1), P2(1.5,2), P3(3,4), P4(5,7), P5(3.5,5), P6(4.5,5), P7(3.5,4.5). $k=2$, start at P1 and P4.

```python
import numpy as np
X = np.array([[1, 1], [1.5, 2], [3, 4], [5, 7], [3.5, 5], [4.5, 5], [3.5, 4.5]])
C = X[[0, 3]].copy()                       # initial centres: points 1 and 4
prev = None
for it in range(1, 20):
    D = np.linalg.norm(X[:, None] - C[None], axis=2)
    lab = D.argmin(1)                      # tie -> lower cluster number
    print(f"iteration {it}: centres {np.round(C, 3).tolist()}")
    for i, x in enumerate(X):
        print(f"   P{i+1} d1={D[i,0]:.3f} d2={D[i,1]:.3f} -> C{lab[i]+1}")
    if prev is not None and (lab == prev).all():
        break
    prev = lab
    C = np.array([X[lab == k].mean(0) for k in (0, 1)])
sse = sum(np.sum((X[lab == k] - C[k]) ** 2) for k in (0, 1))
print(f"converged. final SSE = {sse:.4f}")
```

Output:

```text
iteration 1: centres [[1.0, 1.0], [5.0, 7.0]]
   P1 d1=0.000 d2=7.211 -> C1
   P2 d1=1.118 d2=6.103 -> C1
   P3 d1=3.606 d2=3.606 -> C1
   P4 d1=7.211 d2=0.000 -> C2
   P5 d1=4.717 d2=2.500 -> C2
   P6 d1=5.315 d2=2.062 -> C2
   P7 d1=4.301 d2=2.915 -> C2
iteration 2: centres [[1.833, 2.333], [4.125, 5.375]]
   P1 d1=1.572 d2=5.376 -> C1
   P2 d1=0.471 d2=4.276 -> C1
   P3 d1=2.034 d2=1.777 -> C2
   P4 d1=5.640 d2=1.846 -> C2
   P5 d1=3.145 d2=0.729 -> C2
   P6 d1=3.771 d2=0.530 -> C2
   P7 d1=2.734 d2=1.075 -> C2
iteration 3: centres [[1.25, 1.5], [3.9, 5.1]]
   P1 d1=0.559 d2=5.022 -> C1
   P2 d1=0.559 d2=3.920 -> C1
   P3 d1=3.052 d2=1.421 -> C2
   P4 d1=6.657 d2=2.195 -> C2
   P5 d1=4.161 d2=0.412 -> C2
   P6 d1=4.776 d2=0.608 -> C2
   P7 d1=3.750 d2=0.721 -> C2
converged. final SSE = 8.5250
```

| Iteration | Cluster 1 | Cluster 2 |
| :-: | :--- | :--- |
| 1 | P1, P2, P3 | P4, P5, P6, P7 |
| 2 | P1, P2 | P3 to P7 |
| 3 | P1, P2 | P3 to P7, unchanged |

P3 was equidistant at first and moved once the centres moved.

## 5. Worked Example 2: Customer Segmentation

Two synthetic data sets: customer-like blobs, and two interleaved half moons. K-means and DBSCAN (Topic 04) are compared.

```python
import numpy as np
from sklearn.cluster import KMeans, DBSCAN
from sklearn.datasets import make_blobs, make_moons
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import silhouette_score, adjusted_rand_score

blobs = make_blobs(n_samples=300, centers=[[20, 80], [60, 40], [80, 85]],
                   cluster_std=6, random_state=0)          # spend vs visits style groups
moons = make_moons(n_samples=300, noise=0.05, random_state=0)
for title, (X, truth), k, eps in (("customer blobs", blobs, 3, 0.3), ("two moons", moons, 2, 0.3)):
    Z = StandardScaler().fit_transform(X)
    print(title)
    for name, lab in (("k-means", KMeans(k, n_init=10, random_state=0).fit_predict(Z)),
                      ("DBSCAN", DBSCAN(eps=eps, min_samples=5).fit_predict(Z))):
        found = len(set(lab)) - (1 if -1 in lab else 0)
        print(f"  {name:8s} clusters={found} noise={int((lab == -1).sum()):2d} "
              f"silhouette={silhouette_score(Z, lab):.3f} ARI={adjusted_rand_score(truth, lab):.3f}")
```

Output:

```text
customer blobs
  k-means  clusters=3 noise= 0 silhouette=0.792 ARI=1.000
  DBSCAN   clusters=3 noise= 1 silhouette=0.661 ARI=0.995
two moons
  k-means  clusters=2 noise= 0 silhouette=0.495 ARI=0.470
  DBSCAN   clusters=2 noise= 0 silhouette=0.383 ARI=1.000
```

- On round blobs both do well.
- On moons K-means cuts straight across (ARI 0.47); DBSCAN follows the shapes (ARI 1.0).
- K-means has the **higher silhouette** on the moons although it is wrong: silhouette favours round clusters.

---

## 6. Initialisation and Choice of k

- **k-means++:** pick the first centre at random, then pick each next one with probability proportional to the squared distance from the nearest chosen centre.
- Run several times and keep the lowest SSE.
- Choose $k$ with the elbow or silhouette (Topic 05).

## 7. Properties

| Property | K-means |
| :--- | :--- |
| Time | $O(nkdi)$ for $i$ iterations |
| Shapes | Roughly spherical, similar size |
| Outliers | Pull the mean |
| Data | Numeric only |
| Needs $k$ | Yes |

**K-medoids** uses an actual data point as centre and resists outliers. **Effect of an outlier:** the mean of 1, 2, 3 is 2; adding 100 moves it to 26.5.

## 8. Common Mistakes

- Updating centres after each point when the question expects batch updates.
- Not scaling features.
- Assuming the result is the global optimum.
- Confusing K-means with KNN.

## Exam notes

**Memorise** the two steps, the SSE objective, limitations.

**Likely questions**

1. **Cluster given points with k = 2.** Tabulate distances per iteration.
2. **Why the mean?** It minimises squared distance.
3. **When does K-means fail?** Non-convex shapes, very different sizes or densities, outliers.
4. **What is k-means++?** Spread-out initial centres.
