---
title: "Multiple Linear Regression"
summary: "Regression with several features in matrix form, the normal equation, multicollinearity and a ticket sales time series lab."
---

# Multiple Linear Regression

With several inputs the line becomes a **hyperplane**:

$$\hat y = w_0 + w_1x_1 + \dots + w_px_p$$

## 1. Matrix form and the normal equation

Put the data in $X$ ($n \times (p+1)$, first column all ones), targets in $y$, weights in $w$. Minimise

$$J(w) = \lVert y - Xw\rVert^2 = y^Ty - 2w^TX^Ty + w^TX^TXw$$

The gradient is $\nabla J = -2X^Ty + 2X^TXw$. Setting it to zero gives the **normal equation**

$$X^TXw = X^Ty, \qquad w = (X^TX)^{-1}X^Ty$$

The inverse exists only if the columns of $X$ are linearly independent. The Hessian $2X^TX$ is positive semi-definite, so $J$ is convex. Geometrically $\hat y = Xw$ is the projection of $y$ onto the column space, so residuals are orthogonal to every feature: $X^T(y - \hat y) = 0$.

Software uses QR or SVD rather than forming the inverse, because it is numerically safer.

```mermaid
flowchart TB
  A["Data X, y"] --> B{"Very many features or rows?"}
  B -->|No| C["Solve directly with QR or SVD"]
  B -->|Yes| D["Use gradient descent or SGD"]
```

| | Normal equation | Gradient descent |
|---|---|---|
| Cost | about $O(np^2 + p^3)$ | $O(np)$ per pass |
| Learning rate | none | must be chosen |
| Feature scaling | not needed | strongly helps |

## 2. Worked example

| $x_1$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $x_2$ | 2 | 1 | 4 | 3 |
| $y$ | 10 | 7 | 18 | 19 |

For hand calculation, **centre** the data: then the intercept drops out and only a $2\times2$ system remains. $\bar x_1 = 2.5$, $\bar x_2 = 2.5$, $\bar y = 13.5$.

| $x_1 - \bar x_1$ | $x_2-\bar x_2$ | $y - \bar y$ |
|---|---|---|
| −1.5 | −0.5 | −3.5 |
| −0.5 | −1.5 | −6.5 |
| 0.5 | 1.5 | 4.5 |
| 1.5 | 0.5 | 5.5 |

- $S_{11} = 2.25+0.25+0.25+2.25 = 5$, and $S_{22} = 5$.
- $S_{12} = 0.75+0.75+0.75+0.75 = 3$.
- $S_{1y} = 5.25 + 3.25 + 2.25 + 8.25 = 19$.
- $S_{2y} = 1.75 + 9.75 + 6.75 + 2.75 = 21$.

Solve $\begin{bmatrix}5 & 3\\3 & 5\end{bmatrix}\begin{bmatrix}w_1\\w_2\end{bmatrix} = \begin{bmatrix}19\\21\end{bmatrix}$. Determinant $= 25 - 9 = 16$.

$$w_1 = \frac{5(19) - 3(21)}{16} = 2, \qquad w_2 = \frac{5(21) - 3(19)}{16} = 3$$

$$w_0 = 13.5 - 2(2.5) - 3(2.5) = 1$$

So $\hat y = 1 + 2x_1 + 3x_2$. Predictions $9, 8, 19, 18$; residuals $1, -1, -1, 1$; $SSE = 4$.

$SST = 12.25 + 42.25 + 20.25 + 30.25 = 105$, $R^2 = 1 - 4/105 = 0.9619$.

**Adjusted $R^2$** penalises extra features ($n = 4$, $p = 2$):

$$\bar R^2 = 1 - (1-R^2)\frac{n-1}{n-p-1} = 1 - \frac{4}{105}\cdot\frac{3}{1} = 0.8857$$

```python
import numpy as np

X = np.array([[1, 1, 2], [1, 2, 1], [1, 3, 4], [1, 4, 3]], float)
y = np.array([10, 7, 18, 19], float)
w = np.linalg.solve(X.T @ X, X.T @ y)
r = y - X @ w
r2 = 1 - r @ r / np.sum((y - y.mean()) ** 2)
print("w =", np.round(w, 4).tolist())
print(f"R2={r2:.4f} adjusted={1 - (1 - r2) * 3 / 1:.4f}")
```

Output:

```text
w = [1.0, 2.0, 3.0]
R2=0.9619 adjusted=0.8857
```

## 3. Multicollinearity and feature types

When features are strongly correlated, $X^TX$ is nearly singular: coefficients become large, unstable and hard to interpret, although predictions may stay fine. The **variance inflation factor** of feature $j$ is $VIF_j = 1/(1 - R_j^2)$, where $R_j^2$ comes from regressing $x_j$ on the other features. Here the correlation of $x_1$ and $x_2$ is $3/5 = 0.6$, so $VIF = 1/(1-0.36) = 1.5625$. Values above 5 to 10 are a usual warning.

Remedies: drop or combine features, use PCA, or use ridge regression.

- **Categorical** feature with $k$ values: $k-1$ dummy columns when there is an intercept (all $k$ would be collinear, the "dummy trap").
- **Polynomial regression** ($x, x^2, x^3$) is still linear regression, because it is linear in $w$.
- $R^2$ on training data never decreases when a feature is added. Use adjusted $R^2$ or cross-validation.

## Lab 10: Airline ticket demand forecasting

**Task:** predict monthly ticket sales. The data here is **synthetic** (trend, yearly season and noise). For a real series, read a CSV with a month column and a passengers column, sort by month, and use that column as `y`.

The model is a multiple regression on a time index, month indicators and last year's value. `TimeSeriesSplit` always trains on the past and tests on the block that follows.

```python
import numpy as np, pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import TimeSeriesSplit

rng = np.random.default_rng(10)
t = np.arange(144)
sales = 200 + 2.5 * t + 40 * np.sin(2 * np.pi * t / 12) + rng.normal(0, 10, 144)
df = pd.DataFrame({"y": sales, "t": t, "lag12": pd.Series(sales).shift(12)})
for m in range(1, 12):
    df[f"m{m}"] = (t % 12 == m).astype(int)
df = df.dropna().reset_index(drop=True)
X, y = df.drop(columns="y"), df.y

scores = {"seasonal naive": [], "linear": [], "forest": []}
for tr, te in TimeSeriesSplit(n_splits=4, test_size=12).split(X):
    scores["seasonal naive"].append(
        mean_absolute_error(y.iloc[te], X.lag12.iloc[te]))
    for name, model in [("linear", LinearRegression()),
                        ("forest", RandomForestRegressor(random_state=0))]:
        p = model.fit(X.iloc[tr], y.iloc[tr]).predict(X.iloc[te])
        scores[name].append(mean_absolute_error(y.iloc[te], p))
for name, s in scores.items():
    print(f"{name:14s} MAE over 4 folds = {np.mean(s):.2f}")
```

Output:

```text
seasonal naive MAE over 4 folds = 29.33
linear         MAE over 4 folds = 9.08
forest         MAE over 4 folds = 20.04
```

**Reading the result.** The seasonal naive forecast lags behind the trend. The linear model captures trend and season. The forest does worse because **trees cannot extrapolate** beyond the target range seen in training; difference the series first if you want to use trees. For pricing, the forecast is an input to a separate revenue decision.

## Common mistakes

- Comparing raw coefficients of features in different units as "importance".
- Including all $k$ dummies together with an intercept.
- Using information from the month being predicted as a feature.
- Reading "holding other features fixed" literally when features move together.

## Exam notes

**Memorise:** $w = (X^TX)^{-1}X^Ty$, adjusted $R^2$, VIF.

**Likely questions**

1. **Derive the normal equation.** Set the gradient of $\lVert y - Xw\rVert^2$ to zero.
2. **When does it fail?** When $X^TX$ is singular: collinear features or $p+1 > n$.
3. **What does $w_j$ mean?** Change in mean prediction per unit of $x_j$ with the others fixed.
4. **Is $y = w_0 + w_1x^2$ linear regression?** Yes, it is linear in the parameters.
