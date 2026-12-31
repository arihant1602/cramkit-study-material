---
title: "Support Vector Regression"
summary: "The epsilon-insensitive tube, the SVR optimisation problem and a salary prediction lab."
---

# Support Vector Regression

**Support vector regression (SVR)** is the SVM idea applied to numbers. Fit a function and allow a tube of half-width $\varepsilon$ around it. Errors inside the tube cost nothing.

## 1. Loss and objective

The **epsilon-insensitive loss** is

$$L_\varepsilon(y, f(x)) = \max(0, \lvert y - f(x)\rvert - \varepsilon)$$

The primal problem is

$$\min_{w,b,\xi,\xi^*}\ \tfrac12\lVert w\rVert^2 + C\sum_i(\xi_i+\xi_i^*)$$

subject to $y_i - f(x_i) \le \varepsilon + \xi_i$, $f(x_i) - y_i \le \varepsilon + \xi_i^*$, and $\xi_i, \xi_i^* \ge 0$. Here $\xi$ is the excess above the tube and $\xi^*$ the excess below.

The solution is $f(x) = \sum_i(\alpha_i - \alpha_i^*)K(x_i,x) + b$. Points strictly inside the tube have zero coefficients, so only points on or outside it are support vectors.

```plot
y = max(0, abs(x) - 1)
y = x*x/2
x: -3, 3
y: 0, 4
```

The flat bottom is the epsilon-insensitive loss with $\varepsilon = 1$; the curve is half squared error.

| Parameter | Larger value means |
|---|---|
| $C$ | errors outside the tube cost more, tighter fit |
| $\varepsilon$ | wider tube, fewer support vectors, smoother model |
| $\gamma$ (RBF) | more local, more wiggly |

## 2. Worked example

Model $f(x) = 2x + 1$, $\varepsilon = 0.5$.

| $x$ | $y$ | $f(x)$ | $\lvert y - f\rvert$ | Loss | Status |
|---|---|---|---|---|---|
| 1 | 3.2 | 3 | 0.2 | 0 | inside tube |
| 2 | 5.5 | 5 | 0.5 | 0 | on the edge |
| 3 | 8.4 | 7 | 1.4 | 0.9 | outside, above |
| 4 | 8.0 | 9 | 1.0 | 0.5 | outside, below |

With $C = 1$ and $w = 2$: objective $= \tfrac12(4) + (0.9 + 0.5) = 3.4$.

```mermaid
flowchart TB
  A["Point"] --> B{"Error at most epsilon?"}
  B -->|Yes| C["No loss"]
  B -->|No| D["Linear loss and a support vector"]
```

## 3. Evaluation measures

$$MSE = \frac1n\sum(y_i-\hat y_i)^2, \quad RMSE = \sqrt{MSE}, \quad R^2 = 1 - \frac{\sum(y_i-\hat y_i)^2}{\sum(y_i-\bar y)^2}$$

For the table above, $\bar y = 6.275$, $SSE = 0.04+0.25+1.96+1 = 3.25$, $SST = 17.5475$, so $MSE = 0.8125$, $RMSE = 0.901$, $R^2 = 0.815$.

## Lab 5: Salary from experience

The data is **synthetic** (salary in lakh rupees). Both the input and the target are scaled, because $\varepsilon$ and $C$ are measured in units of the target.

```python
import numpy as np
from sklearn.compose import TransformedTargetRegressor
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVR

rng = np.random.default_rng(5)
x = rng.uniform(0, 20, 200).reshape(-1, 1)
y = 4 + 1.8 * x[:, 0] - 0.03 * x[:, 0] ** 2 + rng.normal(0, 1.5, 200)
xtr, xte, ytr, yte = train_test_split(x, y, random_state=0)

pipe = Pipeline([("sc", StandardScaler()), ("svr", SVR())])
model = TransformedTargetRegressor(pipe, transformer=StandardScaler())
gs = GridSearchCV(model, {"regressor__svr__C": [0.1, 1, 10],
                          "regressor__svr__epsilon": [0.05, 0.1, 0.3],
                          "regressor__svr__kernel": ["linear", "rbf"]},
                  cv=5, scoring="neg_mean_squared_error").fit(xtr, ytr)
p = gs.predict(xte)
mse = mean_squared_error(yte, p)
print(gs.best_params_)
print(f"MSE={mse:.3f} RMSE={mse ** 0.5:.3f} R2={r2_score(yte, p):.3f}")
```

Output:

```text
{'regressor__svr__C': 10, 'regressor__svr__epsilon': 0.1, 'regressor__svr__kernel': 'rbf'}
MSE=1.859 RMSE=1.363 R2=0.965
```

The noise standard deviation is 1.5, so an RMSE near that value is about the best possible.

## Common mistakes

- Penalising errors inside the tube.
- Choosing $\varepsilon$ without regard to the scale of $y$.
- Counting only points outside the tube as support vectors; points on its edge can be too.
- Comparing RMSE values across targets with different units.

## Exam notes

**Memorise:** epsilon-insensitive loss, primal, effects of $C$ and $\varepsilon$.

**Likely questions**

1. **How is SVR different from least squares?** It ignores small errors and grows linearly, not quadratically, for large ones.
2. **Effect of a very large $\varepsilon$?** All points fit in the tube and the model becomes flat.
3. **Which points define the model?** Those on or outside the tube.
4. **Can $R^2$ be negative?** Yes, on unseen data when the model is worse than the mean.
