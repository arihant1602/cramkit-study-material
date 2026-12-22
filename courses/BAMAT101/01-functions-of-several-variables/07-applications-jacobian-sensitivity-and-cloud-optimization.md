---
title: "Applications: Jacobian Sensitivity Analysis and Cloud Optimisation"
summary: "Using the Jacobian matrix to measure feature sensitivity and Lagrange multipliers to allocate cloud resources."
---

# Applications: Jacobian Sensitivity Analysis and Cloud Optimisation

## 1. The Jacobian matrix

For a model with inputs $\mathbf{x}\in\mathbb{R}^n$ and outputs $\mathbf{f}(\mathbf{x})\in\mathbb{R}^m$:

$$J_{ij}=\frac{\partial f_i}{\partial x_j}\qquad(m\times n\text{ matrix})$$

- Row $i$: how output $i$ reacts to every feature.
- Column $j$: how feature $j$ affects every output.
- Linear approximation: $\mathbf{f}(\mathbf{x}+\boldsymbol{\delta})\approx\mathbf{f}(\mathbf{x})+J\boldsymbol{\delta}$.

The **Jacobian determinant** exists only when $m=n$. The **matrix** always exists.

| Entry | Reading |
| :--- | :--- |
| large $\vert J_{ij}\vert$ | output $i$ is sensitive to feature $j$ |
| near zero | feature $j$ barely matters **at this point** |
| positive or negative | direction of the effect |

> [!TIP]
> Features on different scales are not comparable directly. Use $J_{ij}\,x_j/f_i$ (percentage change per percentage change) when units differ.

## 2. Cloud constrained optimisation

Typical form: minimise cost, or latency, subject to a fixed throughput or budget. Each is a Lagrange problem: objective $f$, constraint $\phi=0$.

## 3. Worked examples

### Example 1: sensitivity of a two output model

$f_1=x_1^2x_2$, $f_2=5x_1+\sin x_2$ at $(2,0)$.

1. $J=\begin{bmatrix}2x_1x_2 & x_1^2\\ 5 & \cos x_2\end{bmatrix}$.
2. At $(2,0)$: $J=\begin{bmatrix}0&4\\5&1\end{bmatrix}$.
3. Output 1 depends only on feature 2 here. Output 2 is mostly driven by feature 1.
4. $\det J=-20\ne0$, so the map is locally invertible.
5. For $\boldsymbol\delta=(0.01,0.02)$: predicted change $J\boldsymbol\delta=(0.08,\,0.07)$.
6. True change from $\mathbf f(2,0)=(0,10)$ is $(0.080802,\,0.069999)$. The estimate is close.

### Example 2: logistic model

$p=\sigma(2x_1-3x_2+0.5)$ where $\sigma(s)=1/(1+e^{-s})$. Find the sensitivity at $(1,1)$.

1. $\sigma'(s)=\sigma(s)\,(1-\sigma(s))$.
2. $s=-0.5$, $p=0.37754$.
3. $p(1-p)=0.23500$.
4. $J=p(1-p)\,[2,\,-3]=[0.4700,\,-0.7050]$.
5. Feature 2 has the larger effect, and it lowers the probability.

### Example 3: cheapest way to reach a throughput

Throughput is $T=10\sqrt{xy}$ for $x$ compute units and $y$ storage units. Cost is $C=4x+y$. Find the least cost for $T=200$.

1. Constraint: $10\sqrt{xy}-200=0$.
2. $4=\lambda\cdot5\sqrt{y/x}$ and $1=\lambda\cdot5\sqrt{x/y}$.
3. Divide: $4=y/x$, so $y=4x$.
4. $10\sqrt{4x^2}=200$ gives $x=10$, $y=40$.
5. $C=80$, $\lambda=\tfrac25$: each extra unit of throughput costs about $0.4$.
6. It is a minimum: on the curve $xy=400$, cost grows without bound as $x\to0$ or $x\to\infty$.

### Example 4: allocate CPU cores to reduce latency

Three services have latency $w_i/x_i$ with $w=(9,4,1)$. There are $C=60$ cores. Minimise total latency.

1. Minimise $L=\sum w_i/x_i$ with $\sum x_i=60$.
2. $-w_i/x_i^2=\lambda$, so $x_i\propto\sqrt{w_i}$.
3. $\sqrt{w}=(3,2,1)$, sum $6$. So $x=(30,20,10)$.
4. $L=0.3+0.2+0.1=0.6$.
5. An equal split of $20$ cores each gives $L=14/20=0.7$. The optimum is about 14 percent better.

The square root rule: a service with 9 times the work gets only 3 times the cores.

## 4. A numerical check

```python
import numpy as np

def f(v):
    x1, x2 = v
    return np.array([x1**2 * x2, 5*x1 + np.sin(x2)])

p, h = np.array([2.0, 0.0]), 1e-6
J = np.column_stack([(f(p + h*e) - f(p - h*e)) / (2*h) for e in np.eye(2)])
print(np.round(J, 4))
```

```text
[[0. 4.]
 [5. 1.]]
```

## 5. Common mistakes

- Swapping rows and columns. Rows are outputs.
- Reading a sensitivity at one point as global feature importance.
- Ignoring constraints such as $x_i\ge0$. A negative Lagrange solution means the optimum lies on the boundary.
- Using the determinant for a non-square Jacobian.

## Chaining models: why Jacobians matter in machine learning

For layers $\mathbf y=g(\mathbf x)$ and $\mathbf z=h(\mathbf y)$, the chain property of Jacobian matrices says

$$J_{z,x}=J_{z,y}\,J_{y,x}$$

- Backpropagation multiplies these from the output side.
- If many factors have small entries, the product shrinks towards zero (vanishing gradients).

### Example 5: composite sensitivity

Let $J_{y,x}=\begin{bmatrix}0&4\\5&1\end{bmatrix}$ (Example 1) and $z=y_1+2y_2$.

1. $J_{z,y}=[1,\;2]$.
2. $J_{z,x}=[1,2]\begin{bmatrix}0&4\\5&1\end{bmatrix}=[10,\;6]$.
3. So $z$ changes by about $10$ per unit of $x_1$ and $6$ per unit of $x_2$ near $(2,0)$.

## Practice set with full solutions

**P1.** $f=(x_1+2x_2,\;x_1x_2,\;x_2^2)$. Write $J$ at $(1,3)$.

1. Rows: $(1,2)$, $(x_2,x_1)$, $(0,2x_2)$.
2. At $(1,3)$: rows $(1,2)$, $(3,1)$, $(0,6)$. Size $3\times2$.

**P2.** Minimise cost $2x+8y$ with $xy=100$.

1. $2=\lambda y$ and $8=\lambda x$, so $x=4y$.
2. $4y^2=100$: $y=5$, $x=20$, cost $80$.

**P3.** Split a budget $B$ to maximise $\sqrt{x}+\sqrt{y}$ with $x+y=B$.

1. $\dfrac{1}{2\sqrt x}=\dfrac{1}{2\sqrt y}=\lambda$.
2. $x=y=B/2$, value $\sqrt{2B}$.

**P4.** A model has $J=[0.2,\;-5]$. Which input should be changed to lower the output fastest per unit step?

1. The second entry has the larger size.
2. It is negative, so **increasing** $x_2$ lowers the output fastest among single inputs.

## Understanding the ideas

**Condition and sensitivity.** A large entry in $J$ means small noise in that feature becomes large noise in the output. This matters for robustness: an input measured with error $\delta_j$ can move output $i$ by about $|J_{ij}|\,\delta_j$.

**Constraints in cloud problems.** Budgets, service level targets and capacity limits are the constraints. The multiplier tells you what relaxing one by a unit is worth, which is how you decide whether to buy more capacity.

## A longer exam question

Error bound: for $J=\begin{bmatrix}0&4\\5&1\end{bmatrix}$ and input errors up to $0.01$ in each feature, bound each output error.

1. $|\Delta f_1|\le(0+4)(0.01)=0.04$.
2. $|\Delta f_2|\le(5+1)(0.01)=0.06$.
3. These are first order bounds, valid for small errors.
4. The second output is more exposed to input noise.

## Exam notes

**Memorise**

- $J_{ij}=\partial f_i/\partial x_j$ and $\Delta f\approx J\,\Delta x$.
- Latency allocation: $x_i=C\sqrt{w_i}/\sum\sqrt{w_j}$.

**Likely questions**

1. **What does a zero column of $J$ mean?** That feature has no first order effect on any output at that point.
2. **Why use Lagrange multipliers in resource allocation?** To optimise while keeping a budget or target exactly.
3. **Size of the Jacobian for 10 features and 3 outputs.** $3\times10$.
