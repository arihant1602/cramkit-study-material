---
title: "Self Organizing Map"
summary: "Kohonen networks, competitive learning with a neighbourhood, training steps, worked weight updates and a comparison with PCA."
---

# Self Organizing Map (SOM)

A **SOM** (Kohonen map) is an unsupervised neural network that maps high dimensional data onto a **low dimensional grid**, usually 2D, so that **similar inputs land on nearby units**.

```mermaid
flowchart LR
    I["Input vector with d values"] --> G["2D grid of units, each with a weight vector of length d"]
    G --> B["Best matching unit and its neighbours move towards the input"]
```

---

## 1. Three Ideas

| Stage | Meaning |
| :--- | :--- |
| **Competition** | Find the unit with weights closest to the input: the best matching unit (BMU) |
| **Cooperation** | Its grid neighbours also learn |
| **Adaptation** | Weights move towards the input |

## 2. Algorithm

1. Initialise weights (random, or samples of the data).
2. Pick an input $x$.
3. $BMU = \arg\min_j \lVert x - w_j\rVert$.
4. Update every unit:

$$w_j \leftarrow w_j + \alpha(t)\, h_{j}(t)\,(x - w_j), \qquad h_j = \exp\left(-\frac{\lVert r_j - r_{BMU}\rVert^2}{2\sigma(t)^2}\right)$$

$r_j$ is the unit's **grid** position.

5. Decrease $\alpha$ and $\sigma$. Repeat.

A large neighbourhood at the start orders the map; a small one at the end fine tunes it. There is no error signal and no backpropagation.

---

## 3. Worked Example 1: Two Units

$w_1 = (0.2, 0.6, 0.5, 0.9)$, $w_2 = (0.8, 0.4, 0.7, 0.3)$, $\alpha = 0.6$, neighbourhood radius 0 (only the winner learns).

**Input (1,1,0,0):**

- $D_1 = 0.64 + 0.16 + 0.25 + 0.81 = 1.86$.
- $D_2 = 0.04 + 0.36 + 0.49 + 0.09 = 0.98$. **Unit 2 wins.**
- $w_2 = (0.8, 0.4, 0.7, 0.3) + 0.6\,[(1,1,0,0) - w_2] = (0.92, 0.76, 0.28, 0.12)$.

The rest of the inputs:

```python
import numpy as np
W = np.array([[0.2, 0.6, 0.5, 0.9], [0.8, 0.4, 0.7, 0.3]])   # two output units
alpha = 0.6
for x in ([1, 1, 0, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 0, 1, 1]):
    d = ((W - x) ** 2).sum(1)
    j = d.argmin()                                           # best matching unit
    W[j] += alpha * (np.array(x) - W[j])                     # neighbourhood radius 0
    print(f"x={x} D1={d[0]:.4f} D2={d[1]:.4f} winner={j + 1} new w{j + 1}={np.round(W[j], 4).tolist()}")
```

Output:

```text
x=[1, 1, 0, 0] D1=1.8600 D2=0.9800 winner=2 new w2=[0.92, 0.76, 0.28, 0.12]
x=[0, 0, 0, 1] D1=0.6600 D2=2.2768 winner=1 new w1=[0.08, 0.24, 0.2, 0.96]
x=[1, 0, 0, 0] D1=1.8656 D2=0.6768 winner=2 new w2=[0.968, 0.304, 0.112, 0.048]
x=[0, 0, 1, 1] D1=0.7056 D2=2.7243 winner=1 new w1=[0.032, 0.096, 0.68, 0.984]
```

Unit 1 drifts towards inputs ending in 1; unit 2 towards inputs starting with 1.

## 4. Worked Example 2: A 5 by 5 Map Beside PCA

Six-dimensional customer-like data with three groups. MiniSom is a library for this; the few lines below are the whole method in numpy.

```python
import numpy as np
from sklearn.datasets import make_blobs
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X, y = make_blobs(n_samples=150, n_features=6, centers=3, cluster_std=2.0, random_state=3)
X = StandardScaler().fit_transform(X)
p = PCA(n_components=2).fit(X)
Z = p.transform(X)
print("PCA explained variance ratio:", np.round(p.explained_variance_ratio_, 3).tolist())
for c in range(3):
    print(f"  group {c}: PCA centre {np.round(Z[y == c].mean(0), 2).tolist()}")

rng = np.random.default_rng(0)
R = C = 5
grid = np.array([(r, c) for r in range(R) for c in range(C)])
W = X[rng.choice(len(X), R * C)].copy()
T = 3000
for t in range(T):
    x = X[rng.integers(len(X))]
    bmu = ((W - x) ** 2).sum(1).argmin()
    lr = 0.5 * (1 - t / T); sigma = 2.0 * (1 - t / T) + 0.3
    h = np.exp(-((grid - grid[bmu]) ** 2).sum(1) / (2 * sigma ** 2))
    W += lr * h[:, None] * (x - W)
bmus = np.array([((W - x) ** 2).sum(1).argmin() for x in X])
print(f"SOM quantisation error: {np.mean(np.linalg.norm(X - W[bmus], axis=1)):.3f}")
print("SOM map (group that wins each unit, . = unused):")
for r in range(R):
    row = []
    for c in range(C):
        got = y[bmus == r * C + c]
        row.append(str(np.bincount(got).argmax()) if len(got) else '.')
    print("   " + ' '.join(row))
```

Output:

```text
PCA explained variance ratio: [0.5, 0.334]
  group 0: PCA centre [2.06, -0.97]
  group 1: PCA centre [-2.08, -0.87]
  group 2: PCA centre [0.03, 1.84]
SOM quantisation error: 0.790
SOM map (group that wins each unit, . = unused):
   0 . 2 2 2
   0 0 . 2 2
   0 0 . . 1
   0 . 1 1 1
   . 1 1 1 1
```

- PCA gives **coordinates**: the three group centres are well apart in the plane.
- SOM gives a **map**: each group occupies its own connected region, with empty units marking the gaps.

| | PCA | SOM |
| :--- | :--- | :--- |
| Mapping | Linear projection | Nonlinear, to a grid |
| Preserves | Directions of most variance | Neighbourhood (topology) |
| Output | Continuous coordinates | Discrete cell |
| Parameters | Almost none | Grid, rate, radius |
| Reproducible | Yes (up to sign) | Depends on seed |

---

## 5. Reading a SOM

- **U-matrix:** distance from each unit's weights to its neighbours. Ridges are cluster borders.
- **Hit map:** how many points each unit wins.
- **Quantisation error:** mean distance from points to their BMU.

## 6. Common Mistakes

- Measuring neighbourhood distance in input space instead of on the grid.
- Keeping $\alpha$ and $\sigma$ fixed, so the map never settles.
- Not scaling inputs.
- Reading distances between far-apart map cells as true distances.

## Exam notes

**Memorise** competition, cooperation, adaptation and the update rule.

**Likely questions**

1. **Find the winner and update it.** Smallest squared distance, then $w + \alpha(x - w)$.
2. **Why a neighbourhood?** So nearby units learn similar inputs.
3. **SOM versus K-means?** With radius 0 SOM is online K-means; the neighbourhood adds topology.
4. **Is it supervised?** No.
