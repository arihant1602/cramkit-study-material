---
title: "Spectral Clustering"
summary: "Clustering through the eigenvectors of a graph Laplacian, with a two-triangle example."
---

# Spectral Clustering

Treat points as nodes of a graph joined by similarity. Clustering becomes **cutting** the graph where the links are weakest. Eigenvectors tell us where.

## 1. Matrices

- **Affinity** $W$: for example $w_{ij} = \exp(-\lVert x_i-x_j\rVert^2/2\sigma^2)$, or a kNN graph; $w_{ii}=0$.
- **Degree** $D$: diagonal, $d_i = \sum_j w_{ij}$.
- **Laplacian** $L = D - W$.

The key identity is

$$f^TLf = \tfrac12\sum_{i,j}w_{ij}(f_i-f_j)^2 \ge 0$$

So $L$ is positive semi-definite, the constant vector has eigenvalue 0, and the number of zero eigenvalues equals the number of connected components.

## 2. From cuts to eigenvectors

Minimising the plain cut tends to slice off single nodes. **RatioCut** and **NCut** divide by cluster size or volume. Relaxing the discrete labels to real values turns them into eigenvalue problems. For two clusters the answer is the eigenvector of the second smallest eigenvalue (the **Fiedler vector**).

## 3. Algorithm

1. Build $W$, $D$ and $L$ (or $L_{sym} = I - D^{-1/2}WD^{-1/2}$).
2. Take the eigenvectors of the $k$ smallest eigenvalues.
3. Stack them as columns; each row is a point (for $L_{sym}$, normalise rows).
4. Run k-means on the rows.

```mermaid
flowchart LR
  A["Similarity graph"] --> B["Laplacian"]
  B --> C["Smallest eigenvectors"]
  C --> D["k-means on rows"]
```

The number of clusters can be suggested by the largest **eigengap**.

## 4. Worked example

Two triangles {1,2,3} and {4,5,6} with edge weight 1, joined by edge 3–4 of weight 0.1.

Degrees: $2,2,2.1,2.1,2,2$.

Eigenvalues of $L$: $0, 0.064, 3, 3, 3, 3.136$. The big gap after the second says $k=2$.

Fiedler vector: $(0.417, 0.417, 0.390, -0.390, -0.417, -0.417)$. Split by sign: {1,2,3} and {4,5,6}. The cut weight is only 0.1.

$\text{RatioCut} = 0.1/3 + 0.1/3 = 0.067$, close to $\lambda_2 = 0.064$, which is a lower bound for it.

```python
import numpy as np

W = np.zeros((6, 6))
for i, j, s in [(0,1,1),(0,2,1),(1,2,1),(3,4,1),(3,5,1),(4,5,1),(2,3,0.1)]:
    W[i, j] = W[j, i] = s
L = np.diag(W.sum(1)) - W
val, vec = np.linalg.eigh(L)
f = vec[:, 1] * np.sign(vec[0, 1])
print(np.round(val, 3).tolist()[1:])
print(np.round(f, 3).tolist())
print((f > 0).astype(int).tolist())
```

Output:

```text
[0.064, 3.0, 3.0, 3.0, 3.136]
[0.417, 0.417, 0.39, -0.39, -0.417, -0.417]
[1, 1, 1, 0, 0, 0]
```

## 5. Comparison with k-means on shapes

```python
from sklearn.cluster import KMeans, SpectralClustering
from sklearn.datasets import make_moons
from sklearn.metrics import adjusted_rand_score

X, y = make_moons(300, noise=0.05, random_state=0)
km = KMeans(2, n_init=10, random_state=0).fit_predict(X)
sp = SpectralClustering(2, affinity="nearest_neighbors", n_neighbors=10,
                        random_state=0).fit_predict(X)
print(f"k-means ARI={adjusted_rand_score(y, km):.3f}")
print(f"spectral ARI={adjusted_rand_score(y, sp):.3f}")
```

Output:

```text
k-means ARI=0.241
spectral ARI=1.000
```

Spectral clustering handles non-convex shapes but costs up to $O(n^3)$ for a dense eigen solve and depends on the graph.

## 6. Small case by hand

Path graph 1 – 2 – 3 with unit weights:

$$L = \begin{bmatrix}1 & -1 & 0\\-1 & 2 & -1\\0 & -1 & 1\end{bmatrix}$$

Each row sums to zero. The eigenpairs are $0$ with $(1,1,1)$, $1$ with $(1,0,-1)$ and $3$ with $(1,-2,1)$. Check the middle one: $L(1,0,-1)^T = (1, 0, -1)^T$. The Fiedler vector puts nodes 1 and 3 at opposite ends, with node 2 on the boundary.

## Common mistakes

- Taking the largest eigenvalues of $L$.
- Using the first (constant) eigenvector to split.
- A bad $\sigma$, which connects everything or nothing.

## Exam notes

**Memorise:** $L = D-W$, the quadratic form, the four steps.

**Likely questions**

1. **What does the number of zero eigenvalues mean?** Number of connected components.
2. **What is the Fiedler vector?** Eigenvector of the second smallest eigenvalue.
3. **Why normalised cut?** To avoid tiny clusters.
4. **Is it better than k-means?** For shapes defined by connectivity, yes.
