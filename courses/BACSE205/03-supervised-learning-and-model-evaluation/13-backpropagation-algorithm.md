---
title: "Backpropagation Algorithm"
summary: "Multilayer networks, activation functions, derivation of the backward pass by the chain rule, one complete numerical pass and XOR training."
---

# Backpropagation Algorithm

**Backpropagation** computes the gradient of the loss with respect to **every weight** of a neural network, efficiently, by applying the chain rule from the output backwards. Gradient descent then updates the weights.

---

## 1. Network and Notation

```mermaid
flowchart LR
    x1((x1)) -->|w11| h1((h1))
    x2((x2)) -->|w12| h1
    x1 -->|w21| h2((h2))
    x2 -->|w22| h2
    h1 -->|v1| o((o))
    h2 -->|v2| o
```

$$net_j = \sum_i w_{ji}x_i + b_j, \quad h_j = \sigma(net_j), \quad o = \sigma\Big(\sum_j v_jh_j + b_o\Big), \quad E = \tfrac12(t-o)^2$$

## 2. Activation Functions

| Function | Formula | Derivative | Note |
| :--- | :--- | :--- | :--- |
| Sigmoid | $1/(1+e^{-z})$ | $\sigma(1-\sigma)$ | Saturates |
| tanh | $\tanh z$ | $1 - \tanh^2 z$ | Zero centred |
| ReLU | $\max(0,z)$ | 0 or 1 | Cheap, common in deep nets |

A network with only linear activations is just one linear model.

---

## 3. Derivation

**Output weight** $v_j$:

$$\frac{\partial E}{\partial v_j} = \frac{\partial E}{\partial o}\cdot\frac{\partial o}{\partial net_o}\cdot\frac{\partial net_o}{\partial v_j} = (o - t)\cdot o(1-o)\cdot h_j$$

Define $\delta_o = (o-t)\,o(1-o)$.

**Hidden weight** $w_{ji}$: the error reaches it through $h_j$.

$$\delta_j = \delta_o \, v_j \, h_j(1-h_j), \qquad \frac{\partial E}{\partial w_{ji}} = \delta_j x_i$$

With several outputs, sum $\delta_k v_{kj}$ over all of them. Bias gradients are just the $\delta$ values.

### Algorithm

1. Initialise weights with small random values.
2. **Forward pass:** compute all activations.
3. **Backward pass:** compute $\delta$ for the output, then for hidden layers.
4. **Update:** $w \leftarrow w - \eta\,\delta\cdot input$, using the **old** weights in all $\delta$.
5. Repeat over the data.

---

## 4. Worked Example 1: One Full Pass

Inputs $x = (0.05, 0.10)$, target $t = 1$, $\eta = 0.5$. $w_{11}=0.15, w_{12}=0.20, w_{21}=0.25, w_{22}=0.30$, hidden biases 0.35, $v = (0.40, 0.45)$, output bias 0.60.

**Forward**

- $net_{h1} = 0.15(0.05) + 0.20(0.10) + 0.35 = 0.3775$, $h_1 = 0.593270$.
- $net_{h2} = 0.25(0.05) + 0.30(0.10) + 0.35 = 0.3925$, $h_2 = 0.596884$.
- $net_o = 0.40h_1 + 0.45h_2 + 0.60 = 1.105906$, $o = 0.751365$.
- $E = \tfrac12(1 - 0.751365)^2 = 0.030910$.

**Backward**

- $\delta_o = (0.751365 - 1)(0.751365)(0.248635) = -0.046449$.
- $\delta_{h1} = -0.046449 \times 0.40 \times 0.593270 \times 0.406730 = -0.004483$.
- $\delta_{h2} = -0.046449 \times 0.45 \times 0.596884 \times 0.403116 = -0.005029$.

**Update**

- $\partial E/\partial v_1 = \delta_o h_1 = -0.027557$, so $v_1 = 0.40 + 0.5(0.027557) = 0.413778$.
- $\partial E/\partial w_{11} = \delta_{h1}x_1 = -0.000224$, so $w_{11} = 0.150112$.

```python
import numpy as np
sig = lambda z: 1 / (1 + np.exp(-z))
x = np.array([0.05, 0.10]); t = 1.0
W = np.array([[0.15, 0.20], [0.25, 0.30]]); b1 = np.array([0.35, 0.35])   # input -> hidden
v = np.array([0.40, 0.45]); b2 = 0.60                                     # hidden -> output
lr = 0.5

def forward(W, b1, v, b2):
    nh = W @ x + b1; h = sig(nh); no = v @ h + b2; o = sig(no)
    return nh, h, no, o, 0.5 * (t - o) ** 2

nh, h, no, o, E = forward(W, b1, v, b2)
print("net_h =", np.round(nh, 6).tolist(), " h =", np.round(h, 6).tolist())
print(f"net_o = {no:.6f}  o = {o:.6f}  E = {E:.6f}")
do = (o - t) * o * (1 - o)
dh = do * v * h * (1 - h)
print(f"delta_o = {do:.6f}  delta_h = {np.round(dh, 6).tolist()}")
gv, gW = do * h, np.outer(dh, x)
print("dE/dv =", np.round(gv, 6).tolist(), " dE/dW =", np.round(gW, 6).tolist())
nv, nW, nb1, nb2 = v - lr * gv, W - lr * gW, b1 - lr * dh, b2 - lr * do
print("new v =", np.round(nv, 6).tolist(), f" new b2 = {nb2:.6f}")
print("new W =", np.round(nW, 6).tolist(), " new b1 =", np.round(nb1, 6).tolist())
print(f"error after one update = {forward(nW, nb1, nv, nb2)[4]:.6f}")

# numerical check of one gradient
eps = 1e-6; Wp = W.copy(); Wm = W.copy(); Wp[0, 0] += eps; Wm[0, 0] -= eps
num = (forward(Wp, b1, v, b2)[4] - forward(Wm, b1, v, b2)[4]) / (2 * eps)
print(f"numerical dE/dW00 = {num:.6f}, backprop = {gW[0, 0]:.6f}")
```

Output:

```text
net_h = [0.3775, 0.3925]  h = [0.59327, 0.596884]
net_o = 1.105906  o = 0.751365  E = 0.030910
delta_o = -0.046449  delta_h = [-0.004483, -0.005029]
dE/dv = [-0.027557, -0.027725]  dE/dW = [[-0.000224, -0.000448], [-0.000251, -0.000503]]
new v = [0.413778, 0.463862]  new b2 = 0.623224
new W = [[0.150112, 0.200224], [0.250126, 0.300251]]  new b1 = [0.352242, 0.352515]
error after one update = 0.029090
numerical dE/dW00 = -0.000224, backprop = -0.000224
```

The error fell from 0.030910 to 0.029090, and the numerical gradient agrees.

## 5. Worked Example 2: Learning XOR

2 inputs, 4 hidden sigmoid units, 1 output, batch updates, $\eta = 1$.

```python
import numpy as np
rng = np.random.default_rng(1)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], float); t = np.array([[0], [1], [1], [0]], float)
sig = lambda z: 1 / (1 + np.exp(-z))
W1, b1 = rng.normal(0, 1, (2, 4)), np.zeros(4)
W2, b2 = rng.normal(0, 1, (4, 1)), np.zeros(1)
for ep in range(1, 5001):
    h = sig(X @ W1 + b1); o = sig(h @ W2 + b2)
    d2 = (o - t) * o * (1 - o); d1 = d2 @ W2.T * h * (1 - h)
    W2 -= h.T @ d2; b2 -= d2.sum(0); W1 -= X.T @ d1; b1 -= d1.sum(0)
    if ep in (1, 500, 1000, 5000):
        print(f"epoch {ep:4d}: loss {0.5 * np.sum((o - t) ** 2):.4f}")
print("outputs:", np.round(o.ravel(), 3).tolist())
```

Output:

```text
epoch    1: loss 0.5497
epoch  500: loss 0.0272
epoch 1000: loss 0.0046
epoch 5000: loss 0.0005
outputs: [0.012, 0.984, 0.986, 0.019]
```

---

## 6. Practical Issues

| Issue | Remedy |
| :--- | :--- |
| Vanishing gradient ($\sigma' \le 0.25$ per layer) | ReLU, careful initialisation, residual links |
| Exploding gradient | Gradient clipping |
| All weights equal (symmetry) | Random initialisation |
| Overfitting | Regularisation, dropout, early stopping |
| Non-convex loss | Try several starts, use momentum or Adam |

With softmax outputs and cross-entropy loss, the output delta is simply $o - t$.

## 7. Common Mistakes

- Updating $v$ before computing hidden deltas.
- Dropping the derivative $o(1-o)$.
- Sign errors: with $\delta = (o - t)\dots$ you **subtract**; with $\delta = (t - o)\dots$ (Mitchell's form) you add.
- Calling backpropagation the optimiser. It computes gradients; gradient descent uses them.

## Exam notes

**Memorise** $\delta_o = (o-t)o(1-o)$, $\delta_h = h(1-h)\sum \delta_k v_{kh}$, update $w - \eta\delta x$.

**Likely questions**

1. **Do one forward and backward pass.** As in Example 1.
2. **Why is backpropagation efficient?** Deltas are reused, costing about as much as a forward pass.
3. **Why can't weights start at zero?** Hidden units would stay identical.
4. **What is vanishing gradient?** Gradients shrink layer by layer, so early layers learn slowly.
