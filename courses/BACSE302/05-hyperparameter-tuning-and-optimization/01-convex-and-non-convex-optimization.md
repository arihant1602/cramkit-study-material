---
title: "Convex and Non-Convex Optimization"
summary: "Convex sets and functions, the tests for convexity and why local minima matter."
---

# Convex and Non-Convex Optimization

An **optimisation problem** is to minimise $f(x)$ over a feasible set $S$. If both are **convex**, any local minimum is a global minimum, which makes life easy.

## 1. Definitions

A set $S$ is **convex** if the line segment between any two of its points stays inside it.

$f$ is **convex** if for all $x,y$ and $t\in[0,1]$:

$$f(tx+(1-t)y) \le tf(x)+(1-t)f(y)$$

**Strictly convex:** strict inequality for $x\ne y$ and $0<t<1$. **Strongly convex:** $f(x) - \frac m2\lVert x\rVert^2$ is convex for some $m>0$.

```plot
y = x*x
y = x*x*x*x - 3*x*x + x
x: -2, 2
y: -4, 4
```

The parabola is convex; the quartic has two valleys.

## 2. Tests

| Condition | Meaning |
|---|---|
| First order | $f(y) \ge f(x) + \nabla f(x)^T(y-x)$: the function lies above its tangents |
| Second order | Hessian $\nabla^2f \succeq 0$ everywhere |

A symmetric matrix is positive semi-definite if all eigenvalues are $\ge0$. For $2\times2$: $a\ge0$, $d\ge0$, $ad-b^2\ge0$.

**Operations that keep convexity:** non-negative sums, maximum of convex functions, composition with a linear map $f(Ax+b)$.

## 3. Proof: local minimum is global

Suppose $x^*$ is a local minimum of convex $f$ and some $y$ has $f(y)<f(x^*)$. Points $ty+(1-t)x^*$ near $x^*$ have $f \le tf(y)+(1-t)f(x^*) < f(x^*)$, contradicting local minimality.

## 4. Worked example

$f(x,y) = x^2 + 4xy + 5y^2$. Hessian $\begin{bmatrix}2&4\\4&10\end{bmatrix}$. Determinant $20-16 = 4 > 0$, $a = 2>0$: eigenvalues $6\pm4\sqrt2$, that is $0.343$ and $11.657$. **Strictly convex.**

$g(x,y) = x^2+4xy+y^2$: determinant $4-16<0$, eigenvalues $6$ and $-2$. **Not convex**: it has a saddle at the origin.

```python
import numpy as np

for H in ([[2, 4], [4, 10]], [[2, 4], [4, 2]]):
    print(np.round(np.linalg.eigvalsh(H), 3).tolist())
```

Output:

```text
[0.343, 11.657]
[-2.0, 6.0]
```

## 5. In machine learning

| Convex | Non-convex |
|---|---|
| linear regression, ridge, LASSO | neural networks |
| logistic regression | k-means |
| SVM | Gaussian mixtures |

Non-convex losses have local minima, saddle points and flat regions. In practice: several restarts, stochastic gradients, momentum, good initialisation.

**Condition number** $\kappa = \lambda_{max}/\lambda_{min}$ measures how stretched the contours are. Here $11.657/0.343 = 34$: gradient descent would zig-zag.

```mermaid
flowchart TB
  A{"Objective and set convex?"} -->|Yes| B["Any local minimum is global"]
  A -->|No| C["Result depends on the start"]
```

## 6. More convexity checks

**Disproving with one pair.** For $f(x) = x^4 - 3x^2 + x$: $f(-1) = -3$, $f(1) = -1$, so the chord at the midpoint is $-2$. But $f(0) = 0 > -2$. The function lies above its chord, so it is not convex.

**Proving for logistic loss.** Let $\ell(z) = \ln(1+e^{-z})$. Then $\ell'(z) = \sigma(z) - 1$ and $\ell''(z) = \sigma(z)(1-\sigma(z)) > 0$, so it is convex in $z$. With $z = y\,w^Tx$ linear in $w$, the training loss, a sum of such terms, is convex in $w$.

**Convex sets:** half-planes, balls and intersections of convex sets are convex. A ring, or the union of two separate discs, is not.

## Common mistakes

- Checking the Hessian at one point only.
- Saying a convex function always has a minimum: $e^x$ does not.
- Saying non-differentiable means non-convex: $\lvert x\rvert$ is convex.

## Exam notes

**Memorise:** definition, first and second order tests.

**Likely questions**

1. **Is $\lvert x\rvert$ strictly convex?** No.
2. **Is a sum of convex functions convex?** Yes.
3. **Is $-x^2$ convex?** No, concave.
4. **Why does convexity matter?** Local equals global.
