---
title: "Cluster Evaluation: Silhouette, Dunn and Davies-Bouldin"
summary: "Internal quality measures computed by hand, plus external measures when labels exist."
---

# Cluster Evaluation Metrics

With no labels we judge clusters by two things: **cohesion** (tight inside) and **separation** (far apart).

| Metric | Range | Better |
|---|---|---|
| Silhouette | −1 to 1 | higher |
| Dunn index | 0 upwards | higher |
| Davies–Bouldin | 0 upwards | lower |

## 1. Silhouette

For point $i$: $a(i)$ is its mean distance to others in its cluster, $b(i)$ the smallest mean distance to the points of another cluster.

$$s(i) = \frac{b(i)-a(i)}{\max(a(i),b(i))}$$

Near 1: well placed. Near 0: on a border. Negative: probably wrong cluster. A singleton gets $s = 0$. The score is the mean over points.

## 2. Dunn index

$$DI = \frac{\min_{i\ne j}\delta(C_i,C_j)}{\max_k \Delta(C_k)}$$

$\delta$ is the distance between clusters (here closest pair) and $\Delta$ the diameter (farthest pair). It is sensitive to single outliers.

## 3. Davies–Bouldin

$S_i$ = mean distance of points in cluster $i$ to its centroid; $M_{ij}$ = distance between centroids.

$$DB = \frac1k\sum_i\max_{j\ne i}\frac{S_i+S_j}{M_{ij}}$$

```mermaid
flowchart TB
  A["Clustering"] --> B["Cohesion: a, diameter, S"]
  A --> C["Separation: b, delta, M"]
  B --> D["Index"]
  C --> D
```

## 4. Worked example

$C_1$: (1,1), (1,2), (2,1). $C_2$: (6,5), (7,5), (6,7).

**Silhouette of (1,1).** $a = (1+1)/2 = 1$. $b = (6.403 + 7.211 + 7.810)/3 = 7.141$. $s = 6.141/7.141 = 0.860$. All six values are $0.860, 0.815, 0.812, 0.748, 0.761, 0.712$; mean **0.785**.

**Dunn.** Closest pair across: (2,1) to (6,5) $= 5.657$. Largest diameter: (7,5) to (6,7) $= 2.236$. $DI = 2.530$.

**Davies–Bouldin.** Centroids $(1.333,1.333)$ and $(6.333,5.667)$. $S_1 = 0.654$, $S_2 = 1.021$, $M_{12} = 6.616$. $DB = (0.654+1.021)/6.616 = 0.253$.

```python
import numpy as np
from sklearn.metrics import davies_bouldin_score, silhouette_score

P = np.array([[1,1],[1,2],[2,1],[6,5],[7,5],[6,7]], float)
l = np.array([0, 0, 0, 1, 1, 1])
D = np.linalg.norm(P[:, None] - P[None], axis=2)
same = l[:, None] == l[None]
print(f"silhouette={silhouette_score(P, l):.3f}")
print(f"dunn={D[~same].min() / D[same].max():.3f}")
print(f"davies-bouldin={davies_bouldin_score(P, l):.3f}")
```

Output:

```text
silhouette=0.785
dunn=2.530
davies-bouldin=0.253
```

## 5. External measures (when true labels exist)

| Measure | Idea |
|---|---|
| Purity | each cluster takes its majority label; fraction correct |
| Rand index | fraction of point pairs on which the two groupings agree |
| Adjusted Rand | Rand corrected for chance; 0 is random, 1 perfect |
| NMI | mutual information scaled to 0 to 1 |

**Purity example:** clusters with label counts [5,1] and [2,4] give $(5+4)/12 = 0.75$.

Internal indices favour compact convex clusters, so they can rank a correct DBSCAN result on moon shapes below a wrong k-means one.

## 6. More small calculations

**Negative silhouette.** A point with $a = 4$ and $b = 3$ has $s = (3-4)/4 = -0.25$: it would fit the neighbouring cluster better.

**Rand index.** True groups {p,q} and {r,s}; found groups {p,q,r} and {s}. Of the 6 pairs:

| Pair | True | Found | Agree? |
|---|---|---|---|
| pq | together | together | yes |
| pr | apart | together | no |
| ps | apart | apart | yes |
| qr | apart | together | no |
| qs | apart | apart | yes |
| rs | together | apart | no |

Rand index $= 3/6 = 0.5$.

## Common mistakes

- Including the point itself in $a(i)$.
- Taking $b(i)$ as the mean over all other clusters instead of the nearest one.
- Treating high DB as good.
- Reporting purity alone: it is 1 when every point is its own cluster.

## Exam notes

**Memorise:** the three formulas and their directions.

**Likely questions**

1. **What does a negative silhouette mean?** The point is closer to another cluster.
2. **Weakness of Dunn?** Sensitive to outliers.
3. **Best value of Davies–Bouldin?** Low, near 0.
4. **How to choose $k$ with these?** Compare the index across several $k$.
