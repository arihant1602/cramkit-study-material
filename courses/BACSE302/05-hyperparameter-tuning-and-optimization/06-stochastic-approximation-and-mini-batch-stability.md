---
title: "Stochastic Approximation and Mini-batch Stability"
summary: "The Robbins-Monro conditions, noise in mini-batch gradients and how step size and batch size set stability."
---

# Stochastic Approximation and Mini-batch Stability

Often we cannot compute the exact quantity, only a **noisy** version of it. **Stochastic approximation** still finds the answer by taking shrinking steps that average the noise away.

## 1. Robbins–Monro

To solve $h(\theta) = 0$ when we observe $H(\theta,\xi)$ with mean $h(\theta)$:

$$\theta_{t+1} = \theta_t - a_t H(\theta_t,\xi_t)$$

Step conditions:

$$\sum a_t = \infty, \qquad \sum a_t^2 < \infty$$

The first lets the iterate travel any distance; the second makes the noise die out. $a_t = 1/t$ satisfies both. A constant step satisfies only the first; $1/t^2$ only the second. (Convergence also needs conditions on $h$ and the noise variance.)

**SGD** is this method with $h = \nabla J$.

## 2. Worked example: mean by stochastic approximation

Data $4, 8, 6, 10$, start $\theta = 0$, $H = \theta - x_t$, $a_t = 1/t$.

| $t$ | $x_t$ | $\theta$ |
|---|---|---|
| 1 | 4 | 4 |
| 2 | 8 | 6 |
| 3 | 6 | 6 |
| 4 | 10 | 7 |

The iterate is exactly the running mean.

## 3. Mini-batch noise

A batch of size $B$ gives an unbiased gradient with variance about $\sigma^2/B$. Standard error falls only as $1/\sqrt B$: four times the batch halves the noise.

## 4. Stability

Take $J = \theta^2/2$ and gradient $\theta + \epsilon/\sqrt B$, with $\text{Var}(\epsilon) = \sigma^2$:

$$\theta_{t+1} = (1-\eta)\theta_t - \eta\,\epsilon_t/\sqrt B$$

It is stable if $\lvert1-\eta\rvert<1$. In the long run the variance $V$ satisfies $V = (1-\eta)^2V + \eta^2\sigma^2/B$, so

$$V = \frac{\eta\sigma^2}{B(2-\eta)}$$

With $\eta = 0.1$, $\sigma^2 = 4$: $B=1$ gives $0.2105$, $B = 16$ gives $0.0132$. The iterate hovers around the optimum with spread proportional to about $\eta/B$. This explains the **linear scaling rule** (scale $\eta$ with $B$, a heuristic with warm-up, valid only up to moderate sizes).

```python
import numpy as np

rng = np.random.default_rng(0)
for B in (1, 16):
    th = np.zeros(20000)
    for _ in range(300):
        th = 0.9 * th - 0.1 * rng.normal(0, 2, th.size) / np.sqrt(B)
    print(B, f"simulated={th.var():.4f} theory={0.1 * 4 / (B * 1.9):.4f}")
```

Output:

```text
1 simulated=0.2092 theory=0.2105
16 simulated=0.0134 theory=0.0132
```

## 5. Algorithmic stability

A learner is **uniformly stable** if changing one training example changes its loss on any point only slightly. Stable learners generalise well. For convex, smooth, Lipschitz losses, SGD's stability bound grows with the total step size and shrinks with $n$, so early stopping helps.

| Choice | Small batch | Large batch |
|---|---|---|
| Gradient noise | high | low |
| Updates per epoch | many | few |
| Memory | low | high |
| Note | noise can help leave saddles | may generalise worse if the recipe is not retuned |

```mermaid
flowchart TB
  A{"Loss jumps or diverges?"} -->|Yes| B["Lower the learning rate, add warm-up or clipping"]
  A -->|No| C{"Very noisy?"}
  C -->|Yes| D["Larger batch or decaying rate"]
  C -->|No| E["Keep settings"]
```

**Polyak–Ruppert averaging** (average the later iterates) further reduces noise. Batch normalisation behaves badly with very small batches.

## Common mistakes

- Thinking doubling the batch halves the standard deviation.
- Expecting constant-step SGD to converge exactly.
- Comparing batch sizes by steps rather than epochs or time.

## Exam notes

**Memorise:** Robbins–Monro conditions, variance $\propto 1/B$.

**Likely questions**

1. **Does $a_t = 1/\sqrt t$ satisfy the conditions?** No: the sum of squares diverges.
2. **Why decay the learning rate?** To remove the noise floor.
3. **Is a mini-batch gradient biased?** No, if sampled uniformly.
4. **What is stability?** Low sensitivity to one training example.
