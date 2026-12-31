---
title: "Neural Networks and the Multi-Layer Perceptron"
summary: "The neuron, why hidden layers are needed, forward pass and backpropagation with a full numerical example."
---

# Neural Networks and the Multi-Layer Perceptron

A **neuron** computes a weighted sum of its inputs plus a bias, then applies a nonlinear **activation**: $a = \phi(w^Tx + b)$. A **multi-layer perceptron (MLP)** stacks layers of neurons so that later layers build on features computed by earlier ones.

## 1. Perceptron and its limit

The perceptron outputs $1$ if $w^Tx+b > 0$ and learns by $w \leftarrow w + \eta(y - \hat y)x$, $b \leftarrow b + \eta(y-\hat y)$. It converges if the data is linearly separable, and it cannot represent **XOR**.

Two hidden threshold units solve XOR: $h_1 = [x_1+x_2 - 0.5 > 0]$ (OR), $h_2 = [x_1+x_2-1.5>0]$ (AND), $y = [h_1 - h_2 - 0.5 > 0]$.

| $x_1,x_2$ | $h_1$ | $h_2$ | $y$ |
|---|---|---|---|
| 0,0 | 0 | 0 | 0 |
| 0,1 | 1 | 0 | 1 |
| 1,0 | 1 | 0 | 1 |
| 1,1 | 1 | 1 | 0 |

## 2. Architecture

```mermaid
flowchart LR
  x1(("x1")) --> h1(("h1"))
  x1 --> h2(("h2"))
  x2(("x2")) --> h1
  x2 --> h2
  h1 --> o(("y"))
  h2 --> o
```

Layer $l$: $z^{(l)} = W^{(l)}a^{(l-1)} + b^{(l)}$, $a^{(l)} = \phi(z^{(l)})$, with $a^{(0)} = x$.

| Activation | $\phi(z)$ | $\phi'(z)$ | Use |
|---|---|---|---|
| Sigmoid | $1/(1+e^{-z})$ | $\phi(1-\phi)$ | binary output |
| Tanh | $\tanh z$ | $1-\phi^2$ | hidden, zero-centred |
| ReLU | $\max(0,z)$ | 0 or 1 | default hidden |
| Softmax | $e^{z_k}/\sum e^{z_j}$ | (vector) | multiclass output |

Without nonlinear activations, any stack of layers equals one linear map. The **universal approximation theorem** says one sufficiently wide hidden layer can approximate any continuous function on a bounded closed region; it does not say training will find those weights.

## 3. Backpropagation

Define the error signal $\delta^{(l)} = \partial L/\partial z^{(l)}$.

1. **Forward:** compute all $z, a$.
2. **Output:** $\delta^{(out)} = \nabla_a L \odot \phi'(z)$. For softmax or sigmoid with cross-entropy this is simply $\hat y - y$.
3. **Backward:** $\delta^{(l)} = (W^{(l+1)T}\delta^{(l+1)})\odot\phi'(z^{(l)})$.
4. **Gradients:** $\partial L/\partial W^{(l)} = \delta^{(l)}a^{(l-1)T}$, $\partial L/\partial b^{(l)} = \delta^{(l)}$.
5. **Update** with a gradient method.

This is the chain rule, computed once per layer and reused, so a backward pass costs about the same as a forward pass.

## 4. Worked example

Inputs $x = (1, 0)$, target $t = 1$, loss $L = \tfrac12(y-t)^2$, $\eta = 0.5$, all sigmoid.

- $h_1$: weights $(0.4, 0.2)$, bias $0.1$. $h_2$: weights $(-0.3, 0.5)$, bias $0$.
- Output: weights $v = (0.6, -0.4)$, bias $0.2$.

**Forward**

- $z_1 = 0.5$, $h_1 = 0.622459$.
- $z_2 = -0.3$, $h_2 = 0.425557$.
- $z_o = 0.6(0.622459) - 0.4(0.425557) + 0.2 = 0.403253$, $y = 0.599469$.
- $L = 0.5(0.400531)^2 = 0.080213$.

**Backward**

- $\delta_o = (y-t)\,y(1-y) = (-0.400531)(0.240106) = -0.096170$.
- $\delta_1 = \delta_o v_1 h_1(1-h_1) = (-0.096170)(0.6)(0.235004) = -0.013560$.
- $\delta_2 = \delta_o v_2 h_2(1-h_2) = (-0.096170)(-0.4)(0.244458) = 0.009404$.

**Update** (new = old $- \eta\,\delta \times$ input). Use the **old** $v$ when computing $\delta_1, \delta_2$.

| Parameter | Old | New |
|---|---|---|
| $v_1$ | 0.6 | $0.6 + 0.5(0.096170)(0.622459) = 0.629931$ |
| $v_2$ | −0.4 | $-0.4 + 0.5(0.096170)(0.425557) = -0.379537$ |
| output bias | 0.2 | 0.248085 |
| $h_1$ weights, bias | 0.4, 0.2, 0.1 | 0.406780, 0.2, 0.106780 |
| $h_2$ weights, bias | −0.3, 0.5, 0 | −0.304702, 0.5, −0.004702 |

The weight from $x_2$ does not change because $x_2 = 0$.

```python
import numpy as np

s = lambda z: 1 / (1 + np.exp(-z))
x, t, eta = np.array([1.0, 0.0]), 1.0, 0.5
W = np.array([[0.4, 0.2], [-0.3, 0.5]]); b = np.array([0.1, 0.0])
v = np.array([0.6, -0.4]); c = 0.2

def forward():
    h = s(W @ x + b)
    return h, s(v @ h + c)

h, y = forward()
print(f"h={np.round(h, 6)} y={y:.6f} L={0.5 * (y - t) ** 2:.6f}")
do = (y - t) * y * (1 - y)
dh = do * v * h * (1 - h)
v, c = v - eta * do * h, c - eta * do
W, b = W - eta * np.outer(dh, x), b - eta * dh
print(f"v={np.round(v, 6)} c={c:.6f}")
print("W =", np.round(W, 6).tolist(), "b =", np.round(b, 6).tolist())
print(f"new loss {0.5 * (forward()[1] - t) ** 2:.6f}")
```

Output:

```text
h=[0.622459 0.425557] y=0.599469 L=0.080213
v=[ 0.629931 -0.379537] c=0.248085
W = [[0.40678, 0.2], [-0.304702, 0.5]] b = [0.10678, -0.004702]
new loss 0.072918
```

## 5. Training issues

| Issue | Remedy |
|---|---|
| Vanishing gradient (sigmoid derivative at most 0.25) | ReLU, careful initialisation, normalisation, residual links |
| All weights equal: neurons stay identical | random initialisation (Xavier, He) |
| Overfitting | weight decay, dropout, early stopping, more data |
| Slow or unstable | scale inputs, tune learning rate, use momentum or Adam |

**Parameter count** for layers 4, 5, 3: $(4{\times}5+5) + (5{\times}3+3) = 43$.

## Common mistakes

- Forgetting $\phi'(z)$ in a delta with squared error.
- Updating $v$ first and using the new value to compute hidden deltas.
- Initialising every weight to zero.
- Saying the loss surface is convex. With hidden layers it is not.

## Exam notes

**Memorise:** forward equations, the four backpropagation equations, activation derivatives.

**Likely questions**

1. **Why nonlinear activation?** Otherwise the network is linear.
2. **Why can one perceptron not do XOR?** XOR is not linearly separable.
3. **Why is backpropagation efficient?** It reuses the downstream derivatives.
4. **Cause of vanishing gradients?** Repeated multiplication by small derivatives.
