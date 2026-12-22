---
title: "Choosing the Number of Clusters and Evaluating Clustering"
summary: "Elbow, silhouette, gap statistic, Davies Bouldin, adjusted Rand index and information criteria, computed by hand and by code."
---

# Choosing the Number of Clusters and Evaluating Clustering

Clustering has no labels, so we need measures that judge the groups themselves.

| Kind | Uses true labels | Examples |
| :--- | :---: | :--- |
| Internal | No | SSE, silhouette, Davies-Bouldin |
| External | Yes | Adjusted Rand index, mutual information |

---

## 1. Elbow Method

Plot SSE against $k$. SSE always falls as $k$ grows. Choose the **bend** after which the gain is small.

## 2. Silhouette

For point $i$: $a$ = mean distance to the others in its cluster; $b$ = smallest mean distance to another cluster.

$$s(i) = \frac{b - a}{\max(a, b)} \in [-1, 1]$$

Near 1 is good, near 0 is on a boundary, negative is probably wrong. Pick the $k$ with the highest mean. A singleton cluster gets $s = 0$.

## 3. Gap Statistic

Compare $\ln W_k$ with its expectation on uniform random data with no clusters:

$$Gap(k) = E^*[\ln W_k] - \ln W_k$$

Choose the smallest $k$ with $Gap(k) \ge Gap(k+1) - s_{k+1}$.

## 4. Davies-Bouldin Index

With $S_i$ the mean distance of cluster $i$'s points to its centroid and $M_{ij}$ the centroid distance:

$$DB = \frac1k\sum_i \max_{j \ne i}\frac{S_i + S_j}{M_{ij}}$$

**Lower** is better.

---

## 5. Worked Example 1: By Hand

One-dimensional data: cluster 1 = {1, 2, 3}, cluster 2 = {8, 10}.

**Silhouette of point 1:** $a = (1+2)/2 = 1.5$. $b = (7+9)/2 = 8$. $s = 6.5/8 = 0.8125$.

**Davies-Bouldin:** centroids 2 and 9. $S_1 = (1+0+1)/3 = 0.667$, $S_2 = 1$, $M = 7$. $DB = 1.667/7 = 0.238$.

**Adjusted Rand index:** truth (0,0,0,1,1,1), found (0,0,1,1,1,1).

$$ARI = \frac{Index - Expected}{Max - Expected}$$

1. Contingency counts: (true 0, found 0) = 2, (true 0, found 1) = 1, (true 1, found 1) = 3.
2. Index $= \binom22 + \binom12 + \binom32 = 1 + 0 + 3 = 4$.
3. Row sums 3, 3 give 6. Column sums 2, 4 give 7. Total pairs $\binom62 = 15$.
4. Expected $= 6 \times 7/15 = 2.8$. Max $= (6+7)/2 = 6.5$.
5. $ARI = 1.2/3.7 = 0.324$.

```python
import numpy as np
from sklearn.metrics import silhouette_samples, davies_bouldin_score, adjusted_rand_score
X = np.array([[1.0], [2.0], [3.0], [8.0], [10.0]]); lab = [0, 0, 0, 1, 1]
for x, s in zip(X.ravel(), silhouette_samples(X, lab)):
    print(f"point {x:4.1f}: s = {s:.4f}")
print(f"mean silhouette = {silhouette_samples(X, lab).mean():.4f}")
print(f"Davies-Bouldin  = {davies_bouldin_score(X, lab):.4f}")
print(f"ARI = {adjusted_rand_score([0,0,0,1,1,1], [0,0,1,1,1,1]):.4f}")
```

Output:

```text
point  1.0: s = 0.8125
point  2.0: s = 0.8571
point  3.0: s = 0.7500
point  8.0: s = 0.6667
point 10.0: s = 0.7500
mean silhouette = 0.7673
Davies-Bouldin  = 0.2381
ARI = 0.3243
```

ARI is 1 for identical partitions, about 0 for random labelling.

---

## 6. Worked Example 2: Choosing k

150 points drawn from three groups.

```python
import numpy as np
from sklearn.cluster import KMeans
from sklearn.datasets import make_blobs
from sklearn.metrics import silhouette_score, davies_bouldin_score

X, _ = make_blobs(n_samples=150, centers=[[0, 0], [6, 0], [3, 6]], cluster_std=1.0, random_state=1)
rng = np.random.default_rng(0)
logW = lambda D, k: np.log(KMeans(k, n_init=10, random_state=0).fit(D).inertia_)
print(" k    SSE      silhouette  Davies-Bouldin   gap    s_k")
for k in range(1, 7):
    m = KMeans(k, n_init=10, random_state=0).fit(X)
    ref = [logW(rng.uniform(X.min(0), X.max(0), X.shape), k) for _ in range(20)]
    gap, s = np.mean(ref) - np.log(m.inertia_), np.std(ref) * np.sqrt(1 + 1 / 20)
    sil = f"{silhouette_score(X, m.labels_):.3f}" if k > 1 else "  -  "
    db = f"{davies_bouldin_score(X, m.labels_):.3f}" if k > 1 else "  -  "
    print(f"{k:2d} {m.inertia_:8.1f}    {sil}        {db}         {gap:.3f}  {s:.3f}")
```

Output:

```text
 k    SSE      silhouette  Davies-Bouldin   gap    s_k
 1   2477.3      -            -           0.086  0.066
 2   1215.7    0.530        0.730         0.269  0.050
 3    261.5    0.731        0.355         1.314  0.057
 4    221.7    0.608        0.691         1.073  0.066
 5    191.1    0.470        0.922         0.998  0.059
 6    165.4    0.330        1.120         0.964  0.039
```

- **Elbow:** SSE drops sharply to 261.5 at $k = 3$, then slowly.
- **Silhouette:** highest (0.731) at $k = 3$.
- **Davies-Bouldin:** lowest (0.355) at $k = 3$.
- **Gap rule:** $k = 1$ and $k = 2$ fail the test; at $k = 3$, $1.314 \ge 1.073 - 0.066$. Choose 3.

```mermaid
xychart-beta
    title "SSE against k"
    x-axis [1, 2, 3, 4, 5, 6]
    y-axis "SSE" 0 --> 2500
    line [2477.3, 1215.7, 261.5, 221.7, 191.1, 165.4]
```

## 7. Model Based Choice

For mixtures (EM): $BIC = -2\ln L + p\ln n$ and $AIC = -2\ln L + 2p$, with $p$ parameters. Lower is better; BIC penalises complexity more for larger $n$.

For dendrograms: cut across the **largest gap** between merge heights.

## 8. Common Mistakes

- Picking the $k$ with the smallest SSE (always the largest $k$).
- Thinking a high Davies-Bouldin is good.
- Trusting silhouette on non-convex clusters.
- Using accuracy on cluster labels without matching them: label numbers are arbitrary.

## Exam notes

**Memorise** the silhouette formula, elbow idea, DB (low good), ARI.

**Likely questions**

1. **Why not minimise SSE over k?** It reaches 0 when $k = n$.
2. **Compute a silhouette value.** Find $a$ and $b$.
3. **Internal versus external measure?** Without versus with ground truth.
4. **What if the elbow is unclear?** Use silhouette, gap or domain knowledge.
