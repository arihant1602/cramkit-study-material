---
title: "Gradient Descent and Stochastic Gradient Descent"
summary: "Following the negative gradient: batch, stochastic and mini-batch forms, learning rates and convergence."
---

# Gradient Descent and Stochastic Gradient Descent

To minimise a loss, stand at the current parameters and step **downhill**. The gradient $\nabla J(\theta)$ points in the direction of fastest increase, so we move against it:

$$\theta_{t+1} = \theta_t - \eta\,\nabla J(\theta_t)$$

$\eta > 0$ is the **learning rate**.

## 1. Three forms

| Form | Gradient from | Behaviour |
|---|---|---|
| Batch GD | all $n$ examples | smooth, costly per step |
| SGD | one random example | cheap, noisy |
| Mini-batch | $B$ examples (often 32 to 512) | the practical default; uses hardware well |

An **epoch** is one pass over the data, so it has $\lceil n/B\rceil$ updates. In deep learning "SGD" usually means mini-batch SGD.

A random mini-batch gradient is an **unbiased** estimate of the full gradient, and its variance falls as $1/B$.

**Algorithm**

1. Initialise $\theta$.
2. Shuffle the data.
3. For each mini-batch: compute its mean gradient and update.
4. Repeat for several epochs; stop when validation loss stops improving.

```mermaid
flowchart LR
  A["Shuffle"] --> B["Take next mini-batch"]
  B --> C["Compute gradient"]
  C --> D["Update parameters"]
  D --> E{"Epoch finished?"}
  E -->|No| B
  E -->|Yes| A
```

## 2. Learning rate

For $J(\theta) = \frac{L}{2}\theta^2$ the update is $\theta_{t+1} = (1-\eta L)\theta_t$.

| $\eta$ | Behaviour |
|---|---|
| $\eta < 1/L$ | monotone decrease |
| $1/L < \eta < 2/L$ | converges while oscillating |
| $\eta > 2/L$ | diverges |

In general, if the gradient is $L$-Lipschitz, $\eta \le 1/L$ guarantees the loss does not increase with batch GD. SGD with a constant rate only reaches a neighbourhood of the minimum; to converge it needs decreasing rates with $\sum\eta_t = \infty$ and $\sum\eta_t^2 < \infty$. Common schedules: step decay, $\eta_0/(1+kt)$, cosine decay, warm-up.

## 3. Worked example

Fit $\hat y = wx$ to $x = (1,2,3)$, $y = (2,4,6)$ with $J = \frac{1}{2n}\sum(wx-y)^2$. Start $w = 0$, $\eta = 0.1$.

### Batch

$\nabla J = \frac1n\sum(wx - y)x = \frac{14}{3}(w-2)$.

| Step | $w$ | Gradient | New $w$ |
|---|---|---|---|
| 1 | 0 | $-9.3333$ | 0.9333 |
| 2 | 0.9333 | $-4.9778$ | 1.4311 |
| 3 | 1.4311 | $-2.6548$ | 1.6966 |

The stability limit is $\eta < 2/(14/3) = 0.4286$.

### SGD, examples in order 1, 2, 3

Per-example gradient $(wx - y)x$.

| Example | $w$ | Gradient | New $w$ |
|---|---|---|---|
| $(1,2)$ | 0 | $(0-2)(1) = -2$ | 0.2 |
| $(2,4)$ | 0.2 | $(0.4-4)(2) = -7.2$ | 0.92 |
| $(3,6)$ | 0.92 | $(2.76-6)(3) = -9.72$ | 1.892 |

One epoch of SGD reached 1.892 for the cost of one batch step, which reached only 0.933.

```python
x, y = [1, 2, 3], [2, 4, 6]
w = 0.0
for step in range(1, 4):
    w -= 0.1 * sum((w * a - b) * a for a, b in zip(x, y)) / 3
    print(f"batch step {step}: w={w:.4f}")
w = 0.0
for a, b in zip(x, y):
    w -= 0.1 * (w * a - b) * a
    print(f"sgd after ({a},{b}): w={w:.3f}")
```

Output:

```text
batch step 1: w=0.9333
batch step 2: w=1.4311
batch step 3: w=1.6966
sgd after (1,2): w=0.200
sgd after (2,4): w=0.920
sgd after (3,6): w=1.892
```

## 4. Difficulties

![Gradient descent zig-zags across a narrow valley](gd-contours.svg)

- **Ill-conditioning:** in a narrow valley the step zig-zags. Momentum and feature scaling help.
- **Saddle points and plateaus:** gradient near zero though not a minimum.
- **Local minima** in non-convex losses.
- **Exploding gradients:** clip the norm.

## Common mistakes

- Adding the gradient instead of subtracting it.
- Updating one weight and then using it to compute another weight's gradient in the same step.
- Not shuffling ordered data.
- Summing instead of averaging the batch gradient without changing $\eta$.

## Exam notes

**Memorise:** the update rule, the three forms, the step-size conditions.

**Likely questions**

1. **Why SGD for large data?** Each update costs independent of $n$.
2. **Is the SGD loss monotone?** No.
3. **Effect of too large a learning rate?** Oscillation or divergence.
4. **Role of scaling?** It makes contours rounder, so convergence is faster.
