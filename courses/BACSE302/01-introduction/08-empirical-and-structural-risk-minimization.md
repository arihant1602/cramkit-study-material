---
title: "Empirical and Structural Risk Minimization"
summary: "Risk, empirical risk, why minimising training error can overfit, and how SRM and regularisation add a complexity penalty."
---

# Empirical and Structural Risk Minimization

We want a model that is good on all future data, but we only have a sample. **ERM** picks the model best on the sample. **SRM** also charges a price for complexity.

## 1. Risk and empirical risk

- $L(y, \hat y)$: **loss**, the cost of predicting $\hat y$ when the truth is $y$.
- **True risk:** $R(h) = \mathbb{E}_{(x,y)\sim D}\,[L(y, h(x))]$. Unknown, because $D$ is unknown.
- **Empirical risk:** $\hat R(h) = \frac1m\sum_{i=1}^m L(y_i, h(x_i))$. Computable.

| Loss | Formula | Used for |
|---|---|---|
| 0-1 | $1$ if $y \ne \hat y$ else $0$ | classification error |
| Squared | $(y-\hat y)^2$ | regression |
| Log loss | $-[y\ln p + (1-y)\ln(1-p)]$ | probabilistic classification |
| Hinge | $\max(0, 1 - y f(x))$ with $y = \pm1$ | SVM |

The 0-1 loss is not differentiable and minimising it is hard in general, so we optimise a convex **surrogate** such as log loss or hinge.

## 2. Empirical Risk Minimization

$$h_{ERM} = \arg\min_{h\in H}\hat R(h)$$

Least squares is ERM with squared loss; logistic regression is ERM with log loss.

**When does it work?** When empirical risk is close to true risk **uniformly** over $H$. For 0-1 loss this holds, as $m$ grows, exactly when the VC dimension of $H$ is finite. Then ERM is **consistent**.

**When does it fail?** With a very rich $H$, some function memorises the sample: zero empirical risk, high true risk. This is **overfitting**.

### Decomposing the error

With $h^*$ the best possible predictor and $h_H$ the best in $H$:

$$R(h_{ERM}) - R(h^*) = \underbrace{\big[R(h_{ERM}) - R(h_H)\big]}_{\text{estimation error}} + \underbrace{\big[R(h_H) - R(h^*)\big]}_{\text{approximation error}}$$

A bigger $H$ lowers the approximation error and raises the estimation error.

## 3. Structural Risk Minimization

SRM (Vapnik) orders the hypothesis spaces by capacity:

$$H_1 \subset H_2 \subset H_3 \subset \cdots, \qquad d_1 \le d_2 \le d_3 \le \cdots$$

For example polynomials of degree 1, 2, 3 and so on.

1. Run ERM inside each $H_k$.
2. For each, compute **empirical risk + complexity penalty** from a generalisation bound.
3. Choose the $k$ with the smallest total.

With the VC bound the penalty is

$$\Omega(d, m, \delta) = \sqrt{\frac{d(\ln\frac{2m}{d}+1) + \ln\frac4\delta}{m}}$$

For a fully rigorous guarantee across many classes, $\delta$ is also split between them (for example $\delta_k = \delta/2^k$).

```mermaid
xychart-beta
  title "Bound = training error + penalty (worked example)"
  x-axis "VC dimension" ["2", "4", "8", "16"]
  y-axis "Value" 0 --> 0.45
  line [0.30, 0.15, 0.12, 0.11]
  line [0.104, 0.134, 0.176, 0.233]
  line [0.404, 0.284, 0.296, 0.343]
```

The first line (training error) falls, the second (penalty) rises, and the third (their sum) has a minimum at $d = 4$.

## 4. Worked example

$m = 2000$, $\delta = 0.05$, so $\ln(4/\delta) = 4.382$.

| Class | $d$ | $\hat R$ | $\ln(2m/d)+1$ | Numerator | $\Omega$ | $\hat R + \Omega$ |
|---|---|---|---|---|---|---|
| $H_1$ | 2 | 0.30 | 8.601 | 21.584 | 0.104 | 0.404 |
| $H_2$ | 4 | 0.15 | 7.908 | 36.013 | 0.134 | **0.284** |
| $H_3$ | 8 | 0.12 | 7.215 | 62.099 | 0.176 | 0.296 |
| $H_4$ | 16 | 0.11 | 6.521 | 108.726 | 0.233 | 0.343 |

For $H_2$: numerator $= 4 \times 7.908 + 4.382 = 36.013$; divided by 2000 is $0.0180$; square root $0.134$.

**ERM** over the largest class would choose $H_4$ (lowest training error). **SRM** chooses $H_2$.

```python
from math import log, sqrt

m, delta = 2000, 0.05
for d, r in [(2, 0.30), (4, 0.15), (8, 0.12), (16, 0.11)]:
    pen = sqrt((d * (log(2 * m / d) + 1) + log(4 / delta)) / m)
    print(f"d={d:2d} penalty={pen:.3f} bound={r + pen:.3f}")
```

Output:

```text
d= 2 penalty=0.104 bound=0.404
d= 4 penalty=0.134 bound=0.284
d= 8 penalty=0.176 bound=0.296
d=16 penalty=0.233 bound=0.343
```

## 5. SRM in practice

VC bounds are loose, so we usually use stand-ins that follow the same idea:

| Method | Penalty or estimate |
|---|---|
| **Regularised risk minimisation** | $\min_w \hat R(w) + \lambda\,\Omega(w)$, with $\Omega = \lVert w\rVert_2^2$ (ridge) or $\lVert w\rVert_1$ (LASSO) |
| AIC | $2k - 2\ln \hat L$ |
| BIC | $k\ln m - 2\ln\hat L$ |
| Cross-validation | measure held-out risk directly |
| Pruning | charge per leaf of a tree |
| SVM | minimising $\lVert w\rVert^2$ maximises the margin, which limits capacity |

Here $k$ is the number of parameters and $\hat L$ the maximum likelihood.

## Common mistakes

- Calling training error "risk". Risk is the expectation over $D$.
- Believing SRM picks the simplest class. It picks the smallest **sum**.
- Choosing $\lambda$ by training error: that always prefers $\lambda = 0$.
- Using the test set to choose $k$, which makes the final estimate optimistic.

## Exam notes

**Memorise:** $\hat R(h)$, the ERM rule, the nested structure of SRM, and "bound = empirical risk + capacity term".

**Likely questions**

1. **Why can ERM overfit?** With too much capacity the training error stops reflecting the true error.
2. **State the SRM procedure.** Nest the classes, minimise empirical risk in each, choose the one with the smallest bound.
3. **How is regularisation related to SRM?** A penalty on weights limits the effective class continuously.
4. **Estimation vs approximation error?** Error from having finite data, against error from $H$ not containing the best predictor.
