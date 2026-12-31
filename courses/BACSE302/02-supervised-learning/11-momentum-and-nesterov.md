---
title: "Momentum and Nesterov Accelerated Gradient"
summary: "Using a running velocity to speed up gradient descent, and Nesterov's look-ahead correction."
---

# Momentum and Nesterov

Plain gradient descent forgets the past. **Momentum** keeps a **velocity**, like a heavy ball rolling downhill: directions that persist build up speed, and directions that keep flipping cancel.

## 1. Classical (heavy ball) momentum

Convention used in this note:

$$v_t = \beta v_{t-1} + \eta\,\nabla J(\theta_{t-1}), \qquad \theta_t = \theta_{t-1} - v_t, \qquad v_0 = 0$$

$\beta \in [0,1)$ is the momentum coefficient, often 0.9. With a constant gradient $g$,

$$v_t = \eta g(1 + \beta + \beta^2 + \cdots) \to \frac{\eta g}{1-\beta}$$

so $\beta = 0.9$ gives up to **ten times** the plain step.

## 2. Nesterov accelerated gradient (NAG)

Since momentum will carry us roughly $\beta v_{t-1}$ anyway, measure the gradient **there**:

$$v_t = \beta v_{t-1} + \eta\,\nabla J(\theta_{t-1} - \beta v_{t-1}), \qquad \theta_t = \theta_{t-1} - v_t$$

The look-ahead point is $\theta - \beta v$ (minus, because here $v$ is subtracted). It corrects overshoot earlier. For smooth **convex** problems with a suitable schedule, Nesterov's method reaches $O(1/t^2)$ error against $O(1/t)$ for gradient descent.

> [!NOTE]
> Other books write $v_t = \beta v_{t-1} - \eta\nabla J$, $\theta_t = \theta_{t-1} + v_t$, with look-ahead $\theta + \beta v$. It is identical. PyTorch uses $v_t = \beta v_{t-1} + g$, $\theta_t = \theta_{t-1} - \eta v_t$, identical for constant $\eta$.

```mermaid
flowchart LR
  A["Current theta"] --> B["Jump ahead by beta times v"]
  B --> C["Gradient at the look-ahead point"]
  C --> D["New v and new theta"]
```

## 3. Worked example

$J(\theta) = \theta^2$, gradient $2\theta$, $\theta_0 = 5$, $\eta = 0.1$, $\beta = 0.9$.

### Momentum

| $t$ | Gradient at $\theta_{t-1}$ | $v_t$ | $\theta_t$ |
|---|---|---|---|
| 1 | 10 | $0 + 1 = 1$ | 4 |
| 2 | 8 | $0.9 + 0.8 = 1.7$ | 2.3 |
| 3 | 4.6 | $1.53 + 0.46 = 1.99$ | 0.31 |

### Nesterov

| $t$ | Look-ahead | Gradient | $v_t$ | $\theta_t$ |
|---|---|---|---|---|
| 1 | 5 | 10 | 1 | 4 |
| 2 | $4 - 0.9 = 3.1$ | 6.2 | $0.9 + 0.62 = 1.52$ | 2.48 |
| 3 | $2.48 - 1.368 = 1.112$ | 2.224 | $1.368 + 0.2224 = 1.5904$ | 0.8896 |

Plain GD for comparison gives $4, 3.2, 2.56$. Momentum is nearest to 0 after three steps but is travelling fast (velocity 1.99) and will overshoot; Nesterov is already braking.

```python
def run(kind, steps):
    th, v, path = 5.0, 0.0, []
    for _ in range(steps):
        look = th - 0.9 * v if kind == "nesterov" else th
        beta = 0.0 if kind == "plain" else 0.9
        v = beta * v + 0.1 * 2 * look
        th -= v
        path.append(round(th, 4))
    return path

for k in ("plain", "momentum", "nesterov"):
    p = run(k, 8)
    print(f"{k:9s}", p)
```

Output:

```text
plain     [4.0, 3.2, 2.56, 2.048, 1.6384, 1.3107, 1.0486, 0.8389]
momentum  [4.0, 2.3, 0.31, -1.543, -2.9021, -3.5449, -3.4144, -2.6141]
nesterov  [4.0, 2.48, 0.8896, -0.4334, -1.2993, -1.6629, -1.5921, -1.2227]
```

The longer run shows momentum overshooting to large negative values, and Nesterov overshooting much less.

## 4. Comparison

| | GD | Momentum | NAG |
|---|---|---|---|
| Extra memory | none | one vector | one vector |
| Gradient taken at | current point | current point | look-ahead point |
| Narrow valley | zig-zags | damped, faster | damped more |
| Risk | slow | overshoot | less overshoot |

## 5. Choosing values

Start with $\beta = 0.9$. When raising $\beta$, lower $\eta$, since the effective step is about $\eta/(1-\beta)$. With noisy mini-batch gradients the accelerated rate is not guaranteed.

## Common mistakes

- Mixing the two sign conventions, giving a look-ahead in the wrong direction.
- Evaluating NAG's gradient at the current point.
- Taking $\beta \ge 1$.

## Exam notes

**Memorise:** both update pairs and $\eta g/(1-\beta)$.

**Likely questions**

1. **Why does momentum damp zig-zags?** Alternating gradient components cancel in the average.
2. **Difference between momentum and NAG?** Where the gradient is evaluated.
3. **What if $\beta = 0$?** Ordinary gradient descent.
4. **Effective step for $\beta = 0.99$?** About $100\eta$.
