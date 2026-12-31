---
title: "Bayesian Optimization"
summary: "Gaussian process surrogate models and acquisition functions for tuning expensive objectives."
---

# Bayesian Optimization

When each trial takes hours, choose the next trial using everything learned so far. **Bayesian optimisation** keeps a cheap **surrogate** model of the expensive objective, with uncertainty, and uses it to decide where to look.

## 1. Loop

1. Evaluate a few initial points.
2. Fit a surrogate (usually a **Gaussian process**, GP).
3. Maximise an **acquisition function** to pick the next point.
4. Evaluate it, add it to the data, repeat until the budget ends.

```mermaid
flowchart LR
  A["Observed points"] --> B["Fit surrogate"]
  B --> C["Maximise acquisition"]
  C --> D["Run the real experiment"]
  D --> A
```

## 2. Gaussian process posterior

With kernel matrix $K$ of observed points, vector $k_*$ between a new point and them, zero prior mean and no noise:

$$\mu(x_*) = k_*^TK^{-1}y, \qquad \sigma^2(x_*) = k(x_*,x_*) - k_*^TK^{-1}k_*$$

Uncertainty is zero at observed points and grows away from them.

## 3. Acquisition functions (maximisation)

With current best $f^+$ and $z = (\mu - f^+)/\sigma$:

| Name | Formula |
|---|---|
| Probability of improvement | $\Phi(z)$ |
| Expected improvement (EI) | $(\mu-f^+)\Phi(z) + \sigma\phi(z)$ |
| Upper confidence bound | $\mu + \kappa\sigma$ |

All balance **exploitation** (high mean) with **exploration** (high uncertainty).

## 4. Worked example

Observed $f(0)=1$, $f(2)=2$. RBF kernel $k(a,b) = e^{-(a-b)^2/2}$, so $f^+ = 2$. $K = \begin{bmatrix}1&0.135\\0.135&1\end{bmatrix}$.

| $x_*$ | $k_*$ | $\mu$ | $\sigma$ | EI |
|---|---|---|---|---|
| 1 | (0.607, 0.607) | 1.603 | 0.593 | **0.089** |
| 3 | (0.011, 0.607) | 1.160 | 0.792 | 0.059 |
| 6 | (0.000, 0.000) | 0.001 | 1.000 | 0.009 |

The next point is $x = 1$. Far away is very uncertain but its mean is too low to be promising.

```python
import numpy as np
from scipy.stats import norm

k = lambda a, b: np.exp(-0.5 * np.subtract.outer(a, b) ** 2)
X, y = np.array([0.0, 2.0]), np.array([1.0, 2.0])
Ki = np.linalg.inv(k(X, X))
for x in (1.0, 3.0, 6.0):
    ks = k(np.array([x]), X)[0]
    mu, s = ks @ Ki @ y, np.sqrt(1 - ks @ Ki @ ks)
    z = (mu - 2) / s
    ei = (mu - 2) * norm.cdf(z) + s * norm.pdf(z)
    print(f"x={x:.0f} mu={mu:.3f} sigma={s:.3f} EI={ei:.3f}")
```

Output:

```text
x=1 mu=1.603 sigma=0.593 EI=0.089
x=3 mu=1.160 sigma=0.792 EI=0.059
x=6 mu=0.001 sigma=1.000 EI=0.009
```

## 5. Practice

| Point | Note |
|---|---|
| GP cost | $O(n^3)$ in the number of trials |
| Many or categorical parameters | tree-based methods such as TPE (in Optuna, Hyperopt) or random-forest surrogates |
| Noisy scores | add noise variance $\sigma_n^2I$ to $K$ |
| Scales | search learning rates in log space |

| | Grid | Random | Bayesian |
|---|---|---|---|
| Uses past results | no | no | yes |
| Parallel | fully | fully | harder |
| Best when | 1 to 3 parameters | moderate budgets | expensive trials |

## 6. The same points with UCB

Using $\kappa = 2$ on the table above:

| $x_*$ | $\mu + 2\sigma$ |
|---|---|
| 1 | $1.603 + 1.186 = 2.789$ |
| 3 | $1.160 + 1.584 = 2.744$ |
| 6 | $0.001 + 2.000 = 2.001$ |

UCB also picks $x = 1$, but only narrowly over $x = 3$. A larger $\kappa$ would favour the more uncertain point.

## Common mistakes

- Confusing the surrogate with the true objective.
- Forgetting the $\sigma\phi(z)$ term in EI.
- Using the maximisation formula for a loss without flipping the sign.

## Exam notes

**Memorise:** the loop, GP mean and variance, EI, UCB.

**Likely questions**

1. **Role of the acquisition function?** To decide the next point cheaply.
2. **Effect of large $\kappa$ in UCB?** More exploration.
3. **EI at an observed noise-free point?** Zero improvement, since $\sigma = 0$ and $\mu \le f^+$.
4. **When is it not worth it?** When trials are cheap or highly parallel.
