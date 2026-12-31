---
title: "RMSProp and Adam"
summary: "Per-parameter adaptive learning rates: AdaGrad, RMSProp, Adam with bias correction and AdamW."
---

# RMSProp and Adam

One learning rate rarely suits every parameter. **Adaptive** methods scale each parameter's step by the typical size of its recent gradients. All operations below are element-wise; $g_t$ is the gradient at step $t$.

## 1. From AdaGrad to RMSProp

**AdaGrad** accumulates all squared gradients:

$$s_t = s_{t-1} + g_t^2, \qquad \theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{s_t}+\epsilon}g_t$$

Good for sparse features, but $s$ only grows, so steps shrink towards zero.

**RMSProp** (from Hinton's lectures) replaces the sum with an **exponential moving average**:

$$s_t = \beta s_{t-1} + (1-\beta)g_t^2, \qquad \theta_t = \theta_{t-1} - \frac{\eta}{\sqrt{s_t}+\epsilon}g_t$$

with $\beta = 0.9$ typical and $\epsilon$ a tiny constant (such as $10^{-8}$) to avoid division by zero.

## 2. Adam

**Adam** (Kingma and Ba) combines a momentum-like average of gradients with RMSProp's average of squares.

1. $m_t = \beta_1 m_{t-1} + (1-\beta_1)g_t$ (first moment)
2. $v_t = \beta_2 v_{t-1} + (1-\beta_2)g_t^2$ (second moment)
3. $\hat m_t = m_t/(1-\beta_1^t)$, $\hat v_t = v_t/(1-\beta_2^t)$ (**bias correction**)
4. $\theta_t = \theta_{t-1} - \eta\,\hat m_t/(\sqrt{\hat v_t}+\epsilon)$

Defaults: $\eta = 0.001$, $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 10^{-8}$.

### Why bias correction

$m_0 = 0$, so early averages are pulled towards zero. Unrolling, $m_t = (1-\beta_1)\sum_{i=1}^t\beta_1^{t-i}g_i$. If the gradient has a constant mean $g$, then $E[m_t] = (1-\beta_1^t)g$. Dividing by $1-\beta_1^t$ removes the factor.

```mermaid
flowchart TB
  G["Gradient g"] --> M["Average of g: m"]
  G --> V["Average of g squared: v"]
  M --> MH["Bias-corrected m"]
  V --> VH["Bias-corrected v"]
  MH --> U["Step = learning rate times m divided by root v"]
  VH --> U
```

## 3. Worked example

$J = \theta^2$, $g = 2\theta$, $\theta_0 = 5$, $\eta = 0.1$; $\epsilon$ is negligible.

### RMSProp, $\beta = 0.9$

| $t$ | $g$ | $s_t$ | Step | $\theta_t$ |
|---|---|---|---|---|
| 1 | 10 | $0.1(100) = 10$ | $0.1(10)/\sqrt{10} = 0.31623$ | 4.68377 |
| 2 | 9.36754 | $0.9(10) + 0.1(87.7509) = 17.77509$ | $0.936754/4.21605 = 0.22219$ | 4.46158 |

### Adam, $\beta_1 = 0.9$, $\beta_2 = 0.999$

**$t=1$:** $m = 1$, $v = 0.1$. $\hat m = 1/0.1 = 10$, $\hat v = 0.1/0.001 = 100$. Step $= 0.1 \times 10/10 = 0.1$, $\theta_1 = 4.9$.

**$t=2$:** $g = 9.8$. $m = 0.9 + 0.98 = 1.88$, $v = 0.0999 + 0.09604 = 0.19594$. $\hat m = 1.88/0.19 = 9.89474$, $\hat v = 0.19594/0.001999 = 98.0190$. Step $= 0.1 \times 9.89474/9.90046 = 0.09994$, $\theta_2 = 4.80006$.

Note the first Adam step is almost exactly $\eta$ whatever the gradient's size.

```python
from math import sqrt

th, s = 5.0, 0.0
for t in (1, 2):
    g = 2 * th
    s = 0.9 * s + 0.1 * g * g
    th -= 0.1 * g / (sqrt(s) + 1e-8)
    print(f"rmsprop t={t} s={s:.5f} theta={th:.5f}")

th, m, v = 5.0, 0.0, 0.0
for t in (1, 2):
    g = 2 * th
    m, v = 0.9 * m + 0.1 * g, 0.999 * v + 0.001 * g * g
    mh, vh = m / (1 - 0.9 ** t), v / (1 - 0.999 ** t)
    th -= 0.1 * mh / (sqrt(vh) + 1e-8)
    print(f"adam t={t} m={m:.5f} v={v:.5f} theta={th:.5f}")
```

Output:

```text
rmsprop t=1 s=10.00000 theta=4.68377
rmsprop t=2 s=17.77509 theta=4.46158
adam t=1 m=1.00000 v=0.10000 theta=4.90000
adam t=2 m=1.88000 v=0.19594 theta=4.80006
```

> [!NOTE]
> Libraries differ in where $\epsilon$ sits, so results can differ in far decimals.

## 4. AdamW and comparison

With plain SGD, L2 regularisation and weight decay coincide. With Adam they do not, because an L2 term added to the gradient is also divided by $\sqrt{\hat v}$. **AdamW** applies decay directly to the weights: $\theta \leftarrow \theta - \eta(\hat m/(\sqrt{\hat v}+\epsilon) + \lambda\theta)$.

| Method | Momentum | Per-parameter scale | Bias correction |
|---|---|---|---|
| SGD + momentum | yes | no | no |
| AdaGrad | no | sum of squares | no |
| RMSProp | no (in basic form) | moving average | no |
| Adam | yes | moving average | yes |

Adam usually works with little tuning. Well-tuned SGD with momentum sometimes generalises better. Adam can fail to converge on some convex problems (the AMSGrad variant addresses this).

## Common mistakes

- Omitting bias correction, or using $\beta$ instead of $\beta^t$.
- Taking the square root of the gradient instead of the averaged **square**.
- Putting $\epsilon$ inside and outside inconsistently.
- Assuming Adam needs no learning-rate tuning.

## Exam notes

**Memorise:** the four Adam equations and defaults.

**Likely questions**

1. **What does RMSProp fix in AdaGrad?** The ever-shrinking learning rate.
2. **Why bias correction?** Moving averages start at zero.
3. **Size of Adam's first step?** About $\eta$.
4. **Why AdamW?** To decouple weight decay from adaptive scaling.
