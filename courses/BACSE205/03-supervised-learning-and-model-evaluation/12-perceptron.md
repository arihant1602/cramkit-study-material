---
title: "Perceptron"
summary: "The single neuron classifier, its learning rule, convergence theorem, traces for AND and the failure on XOR."
---

# Perceptron

The **perceptron** is a single artificial neuron that separates two classes with a straight line.

```mermaid
flowchart LR
    x1["x1"] -->|w1| S(("sum + b"))
    x2["x2"] -->|w2| S
    S --> F["step function"]
    F --> y["output 0 or 1"]
```

$$y = \begin{cases} 1 & \text{if } w^Tx + b > 0 \\ 0 & \text{otherwise}\end{cases}$$

---

## 1. Learning Rule

For each example with target $t$ and output $y$:

$$w \leftarrow w + \eta (t - y) x, \qquad b \leftarrow b + \eta (t - y)$$

| $t$ | $y$ | $t - y$ | Effect |
| :-: | :-: | :-: | :--- |
| 1 | 0 | +1 | Move weights towards $x$ |
| 0 | 1 | -1 | Move weights away from $x$ |
| equal | equal | 0 | No change |

**Convergence theorem:** if the data is linearly separable, the rule finds a separating line in a finite number of updates. With margin $\gamma$ and all inputs within radius $R$, mistakes are at most $(R/\gamma)^2$ (bias folded into the input). Otherwise it never settles.

---

## 2. Worked Example 1: Learning AND

Start $w = (0,0)$, $b=0$, $\eta = 1$, step fires only if net $> 0$.

| Epoch | Input | $t$ | net | $y$ | New $w$ | New $b$ |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | (0,0) | 0 | 0 | 0 | (0,0) | 0 |
| 1 | (0,1) | 0 | 0 | 0 | (0,0) | 0 |
| 1 | (1,0) | 0 | 0 | 0 | (0,0) | 0 |
| 1 | (1,1) | 1 | 0 | 0 | (1,1) | 1 |
| 2 | (0,0) | 0 | 1 | 1 | (1,1) | 0 |
| 2 | (0,1) | 0 | 1 | 1 | (1,0) | -1 |
| 2 | (1,0) | 0 | 0 | 0 | (1,0) | -1 |
| 2 | (1,1) | 1 | 0 | 0 | (2,1) | 0 |

## 3. Code, to Convergence

```python
import numpy as np
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])

def train(t, name, epochs=20, show=2):
    w, b = np.zeros(2), 0.0
    for ep in range(1, epochs + 1):
        errors = 0
        for x, target in zip(X, t):
            out = int(w @ x + b > 0)             # step: fires only if net > 0
            d = target - out
            if d:
                w, b, errors = w + d * x, b + d, errors + 1
            if ep <= show:
                print(f"  ep{ep} x={x.tolist()} t={target} out={out} -> w={w.astype(int).tolist()} b={int(b)}")
        if ep > show:
            print(f"  ep{ep}: errors={errors} w={w.astype(int).tolist()} b={int(b)}")
        if errors == 0:
            print(f"  {name} converged in epoch {ep}")
            return
    print(f"  {name} did NOT converge in {epochs} epochs")

print("AND, learning rate 1"); train([0, 0, 0, 1], "AND")
print("XOR, learning rate 1"); train([0, 1, 1, 0], "XOR", epochs=6, show=0)
```

Output:

```text
AND, learning rate 1
  ep1 x=[0, 0] t=0 out=0 -> w=[0, 0] b=0
  ep1 x=[0, 1] t=0 out=0 -> w=[0, 0] b=0
  ep1 x=[1, 0] t=0 out=0 -> w=[0, 0] b=0
  ep1 x=[1, 1] t=1 out=0 -> w=[1, 1] b=1
  ep2 x=[0, 0] t=0 out=1 -> w=[1, 1] b=0
  ep2 x=[0, 1] t=0 out=1 -> w=[1, 0] b=-1
  ep2 x=[1, 0] t=0 out=0 -> w=[1, 0] b=-1
  ep2 x=[1, 1] t=1 out=0 -> w=[2, 1] b=0
  ep3: errors=3 w=[2, 1] b=-1
  ep4: errors=2 w=[2, 2] b=-1
  ep5: errors=1 w=[2, 1] b=-2
  ep6: errors=0 w=[2, 1] b=-2
  AND converged in epoch 6
XOR, learning rate 1
  ep1: errors=2 w=[-1, 0] b=0
  ep2: errors=3 w=[-1, 0] b=1
  ep3: errors=4 w=[-1, 0] b=1
  ep4: errors=4 w=[-1, 0] b=1
  ep5: errors=4 w=[-1, 0] b=1
  ep6: errors=4 w=[-1, 0] b=1
  XOR did NOT converge in 6 epochs
```

Final line for AND: $2x_1 + x_2 - 2 > 0$. Only (1,1) gives a positive value (1).

## 4. Worked Example 2: Why XOR Fails

XOR needs: $b \le 0$, $w_2 + b > 0$, $w_1 + b > 0$, $w_1 + w_2 + b \le 0$.

1. Add the two middle inequalities: $w_1 + w_2 + 2b > 0$.
2. So $w_1 + w_2 + b > -b \ge 0$.
3. This contradicts the last inequality.

No single line exists. **A hidden layer** solves it: XOR = AND(OR(x1, x2), NAND(x1, x2)).

| Unit | $w_1$ | $w_2$ | $b$ |
| :--- | :-: | :-: | :-: |
| OR | 1 | 1 | -0.5 |
| NAND | -1 | -1 | 1.5 |
| AND of the two | 1 | 1 | -1.5 |

Check (1,0): OR = 1, NAND = 1, AND = 1. Check (1,1): OR = 1, NAND = 0, AND = 0.

---

## 5. Perceptron, Logistic Regression and SVM

| | Perceptron | Logistic | Linear SVM |
| :--- | :--- | :--- | :--- |
| Output | Hard label | Probability | Hard label and margin |
| Boundary found | Any separating one | Maximum likelihood | Maximum margin |
| Non-separable data | Oscillates | Fine | Fine with soft margin |

## 6. Common Mistakes

- Not stating the output at net = 0. Traces change with the convention.
- Forgetting to update the bias.
- Updating only after a whole epoch (that is a batch variant).
- Claiming one perceptron can learn any Boolean function.

## Exam notes

**Memorise** the update rule, the convergence condition, the XOR argument.

**Likely questions**

1. **Train a perceptron for OR or AND.** Tabulate as above.
2. **Why can it not learn XOR?** Not linearly separable.
3. **What does the bias do?** Shifts the line away from the origin.
4. **Perceptron versus sigmoid neuron?** The step has no useful derivative; the sigmoid does, which backpropagation needs.
