---
title: "Constrained Optimization and KKT Conditions"
summary: "Lagrange multipliers, the KKT conditions, duality and projected gradient, with worked problems."
---

# Constrained Optimization and KKT Conditions

With limits on $x$, the best point is often on the boundary, where the gradient is **not** zero: the constraint is holding us back.

## 1. Problem

$$\min f(x) \quad \text{s.t.}\ g_i(x)\le0,\ \ h_j(x) = 0$$

**Lagrangian:** $L = f(x) + \sum\mu_ig_i(x) + \sum\lambda_jh_j(x)$.

## 2. KKT conditions

1. **Stationarity:** $\nabla_x L = 0$.
2. **Primal feasibility:** $g_i\le0$, $h_j=0$.
3. **Dual feasibility:** $\mu_i\ge0$.
4. **Complementary slackness:** $\mu_ig_i(x) = 0$.

Under a constraint qualification (such as **Slater's**: a strictly feasible point exists for a convex problem) they are necessary. For convex problems they are also **sufficient**.

A constraint with $g_i = 0$ is **active**; an inactive one has $\mu_i = 0$. With only equalities this is the method of **Lagrange multipliers**.

## 3. Worked example 1: inequality

Minimise $(x-3)^2+(y-2)^2$ subject to $x+y\le3$.

$L = (x-3)^2+(y-2)^2+\mu(x+y-3)$.

**Case $\mu = 0$:** $x = 3$, $y = 2$, but $x+y = 5 > 3$. Infeasible.

**Case active:** $2(x-3)+\mu = 0$, $2(y-2)+\mu=0$ give $x-y = 1$. With $x+y = 3$: $x = 2$, $y = 1$, $\mu = 2 \ge 0$. **Solution** $(2,1)$, $f = 2$.

$\mu$ is the **shadow price**: raising the limit from 3 to $3+\delta$ lowers the minimum by about $2\delta$.

```plot
y = 3 - x
y = 2 - sqrt(2 - (x-3)*(x-3))
x: -0.5, 4.5
y: -0.5, 4
```

The minimum is where a level circle around $(3,2)$ first touches the line $x+y=3$.

## 4. Worked example 2: equality

Maximise $xy$ subject to $x+y = 10$. $y = \lambda$ and $x=\lambda$ from $\nabla(xy) = \lambda\nabla(x+y)$, so $x=y=5$, value 25.

## 5. Duality

The **dual function** $q(\mu) = \min_x L(x,\mu)$ gives a lower bound on the optimum for every $\mu\ge0$ (**weak duality**). Under Slater for convex problems the best bound equals the optimum (**strong duality**). The SVM dual is an example.

For example 1: $q(\mu) = 2\mu - \mu^2/2$, maximised at $\mu = 2$ with value 2.

## 6. Solving methods

| Method | Idea |
|---|---|
| Projected gradient | gradient step, then move to the nearest feasible point |
| Penalty | add $\rho\max(0,g)^2$ and increase $\rho$ |
| Barrier (interior point) | add $-\frac1t\ln(-g)$ to stay inside |
| Augmented Lagrangian | penalty plus multiplier updates |

```python
import numpy as np
from scipy.optimize import minimize

f = lambda v: (v[0] - 3) ** 2 + (v[1] - 2) ** 2
r = minimize(f, [0, 0], method="SLSQP",
             constraints={"type": "ineq", "fun": lambda v: 3 - v[0] - v[1]})
print(np.round(r.x, 3).tolist(), round(float(r.fun), 3))
```

Output:

```text
[2.0, 1.0] 2.0
```

## 7. Worked example 3: two inequalities

Minimise $x^2+y^2$ subject to $x+y\ge2$ and $x \le 3$. Write both as $g \le 0$: $g_1 = 2-x-y$, $g_2 = x-3$.

- Stationarity: $2x - \mu_1 + \mu_2 = 0$ and $2y - \mu_1 = 0$.
- Try $g_1$ active and $g_2$ inactive, so $\mu_2 = 0$: then $x = y = \mu_1/2$ and $x+y = 2$.
- So $x = y = 1$, $\mu_1 = 2 \ge 0$, and $g_2 = -2 \le 0$. All conditions hold; $f = 2$.

**Equality case:** minimise $x^2+y^2$ with $x+2y = 5$. From $2x+\lambda = 0$ and $2y+2\lambda = 0$, $y = 2x$. Then $5x = 5$, giving $(1,2)$, $\lambda = -2$, $f = 5$. The multiplier of an equality may have either sign.

## Common mistakes

- Allowing negative $\mu$ for a $\le$ constraint in a minimisation.
- Forgetting to check the inactive case.
- Mixing $g\ge0$ and $g\le0$ conventions.

## Exam notes

**Memorise:** the four KKT conditions.

**Likely questions**

1. **Meaning of complementary slackness?** A multiplier is non-zero only if its constraint is tight.
2. **Where do KKT appear in SVM?** Only support vectors have $\alpha>0$.
3. **Weak vs strong duality?** Bound against equality.
4. **Constrained vs unconstrained regularisation?** A norm limit corresponds to a penalty $\lambda$, which is its multiplier.
