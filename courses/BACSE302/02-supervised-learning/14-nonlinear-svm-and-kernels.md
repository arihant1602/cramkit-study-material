---
title: "Nonlinear SVM and the Kernel Trick"
summary: "Mapping to feature space, common kernels, Mercer's condition and a hand-solved XOR example."
---

# Nonlinear SVM and the Kernel Trick

Some data cannot be split by a straight line, for example a circle of one class inside a ring of another. Map the points into a richer space where a flat boundary works, then fit a linear SVM there.

## 1. Feature maps

Take $\phi(x) = (x_1^2, \sqrt2x_1x_2, x_2^2)$. A circle $x_1^2 + x_2^2 = r^2$ in the original plane becomes the **plane** $z_1 + z_3 = r^2$ in the new space.

## 2. The kernel trick

The SVM dual and its prediction use the data only through dot products. A **kernel** computes the dot product in feature space directly:

$$K(x,z) = \phi(x)^T\phi(z)$$

For the map above, $\phi(x)^T\phi(z) = x_1^2z_1^2 + 2x_1x_2z_1z_2 + x_2^2z_2^2 = (x^Tz)^2$.

Check with $x = (1,2)$, $z = (3,1)$: $(x^Tz)^2 = 5^2 = 25$, and $\phi(x) = (1, 2\sqrt2, 4)$, $\phi(z) = (9, 3\sqrt2, 1)$ give $9 + 12 + 4 = 25$.

The classifier becomes

$$f(x) = \sum_{i \in SV}\alpha_iy_iK(x_i,x) + b$$

## 3. Common kernels

| Kernel | $K(x,z)$ | Parameters | Use |
|---|---|---|---|
| Linear | $x^Tz$ | none | many features, such as text |
| Polynomial | $(\gamma x^Tz + r)^d$ | $\gamma, r, d$ | feature interactions |
| RBF (Gaussian) | $\exp(-\gamma\lVert x-z\rVert^2)$ | $\gamma$ | general default; infinite-dimensional map |
| Sigmoid | $\tanh(\gamma x^Tz + r)$ | $\gamma, r$ | not valid for all parameter values |

**Mercer's condition:** $K$ is a valid kernel if every kernel (Gram) matrix $K_{ij} = K(x_i,x_j)$ is symmetric positive semi-definite. Sums, positive multiples and products of valid kernels are valid.

### Effect of gamma in RBF

For points with $\lVert x - z\rVert^2 = 8$ and $\gamma = 0.5$: $K = e^{-4} = 0.0183$. With $\gamma = 0.25$: $K = e^{-2} = 0.1353$.

| $\gamma$ large | $\gamma$ small |
|---|---|
| each point has a tiny region of influence | wide influence |
| wiggly boundary, overfits | smooth, nearly linear, may underfit |

```plot
y = exp(-2*x*x)
y = exp(-0.5*x*x)
y = exp(-0.1*x*x)
x: -4, 4
y: 0, 1.1
```

Tune $C$ and $\gamma$ **together**, usually on a logarithmic grid.

## 4. Worked example: XOR

| Point | $(-1,-1)$ | $(-1,1)$ | $(1,-1)$ | $(1,1)$ |
|---|---|---|---|---|
| $y$ | $-1$ | $+1$ | $+1$ | $-1$ |

Use $K(x,z) = (1 + x^Tz)^2$.

**Kernel matrix.** A point with itself: $(1+2)^2 = 9$. Opposite points ($x^Tz = -2$): $1$. Neighbouring points ($x^Tz = 0$): $1$. So $K$ has 9 on the diagonal and 1 elsewhere.

**Solve the dual.** By symmetry all $\alpha_i = a$, and $\sum\alpha_iy_i = 0$ holds. Every point is a support vector with $y_if(x_i) = 1$. For point 4 ($y=-1$):

$$f(x_4) = a(-K_{41} + K_{42} + K_{43} - K_{44}) + b = a(-1 + 1 + 1 - 9) + b = -8a + b = -1$$

For point 2 ($y=+1$): $f(x_2) = a(-1 + 9 + 1 - 1) + b = 8a + b = 1$. So $a = 1/8$, $b = 0$.

**Simplify.** $f(x) = \tfrac18\sum_iy_i(1 + x_i^Tx)^2 = -x_1x_2$. The boundary is the two axes, and the feature that did the work is the product $x_1x_2$.

**Predict** $(0.5, -2)$: $f = -(0.5)(-2) = 1$, positive.

```mermaid
flowchart LR
  A["Input not separable"] --> B["Kernel gives similarities"]
  B --> C["Linear SVM in feature space"]
  C --> D["Curved boundary in input space"]
```

```python
import numpy as np
from sklearn.svm import SVC

X = np.array([[-1, -1], [-1, 1], [1, -1], [1, 1]])
y = np.array([-1, 1, 1, -1])
m = SVC(kernel="poly", degree=2, gamma=1, coef0=1, C=1e6).fit(X, y)
print("alpha*y =", np.round(m.dual_coef_[0], 4).tolist())
print("f(train) =", np.round(m.decision_function(X), 3).tolist())
print("f(0.5,-2) =", round(float(m.decision_function([[0.5, -2]])[0]), 3))
```

Output:

```text
alpha*y = [-0.125, -0.125, 0.125, 0.125]
f(train) = [-1.0, 1.0, 1.0, -1.0]
f(0.5,-2) = 1.0
```

## 5. Practical points

- Training a kernel SVM costs between about $O(n^2)$ and $O(n^3)$, so it is slow for very large $n$.
- Prediction cost grows with the number of support vectors.
- Multiclass: one-vs-one trains $K(K-1)/2$ machines, one-vs-rest trains $K$.
- SVM scores are not probabilities. Use Platt scaling if probabilities are needed.

## Common mistakes

- Thinking the feature map $\phi$ must be computed.
- Tuning $\gamma$ with $C$ fixed at a bad value.
- Forgetting to scale: RBF distances are dominated by large features.
- Calling any similarity function a kernel without checking positive semi-definiteness.

## Exam notes

**Memorise:** the three main kernels, Mercer's condition, the decision function.

**Likely questions**

1. **What is the kernel trick?** Computing feature-space dot products without forming the features.
2. **Why can RBF SVM solve XOR?** Its implicit feature space is rich enough to separate the classes.
3. **Effect of very large $\gamma$?** The model memorises the training points.
4. **Is every function $K(x,z)$ allowed?** No, only positive semi-definite ones.
