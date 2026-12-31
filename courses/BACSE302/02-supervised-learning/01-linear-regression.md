---
title: "Linear Regression"
summary: "Simple linear regression by least squares, its assumptions, goodness of fit, and a wind speed forecasting lab."
---

# Linear Regression

**Regression** predicts a number. **Simple linear regression** predicts it from one input with a straight line.

## 1. Model

$$y = \beta_0 + \beta_1 x + \epsilon$$

$\beta_0$ is the intercept, $\beta_1$ the slope (change in mean $y$ per unit of $x$), and $\epsilon$ random noise with mean 0. From data we get estimates $b_0, b_1$ and predictions $\hat y = b_0 + b_1 x$. The **residual** of point $i$ is $e_i = y_i - \hat y_i$.

## 2. Least squares derivation

Minimise $SSE = \sum (y_i - b_0 - b_1x_i)^2$.

1. $\partial SSE/\partial b_0 = -2\sum(y_i - b_0 - b_1x_i) = 0$ gives $b_0 = \bar y - b_1\bar x$.
2. Substitute: the errors become $(y_i - \bar y) - b_1(x_i - \bar x)$.
3. $\partial SSE/\partial b_1 = 0$ gives

$$b_1 = \frac{S_{xy}}{S_{xx}} = \frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum (x_i-\bar x)^2}$$

The line always passes through $(\bar x, \bar y)$, and with an intercept the residuals sum to zero. If the noise is Gaussian with constant variance, least squares is also the **maximum likelihood** estimate.

## 3. Goodness of fit

| Measure | Formula | Note |
|---|---|---|
| SST | $\sum(y_i-\bar y)^2$ | total variation |
| SSE | $\sum e_i^2$ | unexplained variation |
| $R^2$ | $1 - SSE/SST$ | fraction explained; can be negative on test data |
| MSE | $SSE/n$ | squared units |
| RMSE | $\sqrt{MSE}$ | units of $y$ |
| MAE | $\frac1n\sum\lvert e_i\rvert$ | less affected by outliers |
| Residual variance $s^2$ | $SSE/(n-2)$ | two parameters were estimated |

## 4. Worked example

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $y$ | 3 | 4 | 6 | 8 | 9 |

$\bar x = 3$, $\bar y = 6$.

| $x-\bar x$ | $y - \bar y$ | product | $(x-\bar x)^2$ | $\hat y$ | $e$ | $e^2$ |
|---|---|---|---|---|---|---|
| −2 | −3 | 6 | 4 | 2.8 | 0.2 | 0.04 |
| −1 | −2 | 2 | 1 | 4.4 | −0.4 | 0.16 |
| 0 | 0 | 0 | 0 | 6.0 | 0.0 | 0.00 |
| 1 | 2 | 2 | 1 | 7.6 | 0.4 | 0.16 |
| 2 | 3 | 6 | 4 | 9.2 | −0.2 | 0.04 |

- $S_{xy} = 16$, $S_{xx} = 10$, so $b_1 = 1.6$ and $b_0 = 6 - 1.6(3) = 1.2$.
- Line: $\hat y = 1.2 + 1.6x$.
- $SSE = 0.4$, $SST = 9+4+0+4+9 = 26$, $R^2 = 1 - 0.4/26 = 0.9846$.
- MSE $= 0.08$, RMSE $= 0.283$, MAE $= 1.2/5 = 0.24$.
- Prediction at $x = 6$: $1.2 + 9.6 = 10.8$ (this is **extrapolation**, outside the data range).

![Data points, the least squares line and the vertical residuals](regression-residuals.svg)

```python
import numpy as np
from sklearn.linear_model import LinearRegression

X = np.arange(1, 6).reshape(-1, 1)
y = np.array([3, 4, 6, 8, 9])
m = LinearRegression().fit(X, y)
print(f"b0={m.intercept_:.2f} b1={m.coef_[0]:.2f} R2={m.score(X, y):.4f}")
print(f"prediction at 6: {m.predict([[6]])[0]:.2f}")
```

Output:

```text
b0=1.20 b1=1.60 R2=0.9846
prediction at 6: 10.80
```

## 5. Assumptions

| Assumption | How to check | If violated |
|---|---|---|
| Linearity of the mean | residual vs fitted plot shows no curve | add transforms or polynomial terms |
| Independent errors | residuals over time show no pattern | time series methods, lag features |
| Constant variance | no funnel shape | log-transform $y$, weighted least squares |
| Roughly normal errors | Q-Q plot | matters for small-sample intervals only |

## Lab 1: Wind speed forecasting

**Task:** forecast wind speed one hour ahead for a meteorological office. The script below generates **synthetic** hourly data (a daily cycle plus correlated gusts) so that it runs offline. To use a real CSV, replace the generator with `pd.read_csv("wind.csv", parse_dates=["time"])`, sort by time, and take the wind speed column as `s`.

Two rules for time series: features may use **only the past** (lags), and the split is **chronological**, never shuffled.

```python
import numpy as np, pandas as pd
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score

rng = np.random.default_rng(1)
n = 2000
noise = np.zeros(n)
for t in range(1, n):
    noise[t] = 0.8 * noise[t - 1] + rng.normal(0, 0.7)
hour = np.arange(n) % 24
s = pd.Series(np.maximum(0, 6 + 2 * np.sin(2 * np.pi * hour / 24) + noise))

df = pd.DataFrame({"y": s, "lag1": s.shift(1), "lag2": s.shift(2),
                   "lag24": s.shift(24),
                   "mean6": s.shift(1).rolling(6).mean(),
                   "sin": np.sin(2 * np.pi * hour / 24),
                   "cos": np.cos(2 * np.pi * hour / 24)}).dropna()
cut = int(0.8 * len(df))
tr, te = df.iloc[:cut], df.iloc[cut:]
Xtr, Xte = tr.drop(columns="y"), te.drop(columns="y")

def report(name, p):
    print(f"{name:12s} MAE={mean_absolute_error(te.y, p):.3f} "
          f"RMSE={root_mean_squared_error(te.y, p):.3f} R2={r2_score(te.y, p):.3f}")

report("persistence", Xte.lag1)
report("linear", LinearRegression().fit(Xtr, tr.y).predict(Xte))
rf = RandomForestRegressor(n_estimators=100, min_samples_leaf=5,
                           random_state=0, n_jobs=4)
report("forest", rf.fit(Xtr, tr.y).predict(Xte))
```

Output:

```text
persistence  MAE=0.666 RMSE=0.830 R2=0.807
linear       MAE=0.559 RMSE=0.699 R2=0.863
forest       MAE=0.584 RMSE=0.729 R2=0.851
```

**Reading the result.** **Persistence** ("next hour equals this hour") is the baseline any forecast must beat. The linear model does, because the data really is close to linear in its lags; the more flexible forest gains nothing over it. For severe-wind warnings also check errors on the windiest hours, since an average score hides them.

## Common mistakes

- Swapping $x$ and $y$: regressing $x$ on $y$ gives a different line.
- Reading a slope as cause and effect.
- Judging fit by $R^2$ alone; always plot residuals.
- Shuffling a time series before splitting, which leaks the future.

## Exam notes

**Memorise:** $b_1 = S_{xy}/S_{xx}$, $b_0 = \bar y - b_1\bar x$, $R^2 = 1 - SSE/SST$.

**Likely questions**

1. **Why square the errors?** It is differentiable, penalises large errors, and matches Gaussian maximum likelihood.
2. **What does $R^2 = 0$ mean?** No better than predicting the mean.
3. **Effect of one far outlier at an extreme $x$?** It can swing the line strongly (high leverage).
4. **Why a chronological split for forecasting?** At prediction time the future is not available.
