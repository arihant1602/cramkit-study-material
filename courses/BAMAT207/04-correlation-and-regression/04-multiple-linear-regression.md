---
title: "Multiple Linear Regression"
summary: "The matrix form of the linear model, least-squares solution, adjusted R-squared, F and t tests, dummy variables, interactions and a complete two-predictor numerical."
---

# Multiple Linear Regression

## 1. The Model

$$y_i = \beta_0 + \beta_1 x_{i1} + \dots + \beta_k x_{ik} + \varepsilon_i.$$

In matrix form, with $p = k + 1$ parameters:

$$\mathbf{y} = \mathbf{X}\boldsymbol{\beta} + \boldsymbol{\varepsilon}, \qquad \boldsymbol{\varepsilon} \sim N(\mathbf{0}, \sigma^2 \mathbf{I}).$$

| Object | Size | Contents |
| :--- | :--- | :--- |
| $\mathbf{y}$ | $n \times 1$ | Responses |
| $\mathbf{X}$ | $n \times p$ | Column of ones, then the predictors |
| $\boldsymbol{\beta}$ | $p \times 1$ | Unknown coefficients |
| $\boldsymbol{\varepsilon}$ | $n \times 1$ | Errors |

**Assumptions:** linear in the parameters, independent Normal errors with constant variance, and no exact linear dependence among the columns of $\mathbf{X}$.

---

## 2. Least-Squares Solution

Minimise

$$Q(\mathbf{b}) = (\mathbf{y} - \mathbf{X}\mathbf{b})^T(\mathbf{y} - \mathbf{X}\mathbf{b}) = \mathbf{y}^T\mathbf{y} - 2\mathbf{b}^T\mathbf{X}^T\mathbf{y} + \mathbf{b}^T\mathbf{X}^T\mathbf{X}\mathbf{b}.$$

Differentiate with respect to $\mathbf{b}$ and set to zero:

$$-2\mathbf{X}^T\mathbf{y} + 2\mathbf{X}^T\mathbf{X}\mathbf{b} = \mathbf{0}.$$

So the **normal equations** are $\mathbf{X}^T\mathbf{X}\,\hat{\boldsymbol{\beta}} = \mathbf{X}^T\mathbf{y}$, and

$$\hat{\boldsymbol{\beta}} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}.$$

- Fitted values: $\hat{\mathbf{y}} = \mathbf{H}\mathbf{y}$ with **hat matrix** $\mathbf{H} = \mathbf{X}(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T$.

- $\operatorname{Var}(\hat{\boldsymbol{\beta}}) = \sigma^2(\mathbf{X}^T\mathbf{X})^{-1}$, estimated with $s^2 = SSE/(n - k - 1)$.

> [!IMPORTANT]
> **Gauss-Markov theorem:** if errors have mean zero, equal variance and are uncorrelated, the least-squares estimator is BLUE (best linear unbiased estimator). Normality is not needed for this, only for the exact t and F tests.

---

## 3. Interpreting Coefficients

- $\hat\beta_j$ is the change in mean $y$ for a one-unit increase in $x_j$, **holding the other predictors fixed** (ceteris paribus).

- It can differ from the slope in a simple regression on $x_j$ alone, even in sign, when predictors are correlated.

---

## 4. R-squared and Adjusted R-squared

$$R^2 = 1 - \frac{SSE}{SST}, \qquad R^2_{\text{adj}} = 1 - \frac{SSE/(n-k-1)}{SST/(n-1)}.$$

- **Why $R^2$ never falls:** the larger model can always set the new coefficient to zero and reproduce the old fit. Its minimum SSE is therefore no larger.

- **Why $R^2_{\text{adj}}$ can fall:** adding a predictor lowers SSE but also lowers $n - k - 1$. It rises only if $SSE/(n-k-1)$ falls, which happens exactly when the added variable's $\lvert t \rvert > 1$.

---

## 5. Tests

| Test | Hypothesis | Statistic | Reference |
| :--- | :--- | :--- | :--- |
| Overall F | $H_0: \beta_1 = \dots = \beta_k = 0$ | $F = \dfrac{SSR/k}{SSE/(n-k-1)}$ | $F_{k,\, n-k-1}$ |
| Individual t | $H_0: \beta_j = 0$ | $t = \hat\beta_j/(s\sqrt{c_{jj}})$ | $t_{n-k-1}$ |

Here $c_{jj}$ is the matching diagonal element of $(\mathbf{X}^T\mathbf{X})^{-1}$.

- F asks: is the model useful at all?

- t asks: does $x_j$ add something **given the others**?

---

## 6. Complete Worked Numerical

| $x_1$ | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $x_2$ | 2 | 1 | 4 | 3 | 6 | 5 |
| $y$ | 4 | 7 | 12 | 11 | 17 | 18 |

### 6.1 Matrices

$$\mathbf{X}^T\mathbf{X} = \begin{pmatrix} 6 & 21 & 21 \\ 21 & 91 & 88 \\ 21 & 88 & 91 \end{pmatrix}, \qquad \mathbf{X}^T\mathbf{y} = \begin{pmatrix} 69 \\ 291 \\ 288 \end{pmatrix}.$$

$$(\mathbf{X}^T\mathbf{X})^{-1} = \frac{1}{192}\begin{pmatrix} 179 & -21 & -21 \\ -21 & 35 & -29 \\ -21 & -29 & 35 \end{pmatrix}.$$

Multiplying out gives $\hat{\boldsymbol{\beta}} = (1, 2, 1)^T$, so $\hat{y} = 1 + 2x_1 + x_2$.

### 6.2 Shortcut with Centred Sums

$\bar{x}_1 = \bar{x}_2 = 3.5$, $\bar{y} = 11.5$, $S_{11} = S_{22} = 17.5$, $S_{12} = 14.5$, $S_{1y} = 49.5$, $S_{2y} = 46.5$.

$$17.5 b_1 + 14.5 b_2 = 49.5, \qquad 14.5 b_1 + 17.5 b_2 = 46.5.$$

Solving: $b_1 = 2$, $b_2 = 1$, and $b_0 = 11.5 - 2(3.5) - 1(3.5) = 1$.

### 6.3 Sums of Squares

- Fitted: $5, 6, 11, 12, 17, 18$. Residuals: $-1, 1, 1, -1, 0, 0$.

- $SSE = 4$, $SST = 149.5$, $SSR = 2(49.5) + 1(46.5) = 145.5$.

| Source | SS | df | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Regression | 145.5 | 2 | 72.75 | 54.56 |
| Error | 4.0 | 3 | 1.3333 | |
| Total | 149.5 | 5 | | |

- $R^2 = 145.5/149.5 = 0.9732$ and $R^2_{\text{adj}} = 0.9554$.

- $F = 54.56 > F_{0.05;2,3} = 9.55$ ($p = 0.0044$). The model is useful.

### 6.4 Individual t-Tests

| Term | Estimate | SE | t | p |
| :--- | :--- | :--- | :--- | :--- |
| Intercept | 1 | 1.1149 | 0.897 | 0.436 |
| $x_1$ | 2 | 0.4930 | 4.057 | 0.027 |
| $x_2$ | 1 | 0.4930 | 2.028 | 0.136 |

- Critical value $t_{0.025,3} = 3.182$.

- $x_1$ is significant; $x_2$ is not, given $x_1$. The predictors are correlated ($r = 0.829$).

- On its own, $x_2$ has $R^2 = 0.826$. It is informative, but much of that information is shared with $x_1$.

### 6.5 Prediction at $x_1 = 7$, $x_2 = 6$

$\hat{y}_0 = 1 + 14 + 6 = 21$ and $h_0 = \mathbf{x}_0^T(\mathbf{X}^T\mathbf{X})^{-1}\mathbf{x}_0 = 0.8958$.

- 95% CI for mean: $\hat{y}_0 \pm t s\sqrt{h_0} = (17.52, 24.48)$.

- 95% PI: $\hat{y}_0 \pm t s\sqrt{1 + h_0} = (15.94, 26.06)$.

### 6.6 Adding a Junk Predictor

Add $x_3 = (3,1,2,2,1,3)$, which has no real meaning.

| Model | SSE | $R^2$ | $R^2_{\text{adj}}$ |
| :--- | :--- | :--- | :--- |
| $x_1, x_2$ | 4 | 0.9732 | 0.9554 |
| $x_1, x_2, x_3$ | 3 | 0.9799 | 0.9498 |

$R^2$ went up, adjusted $R^2$ went down.

```r
x1 <- c(1, 2, 3, 4, 5, 6)
x2 <- c(2, 1, 4, 3, 6, 5)
y  <- c(4, 7, 12, 11, 17, 18)
fit <- lm(y ~ x1 + x2)
summary(fit)   # coef 1, 2, 1; R^2 0.9732; adj 0.9554; F 54.56
X <- cbind(1, x1, x2)
solve(t(X) %*% X, t(X) %*% y)               # same coefficients
new <- data.frame(x1 = 7, x2 = 6)
predict(fit, new, interval = "confidence")  # 21, 17.52, 24.48
predict(fit, new, interval = "prediction")  # 21, 15.94, 26.06
x3 <- c(3, 1, 2, 2, 1, 3)
summary(lm(y ~ x1 + x2 + x3))$adj.r.squared # 0.9498
```

---

## 7. Categorical (Dummy) Variables

- A factor with $m$ levels needs **$m - 1$** indicator variables when there is an intercept.

- Example for branch with levels CSE (baseline), ECE, MECH:

| Level | $D_{ECE}$ | $D_{MECH}$ |
| :--- | :--- | :--- |
| CSE | 0 | 0 |
| ECE | 1 | 0 |
| MECH | 0 | 1 |

- $\beta_{ECE}$ is the difference in mean response between ECE and CSE at the same values of other predictors.

- **Dummy-variable trap:** using all $m$ indicators plus an intercept makes the columns add up to the intercept column, so $\mathbf{X}^T\mathbf{X}$ is singular.

---

## 8. Interaction and Polynomial Terms

- Interaction: $y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \beta_3 x_1 x_2 + \varepsilon$. The effect of $x_1$ becomes $\beta_1 + \beta_3 x_2$.

- Polynomial: $y = \beta_0 + \beta_1 x + \beta_2 x^2 + \varepsilon$. This is still **linear regression**, since it is linear in the coefficients.

- Keep lower-order terms in the model when a higher-order term is included.

---

## 9. Common Mistakes

- **Dropping every non-significant variable at once.** Removing one changes the others; drop one at a time.

- **Concluding the model is useless because individual t-tests fail.** Correlated predictors can give a significant F with weak t values.

- **Using $n - k$ as error df.** It is $n - k - 1$.

- **Comparing models with different responses (such as $y$ and $\log y$) by $R^2$.**

---

## 10. Exam Notes

### Checklist

- [ ] Derive $\hat{\boldsymbol{\beta}} = (\mathbf{X}^T\mathbf{X})^{-1}\mathbf{X}^T\mathbf{y}$.
- [ ] ANOVA df: $k$, $n-k-1$, $n-1$.
- [ ] Adjusted $R^2$ formula.
- [ ] $m - 1$ dummies for $m$ levels.

### Likely Questions and Short Answers

- **Q: $n = 25$, $k = 4$, $R^2 = 0.70$. Find $R^2_{\text{adj}}$ and F.**

  - **A:** $R^2_{\text{adj}} = 1 - 0.30 \times 24/20 = 0.64$; $F = (0.70/4)/(0.30/20) = 11.67$.

- **Q: Can $R^2_{\text{adj}}$ be negative?**

  - **A:** Yes, when the predictors explain less than expected by chance.

- **Q: Why can't $\mathbf{X}$ have two identical columns?**

  - **A:** $\mathbf{X}^T\mathbf{X}$ would not be invertible.
