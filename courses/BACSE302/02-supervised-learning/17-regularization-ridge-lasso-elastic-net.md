---
title: "Regularisation: Ridge, LASSO and Elastic Net"
summary: "Penalising large weights, why LASSO gives zeros, closed forms and a house price lab."
---

# Regularisation: Ridge, LASSO and Elastic Net

A flexible model can fit noise by using huge weights. **Regularisation** adds a price on weight size, trading a little bias for a large drop in variance.

## 1. The three penalties

With $SSE = \lVert y - Xw\rVert^2$ and the intercept **not** penalised:

| Method | Objective | Effect |
|---|---|---|
| Ridge (L2) | $SSE + \lambda\sum w_j^2$ | shrinks all weights smoothly |
| LASSO (L1) | $SSE + \lambda\sum\lvert w_j\rvert$ | shrinks and sets some to exactly 0 |
| Elastic Net | $SSE + \lambda_1\sum\lvert w_j\rvert + \lambda_2\sum w_j^2$ | selects features and keeps correlated ones together |

Books and libraries scale these differently (for example dividing SSE by $2n$), so $\lambda$ values are not comparable across them.

## 2. Ridge solution

Setting the gradient to zero gives

$$w = (X^TX + \lambda I)^{-1}X^Ty$$

For $\lambda > 0$ the matrix is always invertible, so ridge handles collinearity and $p > n$.

## 3. Why LASSO gives zeros

As a constrained problem, LASSO restricts $w$ to a diamond $\lvert w_1\rvert + \lvert w_2\rvert \le t$ and ridge to a disc $w_1^2+w_2^2 \le t$. The error contours usually first touch the diamond at a **corner**, where one weight is zero. A disc has no corners.

```plot
y = 1 - abs(x)
y = -(1 - abs(x))
y = sqrt(1 - x*x)
y = -sqrt(1 - x*x)
x: -1, 1
y: -1.2, 1.2
```

The LASSO penalty has a kink at 0 whose slope jumps by $2\lambda$, so a weak feature cannot pull the weight away from zero.

## 4. Worked example: one centred feature

Let $S_{xx} = \sum x^2 = 10$ and $S_{xy} = \sum xy = 16$, so least squares gives $w = 1.6$.

- **Ridge:** minimise $SSE + \lambda w^2$: derivative $-2(16) + 2(10)w + 2\lambda w = 0$, so $w = 16/(10+\lambda)$.
- **LASSO:** minimise $SSE + \lambda\lvert w\rvert$: for $w>0$, $-32 + 20w + \lambda = 0$, so $w = \max(16 - \lambda/2, 0)/10$. This is **soft thresholding**.
- **Elastic Net:** $w = \max(16 - \lambda_1/2, 0)/(10 + \lambda_2)$.

| $\lambda$ | Ridge | LASSO | Elastic Net ($\lambda_1 = \lambda_2 = \lambda$) |
|---|---|---|---|
| 0 | 1.600 | 1.600 | 1.600 |
| 5 | 1.067 | 1.350 | 0.900 |
| 10 | 0.800 | 1.100 | 0.550 |
| 40 | 0.320 | 0.000 | 0.000 |

Ridge never reaches zero; LASSO is exactly zero once $\lambda \ge 32$.

```python
for lam in [0, 5, 10, 40]:
    ridge = 16 / (10 + lam)
    lasso = max(16 - lam / 2, 0) / 10
    enet = max(16 - lam / 2, 0) / (10 + lam)
    print(f"lambda={lam:2d} ridge={ridge:.3f} lasso={lasso:.3f} enet={enet:.3f}")
```

Output:

```text
lambda= 0 ridge=1.600 lasso=1.600 enet=1.600
lambda= 5 ridge=1.067 lasso=1.350 enet=0.900
lambda=10 ridge=0.800 lasso=1.100 enet=0.550
lambda=40 ridge=0.320 lasso=0.000 enet=0.000
```

## 5. Practical points

- **Standardise** features first, or the penalty treats units unfairly.
- Choose $\lambda$ by $k$-fold cross-validation. $\lambda = 0$ is least squares; very large $\lambda$ leaves only the mean.
- With strongly correlated features LASSO tends to keep one and drop the rest, unpredictably. Elastic Net is steadier.
- LASSO has no closed form in general; coordinate descent solves it.
- Bayesian view: ridge is a Gaussian prior on weights, LASSO a Laplace prior.

```mermaid
flowchart TB
  A{"Need feature selection?"} -->|No| B["Ridge"]
  A -->|Yes| C{"Correlated groups of features?"}
  C -->|No| D["LASSO"]
  C -->|Yes| E["Elastic Net"]
```

Other regularisers: early stopping, dropout, data augmentation and tree pruning.

## Lab 8: House prices

The data is **synthetic**: 12 numeric features, only three of which matter, two of them nearly identical, plus a skewed price. For a real CSV, impute missing values, one-hot encode categories and keep the same pipeline.

```python
import numpy as np
from sklearn.linear_model import ElasticNet, Lasso, LinearRegression, Ridge
from sklearn.model_selection import GridSearchCV, KFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(8)
n = 80
X = rng.normal(size=(n, 12))
X[:, 1] = X[:, 0] + rng.normal(0, 0.05, n)
logp = 13 + 0.15 * X[:, 0] + 0.15 * X[:, 1] + 0.2 * X[:, 2] + rng.normal(0, 0.2, n)
price = np.exp(logp)
y = np.log(price)

cv = KFold(5, shuffle=True, random_state=0)
a = [0.001, 0.01, 0.1, 1, 10]
for name, est, grid in [("ols", LinearRegression(), {}),
                        ("ridge", Ridge(), {"ridge__alpha": a}),
                        ("lasso", Lasso(), {"lasso__alpha": a}),
                        ("enet", ElasticNet(), {"elasticnet__alpha": a})]:
    g = GridSearchCV(make_pipeline(StandardScaler(), est), grid, cv=cv,
                     scoring="neg_root_mean_squared_error").fit(X, y)
    w = g.best_estimator_[-1].coef_
    print(f"{name:6s} rmse={-g.best_score_:.3f} zeros={int((w == 0).sum())} "
          f"w[0:3]={np.round(w[:3], 3).tolist()}")
```

Output:

```text
ols    rmse=0.195 zeros=0 w[0:3]=[0.596, -0.268, 0.213]
ridge  rmse=0.194 zeros=0 w[0:3]=[0.196, 0.129, 0.21]
lasso  rmse=0.191 zeros=4 w[0:3]=[0.312, 0.0, 0.202]
enet   rmse=0.192 zeros=2 w[0:3]=[0.227, 0.091, 0.207]
```

Taking the log of the price removes the skew. Compare the coefficients of the two near-duplicate features across methods, and read a coefficient as the change in log price per standard deviation of the feature.

## Common mistakes

- Penalising the intercept.
- Scaling on the full data before cross-validation.
- Saying ridge performs feature selection.
- In scikit-learn, confusing `alpha` (strength) with `C` (inverse strength).

## Exam notes

**Memorise:** the three objectives, ridge closed form, soft thresholding.

**Likely questions**

1. **L1 vs L2?** Sparse solutions against smooth shrinkage.
2. **Effect of $\lambda$ on bias and variance?** Larger $\lambda$: more bias, less variance.
3. **Why does ridge fix multicollinearity?** $X^TX + \lambda I$ is well conditioned.
4. **When use Elastic Net?** Many correlated features, or more features than samples.
