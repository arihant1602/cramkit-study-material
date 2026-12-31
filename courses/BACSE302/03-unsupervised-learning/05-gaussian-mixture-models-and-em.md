---
title: "Gaussian Mixture Models and Expectation Maximisation"
summary: "Soft clustering with a mixture of Gaussians, the EM updates and one iteration by hand."
---

# Gaussian Mixture Models and EM

K-means puts each point in exactly one cluster. A **Gaussian mixture model (GMM)** says each point came from one of $K$ bell-shaped sources, and gives a **probability** for each.

## 1. Model

$$p(x) = \sum_{k=1}^K \pi_k\,\mathcal N(x\mid\mu_k,\Sigma_k), \qquad \pi_k\ge0,\ \sum\pi_k = 1$$

The source of each point is a hidden (latent) variable. The log likelihood $\sum_i\ln\sum_k(\cdot)$ has a sum inside the log, so there is no closed-form maximum. **EM** solves it by alternating.

## 2. EM steps

**E step:** compute the **responsibility** of component $k$ for point $i$:

$$\gamma_{ik} = \frac{\pi_k\mathcal N(x_i\mid\mu_k,\Sigma_k)}{\sum_j\pi_j\mathcal N(x_i\mid\mu_j,\Sigma_j)}$$

**M step:** with $N_k = \sum_i\gamma_{ik}$:

$$\mu_k = \frac{1}{N_k}\sum_i\gamma_{ik}x_i, \quad \Sigma_k = \frac1{N_k}\sum_i\gamma_{ik}(x_i-\mu_k)(x_i-\mu_k)^T, \quad \pi_k = \frac{N_k}{n}$$

Repeat until the log likelihood stops rising.

```mermaid
flowchart LR
  A["Initial parameters"] --> B["E step: responsibilities"]
  B --> C["M step: weighted re-estimates"]
  C --> D{"Likelihood still rising?"}
  D -->|Yes| B
  D -->|No| E["Stop"]
```

## 3. Why the likelihood never falls

For any distribution $q(z)$, Jensen's inequality gives a lower bound $\ln p(x\mid\theta) \ge \sum_z q(z)\ln\frac{p(x,z\mid\theta)}{q(z)}$. The E step sets $q(z) = p(z\mid x,\theta)$, which makes the bound touch the likelihood. The M step raises the bound. So the likelihood cannot decrease. It can still stop at a local maximum.

## 4. Worked example

Data $1,2,4,6,7$, two components with $\mu = (2,6)$, variances 1, $\pi = (0.5,0.5)$.

**E step.** With equal variances and weights, $\gamma_{i1} = 1/(1+e^{-d})$ where $d = \frac{(x-6)^2 - (x-2)^2}{2} = 16 - 4x$.

| $x$ | $d$ | $\gamma_{i1}$ | $\gamma_{i2}$ |
|---|---|---|---|
| 1 | 12 | 0.99999 | 0.00001 |
| 2 | 8 | 0.99966 | 0.00034 |
| 4 | 0 | 0.5 | 0.5 |
| 6 | −8 | 0.00034 | 0.99966 |
| 7 | −12 | 0.00001 | 0.99999 |

**M step.** $N_1 = N_2 = 2.5$. $\mu_1 = (1 + 2 + 0.5\times4)/2.5 = 2.0$, $\mu_2 = 6.0$, variances about $1.2$, $\pi = 0.5$ each. The log likelihood rises from $-10.37$ to $-10.32$.

```python
import numpy as np

x = np.array([1, 2, 4, 6, 7.])
mu, var, pi = np.array([2, 6.]), np.ones(2), np.ones(2) / 2
pdf = lambda: pi * np.exp(-(x[:, None] - mu) ** 2 / (2 * var)) / np.sqrt(2 * np.pi * var)
print("loglik", round(float(np.log(pdf().sum(1)).sum()), 4))
p = pdf()
g = p / p.sum(1, keepdims=True)
N = g.sum(0)
mu = (g * x[:, None]).sum(0) / N
var = (g * (x[:, None] - mu) ** 2).sum(0) / N
pi = N / len(x)
print("mu", np.round(mu, 3), "var", np.round(var, 3), "pi", pi)
print("loglik", round(float(np.log(pdf().sum(1)).sum()), 4))
```

Output:

```text
loglik -10.3666
mu [2.001 5.999] var [1.202 1.202] pi [0.5 0.5]
loglik -10.3204
```

## 5. GMM and k-means

| | K-means | GMM with EM |
|---|---|---|
| Assignment | hard | soft |
| Shape | spherical | elliptical (full covariance) |
| Objective | squared distance | log likelihood |

With equal spherical covariances $\sigma^2 I$, equal weights and $\sigma\to0$, EM becomes k-means.

**Choosing $K$:** use BIC $= p\ln n - 2\ln\hat L$ (lower is better).

**Singularities:** a component can collapse on one point with variance near 0 and unbounded likelihood. Add a small value to the diagonal or restart.

## Common mistakes

- Forgetting $\pi_k$ in the responsibility.
- Using the old mean when computing the new variance.
- Dividing by $n$ instead of $N_k$ for $\mu_k$.

## Exam notes

**Memorise:** E and M equations.

**Likely questions**

1. **What is latent here?** Which component produced each point.
2. **Does EM find the global maximum?** Not necessarily.
3. **How to initialise?** With k-means results.
4. **Why is it soft clustering?** Each point has fractional membership.
