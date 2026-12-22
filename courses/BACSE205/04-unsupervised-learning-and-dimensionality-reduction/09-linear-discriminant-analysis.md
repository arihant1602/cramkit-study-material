---
title: "Linear Discriminant Analysis"
summary: "Supervised dimensionality reduction that maximises class separation, Fisher criterion, scatter matrices and a worked two class example."
---

# Linear Discriminant Analysis (LDA)

**LDA** is a **supervised** projection. It uses class labels to find the direction where the classes are **far apart** and each class is **tight**.

---

## 1. Fisher Criterion (two classes)

Project onto $w$: $y = w^Tx$. Maximise

$$J(w) = \frac{(\tilde m_1 - \tilde m_2)^2}{\tilde s_1^2 + \tilde s_2^2} = \frac{w^TS_Bw}{w^TS_Ww}$$

| Matrix | Definition |
| :--- | :--- |
| Within-class scatter | $S_W = \sum_c\sum_{x\in c}(x - m_c)(x - m_c)^T$ |
| Between-class scatter | $S_B = (m_2 - m_1)(m_2 - m_1)^T$ |

### Derivation

1. Setting the derivative of the ratio to zero gives $S_Bw = J\,S_Ww$.
2. $S_Bw = (m_2-m_1)\big[(m_2-m_1)^Tw\big]$ always points along $m_2 - m_1$.
3. The scale of $w$ does not matter, so:

$$w \propto S_W^{-1}(m_2 - m_1)$$

For $C$ classes, solve $S_W^{-1}S_Bw = \lambda w$; at most $C - 1$ useful directions exist.

---

## 2. Steps

1. Compute class means.
2. Compute $S_W$.
3. $w = S_W^{-1}(m_2 - m_1)$.
4. Project, then threshold (midpoint of projected means for equal priors).

---

## 3. Worked Example 1

Class A: (4,2), (2,4), (2,3), (3,6), (4,4). Class B: (9,10), (6,8), (9,5), (8,7), (10,8).

1. $m_1 = (3, 3.8)$, $m_2 = (8.4, 7.6)$.
2. $S_1 = \begin{pmatrix}4 & -1\\-1 & 8.8\end{pmatrix}$, $S_2 = \begin{pmatrix}9.2 & -0.2\\-0.2 & 13.2\end{pmatrix}$, $S_W = \begin{pmatrix}13.2 & -1.2\\-1.2 & 22\end{pmatrix}$.
3. $\det S_W = 13.2 \times 22 - 1.44 = 288.96$.
4. $S_W^{-1} = \dfrac1{288.96}\begin{pmatrix}22 & 1.2\\1.2 & 13.2\end{pmatrix}$.
5. $m_2 - m_1 = (5.4, 3.8)$, giving $w = (0.427, 0.196)$.

```python
import numpy as np
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
A = np.array([[4, 2], [2, 4], [2, 3], [3, 6], [4, 4]], float)
B = np.array([[9, 10], [6, 8], [9, 5], [8, 7], [10, 8]], float)
m1, m2 = A.mean(0), B.mean(0)
S1 = (A - m1).T @ (A - m1); S2 = (B - m2).T @ (B - m2); Sw = S1 + S2
w = np.linalg.solve(Sw, m2 - m1)
u = w / np.linalg.norm(w)
print("m1", m1.tolist(), "m2", m2.tolist())
print("S1", np.round(S1, 3).tolist()); print("S2", np.round(S2, 3).tolist())
print("Sw", np.round(Sw, 3).tolist())
print("w = Sw^-1 (m2 - m1) =", np.round(w, 4).tolist(), " unit:", np.round(u, 4).tolist())
p1, p2 = A @ u, B @ u
print("projected A", np.round(p1, 2).tolist()); print("projected B", np.round(p2, 2).tolist())
print(f"threshold (midpoint of projected means) = {(p1.mean() + p2.mean()) / 2:.3f}")
m = LinearDiscriminantAnalysis().fit(np.vstack([A, B]), [0]*5 + [1]*5)
d = m.coef_[0] / np.linalg.norm(m.coef_[0])
print("sklearn direction", np.round(d, 4).tolist())
```

Output:

```text
m1 [3.0, 3.8] m2 [8.4, 7.6]
S1 [[4.0, -1.0], [-1.0, 8.8]]
S2 [[9.2, -0.2], [-0.2, 13.2]]
Sw [[13.2, -1.2], [-1.2, 22.0]]
w = Sw^-1 (m2 - m1) = [0.4269, 0.196]  unit: [0.9088, 0.4173]
projected A [4.47, 3.49, 3.07, 5.23, 5.3]
projected B [12.35, 8.79, 10.27, 10.19, 12.43]
threshold (midpoint of projected means) = 7.558
sklearn direction [0.9088, 0.4173]
```

The projected classes do not overlap: A is at most 5.30, B at least 8.79.

## 4. Worked Example 2: Classify a New Point

Point (5, 5): projection $= 0.9088(5) + 0.4173(5) = 6.63$. This is below the threshold 7.558, so **class A**.

---

## 5. PCA versus LDA

| | PCA | LDA |
| :--- | :--- | :--- |
| Labels | Not used | Required |
| Goal | Maximum variance | Maximum class separation |
| Components | Up to $\min(d, n-1)$ | Up to $C-1$ |
| Risk | May discard the discriminative direction | Overfits when samples are few |

```text
two long parallel classes

  A A A A A A A        PCA picks the long horizontal axis: classes overlap
  B B B B B B B        LDA picks the vertical axis: classes separate
```

**Assumptions:** roughly Gaussian classes with the **same covariance**. With different covariances use quadratic discriminant analysis. If $S_W$ is singular (more features than samples), reduce with PCA first or regularise.

## Worked Example 3: Why This Direction

Compare the Fisher ratio $J(w)$ on the data of Example 1 for several directions.

| Direction $w$ | $J(w)$ |
| :--- | :-: |
| $(0,1)$: second feature only | 0.656 |
| $(1,0)$: first feature only | 2.209 |
| $(5.4, 3.8)$: line joining the means | 2.910 |
| $(0.427, 0.196)$: LDA | **3.050** |

- LDA gives the largest ratio.
- Joining the means is not optimal because it ignores the **spread**: the classes vary more in the second feature ($S_W$ has 22 there against 13.2), so LDA gives that feature less weight.

---

## 6. Common Mistakes

- Dividing scatter by $n$ in one class and not the other.
- Forgetting the inverse: $w$ is not simply $m_2 - m_1$.
- Expecting 2 components from a 2-class problem (only 1).
- Confusing this LDA with Latent Dirichlet Allocation (topic modelling).

## Exam notes

**Memorise** $w = S_W^{-1}(m_2-m_1)$, $C - 1$ components.

**Likely questions**

1. **Compute the LDA direction.** Means, scatters, inverse, product.
2. **Why is LDA supervised?** It needs class means.
3. **Maximum components for 3 classes?** 2.
4. **When is PCA better?** No labels, or very few samples per class.
