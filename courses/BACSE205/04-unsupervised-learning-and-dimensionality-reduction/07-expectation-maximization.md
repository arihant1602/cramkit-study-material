---
title: "Expectation Maximization"
summary: "Gaussian mixture models, soft assignment, the E and M steps with derivation of the guarantee, and worked iterations."
---

# Expectation Maximization (EM)

**EM** finds maximum likelihood parameters when some variables are **hidden**, such as which cluster produced each point.

- If we knew the hidden assignments, estimating parameters would be easy.
- If we knew the parameters, estimating assignments would be easy.
- EM **alternates** between the two.

---

## 1. Gaussian Mixture Model

$$p(x) = \sum_{k=1}^K \pi_k\,\mathcal N(x \mid \mu_k, \sigma_k^2), \qquad \sum_k \pi_k = 1$$

## 2. The Two Steps

**E step:** responsibility of component $k$ for point $i$:

$$\gamma_{ik} = \frac{\pi_k\,\mathcal N(x_i\mid\mu_k,\sigma_k^2)}{\sum_j \pi_j\,\mathcal N(x_i\mid\mu_j,\sigma_j^2)}$$

**M step:** with $N_k = \sum_i\gamma_{ik}$:

$$\mu_k = \frac{1}{N_k}\sum_i \gamma_{ik}x_i, \quad \sigma_k^2 = \frac1{N_k}\sum_i\gamma_{ik}(x_i-\mu_k)^2, \quad \pi_k = \frac{N_k}{n}$$

Repeat until the log likelihood stops rising.

## 3. Why It Improves Every Time

For any distribution $q(z)$ over the hidden variables, Jensen's inequality gives:

$$\ln p(x\mid\theta) \ge \sum_z q(z)\ln\frac{p(x,z\mid\theta)}{q(z)}$$

- **E step:** set $q(z) = p(z\mid x,\theta_{old})$, making the bound touch the likelihood.
- **M step:** choose $\theta$ to maximise the bound.

So the likelihood never decreases. It may reach only a **local** maximum.

---

## 4. Worked Example 1: Gaussian Mixture

Data 1, 2, 3, 8, 9, 10. Start $\mu = (2, 4)$, $\sigma^2 = (4,4)$, $\pi = (0.5, 0.5)$.

**E step for x = 1:** densities are proportional to $e^{-1/8} = 0.8825$ and $e^{-9/8} = 0.3247$, so $\gamma_1 = 0.8825/1.2072 = 0.731$.

**M step:** $N_1 = 2.0061$, then $\mu_1 = 2.394$.

```python
import numpy as np
x = np.array([1.0, 2.0, 3.0, 8.0, 9.0, 10.0])
mu, var, pi = np.array([2.0, 4.0]), np.array([4.0, 4.0]), np.array([0.5, 0.5])
def pdf(x, m, v):
    return np.exp(-(x - m) ** 2 / (2 * v)) / np.sqrt(2 * np.pi * v)
for it in range(1, 16):
    p = pi * pdf(x[:, None], mu, var)
    ll = np.log(p.sum(1)).sum()
    g = p / p.sum(1, keepdims=True)                      # E step
    N = g.sum(0)                                         # M step
    mu = (g * x[:, None]).sum(0) / N
    var = (g * (x[:, None] - mu) ** 2).sum(0) / N
    pi = N / len(x)
    if it == 1:
        for xi, gi in zip(x, g):
            print(f"  x={xi:4.1f} gamma=({gi[0]:.4f}, {gi[1]:.4f})")
        print("  N =", np.round(N, 4).tolist())
    if it <= 3 or it in (8, 15):
        print(f"iter {it:2d}: loglik(before)={ll:.4f} mu={np.round(mu, 3).tolist()} "
              f"var={np.round(var, 3).tolist()} pi={np.round(pi, 3).tolist()}")
```

Output:

```text
  x= 1.0 gamma=(0.7311, 0.2689)
  x= 2.0 gamma=(0.6225, 0.3775)
  x= 3.0 gamma=(0.5000, 0.5000)
  x= 8.0 gamma=(0.0759, 0.9241)
  x= 9.0 gamma=(0.0474, 0.9526)
  x=10.0 gamma=(0.0293, 0.9707)
  N = [2.0061, 3.9939]
iter  1: loglik(before)=-22.0687 mu=[2.394, 7.06] var=[3.913, 10.16] pi=[0.334, 0.666]
iter  2: loglik(before)=-15.5039 mu=[1.983, 7.514] var=[1.006, 8.599] pi=[0.364, 0.636]
iter  3: loglik(before)=-14.1928 mu=[1.939, 8.219] var=[0.647, 5.211] pi=[0.433, 0.567]
iter  8: loglik(before)=-11.4561 mu=[2.0, 9.0] var=[0.667, 0.667] pi=[0.5, 0.5]
iter 15: loglik(before)=-11.4561 mu=[2.0, 9.0] var=[0.667, 0.667] pi=[0.5, 0.5]
```

It settles at means 2 and 9, variances 2/3, weights 0.5: the two groups.

## 5. Worked Example 2: Two Coins

Five rounds of 10 tosses; in each round one of two coins was used, but we do not know which. Heads: 5, 9, 8, 4, 7. Start $\theta_A = 0.6$, $\theta_B = 0.5$, equal priors.

**E step for 5 heads:** $L_A = 0.6^5 0.4^5 = 0.000796$, $L_B = 0.5^{10} = 0.000977$, so $P(A) = 0.449$.

```python
heads = [5, 9, 8, 4, 7]                # heads in 10 tosses, coin unknown each time
a, b = 0.6, 0.5
for it in range(1, 11):
    HA = TA = HB = TB = 0
    for h in heads:
        la, lb = a**h * (1 - a)**(10 - h), b**h * (1 - b)**(10 - h)
        g = la / (la + lb)
        if it == 1:
            print(f"  {h} heads: P(coin A) = {g:.4f}")
        HA += g * h; TA += g * (10 - h); HB += (1 - g) * h; TB += (1 - g) * (10 - h)
    if it == 1:
        print(f"  expected: A {HA:.2f}H {TA:.2f}T, B {HB:.2f}H {TB:.2f}T")
    a, b = HA / (HA + TA), HB / (HB + TB)
    if it in (1, 2, 10):
        print(f"iteration {it:2d}: theta_A={a:.4f} theta_B={b:.4f}")
```

Output:

```text
  5 heads: P(coin A) = 0.4491
  9 heads: P(coin A) = 0.8050
  8 heads: P(coin A) = 0.7335
  4 heads: P(coin A) = 0.3522
  7 heads: P(coin A) = 0.6472
  expected: A 21.30H 8.57T, B 11.70H 8.43T
iteration  1: theta_A=0.7130 theta_B=0.5813
iteration  2: theta_A=0.7453 theta_B=0.5693
iteration 10: theta_A=0.7967 theta_B=0.5197
```

**M step:** $\theta_A = 21.30/(21.30+8.57) = 0.713$.

---

## 6. EM and K-Means

| | K-means | EM for Gaussian mixtures |
| :--- | :--- | :--- |
| Assignment | Hard | Soft probabilities |
| Shape | Spheres | Ellipses with full covariance |
| Weights | No | $\pi_k$ |
| Objective | SSE | Log likelihood |

With equal spherical variances shrinking to zero, EM becomes K-means.

**Cautions:** a component collapsing onto one point sends the likelihood to infinity (add a floor to the variance); initialise with K-means; choose $K$ with BIC.

## 7. Common Mistakes

- Dividing by $n$ instead of $N_k$ in the mean.
- Forgetting $\pi_k$ in the E step.
- Using the old mean when the formula calls for the new one in the variance.
- Treating responsibilities as hard labels.

## Exam notes

**Memorise** E and M formulas; likelihood is non-decreasing.

**Likely questions**

1. **What happens in each step?** E: responsibilities. M: re-estimate parameters.
2. **Does EM find the global optimum?** Not necessarily.
3. **Where else is EM used?** Hidden Markov models, missing data.
4. **Difference from K-means?** Soft assignment and a probability model.
