---
title: "DBSCAN"
summary: "Density-based clustering with core, border and noise points, traced by hand."
---

# DBSCAN

**DBSCAN** (Density-Based Spatial Clustering of Applications with Noise) says a cluster is a connected crowded region. It finds clusters of any shape, labels outliers and does not need $k$.

## 1. Definitions

Two parameters: radius $\varepsilon$ and **MinPts**.

- $N_\varepsilon(p)$: all points within $\varepsilon$ of $p$, **including $p$**.
- **Core point:** $\lvert N_\varepsilon(p)\rvert \ge MinPts$.
- **Border point:** not core, but within $\varepsilon$ of a core point.
- **Noise:** neither.
- $q$ is **directly density-reachable** from $p$ if $p$ is core and $q \in N_\varepsilon(p)$. **Density-reachable** means a chain of such steps. Two points are **density-connected** if both are reachable from a common core point.

Reachability is not symmetric when one end is a border point.

## 2. Algorithm

1. Take an unvisited point and find its neighbours.
2. If it is not core, mark it noise for now.
3. If core, start a cluster and add its neighbours.
4. For every added point that is also core, add its neighbours too.
5. Continue until the cluster stops growing, then take the next unvisited point.

A point first marked noise can later become a border point.

```mermaid
flowchart TB
  A["Point p"] --> B{"At least MinPts within eps?"}
  B -->|Yes| C["Core: expand cluster"]
  B -->|No| D{"Near a core point?"}
  D -->|Yes| E["Border"]
  D -->|No| F["Noise"]
```

## 3. Worked example

$\varepsilon = 1.5$, MinPts $= 3$.

| Point | Coordinates | Neighbours (with itself) | Count | Type |
|---|---|---|---|---|
| A | (1,1) | A,B,C,D | 4 | core |
| B | (2,1) | A,B,C,D,E | 5 | core |
| C | (1,2) | A,B,C,D | 4 | core |
| D | (2,2) | A,B,C,D,E | 5 | core |
| E | (3,2) | B,D,E,J | 4 | core |
| F | (6,6) | F,G,H | 3 | core |
| G | (7,6) | F,G,H | 3 | core |
| H | (6,7) | F,G,H | 3 | core |
| I | (9,2) | I | 1 | noise |
| J | (4,2) | E,J | 2 | border |

Cluster 1 = {A,B,C,D,E,J}, cluster 2 = {F,G,H}, noise = {I}.

![Core, border and noise points of the worked example](dbscan-points.svg)

```python
import numpy as np
from sklearn.cluster import DBSCAN

P = np.array([[1,1],[2,1],[1,2],[2,2],[3,2],[6,6],[7,6],[6,7],[9,2],[4,2]])
db = DBSCAN(eps=1.5, min_samples=3).fit(P)
print("labels:", db.labels_.tolist())
print("core:", ["ABCDEFGHIJ"[i] for i in db.core_sample_indices_])
```

Output:

```text
labels: [0, 0, 0, 0, 0, 1, 1, 1, -1, 0]
core: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
```

Label $-1$ means noise.

## 4. Choosing parameters

- MinPts: at least $d+1$; $2d$ is a common starting rule.
- $\varepsilon$: compute each point's distance to its $k$-th nearest neighbour ($k = MinPts - 1$), sort, plot and take the **knee**.

```mermaid
xychart-beta
  title "Sorted k-distance plot (illustration)"
  x-axis "Points sorted by k-distance" ["1", "2", "3", "4", "5", "6", "7", "8"]
  y-axis "k-distance" 0 --> 8
  line [0.5, 0.6, 0.7, 0.8, 1.0, 1.4, 4.0, 7.0]
```

## 5. Strengths and limits

| Strengths | Limits |
|---|---|
| arbitrary shapes | one $\varepsilon$ cannot fit very different densities |
| detects noise | poor in high dimensions |
| no $k$ | border points may depend on visiting order |

With a spatial index typical run time is about $O(n\log n)$; the worst case is $O(n^2)$. **OPTICS** and **HDBSCAN** handle varying density.

## Common mistakes

- Not counting the point itself.
- Expanding from a border point.
- Not scaling features before choosing $\varepsilon$.

## Exam notes

**Memorise:** the three point types and density reachability.

**Likely questions**

1. **Advantage over k-means?** Any shape, finds outliers, no $k$.
2. **Effect of too small $\varepsilon$?** Mostly noise.
3. **Effect of too large $\varepsilon$?** Clusters merge.
4. **Can a border point extend a cluster?** No.
