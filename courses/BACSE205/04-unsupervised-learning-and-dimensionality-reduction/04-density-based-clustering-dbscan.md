---
title: "Density Based Clustering with DBSCAN"
summary: "Core, border and noise points, density reachability, the DBSCAN algorithm, parameter choice and a worked example."
---

# Density Based Clustering with DBSCAN

**DBSCAN** defines a cluster as a **dense region** separated from others by sparse regions. It finds clusters of **any shape** and marks **noise**, without being told $k$.

---

## 1. Definitions

Parameters: radius $\varepsilon$ and $MinPts$.

| Term | Definition |
| :--- | :--- |
| $\varepsilon$-neighbourhood | $N(p) = \{q : d(p,q) \le \varepsilon\}$, including $p$ |
| **Core** point | $\lvert N(p)\rvert \ge MinPts$ |
| **Border** point | Not core, but inside a core point's neighbourhood |
| **Noise** | Neither |
| Directly density reachable | $q \in N(p)$ and $p$ is core |
| Density reachable | A chain of direct steps from $p$ to $q$ |
| Density connected | Both reachable from some point $o$ |

A **cluster** is a maximal set of density connected points.

## 2. Algorithm

1. Pick an unvisited point and find its neighbourhood.
2. If it is not core, mark it noise (it may later become a border point).
3. If it is core, start a cluster and add its neighbours.
4. For each added core point, add its neighbours too, until the cluster stops growing.
5. Continue with the next unvisited point.

---

## 3. Worked Example 1

$\varepsilon = 1$, $MinPts = 3$, Euclidean distance.

```python
import numpy as np
from sklearn.cluster import DBSCAN
names = [f"P{i}" for i in range(1, 11)]
X = np.array([[1, 1], [1, 2], [2, 1], [2, 2], [3, 2], [4, 2],
              [7, 7], [7, 8], [8, 7], [5, 5]])
eps, minpts = 1.0, 3                       # neighbourhood includes the point itself
N = [[j for j in range(len(X)) if np.linalg.norm(X[i] - X[j]) <= eps] for i in range(len(X))]
core = [len(n) >= minpts for n in N]
m = DBSCAN(eps=eps, min_samples=minpts).fit(X)
for i in range(len(X)):
    kind = 'core' if core[i] else ('border' if any(core[j] for j in N[i]) else 'noise')
    lab = m.labels_[i]
    print(f"{names[i]:3s} {tuple(X[i].tolist())} neighbours={[names[j] for j in N[i]]} "
          f"{kind:6s} cluster={'noise' if lab < 0 else lab + 1}")
```

Output:

```text
P1  (1, 1) neighbours=['P1', 'P2', 'P3'] core   cluster=1
P2  (1, 2) neighbours=['P1', 'P2', 'P4'] core   cluster=1
P3  (2, 1) neighbours=['P1', 'P3', 'P4'] core   cluster=1
P4  (2, 2) neighbours=['P2', 'P3', 'P4', 'P5'] core   cluster=1
P5  (3, 2) neighbours=['P4', 'P5', 'P6'] core   cluster=1
P6  (4, 2) neighbours=['P5', 'P6'] border cluster=1
P7  (7, 7) neighbours=['P7', 'P8', 'P9'] core   cluster=2
P8  (7, 8) neighbours=['P7', 'P8'] border cluster=2
P9  (8, 7) neighbours=['P7', 'P9'] border cluster=2
P10 (5, 5) neighbours=['P10'] noise  cluster=noise
```

- P6 has only 2 neighbours, but one is core P5: **border**.
- P7 is core; P8 and P9 are border points of its cluster.
- P10 is **noise**.
- P8 and P9 are $\sqrt2 \approx 1.41$ apart, more than $\varepsilon$, yet both join cluster 2 through P7.

## 4. Worked Example 2: Effect of the Parameters

Use the same points.

| Change | Result |
| :--- | :--- |
| $MinPts = 4$, $\varepsilon = 1$ | Only P4 has 4 neighbours. Cluster 1 = {P2, P3, P4, P5}; P1, P6 and P7 to P10 are noise |
| $\varepsilon = 1.5$, $MinPts = 3$ | Diagonals (1.41) now count, so P8 and P9 become core; P10 is still alone |
| Very large $\varepsilon$ | Everything becomes one cluster |

Check the first row: P1 is a neighbour of P2 and P3, which are not core now, but P1 is at distance 1.41 from P4, so it is noise.

---

## 5. Choosing Parameters

- $MinPts$: at least $d + 1$; often $2d$. Larger for noisy data.
- $\varepsilon$: compute each point's distance to its $k$th nearest neighbour ($k = MinPts - 1$ if the point itself is counted), sort, and pick the value at the **knee** of the curve.
- Scale features first.

## 6. Properties

| Strengths | Weaknesses |
| :--- | :--- |
| Any shape | One global density: fails when densities differ greatly |
| Finds outliers | Sensitive to $\varepsilon$ |
| No $k$ | Poor in high dimensions |

- Time $O(n^2)$ brute force; about $O(n\log n)$ with a spatial index in low dimensions.
- A border point reachable from two clusters goes to whichever claims it first.
- **OPTICS** and **HDBSCAN** handle varying density.

The customer and two-moons comparison with K-means is in Topic 01.

## Worked Example 3: Choosing eps From k-Distances

With $MinPts = 3$ (point included), find each point's distance to its **2nd** nearest other point.

| Point | P1 | P2 | P3 | P4 | P5 | P6 | P7 | P8 | P9 | P10 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Distance | 1 | 1 | 1 | 1 | 1 | 2 | 1 | 1.41 | 1.41 | 3.16 |

Sorted: 1, 1, 1, 1, 1, 1, 1.41, 1.41, 2, 3.16.

- The curve is flat at first and then rises sharply.
- An $\varepsilon$ between 1 and 1.5 keeps the dense groups and leaves the isolated P10 as noise.
- A point is core exactly when this distance is at most $\varepsilon$.

---

## 7. Common Mistakes

- Not counting the point itself when the convention says to.
- Expanding a cluster through a **border** point.
- Declaring noise permanent too early.
- Using $<$ where the definition uses $\le$.

## Exam notes

**Memorise** the three point types and the expansion rule.

**Likely questions**

1. **Label points as core, border, noise.** Count neighbours first, then check borders.
2. **Advantage over K-means?** Arbitrary shapes, noise handling, no $k$.
3. **When does it fail?** Clusters of very different density.
4. **Is density reachability symmetric?** No: a border point cannot reach back. Density connectivity is symmetric.
