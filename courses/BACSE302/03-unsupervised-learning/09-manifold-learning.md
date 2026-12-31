---
title: "Manifold Learning"
summary: "Unrolling curved low-dimensional structure with Isomap, LLE, Laplacian eigenmaps and t-SNE."
---

# Manifold Learning

Data with many features often lies near a curved surface of few dimensions, called a **manifold**. A rolled sheet of paper in 3D is really 2D. **Manifold learning** finds coordinates on the sheet.

## 1. Why PCA is not enough

PCA projects onto a flat plane. On a "Swiss roll" it squashes layers that are far apart along the sheet onto each other. The useful distance is the **geodesic** distance, measured along the surface.

```plot
y = sin(x)
y = 0
x: -6.3, 6.3
y: -2, 2
```

The wave is a 1D manifold in 2D. A flat projection (the line) loses the distance travelled along the curve.

## 2. Main methods

All start by building a neighbour graph.

| Method | Idea | Preserves |
|---|---|---|
| **Isomap** | shortest paths in the graph, then classical MDS | geodesic distances |
| **LLE** | write each point as a weighted sum of neighbours; find low-dimensional points with the same weights | local linear geometry |
| **Laplacian eigenmaps** | minimise $\sum w_{ij}\lVert y_i-y_j\rVert^2$ | neighbours stay close |
| **t-SNE** | match neighbour probabilities by KL divergence | local neighbourhoods |
| **UMAP** | match a fuzzy neighbour graph | local and some global structure |

### Isomap steps

1. Join each point to its $k$ nearest neighbours.
2. Compute all shortest path lengths.
3. Double-centre the squared distances: $B = -\tfrac12 J D^{(2)} J$, $J = I - \frac1n\mathbf 1\mathbf 1^T$.
4. Coordinates $=$ top eigenvectors times $\sqrt{\lambda}$.

```mermaid
flowchart LR
  A["Points"] --> B["kNN graph"]
  B --> C["Graph distances"]
  C --> D["Eigen decomposition"]
  D --> E["Low-dimensional coordinates"]
```

### t-SNE

High-dimensional similarities $p_{ij}$ come from Gaussians whose widths are set by the **perplexity** (an effective neighbour count). Low-dimensional similarities use a heavy-tailed Student t:

$$q_{ij} = \frac{(1+\lVert y_i-y_j\rVert^2)^{-1}}{\sum_{k\ne l}(1+\lVert y_k-y_l\rVert^2)^{-1}}$$

Gradient descent minimises $KL(P\Vert Q)$. The heavy tail gives moderately distant points room, avoiding crowding. Cluster sizes and gaps in a t-SNE plot should not be read literally.

## 3. Worked example: geodesic distance

Five points on a U shape: A(0,2), B(0,1), C(1,0), D(2,1), E(2,2). Join each to the next.

- Edges: AB $=1$, BC $=1.414$, CD $=1.414$, DE $=1$.
- Straight-line distance AE $= 2$.
- Geodesic AE $= 1+1.414+1.414+1 = 4.828$.

The two arm tips look close in space but are far apart along the shape. Isomap keeps them apart.

## 4. Demonstration

```python
import numpy as np
from sklearn.datasets import make_swiss_roll
from sklearn.decomposition import PCA
from sklearn.manifold import Isomap

X, t = make_swiss_roll(1000, random_state=0)
for name, m in [("PCA", PCA(2)), ("Isomap", Isomap(n_neighbors=10, n_components=2))]:
    E = m.fit_transform(X)
    r = max(abs(np.corrcoef(E[:, i], t)[0, 1]) for i in range(2))
    print(f"{name:6s} best correlation with position along the roll: {r:.3f}")
```

Output:

```text
PCA    best correlation with position along the roll: 0.214
Isomap best correlation with position along the roll: 0.992
```

## 5. Practical points

- Too few neighbours breaks the graph into pieces; too many creates short circuits across folds.
- Sensitive to noise and sampling density.
- Most methods do not give a simple mapping for new points (Isomap and LLE in scikit-learn offer approximations).

## Common mistakes

- Using straight-line distance as geodesic distance.
- Interpreting t-SNE axes.
- Expecting one perplexity or $k$ to suit all data.

## Exam notes

**Memorise:** manifold assumption, Isomap steps, what each method preserves.

**Likely questions**

1. **Isomap vs PCA?** Geodesic and nonlinear, against straight-line and linear.
2. **What does LLE preserve?** Reconstruction weights from neighbours.
3. **Why Student t in t-SNE?** To reduce crowding.
4. **What is a short circuit?** A graph edge jumping between folds.
