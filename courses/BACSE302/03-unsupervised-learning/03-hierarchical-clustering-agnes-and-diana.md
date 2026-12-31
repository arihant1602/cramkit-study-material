---
title: "Hierarchical Clustering: AGNES and DIANA"
summary: "Bottom-up and top-down clustering, linkage rules, dendrograms and hand-worked examples."
---

# Hierarchical Clustering: AGNES and DIANA

Instead of fixing $k$, build a **tree** of clusters and cut it at whatever level you like. The tree drawing is a **dendrogram**.

| | AGNES (agglomerative nesting) | DIANA (divisive analysis) |
|---|---|---|
| Direction | bottom-up | top-down |
| Start | each point alone | all points together |
| Step | merge the closest pair | split the widest cluster |

## 1. Linkage

| Linkage | Cluster distance | Behaviour |
|---|---|---|
| Single | closest pair | can chain; finds long shapes |
| Complete | farthest pair | compact clusters |
| Average | mean of all pairs | compromise |
| Centroid | distance between means | heights can go backwards |
| Ward | increase in within-cluster SSE | similar to k-means |

## 2. AGNES algorithm

1. Compute the distance matrix.
2. Merge the two closest clusters.
3. Update distances using the linkage.
4. Repeat until one cluster remains. This takes $n-1$ merges.

## 3. Worked example: AGNES

Points on a line: $a=1, b=2, c=5, d=9, e=11$.

| | a | b | c | d | e |
|---|---|---|---|---|---|
| a | 0 | 1 | 4 | 8 | 10 |
| b | 1 | 0 | 3 | 7 | 9 |
| c | 4 | 3 | 0 | 4 | 6 |
| d | 8 | 7 | 4 | 0 | 2 |
| e | 10 | 9 | 6 | 2 | 0 |

| Merge | Single link height | Complete link height | Average link height |
|---|---|---|---|
| {a,b} | 1 | 1 | 1 |
| {d,e} | 2 | 2 | 2 |
| {a,b} + c | 3 | 4 | 3.5 |
| {abc} + {de} | 4 | 10 | 7.333 |

Cutting the complete-link tree between 4 and 10 gives {a,b,c} and {d,e}.

```mermaid
flowchart BT
  a --> ab["ab at 1"]
  b --> ab
  d --> de["de at 2"]
  e --> de
  ab --> abc["abc at 4"]
  c --> abc
  abc --> all["all at 10"]
  de --> all
```

```python
import numpy as np
from scipy.cluster.hierarchy import linkage

x = np.array([1, 2, 5, 9, 11.]).reshape(-1, 1)
for m in ("single", "complete", "average"):
    print(m, [round(float(r[2]), 3) for r in linkage(x, m)])
```

Output:

```text
single [1.0, 2.0, 3.0, 4.0]
complete [1.0, 2.0, 4.0, 10.0]
average [1.0, 2.0, 3.5, 7.333]
```

## 4. DIANA algorithm

1. Pick the cluster with the largest diameter.
2. Start a **splinter group** with the object that has the largest average distance to the others.
3. For every object left, compute (average distance to the rest) minus (average distance to the splinter group).
4. Move the object with the largest positive difference. Repeat 3 and 4 until none is positive.
5. Repeat until every object is alone or the wanted number of clusters is reached.

## 5. Worked example: DIANA

**Average distances** in the full set: a 5.75, b 5.0, c 4.25, d 5.25, e **6.75**. So e starts the splinter.

| Object | Avg to rest | Avg to {e} | Difference |
|---|---|---|---|
| a | 4.33 | 10 | −5.67 |
| b | 3.67 | 9 | −5.33 |
| c | 3.67 | 6 | −2.33 |
| d | 6.33 | 2 | **+4.33** |

Move d. Recheck: a $2.5 - 9 < 0$, b $2 - 8 < 0$, c $3.5 - 5 < 0$. Stop: {a,b,c} and {d,e}.

Next split {a,b,c} (diameter 4 against 2): c has the largest average (3.5), and no one follows it, giving {a,b} and {c}.

## 6. Practical points

Time is at least $O(n^2)$ and often $O(n^3)$ for plain AGNES, so it suits small data. Checking every possible divisive split would cost $2^{n-1}-1$ options, hence DIANA's heuristic. A merge or split is **never undone**.

## Lab 11: Energy consumption profiles

**Synthetic** 24-hour load curves. Each curve is divided by its total so that clustering uses the shape and not the size.

```python
import numpy as np
from sklearn.cluster import AgglomerativeClustering

rng = np.random.default_rng(11)
h = np.arange(24)
shapes = [1 + 2 * np.exp(-(h - p) ** 2 / 8) for p in (8, 14, 20)]
X = np.vstack([s * rng.uniform(0.5, 3) + rng.normal(0, 0.15, 24)
               for s in shapes for _ in range(30)])
P = X / X.sum(1, keepdims=True)
lab = AgglomerativeClustering(3, linkage="ward").fit_predict(P)
for k in range(3):
    print(f"cluster {k}: {int((lab == k).sum())} households, "
          f"peak hour {int(P[lab == k].mean(0).argmax())}")
```

Output:

```text
cluster 0: 30 households, peak hour 8
cluster 1: 30 households, peak hour 20
cluster 2: 30 households, peak hour 14
```

## Common mistakes

- Using the minimum when the question says complete link.
- Forgetting to update the matrix after each merge.
- Reading horizontal order in a dendrogram as closeness. Only merge heights matter.

## Exam notes

**Memorise:** linkage definitions, DIANA splinter rule.

**Likely questions**

1. **AGNES vs DIANA?** Bottom-up merging against top-down splitting.
2. **How to get $k$ clusters?** Cut the dendrogram to leave $k$ branches.
3. **What is chaining?** Single link joining distant groups through a string of points.
4. **Main drawback?** Decisions cannot be reversed and cost is high.
