---
title: "Gradient Descent and Stochastic Gradient Descent"
summary: "Minimising a loss by following the negative gradient, learning rate, batch, stochastic and mini-batch variants, momentum and Adam, with hand worked steps."
---

# Gradient Descent and Stochastic Gradient Descent

Training means finding the parameters $\theta$ that make a **loss** $J(\theta)$ small. The **gradient** $\nabla J$ points in the direction of steepest increase, so we step the other way.

$$\theta \leftarrow \theta - \eta \, \nabla J(\theta)$$

$\eta$ is the **learning rate**.

---

## 1. Derivation for a Line

Model $\hat y = wx + b$, loss over $n$ points:

$$J(w,b) = \frac{1}{2n}\sum_{i=1}^n (wx_i + b - y_i)^2$$

Let $e_i = \hat y_i - y_i$. By the chain rule:

$$\frac{\partial J}{\partial w} = \frac1n \sum e_i x_i \qquad \frac{\partial J}{\partial b} = \frac1n \sum e_i$$

The factor $\tfrac12$ cancels the 2 from differentiating.

---

## 2. The Three Variants

| Variant | Examples per update | Path | Cost per update |
| :--- | :---: | :--- | :--- |
| **Batch** | All $n$ | Smooth | High |
| **Stochastic (SGD)** | 1 | Noisy, can escape shallow traps | Very low |
| **Mini-batch** | $m$, often 32 to 256 | In between, uses fast matrix code | Moderate |

An **epoch** is one pass over the data. With $n = 1000$ and $m = 50$ there are 20 updates per epoch.

### Algorithm (mini-batch)

1. Initialise $\theta$.
2. Shuffle the data.
3. For each mini-batch: predict, compute the gradient, update.
4. Repeat until the loss or validation score stops improving.

---

## 3. Worked Example 1: Batch Gradient Descent

Data $(1,3), (2,5), (3,7)$, start $w=b=0$, $\eta = 0.1$.

**Step 1:**

1. Predictions are 0, so errors $e = (-3, -5, -7)$.
2. $\partial J/\partial w = (-3 \cdot 1 - 5 \cdot 2 - 7 \cdot 3)/3 = -34/3 = -11.333$.
3. $\partial J/\partial b = -15/3 = -5$.
4. $w = 0 + 0.1 \times 11.333 = 1.1333$, $b = 0.5$.

**Step 2:** predictions $1.6333, 2.7667, 3.9$; errors $-1.3667, -2.2333, -3.1$.

- $\partial J/\partial w = (-1.3667 - 4.4667 - 9.3)/3 = -5.0444$
- $\partial J/\partial b = -6.7/3 = -2.2333$
- $w = 1.6378$, $b = 0.7233$

## 4. Worked Example 2: Stochastic Gradient Descent

Update after **each** point: $w \leftarrow w - \eta e x$, $b \leftarrow b - \eta e$.

| Sample | Prediction | Error | New w | New b |
| :---: | :---: | :---: | :---: | :---: |
| (1,3) | 0 | -3 | 0.3000 | 0.3000 |
| (2,5) | 0.9 | -4.1 | 1.1200 | 0.7100 |
| (3,7) | 4.07 | -2.93 | 1.9990 | 1.0030 |

One SGD pass nearly reached $w=2, b=1$. This data is tiny and noise free; in general SGD jitters around the minimum.

## 5. Code

```python
import numpy as np
x = np.array([1.0, 2.0, 3.0]); y = np.array([3.0, 5.0, 7.0])   # true: y = 2x + 1

def loss(w, b):
    return np.mean((w * x + b - y) ** 2) / 2

w, b, lr = 0.0, 0.0, 0.1
print("Batch gradient descent, lr = 0.1")
for it in range(1, 4):
    e = w * x + b - y
    gw, gb = np.mean(e * x), np.mean(e)
    w, b = w - lr * gw, b - lr * gb
    print(f"  step {it}: grad=({gw:.4f}, {gb:.4f})  w={w:.4f} b={b:.4f} loss={loss(w, b):.4f}")
for it in range(4, 2001):
    e = w * x + b - y
    w, b = w - lr * np.mean(e * x), b - lr * np.mean(e)
print(f"  after 2000 steps: w={w:.4f} b={b:.4f}")

print("Stochastic gradient descent, one pass in order, lr = 0.1")
w, b = 0.0, 0.0
for xi, yi in zip(x, y):
    e = w * xi + b - yi
    w, b = w - lr * e * xi, b - lr * e
    print(f"  sample ({xi:.0f},{yi:.0f}): error={e:.4f}  w={w:.4f} b={b:.4f}")
print(f"  loss after one pass: {loss(w, b):.4f}")

print("Effect of learning rate on f(t) = t^2 from t = 1 (10 steps)")
for a in (0.01, 0.1, 0.5, 0.9, 1.1):
    t = 1.0
    for _ in range(10):
        t -= a * 2 * t
    print(f"  lr={a:<4}: t={t:.4f}")
```

Output:

```text
Batch gradient descent, lr = 0.1
  step 1: grad=(-11.3333, -5.0000)  w=1.1333 b=0.5000 loss=2.7443
  step 2: grad=(-5.0444, -2.2333)  w=1.6378 b=0.7233 loss=0.5448
  step 3: grad=(-2.2437, -1.0011)  w=1.8621 b=0.8234 loss=0.1086
  after 2000 steps: w=2.0000 b=1.0000
Stochastic gradient descent, one pass in order, lr = 0.1
  sample (1,3): error=-3.0000  w=0.3000 b=0.3000
  sample (2,5): error=-4.1000  w=1.1200 b=0.7100
  sample (3,7): error=-2.9300  w=1.9990 b=1.0030
  loss after one pass: 0.0000
Effect of learning rate on f(t) = t^2 from t = 1 (10 steps)
  lr=0.01: t=0.8171
  lr=0.1 : t=0.1074
  lr=0.5 : t=0.0000
  lr=0.9 : t=0.1074
  lr=1.1 : t=6.1917
```

---

## 6. The Learning Rate

For $f(t) = t^2$, the update is $t \leftarrow (1 - 2\eta)t$.

| $\eta$ | Factor $1 - 2\eta$ | Behaviour |
| :---: | :---: | :--- |
| 0.01 | 0.98 | Very slow |
| 0.1 | 0.8 | Steady |
| 0.5 | 0 | One step (only for this function) |
| 0.9 | -0.8 | Oscillates but converges |
| 1.1 | -1.2 | **Diverges** |

```plot
y = x^2
x: -2, 2
y: 0, 4
```

**Schedules** reduce $\eta$ over time. For SGD to converge in theory: $\sum \eta_t = \infty$ and $\sum \eta_t^2 < \infty$.

---

## 7. Difficulties and Improvements

| Problem | Meaning |
| :--- | :--- |
| Local minima | Only for non-convex losses |
| Saddle points and plateaus | Gradient near zero, progress stalls |
| Ravines | Zigzag across a narrow valley; scaling features helps |

| Method | Update idea |
| :--- | :--- |
| Momentum | $v \leftarrow \beta v + \nabla J$, then $\theta \leftarrow \theta - \eta v$ |
| RMSProp | Divide by a running root mean square of gradients |
| Adam | Momentum plus RMSProp with bias correction |

**Convex** losses (linear and logistic regression) have no bad local minima: any minimum is global.

## 8. Common Mistakes

- Adding the gradient instead of subtracting it.
- Updating $w$ and then using the **new** $w$ to compute the gradient for $b$. Update together.
- Mixing up the sum and mean forms of the loss.
- Forgetting to shuffle for SGD.
- Unscaled features making one direction much steeper.

## Exam notes

**Memorise**

- Update rule and both line gradients.
- Batch, stochastic, mini-batch differences.
- Effects of a too small and too large learning rate.

**Likely questions**

1. **Perform two iterations.** Follow Example 1.
2. **Why is SGD faster on large data?** It updates without reading the whole data set.
3. **Why is its path noisy?** Each gradient is an estimate from one example.
4. **What is an epoch?** One complete pass through the training data.
