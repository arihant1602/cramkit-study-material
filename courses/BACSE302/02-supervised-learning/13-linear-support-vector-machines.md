---
title: "Linear Support Vector Machines"
summary: "Maximum margin classification, the primal and dual problems, support vectors and the soft margin."
---

# Linear Support Vector Machines

Many lines can separate two classes. A **support vector machine (SVM)** picks the one with the widest empty street around it. A wide street leaves room for new points to vary without crossing to the wrong side.

## 1. Geometry

Labels are $y_i \in \{-1, +1\}$. The classifier is $f(x) = w^Tx + b$ and predicts $\text{sign}(f(x))$. The signed distance of $x$ from the boundary $f(x) = 0$ is $f(x)/\lVert w\rVert$.

We may rescale $w$ and $b$ freely, so we fix the closest points at $y_i f(x_i) = 1$. The two edges of the street are $w^Tx + b = \pm 1$ and its width, the **margin**, is

$$\text{margin} = \frac{2}{\lVert w\rVert}$$

The points on the edges are the **support vectors**.

![The maximum margin line, its two margin edges and the support vectors](svm-margin.svg)

## 2. Hard margin primal

For linearly separable data:

$$\min_{w,b}\ \tfrac12\lVert w\rVert^2 \quad \text{subject to} \quad y_i(w^Tx_i+b) \ge 1 \ \ \forall i$$

Minimising $\lVert w\rVert$ maximises the margin. This is a convex quadratic programme.

## 3. The dual

Form the Lagrangian with multipliers $\alpha_i \ge 0$:

$$L = \tfrac12\lVert w\rVert^2 - \sum_i \alpha_i\big[y_i(w^Tx_i+b) - 1\big]$$

Setting $\partial L/\partial w = 0$ and $\partial L/\partial b = 0$ gives

$$w = \sum_i\alpha_iy_ix_i, \qquad \sum_i\alpha_iy_i = 0$$

Substituting back:

$$\max_\alpha\ \sum_i\alpha_i - \tfrac12\sum_i\sum_j\alpha_i\alpha_jy_iy_j\,x_i^Tx_j \quad \text{s.t.}\ \alpha_i\ge0,\ \sum_i\alpha_iy_i = 0$$

The KKT condition $\alpha_i[y_if(x_i) - 1] = 0$ says that $\alpha_i > 0$ only for points on the margin. So the solution depends on the support vectors alone. The data appears only through dot products, which is what makes kernels possible.

## 4. Soft margin

Real data overlaps. Allow violations with **slack** $\xi_i \ge 0$:

$$\min\ \tfrac12\lVert w\rVert^2 + C\sum_i\xi_i \quad \text{s.t.}\quad y_if(x_i) \ge 1 - \xi_i,\ \xi_i\ge0$$

| Slack | Where the point is |
|---|---|
| $\xi = 0$ | correct side, outside the street |
| $0 < \xi \le 1$ | inside the street, correct side (on the boundary at 1) |
| $\xi > 1$ | misclassified |

At the optimum $\xi_i = \max(0, 1 - y_if(x_i))$, so the same problem is **hinge loss plus L2 regularisation**. The dual is unchanged except $0 \le \alpha_i \le C$.

| Large $C$ | Small $C$ |
|---|---|
| violations are expensive | violations are tolerated |
| narrow margin, may overfit | wide margin, may underfit |

```mermaid
flowchart TB
  A["Alpha of a training point"] --> B["Zero: outside the margin, no influence"]
  A --> C["Between 0 and C: exactly on the margin"]
  A --> D["Equal to C: on, inside or beyond the margin"]
```

## 5. Worked example

Negative: $(1,1), (0,1)$. Positive: $(3,3), (4,3)$.

**Step 1: find the closest opposite pair.** $(1,1)$ and $(3,3)$. Guess they are the support vectors.

**Step 2: write $w$.** $\sum\alpha_iy_i = 0$ forces both to have the same $\alpha = a$. Then $w = a(3,3) - a(1,1) = (2a, 2a)$.

**Step 3: use the margin equations.**

- $w^T(3,3) + b = 1$ gives $12a + b = 1$.
- $w^T(1,1) + b = -1$ gives $4a + b = -1$.

So $a = 0.25$, $b = -2$, $w = (0.5, 0.5)$.

**Step 4: check the other points.** $(0,1)$: $f = -1.5$, $y f = 1.5 \ge 1$. $(4,3)$: $f = 1.5 \ge 1$. All constraints hold, so the guess is correct.

**Step 5: results.** Boundary $x_1 + x_2 = 4$. Margin $2/\lVert w\rVert = 2/\sqrt{0.5} = 2.828$. A new point $(3,2)$ has $f = 0.5 > 0$, so it is positive (inside the street).

**Slack check.** If a positive point sat at $(2,1)$ with this same line, $f = -0.5$ and $\xi = 1 - (-0.5) = 1.5$: misclassified.

```python
import numpy as np
from sklearn.svm import SVC

X = np.array([[1, 1], [0, 1], [3, 3], [4, 3]])
y = np.array([-1, -1, 1, 1])
m = SVC(kernel="linear", C=1e6).fit(X, y)
w, b = m.coef_[0], m.intercept_[0]
print("w =", np.round(w, 3).tolist(), "b =", round(float(b), 3))
print("support vectors:", m.support_vectors_.tolist())
print("margin =", round(float(2 / np.linalg.norm(w)), 3))
```

Output:

```text
w = [0.5, 0.5] b = -2.0
support vectors: [[1.0, 1.0], [3.0, 3.0]]
margin = 2.828
```

## Lab 4: Review sentiment with a linear SVM

Turn each review into TF-IDF features and fit `LinearSVC`. The reviews here are a tiny **synthetic** set so the script runs offline. For a real task read a labelled review file with pandas.

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import make_pipeline
from sklearn.svm import LinearSVC

train = ["great product works well", "loved it excellent quality",
         "very good value", "excellent and great", "bad product broke fast",
         "terrible quality waste", "very bad value", "awful and broke"]
label = [1, 1, 1, 1, 0, 0, 0, 0]
model = make_pipeline(TfidfVectorizer(), LinearSVC(C=1.0))
model.fit(train, label)
tests = ["great quality", "terrible product broke"]
print(model.predict(tests).tolist())
```

Output:

```text
[1, 0]
```

## Common mistakes

- Using labels 0 and 1 in the formulas; they need $-1$ and $+1$.
- Writing the margin as $1/\lVert w\rVert$ when the full width is $2/\lVert w\rVert$.
- Thinking every training point affects the boundary.
- Not scaling features before fitting.

## Exam notes

**Memorise:** primal, dual, $w = \sum\alpha_iy_ix_i$, margin $2/\lVert w\rVert$, role of $C$.

**Likely questions**

1. **What are support vectors?** Training points with $\alpha_i > 0$.
2. **What happens if a non-support vector is removed?** The solution does not change.
3. **Effect of increasing $C$?** Fewer violations, narrower margin, higher variance.
4. **Why solve the dual?** It uses only dot products and so allows kernels.
