---
title: "Linear and Multiple Linear Regression"
summary: "Least squares for one and many inputs, derivation of the normal equation, goodness of fit, assumptions and a house price example."
---

# Linear and Multiple Linear Regression

**Regression** predicts a number. **Linear** regression assumes the output is a weighted sum of the inputs plus noise.

$$\text{simple: } \hat y = b_0 + b_1 x \qquad \text{multiple: } \hat y = b_0 + b_1x_1 + \dots + b_px_p$$

---

## 1. Least Squares for One Input

Minimise the sum of squared errors $SSE = \sum (y_i - b_0 - b_1x_i)^2$.

1. $\partial SSE / \partial b_0 = -2\sum (y_i - b_0 - b_1x_i) = 0$ gives $b_0 = \bar y - b_1 \bar x$.
2. $\partial SSE / \partial b_1 = -2\sum x_i(y_i - b_0 - b_1x_i) = 0$.
3. Substituting $b_0$:

$$b_1 = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2} = \frac{S_{xy}}{S_{xx}}$$

The fitted line always passes through $(\bar x, \bar y)$.

---

## 2. Worked Example 1

| $x$ | $y$ | $x - \bar x$ | $y - \bar y$ | product | $(x-\bar x)^2$ |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 1 | 2 | -2 | -2 | 4 | 4 |
| 2 | 4 | -1 | 0 | 0 | 1 |
| 3 | 5 | 0 | 1 | 0 | 0 |
| 4 | 4 | 1 | 0 | 0 | 1 |
| 5 | 5 | 2 | 1 | 2 | 4 |

- $\bar x = 3$, $\bar y = 4$, $S_{xy} = 6$, $S_{xx} = 10$.
- $b_1 = 0.6$, $b_0 = 4 - 0.6 \times 3 = 2.2$.

```python
import numpy as np
x = np.array([1, 2, 3, 4, 5.0]); y = np.array([2, 4, 5, 4, 5.0])
dx, dy = x - x.mean(), y - y.mean()
print("mean x", x.mean(), "mean y", y.mean())
print("Sxy =", round(float(dx @ dy), 4), " Sxx =", float(dx @ dx))
b1 = (dx @ dy) / (dx @ dx); b0 = y.mean() - b1 * x.mean()
pred = b0 + b1 * x
sse, sst = np.sum((y - pred) ** 2), np.sum(dy ** 2)
print(f"b1={b1:.4f} b0={b0:.4f}")
print("predictions", np.round(pred, 2).tolist(), "residuals", np.round(y - pred, 2).tolist())
print(f"SSE={sse:.4f} SST={sst:.4f} R2={1 - sse / sst:.4f}  prediction at x=6: {b0 + 6 * b1:.4f}")
```

Output:

```text
mean x 3.0 mean y 4.0
Sxy = 6.0  Sxx = 10.0
b1=0.6000 b0=2.2000
predictions [2.8, 3.4, 4.0, 4.6, 5.2] residuals [-0.8, 0.6, 1.0, -0.6, -0.2]
SSE=2.4000 SST=6.0000 R2=0.6000  prediction at x=6: 5.8000
```

$R^2 = 0.6$: the line explains 60% of the variation in $y$.

```plot
y = 2.2 + 0.6*x
x: 0, 6
y: 0, 7
```

---

## 3. Multiple Regression and the Normal Equation

Stack the data as $X$ (first column all ones) and $y$. Loss $\lVert y - X\beta \rVert^2$.

$$\nabla_\beta = -2X^T(y - X\beta) = 0 \;\Rightarrow\; X^TX\beta = X^Ty \;\Rightarrow\; \beta = (X^TX)^{-1}X^Ty$$

- If $X^TX$ is singular or nearly so (**multicollinearity**, or more features than rows), use a pseudo-inverse or ridge: $\beta = (X^TX + \lambda I)^{-1}X^Ty$. In practice the intercept is not penalised.

| | Normal equation | Gradient descent |
| :--- | :--- | :--- |
| Learning rate | None | Needed |
| Cost in features $p$ | About $p^3$ to solve | Cheap per step |
| Very large data | Memory heavy | Works in batches |

## 4. Worked Example 2: Two Features and House Prices

Data: $(x_1, x_2, y)$ = (1,2,9), (2,1,10), (3,4,19), (4,3,20). The solution is $\hat y = 2 + 3x_1 + 2x_2$, which fits exactly. Then a larger synthetic house price set with an 80/20 split.

```python
import numpy as np
from sklearn.linear_model import LinearRegression

# small example solved by the normal equation: y vs x1, x2
X = np.array([[1, 1, 2], [1, 2, 1], [1, 3, 4], [1, 4, 3]], float)   # first column = 1
y = np.array([9, 10, 19, 20], float)
XtX, Xty = X.T @ X, X.T @ y
print("X'X =", XtX.astype(int).tolist())
print("X'y =", Xty.astype(int).tolist())
print("beta =", np.round(np.linalg.solve(XtX, Xty), 4).tolist())

# house prices (synthetic): size (100 sq ft), bedrooms, location score
rng = np.random.default_rng(1)
n = 100
size = rng.uniform(5, 30, n); bed = rng.integers(1, 5, n); loc = rng.uniform(1, 10, n)
price = 10 + 3.0 * size + 5.0 * bed + 4.0 * loc + rng.normal(0, 5, n)   # price in lakhs
H = np.column_stack([size, bed, loc])
m = LinearRegression().fit(H[:80], price[:80])
pred = m.predict(H[80:])
print(f"intercept={m.intercept_:.2f} coefficients={np.round(m.coef_, 2).tolist()}")
print(f"test RMSE={np.sqrt(np.mean((pred - price[80:])**2)):.2f}  test R2={m.score(H[80:], price[80:]):.3f}")
print(f"house (1500 sq ft, 3 bed, score 7): {m.predict([[15, 3, 7]])[0]:.1f} lakhs")
```

Output:

```text
X'X = [[4, 10, 10], [10, 30, 28], [10, 28, 30]]
X'y = [58, 166, 164]
beta = [2.0, 3.0, 2.0]
intercept=9.90 coefficients=[2.96, 4.7, 4.16]
test RMSE=4.60  test R2=0.959
house (1500 sq ft, 3 bed, score 7): 97.5 lakhs
```

- **Reading a coefficient:** holding the others fixed, 100 extra sq ft adds about 2.96 lakhs.
- A scatter plot of predicted against actual prices should lie along the diagonal.

---

## 5. Assumptions

| Assumption | Check |
| :--- | :--- |
| Linear relation | Residuals against fitted values show no curve |
| Independent errors | Think about how data was collected |
| Constant error variance | Residual spread does not fan out |
| Normal errors (for intervals) | Q-Q plot |
| Features not strongly collinear | Variance inflation factor |

## 6. Extensions

- **Polynomial regression:** add $x^2, x^3$ as features. Still linear in the coefficients.
- **Adjusted $R^2$:** penalises extra features.

$$R^2_{adj} = 1 - (1 - R^2)\frac{n-1}{n-p-1}$$

For $R^2 = 0.6$, $n = 5$, $p = 1$: $1 - 0.4 \times 4/3 = 0.467$.

## 7. Common Mistakes

- Extrapolating far outside the data range.
- Reading a coefficient as cause.
- Comparing coefficient sizes of unscaled features.
- Forgetting the column of ones.

## Exam notes

**Memorise** $b_1 = S_{xy}/S_{xx}$, $b_0 = \bar y - b_1\bar x$, normal equation, $R^2$.

**Likely questions**

1. **Fit a line to five points.** Make the table of Example 1.
2. **Why squared errors?** Differentiable, closed form, maximum likelihood under Gaussian noise.
3. **What does $R^2 = 0.6$ mean?** 60% of variance explained.
4. **What is multicollinearity?** Features nearly linear in each other, making coefficients unstable.
