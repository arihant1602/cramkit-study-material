---
title: "Principal Component Analysis"
summary: "Directions of maximum variance from the covariance matrix, a 2D example and digit dimensionality reduction."
---

# Principal Component Analysis (PCA)

PCA finds new axes for the data, ordered by how much the data spreads along them. Keeping the first few gives a smaller dataset that loses as little as possible.

## 1. Derivation

Centre the data ($X$ has zero column means). The covariance is $C = \frac{1}{n-1}X^TX$. The variance along a unit vector $u$ is $u^TCu$. Maximise it subject to $u^Tu = 1$:

$$L = u^TCu - \lambda(u^Tu-1) \ \Rightarrow\ Cu = \lambda u$$

So the best direction is the eigenvector with the **largest eigenvalue**, and that eigenvalue equals the variance captured. The next components are the following eigenvectors, orthogonal to earlier ones. The same directions also minimise squared reconstruction error.

## 2. Steps

1. Centre (and usually standardise) the features.
2. Compute $C$.
3. Find eigenvalues and eigenvectors.
4. Sort by eigenvalue.
5. Choose $k$; project $Z = XU_k$.
6. Reconstruct if needed: $\hat X = ZU_k^T + \text{mean}$.

```mermaid
flowchart LR
  A["Centre data"] --> B["Covariance matrix"]
  B --> C["Eigen decomposition"]
  C --> D["Project on top k"]
```

**Explained variance ratio** of component $i$: $\lambda_i/\sum_j\lambda_j$. In practice SVD $X = USV^T$ is used: the components are columns of $V$ and $\lambda_i = s_i^2/(n-1)$.

## 3. Worked example

Points (2,1), (3,4), (4,3), (5,6), (6,6). Mean $(4,4)$. Centred: $(-2,-3), (-1,0), (0,-1), (1,2), (2,2)$.

**Covariance:** $\text{var}(x) = 10/4 = 2.5$, $\text{var}(y) = 18/4 = 4.5$, $\text{cov} = (6+0+0+2+4)/4 = 3$.

$$C = \begin{bmatrix}2.5 & 3\\3 & 4.5\end{bmatrix}$$

**Eigenvalues:** $\lambda^2 - 7\lambda + 2.25 = 0$, so $\lambda = 3.5 \pm \sqrt{10}$: $6.662$ and $0.338$.

**First eigenvector:** $(2.5-6.662)a + 3b = 0$ gives $b = 1.387a$; normalised $u_1 = (0.585, 0.811)$.

**Explained:** $6.662/7 = 95.2\%$.

**Projections** $z = u_1^Tx_c$: $-3.603, -0.585, -0.811, 2.207, 2.792$.

```python
import numpy as np

X = np.array([[2,1],[3,4],[4,3],[5,6],[6,6]], float)
Xc = X - X.mean(0)
C = Xc.T @ Xc / (len(X) - 1)
w, v = np.linalg.eigh(C)
u = v[:, -1] * np.sign(v[0, -1])
print(C.tolist())
print(np.round(w[::-1], 3).tolist(), np.round(u, 3).tolist())
print(f"explained {w[-1] / w.sum():.3f}")
print(np.round(Xc @ u, 3).tolist())
```

Output:

```text
[[2.5, 3.0], [3.0, 4.5]]
[6.662, 0.338] [0.585, 0.811]
explained 0.952
[-3.603, -0.585, -0.811, 2.207, 2.792]
```

The sign of an eigenvector is arbitrary.

## 4. Limits

PCA is linear, sensitive to scale and outliers, ignores labels, and its components can be hard to name. **Kernel PCA** handles curved structure.

## Lab 13: Digits with PCA and t-SNE

This uses the small 8x8 digit set that ships with scikit-learn. For MNIST use `fetch_openml("mnist_784")` and a subsample for t-SNE.

```python
from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
from sklearn.model_selection import cross_val_score
from sklearn.neighbors import KNeighborsClassifier

X, y = load_digits(return_X_y=True)
for k in (2, 10, 20, 64):
    p = PCA(k).fit(X)
    s = cross_val_score(KNeighborsClassifier(), p.transform(X), y, cv=5).mean()
    print(f"k={k:2d} variance={p.explained_variance_ratio_.sum():.3f} knn={s:.3f}")
E = TSNE(2, random_state=0, init="pca").fit_transform(X)
s = cross_val_score(KNeighborsClassifier(), E, y, cv=5).mean()
print(f"t-SNE 2D knn={s:.3f}")
```

Output:

```text
k= 2 variance=0.285 knn=0.603
k=10 variance=0.738 knn=0.937
k=20 variance=0.894 knn=0.959
k=64 variance=1.000 knn=0.963
t-SNE 2D knn=0.976
```

t-SNE separates the digits far better than PCA in two dimensions, but it was fitted on all images at once and has no `transform` for new ones, so treat its score as a picture of structure, not a fair test accuracy.

## Common mistakes

- Forgetting to centre.
- Fitting PCA on test data.
- Assuming high variance means useful for classification.

## Exam notes

**Memorise:** $Cu=\lambda u$, explained variance, the steps.

**Likely questions**

1. **Why eigenvectors?** They maximise $u^TCu$ under unit length.
2. **How choose $k$?** Keep about 90 to 95 percent variance, or validate.
3. **Why standardise?** Otherwise large-unit features dominate.
4. **PCA vs t-SNE?** Linear and reusable, against nonlinear and for visualisation.
