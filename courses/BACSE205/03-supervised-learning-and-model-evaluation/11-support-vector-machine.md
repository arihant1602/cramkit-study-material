---
title: "Support Vector Machine"
summary: "Maximum margin hyperplane, support vectors, primal and dual, soft margin with hinge loss, kernels and a hand solved margin."
---

# Support Vector Machine (SVM)

Many lines can separate two classes. The SVM picks the one with the **widest margin**: the largest gap to the nearest points of each class.

Labels are $y \in \{-1, +1\}$. Hyperplane: $w^Tx + b = 0$. Predict $sign(w^Tx + b)$.

---

## 1. The Margin

The distance from a point to the hyperplane is $\lvert w^Tx + b\rvert / \lVert w\rVert$.

Scale $w, b$ so that the nearest points satisfy $y(w^Tx+b) = 1$. Then:

$$\text{margin width} = \frac{2}{\lVert w\rVert}$$

**Hard margin problem:**

$$\min_{w,b} \tfrac12 \lVert w\rVert^2 \quad \text{subject to} \quad y_i(w^Tx_i + b) \ge 1$$

The points with equality are the **support vectors**. Removing any other point does not change the solution.

## 2. Dual Form

With multipliers $\alpha_i \ge 0$:

$$\max_\alpha \sum_i \alpha_i - \tfrac12\sum_{i,j}\alpha_i\alpha_j y_iy_j x_i^Tx_j, \qquad \sum_i \alpha_iy_i = 0$$

$$w = \sum_i \alpha_i y_i x_i$$

$\alpha_i > 0$ only for support vectors. The data appears **only through dot products**, which allows kernels.

---

## 3. Worked Example 1: Solve by Hand

Negative class (1,1), (2,2), (1,2). Positive class (4,4), (5,5), (5,4).

1. The closest opposite pair is (2,2) and (4,4).
2. The maximum margin line is their perpendicular bisector, so $w = k(1,1)$.
3. Require $4k + b = -1$ and $8k + b = 1$.
4. Subtracting, $4k = 2$, $k = 0.5$, $b = -3$.
5. Boundary: $0.5x_1 + 0.5x_2 - 3 = 0$, that is $x_1 + x_2 = 6$.
6. Margin $= 2/\sqrt{0.5} = 2.828$, the distance from (2,2) to (4,4).

Dual check: $w = \alpha(4,4) - \alpha(2,2) = (2\alpha, 2\alpha)$, so $\alpha = 0.25$ for both support vectors.

```python
import numpy as np
from sklearn.svm import SVC
X = np.array([[1, 1], [2, 2], [4, 4], [5, 5], [1, 2], [5, 4]], float)
y = np.array([-1, -1, 1, 1, -1, 1])
m = SVC(kernel='linear', C=1e6).fit(X, y)
w, b = m.coef_[0], m.intercept_[0]
print("w =", np.round(w, 3).tolist(), "b =", round(float(b), 3))
print("support vectors:", m.support_vectors_.tolist())
print(f"margin width = {2 / np.linalg.norm(w):.4f}")
for p, t in zip(X, y):
    print(f"  {p.tolist()} y={t:+d}  y(w.x+b) = {t * (w @ p + b):.3f}")

# XOR: no line separates it, an RBF or polynomial kernel does
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]]); y = np.array([0, 1, 1, 0])
for k in ('linear', 'poly', 'rbf'):
    s = SVC(kernel=k, degree=2, gamma=1, coef0=1, C=100).fit(X, y)
    print(f"XOR {k:6s} training accuracy {s.score(X, y):.2f}")
```

Output:

```text
w = [0.5, 0.5] b = -3.0
support vectors: [[2.0, 2.0], [4.0, 4.0]]
margin width = 2.8284
  [1.0, 1.0] y=-1  y(w.x+b) = 2.000
  [2.0, 2.0] y=-1  y(w.x+b) = 1.000
  [4.0, 4.0] y=+1  y(w.x+b) = 1.000
  [5.0, 5.0] y=+1  y(w.x+b) = 2.000
  [1.0, 2.0] y=-1  y(w.x+b) = 1.500
  [5.0, 4.0] y=+1  y(w.x+b) = 1.500
XOR linear training accuracy 0.50
XOR poly   training accuracy 1.00
XOR rbf    training accuracy 1.00
```

---

## 4. Soft Margin

Real data overlaps. Add slacks $\xi_i \ge 0$:

$$\min \tfrac12\lVert w\rVert^2 + C\sum\xi_i, \quad y_i(w^Tx_i+b) \ge 1 - \xi_i$$

This equals minimising **hinge loss** $\max(0, 1 - y f(x))$ plus an L2 penalty.

| $\xi_i$ | Position |
| :--- | :--- |
| 0 | Correct, outside or on the margin |
| 0 to 1 | Correct, inside the margin |
| above 1 | Misclassified |

- **Large C:** punish errors hard; narrow margin, higher variance.
- **Small C:** wide margin, more errors allowed.

**Worked hinge values** with $f(x) = 0.5x_1+0.5x_2-3$: point (3.5, 3.5) with $y=+1$ has $f = 0.5$, loss 0.5. Point (2, 2) with $y = +1$ has $f = -1$, loss 2.

---

## 5. Kernel Trick

Map $x \to \phi(x)$ where the classes become separable, but compute only $K(a,b) = \phi(a)^T\phi(b)$.

| Kernel | $K(a,b)$ |
| :--- | :--- |
| Linear | $a^Tb$ |
| Polynomial | $(\gamma a^Tb + r)^d$ |
| RBF | $\exp(-\gamma\lVert a-b\rVert^2)$ |

**Worked:** for 2D, $(a^Tb)^2 = a_1^2b_1^2 + 2a_1a_2b_1b_2 + a_2^2b_2^2$, the dot product of $\phi(a) = (a_1^2, \sqrt2 a_1a_2, a_2^2)$. With $a = (1,2)$, $b = (3,1)$: $(5)^2 = 25$, and $\phi$ dot product $= 9 + 12 + 4 = 25$.

The XOR run above shows the point: no line works, a kernel does.

For RBF, large $\gamma$ means each point has a very local influence (overfitting).

## 6. Properties

- Convex problem: one global optimum.
- Good with many features.
- Kernel SVMs scale poorly to very large data.
- Outputs are not probabilities.
- Needs feature scaling.

## 7. Common Mistakes

- Margin written as $1/\lVert w\rVert$: that is one side; the width is $2/\lVert w\rVert$.
- Using 0/1 labels in the formulas.
- Saying large C gives a wider margin.
- Thinking all points are support vectors.

## Exam notes

**Memorise** objective, constraint, margin $2/\lVert w\rVert$, hinge loss, kernels.

**Likely questions**

1. **What are support vectors?** The points that fix the boundary.
2. **Why maximise the margin?** Better generalisation.
3. **Role of C?** Trade margin width against violations.
4. **What is the kernel trick?** Computing high-dimensional dot products without building the features.
