---
title: "Logistic Regression"
summary: "Sigmoid probability model, log odds, cross entropy loss, gradient derivation, decision boundary and softmax."
---

# Logistic Regression

Despite its name, **logistic regression is a classifier**. It models the **probability** of the positive class.

$$p = P(y=1 \mid x) = \sigma(z) = \frac{1}{1 + e^{-z}}, \qquad z = w^Tx + b$$

```plot
y = 1/(1+exp(-x))
x: -8, 8
y: 0, 1
```

---

## 1. Log Odds

$$\ln\frac{p}{1-p} = w^Tx + b$$

- The **odds** are $p/(1-p)$. The model is linear in the log odds.
- Increasing $x_j$ by 1 multiplies the odds by $e^{w_j}$.
- With threshold 0.5 the **decision boundary** is $w^Tx + b = 0$: a line or hyperplane.

## 2. Loss Function

Likelihood of one example: $p^y(1-p)^{1-y}$. Negative log likelihood over $n$ examples (**binary cross-entropy**):

$$J = -\frac1n\sum \big[y\ln p + (1-y)\ln(1-p)\big]$$

It is **convex**. Squared error through a sigmoid is not.

## 3. Gradient Derivation

1. $\sigma'(z) = \sigma(z)(1-\sigma(z)) = p(1-p)$.
2. For one example, $\dfrac{\partial J}{\partial p} = -\dfrac{y}{p} + \dfrac{1-y}{1-p} = \dfrac{p-y}{p(1-p)}$.
3. Chain rule: $\dfrac{\partial J}{\partial z} = \dfrac{p-y}{p(1-p)} \cdot p(1-p) = p - y$.
4. So:

$$\frac{\partial J}{\partial w} = \frac1n\sum(p-y)x, \qquad \frac{\partial J}{\partial b} = \frac1n\sum(p-y)$$

The form matches linear regression, but $p$ is now a sigmoid output. There is **no closed form**; use iterative methods.

---

## 4. Worked Example 1: Two Gradient Steps

Hours studied $x = 1,2,3,4$; passed $y = 0,0,1,1$. Start $w=b=0$, $\eta = 0.5$.

**Step 1:** every $p = 0.5$, loss $= \ln 2 = 0.6931$.

- $p - y = (0.5, 0.5, -0.5, -0.5)$.
- $g_w = (0.5 + 1 - 1.5 - 2)/4 = -0.5$, $g_b = 0$.
- $w = 0.25$, $b = 0$.

**Step 2:** $p = \sigma(0.25x) = (0.5622, 0.6225, 0.6792, 0.7311)$. The program gives the rest.

```python
import numpy as np
from sklearn.linear_model import LogisticRegression
x = np.array([1, 2, 3, 4.0]); y = np.array([0, 0, 1, 1.0])
sig = lambda z: 1 / (1 + np.exp(-z))
w = b = 0.0; lr = 0.5

def loss(w, b):
    p = sig(w * x + b)
    return -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))

print(f"start loss {loss(w, b):.4f}")
for it in (1, 2):
    p = sig(w * x + b)
    gw, gb = np.mean((p - y) * x), np.mean(p - y)
    print(f"step {it}: p={np.round(p, 4).tolist()}")
    w, b = w - lr * gw, b - lr * gb
    print(f"        grad w={gw:.4f} b={gb:.4f} -> w={w:.4f} b={b:.4f} loss={loss(w, b):.4f}")

m = LogisticRegression(C=1e6, max_iter=10000).fit(x.reshape(-1, 1), y)
print("near-unregularised sklearn fit: boundary x =", round(float(-m.intercept_[0] / m.coef_[0, 0]), 3))
m = LogisticRegression().fit(x.reshape(-1, 1), y)
print(f"default sklearn (L2, C=1): w={m.coef_[0, 0]:.4f} b={m.intercept_[0]:.4f}")
```

Output:

```text
start loss 0.6931
step 1: p=[0.5, 0.5, 0.5, 0.5]
        grad w=-0.5000 b=0.0000 -> w=0.2500 b=0.0000 loss=0.6250
step 2: p=[0.5622, 0.6225, 0.6792, 0.7311]
        grad w=-0.0578 b=0.1487 -> w=0.2789 b=-0.0744 loss=0.6124
near-unregularised sklearn fit: boundary x = 2.517
default sklearn (L2, C=1): w=0.9582 b=-2.3955
```

With almost no regularisation the boundary sits near $x = 2.5$, between the two groups. Perfectly separable data would push the weights towards infinity without regularisation.

## 5. Worked Example 2: Using a Trained Model

Suppose $z = -4 + 0.05 \times \text{age} + 1.2 \times \text{smoker}$.

For a 40 year old smoker:

1. $z = -4 + 2 + 1.2 = -0.8$.
2. $p = 1/(1 + e^{0.8}) = 1/(1 + 2.2255) = 0.310$.
3. At threshold 0.5: class 0. At threshold 0.3 (favouring recall): class 1.
4. Smoking multiplies the odds by $e^{1.2} = 3.32$.

---

## 6. More Than Two Classes

**Softmax regression:**

$$P(y=k \mid x) = \frac{e^{z_k}}{\sum_j e^{z_j}}$$

For scores $(2, 1, 0)$: exponentials $7.389, 2.718, 1$, sum $11.107$, probabilities $0.665, 0.245, 0.090$.

**One-vs-rest** trains one binary model per class instead.

| | Linear regression | Logistic regression |
| :--- | :--- | :--- |
| Output | Any number | Probability |
| Loss | Squared error | Cross-entropy |
| Solution | Closed form exists | Iterative |

## Worked Example 3: Computing the Loss

Three examples have labels $y = (1, 0, 1)$ and predictions $p = (0.9, 0.2, 0.6)$.

| $y$ | $p$ | Loss term | Value |
| :-: | :-: | :--- | :-: |
| 1 | 0.9 | $-\ln 0.9$ | 0.105 |
| 0 | 0.2 | $-\ln 0.8$ | 0.223 |
| 1 | 0.6 | $-\ln 0.6$ | 0.511 |

Mean cross-entropy $= 0.839/3 = 0.280$.

- A confident wrong answer is punished heavily: $y = 1$, $p = 0.01$ costs $-\ln 0.01 = 4.605$.
- With threshold 0.5 all three are classified correctly, yet the loss is not zero: it also measures **confidence**.

---

## 7. Common Mistakes

- Calling it a regression task.
- Using $\log_{10}$ in the loss by accident; the gradient formula assumes natural log.
- Forgetting that scikit-learn applies **L2 regularisation by default**.
- Treating $w_j$ as a change in probability. It is a change in log odds.

## Exam notes

**Memorise** sigmoid, its derivative, cross-entropy, gradient $(p-y)x$.

**Likely questions**

1. **Why not linear regression for classes?** Output leaves $[0,1]$ and outliers shift the boundary.
2. **Derive the gradient.** The four steps above.
3. **What shape is the decision boundary?** Linear.
4. **Compute p for a given z.** Apply the sigmoid; $\sigma(0) = 0.5$.
