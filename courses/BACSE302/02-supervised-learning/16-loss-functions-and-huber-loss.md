---
title: "Loss Functions and Huber Loss"
summary: "Losses for regression and classification, their gradients and robustness, with Huber loss worked out."
---

# Loss Functions and Huber Loss

A **loss function** scores one prediction. Training minimises its average, so the loss decides what kind of mistake the model tries hardest to avoid.

## 1. Regression losses

Let $r = y - \hat y$.

| Loss | $L(r)$ | Gradient in $r$ | Best constant prediction | Outliers |
|---|---|---|---|---|
| Squared | $\tfrac12r^2$ | $r$ | mean | very sensitive |
| Absolute | $\lvert r\rvert$ | $\text{sign}(r)$ | median | robust |
| Huber | see below | clipped $r$ | in between | robust |
| Log-cosh | $\ln\cosh r$ | $\tanh r$ | in between | robust, smooth |
| Quantile (pinball) | $\max(\tau r, (\tau-1)r)$ | $\tau$ or $\tau - 1$ | $\tau$-quantile | robust |

## 2. Huber loss

$$L_\delta(r) = \begin{cases}\tfrac12r^2 & \lvert r\rvert\le\delta\\ \delta\left(\lvert r\rvert - \tfrac12\delta\right) & \lvert r\rvert>\delta\end{cases}$$

It is quadratic near zero (smooth, efficient) and linear far away (an outlier cannot dominate). Value and slope match at $\lvert r\rvert = \delta$, so it is convex and differentiable. Its gradient is $r$ clipped to $[-\delta, \delta]$.

```plot
y = x*x/2
y = abs(x)
y = min(abs(x),1)*min(abs(x),1)/2 + max(abs(x)-1,0)
x: -3, 3
y: 0, 4
```

The three curves are squared, absolute and Huber with $\delta = 1$.

## 3. Worked example

Residuals $0.5, -1, 3, 10$ with $\delta = 1$.

| $r$ | $\tfrac12r^2$ | $\lvert r\rvert$ | Huber | Huber gradient |
|---|---|---|---|---|
| 0.5 | 0.125 | 0.5 | 0.125 | 0.5 |
| −1 | 0.5 | 1 | 0.5 | −1 |
| 3 | 4.5 | 3 | $1(3-0.5) = 2.5$ | 1 |
| 10 | 50 | 10 | 9.5 | 1 |
| **Mean** | **13.78** | **3.63** | **3.16** | |

The residual of 10 supplies $50/55.125 = 91$ percent of the squared loss but only $9.5/12.625 = 75$ percent of the Huber loss, and its pull on the parameters is capped at 1 instead of 10.

```python
import numpy as np

r, d = np.array([0.5, -1, 3, 10.0]), 1.0
sq, ab = 0.5 * r ** 2, np.abs(r)
hub = np.where(ab <= d, sq, d * (ab - 0.5 * d))
print("huber:", hub.tolist())
print(f"means: sq={sq.mean():.3f} abs={ab.mean():.3f} huber={hub.mean():.3f}")
print("gradient:", np.clip(r, -d, d).tolist())
```

Output:

```text
huber: [0.125, 0.5, 2.5, 9.5]
means: sq=13.781 abs=3.625 huber=3.156
gradient: [0.5, -1.0, 1.0, 1.0]
```

## 4. Classification losses

Let $m = yf(x)$ with $y = \pm1$ (the **margin**).

| Loss | Formula | Used by |
|---|---|---|
| 0-1 | $1$ if $m \le 0$ | the error we care about; not optimisable by gradients |
| Hinge | $\max(0, 1-m)$ | SVM |
| Logistic | $\ln(1+e^{-m})$ | logistic regression, neural networks |
| Exponential | $e^{-m}$ | AdaBoost |

```plot
y = max(0, 1 - x)
y = log(1 + exp(-x))/log(2)
y = exp(-x)
x: -2, 3
y: 0, 5
```

The logistic curve is drawn in base 2 so that it passes through 1 at $m = 0$.

For $m = 2, 0.5, -1$: hinge is $0, 0.5, 2$; logistic (natural log) is $0.127, 0.474, 1.313$; exponential is $0.135, 0.607, 2.718$.

For $K$ classes use **cross-entropy** $-\ln p_{\text{true}}$ on softmax outputs.

## 5. Choosing

```mermaid
flowchart TB
  A{"Target type"} -->|Number| B{"Outliers present?"}
  B -->|No| C["Squared loss"]
  B -->|Yes| D["Huber or absolute loss"]
  A -->|Class| E{"Need probabilities?"}
  E -->|Yes| F["Cross-entropy"]
  E -->|No| G["Hinge"]
```

$\delta$ sets where a residual counts as an outlier and depends on the units of $y$. A common choice is $\delta = 1.345\sigma$, where $\sigma$ is the noise scale.

## Common mistakes

- Writing the linear part as $\delta\lvert r\rvert$ and losing the $-\tfrac12\delta^2$, which breaks continuity.
- Saying absolute loss is differentiable at 0.
- Using squared loss for classification with a sigmoid output.
- Confusing the loss (what training minimises) with the evaluation metric (what you report).

## Exam notes

**Memorise:** Huber formula, its gradient, and the hinge, logistic and exponential losses.

**Likely questions**

1. **Why is Huber preferred with outliers?** Bounded gradient for large errors, smooth for small ones.
2. **What does Huber become as $\delta \to \infty$?** Half squared loss.
3. **Which loss gives the median?** Absolute loss.
4. **Why use surrogate losses?** 0-1 loss is flat almost everywhere, so gradients give no direction.
