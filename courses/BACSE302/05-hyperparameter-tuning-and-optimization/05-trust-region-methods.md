---
title: "Trust Region Methods"
summary: "Choosing a step within a radius where a quadratic model is reliable, with Cauchy and dogleg steps."
---

# Trust Region Methods

**Line search** picks a direction first, then a length. A **trust region** method picks a maximum length first, then the best step within it.

## 1. Subproblem

$$\min_p\ m(p) = f + g^Tp + \tfrac12p^TBp \quad \text{s.t.}\ \lVert p\rVert\le\Delta$$

$g$ is the gradient, $B$ the Hessian or an approximation, $\Delta$ the radius.

## 2. Accepting and resizing

$$\rho = \frac{f(x)-f(x+p)}{m(0)-m(p)} = \frac{\text{actual reduction}}{\text{predicted reduction}}$$

| $\rho$ | Meaning | Action (typical thresholds) |
|---|---|---|
| $< 0.25$ | poor model | shrink $\Delta$ |
| $0.25$ to $0.75$ | fair | keep $\Delta$ |
| $> 0.75$ and step on boundary | good | enlarge $\Delta$ |

Accept the step if $\rho$ exceeds a small value such as $0.1$.

```mermaid
flowchart TB
  A["Build quadratic model"] --> B["Solve within radius"]
  B --> C["Compute rho"]
  C --> D{"Good enough?"}
  D -->|Yes| E["Move, maybe enlarge"]
  D -->|No| F["Stay and shrink"]
  E --> A
  F --> A
```

## 3. Cauchy and dogleg steps

- **Cauchy point:** best step along $-g$ inside the region.
- $p_U = -\dfrac{g^Tg}{g^TBg}g$ (best along $-g$, ignoring the radius), $p_B = -B^{-1}g$ (Newton).
- **Dogleg** (for positive definite $B$): if $\lVert p_B\rVert\le\Delta$ take $p_B$; else if $\lVert p_U\rVert\ge\Delta$ take $\Delta p_U/\lVert p_U\rVert$; else go to $p_U$ then towards $p_B$ until hitting the boundary.

## 4. Worked example

$f = x_1^2 + 5x_2^2$ at $(2,1)$: $g = (4,10)$, $B = \text{diag}(2,10)$, $\Delta = 1.5$.

- $p_B = (-2,-1)$, norm $2.236 > 1.5$.
- $p_U = -(116/1032)(4,10) = (-0.450,-1.124)$, norm $1.211 < 1.5$.
- Solve $\lVert p_U + t(p_B-p_U)\rVert = 1.5$: $t = 0.384$.
- $p = (-1.045, -1.076)$. Predicted reduction $8.06$.

The function is quadratic, so actual equals predicted: $\rho = 1$ and $\Delta$ is enlarged.

```python
import numpy as np

g, B, R = np.array([4.0, 10]), np.diag([2.0, 10]), 1.5
pu = -(g @ g) / (g @ B @ g) * g
pb = -np.linalg.solve(B, g)
d = pb - pu
a, b, c = d @ d, 2 * pu @ d, pu @ pu - R ** 2
t = (-b + np.sqrt(b * b - 4 * a * c)) / (2 * a)
p = pu + t * d
print(f"t={t:.3f} p={np.round(p, 3).tolist()}")
print(f"predicted reduction={-(g @ p + 0.5 * p @ B @ p):.3f}")
```

Output:

```text
t=0.384 p=[-1.045, -1.076]
predicted reduction=8.058
```

**Second example of $\rho$:** predicted 4.0, actual 0.6 gives $\rho = 0.15$: shrink the radius.

## 5. Comparison

| | Line search | Trust region |
|---|---|---|
| Order | direction, then length | radius, then step |
| Indefinite Hessian | needs modification | handled naturally |
| Cost | simpler | subproblem solve |

The idea also appears in reinforcement learning (TRPO limits the KL change per update). Levenberg–Marquardt is closely related.

## 6. Following the radius

Rules used: double if $\rho > 0.75$ on the boundary, keep if $0.25 \le \rho \le 0.75$, quarter if $\rho < 0.25$, accept if $\rho > 0.1$.

| Iteration | $\Delta$ | $\rho$ | On boundary? | Step | Next $\Delta$ |
|---|---|---|---|---|---|
| 1 | 1.0 | 0.90 | yes | accept | 2.0 |
| 2 | 2.0 | 0.50 | yes | accept | 2.0 |
| 3 | 2.0 | −0.40 | yes | reject | 0.5 |
| 4 | 0.5 | 0.80 | no | accept | 0.5 |

## Common mistakes

- Inverting the ratio $\rho$.
- Using dogleg with an indefinite $B$.
- Enlarging the radius after a step strictly inside it that did not need more room.

## Exam notes

**Memorise:** subproblem, $\rho$, radius rules.

**Likely questions**

1. **What if $\rho < 0$?** The function went up: reject and shrink.
2. **What is the dogleg path?** $0 \to p_U \to p_B$.
3. **Advantage near saddles?** Negative curvature is bounded by the radius and can be used.
4. **As $\Delta\to0$?** The step tends to steepest descent.
