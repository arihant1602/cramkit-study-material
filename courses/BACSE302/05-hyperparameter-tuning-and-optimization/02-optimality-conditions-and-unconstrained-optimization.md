---
title: "Optimality Conditions and Unconstrained Optimization"
summary: "First and second order conditions, classifying stationary points, gradient and Newton methods."
---

# Optimality Conditions and Unconstrained Optimization

How do we know a point is a minimum? Look at the slope and then the curvature.

## 1. Conditions

| Condition | Statement | Type |
|---|---|---|
| First order | $\nabla f(x^*) = 0$ | necessary |
| Second order necessary | $\nabla^2f(x^*) \succeq 0$ | necessary |
| Second order sufficient | $\nabla f = 0$ and $\nabla^2 f(x^*)\succ0$ | strict local minimum |

For convex $f$, $\nabla f = 0$ is enough for a global minimum.

| Hessian eigenvalues at a stationary point | Point |
|---|---|
| all positive | minimum |
| all negative | maximum |
| mixed signs | saddle |
| some zero, rest same sign | test inconclusive |

## 2. Worked example

$f(x,y) = x^3 - 3x + y^2$. Gradient $(3x^2-3, 2y) = 0$ gives $(1,0)$ and $(-1,0)$. Hessian $\text{diag}(6x, 2)$.

- $(1,0)$: $\text{diag}(6,2)$: **local minimum**, $f=-2$.
- $(-1,0)$: $\text{diag}(-6,2)$: **saddle**.

It has no global minimum, since $f\to-\infty$ as $x\to-\infty$.

## 3. Iterative methods

$$x_{k+1} = x_k + \alpha_k p_k$$

| Method | Direction $p_k$ | Speed | Cost per step |
|---|---|---|---|
| Steepest descent | $-\nabla f$ | linear | low |
| Newton | $-[\nabla^2 f]^{-1}\nabla f$ | quadratic near the solution | high |
| Quasi-Newton (BFGS) | approximate inverse Hessian | superlinear | medium |
| Conjugate gradient | mutually conjugate directions | $n$ steps on an $n$-dim quadratic in exact arithmetic | low |

**Line search** chooses $\alpha$. The Armijo rule accepts $\alpha$ if $f(x+\alpha p) \le f(x) + c\,\alpha\nabla f^Tp$ with small $c>0$; otherwise halve it.

```mermaid
flowchart LR
  A["Current x"] --> B["Choose direction"]
  B --> C["Choose step length"]
  C --> D{"Gradient near zero?"}
  D -->|No| A
  D -->|Yes| E["Stop"]
```

## 4. Newton and gradient on a quadratic

$f = x_1^2 + 5x_2^2$ from $(2,1)$: gradient $(4,10)$, Hessian $\text{diag}(2,10)$.

- **Newton:** step $-(4/2, 10/10) = (-2,-1)$, reaching $(0,0)$ in one step.
- **Gradient with exact line search:** $\alpha = g^Tg/g^THg = 116/1032 = 0.1124$, giving $(1.550, -0.124)$, value falls from 9 to $2.48$.

```python
import numpy as np

H = np.diag([2.0, 10.0])
x = np.array([2.0, 1.0])
g = H @ x
alpha = g @ g / (g @ H @ g)
x1 = x - alpha * g
f = lambda v: 0.5 * v @ H @ v
print(round(float(alpha), 4), np.round(x1, 3).tolist(), round(float(f(x1)), 3))
print("newton:", (x - np.linalg.solve(H, g)).tolist())
```

Output:

```text
0.1124 [1.55, -0.124] 2.481
newton: [0.0, 0.0]
```

Newton's direction may not go downhill when the Hessian is not positive definite, and Newton can then head to a saddle.

## 5. Second example and a line search

**Minimise** $f = x^2 + xy + y^2 - 3x$. The gradient $(2x+y-3,\ x+2y) = 0$ gives $x = 2$, $y = -1$. The Hessian $\begin{bmatrix}2&1\\1&2\end{bmatrix}$ has eigenvalues 1 and 3, so this is the unique global minimum, $f = -3$.

**Armijo backtracking** on $f = x^2$ at $x = 1$, direction $p = -2$, $c = 10^{-4}$, slope $\nabla f\,p = -4$:

| $\alpha$ | $f(x+\alpha p)$ | Allowed value | Decision |
|---|---|---|---|
| 1 | $f(-1) = 1$ | $1 - 0.0004 = 0.9996$ | reject |
| 0.5 | $f(0) = 0$ | $0.9998$ | accept |

## Common mistakes

- Calling any zero-gradient point a minimum.
- Concluding from a semi-definite Hessian.
- Inverting the Hessian rather than solving a linear system.

## Exam notes

**Memorise:** the conditions and Newton's step.

**Likely questions**

1. **Is $\nabla f = 0$ sufficient?** Only for convex functions.
2. **Example of zero gradient, not minimum?** $x^3$ at 0.
3. **Newton's drawback?** $O(n^3)$ solve and $O(n^2)$ memory.
4. **Why line search?** To guarantee enough decrease.
