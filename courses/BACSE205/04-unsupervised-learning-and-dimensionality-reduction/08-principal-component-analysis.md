---
title: "Principal Component Analysis"
summary: "Dimensionality reduction by directions of maximum variance, derivation via eigenvectors, a worked two dimensional example and SVD."
---

# Principal Component Analysis (PCA)

**Dimensionality reduction** replaces many features by fewer while keeping what matters. It fights the curse of dimensionality, speeds up learning, removes redundancy and allows plotting.

| Approach | Meaning |
| :--- | :--- |
| Feature selection | Keep some original features |
| Feature extraction | Build new features (PCA, LDA) |

**PCA** is unsupervised. It finds new orthogonal axes, the **principal components**, along which the data varies the most.

---

## 1. Derivation

Centre the data so the mean is zero. For a unit vector $u$, the variance of the projections is $u^TSu$, where

$$S = \frac{1}{n-1}\sum (x_i - \bar x)(x_i - \bar x)^T$$

Maximise $u^TSu$ subject to $u^Tu = 1$:

$$L = u^TSu - \lambda(u^Tu - 1), \qquad \frac{\partial L}{\partial u} = 2Su - 2\lambda u = 0 \;\Rightarrow\; Su = \lambda u$$

So $u$ is an **eigenvector** of $S$, and the variance is $u^TSu = \lambda$. The first component has the largest eigenvalue; each next one is orthogonal to the earlier ones.

## 2. Steps

1. Centre (and standardise if units differ).
2. Compute the covariance matrix.
3. Find eigenvalues and eigenvectors.
4. Sort by eigenvalue, keep the top $k$.
5. Project: $z = U_k^T(x - \bar x)$.

$$\text{explained ratio of component } j = \frac{\lambda_j}{\sum_i\lambda_i}$$

---

## 3. Worked Example 1

Points: (2,1), (3,5), (4,3), (5,6), (6,7), (7,8).

1. Mean $= (4.5, 5)$.
2. Centred: (-2.5,-4), (-1.5,0), (-0.5,-2), (0.5,1), (1.5,2), (2.5,3).
3. $S_{xx} = 17.5/5 = 3.5$, $S_{yy} = 34/5 = 6.8$, $S_{xy} = 22/5 = 4.4$.
4. Characteristic equation:

$$(3.5-\lambda)(6.8-\lambda) - 4.4^2 = \lambda^2 - 10.3\lambda + 4.44 = 0$$

5. $\lambda = \dfrac{10.3 \pm \sqrt{106.09 - 17.76}}{2} = 9.849,\ 0.451$.
6. For $\lambda_1$: $(3.5 - 9.849)u_1 + 4.4u_2 = 0$, so $u_2 = 1.443u_1$. Normalised: $(0.570, 0.822)$.
7. Score of (2,1): $0.570(-2.5) + 0.822(-4) = -4.712$.

```python
import numpy as np
from sklearn.decomposition import PCA
X = np.array([[2, 1], [3, 5], [4, 3], [5, 6], [6, 7], [7, 8]], float)
mu = X.mean(0); Z = X - mu
S = Z.T @ Z / (len(X) - 1)
val, vec = np.linalg.eigh(S)
val, vec = val[::-1], vec[:, ::-1]
vec *= np.sign(vec[0])                      # fix sign: first component positive
print("mean", mu.tolist()); print("covariance", np.round(S, 4).tolist())
print("eigenvalues", np.round(val, 4).tolist())
print("eigenvectors (columns)", np.round(vec, 4).tolist())
print("explained ratio", np.round(val / val.sum(), 4).tolist())
proj = Z @ vec[:, 0]
print("PC1 scores", np.round(proj, 3).tolist())
rec = np.outer(proj, vec[:, 0]) + mu
print(f"sum of squared reconstruction error {np.sum((X - rec)**2):.4f} = (n-1)*lambda2 {5 * val[1]:.4f}")
print("sklearn ratio", np.round(PCA(2).fit(X).explained_variance_ratio_, 4).tolist())
```

Output:

```text
mean [4.5, 5.0]
covariance [[3.5, 4.4], [4.4, 6.8]]
eigenvalues [9.8492, 0.4508]
eigenvectors (columns) [[0.5696, 0.8219], [0.8219, -0.5696]]
explained ratio [0.9562, 0.0438]
PC1 scores [-4.712, -0.854, -1.929, 1.107, 2.498, 3.89]
sum of squared reconstruction error 2.2540 = (n-1)*lambda2 2.2540
sklearn ratio [0.9562, 0.0438]
```

One component keeps **95.6%** of the variance. The reconstruction error equals what was thrown away, $(n-1)\lambda_2$.

## 4. Worked Example 2: How Many Components

Eigenvalues 4.0, 2.5, 1.0, 0.3, 0.2 (total 8).

| $k$ | Cumulative variance |
| :-: | :-: |
| 1 | 50% |
| 2 | 81.25% |
| 3 | 93.75% |
| 4 | 97.5% |

For a 90% target keep 3. Other rules: the knee of a **scree plot**, or eigenvalues above 1 for standardised data.

---

## 5. PCA Through SVD

For centred $X = U\Sigma V^T$, the columns of $V$ are the components and $\lambda_j = \sigma_j^2/(n-1)$. Libraries use SVD because it is numerically stable.

## 6. Limits

- Only **linear** structure. Kernel PCA, t-SNE and UMAP handle curves.
- Sensitive to scale and outliers.
- Components are mixtures, harder to interpret.
- Most variance is not always most useful for classes (see LDA).

## Worked Example 3: A Standardised Pair

Two standardised features with correlation $r = 0.8$ have covariance matrix

$$S = \begin{pmatrix}1 & 0.8\\0.8 & 1\end{pmatrix}$$

1. $(1-\lambda)^2 = 0.64$, so $\lambda = 1.8$ or $0.2$.
2. Eigenvectors: $(1,1)/\sqrt2$ for 1.8 and $(1,-1)/\sqrt2$ for 0.2.
3. PC1 is the **sum** of the features and keeps $1.8/2 = 90\%$. PC2 is their **difference**.
4. The point $(2, 1)$ has scores $3/\sqrt2 = 2.121$ and $1/\sqrt2 = 0.707$.
5. Keeping only PC1 reconstructs it as $2.121 \times (0.707, 0.707) = (1.5, 1.5)$.
6. The squared error is $0.5^2 + 0.5^2 = 0.5 = 0.707^2$: exactly the dropped score.

If $r = 0$, both eigenvalues are 1 and PCA cannot compress anything.

---

## 7. Common Mistakes

- Forgetting to centre.
- Not normalising eigenvectors.
- Treating the sign of a component as meaningful.
- Fitting PCA on test data as well.

## Exam notes

**Memorise** the steps, $Su = \lambda u$, explained variance ratio.

**Likely questions**

1. **Compute the first component of 2D data.** Follow Example 1.
2. **Why eigenvectors?** From maximising variance with a unit-length constraint.
3. **When to standardise?** When features have different units or scales.
4. **PCA versus feature selection?** PCA creates combinations; selection keeps originals.
