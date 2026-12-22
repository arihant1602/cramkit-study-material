---
title: "Model Diagnostics and Validation"
summary: "Residual analysis, checking regression assumptions, multicollinearity, influential points and Cook's distance, cross-validation, error metrics and information criteria."
---

# Model Diagnostics and Validation

## 1. Why Check

- Least squares always returns a line, even when a line is the wrong model.

- Coefficients, p-values and intervals are only trustworthy if the assumptions roughly hold.

- **Residuals** are our view of the unobserved errors.

---

## 2. Types of Residual

| Type | Formula | Use |
| :--- | :--- | :--- |
| Raw | $e_i = y_i - \hat{y}_i$ | Basic pattern checks |
| Standardised (internally studentised) | $r_i = \dfrac{e_i}{s\sqrt{1 - h_{ii}}}$ | Comparable scale |
| Externally studentised | $t_i = r_i\sqrt{\dfrac{n - p - 1}{n - p - r_i^2}}$ | Outlier test, $s$ computed without point $i$ |

Here $p = k + 1$ and $\operatorname{Var}(e_i) = \sigma^2(1 - h_{ii})$.

---

## 3. The Four Diagnostic Plots

| Plot | Healthy | Warning sign | Possible fix |
| :--- | :--- | :--- | :--- |
| Residuals vs Fitted | Flat random band | Curve | Add $x^2$, transform $x$ |
| Normal Q-Q | Points on the line | S-shape or bent tails | Transform $y$, robust methods |
| Scale-Location ($\sqrt{\lvert r_i\rvert}$ vs fitted) | Flat trend | Rising trend | Log or Box-Cox, weighted least squares |
| Residuals vs Leverage | No point beyond Cook contours | Point in a corner | Verify data, refit without it, report both |

---

## 4. Checking Each Assumption

### 4.1 Linearity

- Look at residuals against fitted values and against each predictor.

### 4.2 Constant Variance

- **Heteroscedasticity** often appears as a funnel: spread grows with the fitted value.

- **Breusch-Pagan idea:** regress $e_i^2$ on the predictors. If they explain the squared residuals, the variance is not constant. The studentised form uses $LM = nR^2_{aux} \sim \chi^2_k$.

- Fixes: $\log y$, $\sqrt{y}$ for counts, Box-Cox, weighted least squares, or robust standard errors.

- Box-Cox: $y^{(\lambda)} = (y^\lambda - 1)/\lambda$ for $\lambda \ne 0$, and $\ln y$ for $\lambda = 0$ (needs $y > 0$).

### 4.3 Normality

- Use the Q-Q plot first.

- **Shapiro-Wilk:** $H_0$ is that the data are Normal; $W$ near 1 supports it. A small p-value rejects normality.

### 4.4 Independence: Durbin-Watson

For residuals in time order,

$$d = \frac{\sum_{t=2}^{n}(e_t - e_{t-1})^2}{\sum_{t=1}^{n} e_t^2} \approx 2(1 - \hat\rho), \qquad 0 \le d \le 4.$$

| $d$ | Indication |
| :--- | :--- |
| Near 2 | No first-order autocorrelation |
| Well below 2 | Positive autocorrelation |
| Well above 2 | Negative autocorrelation |

The exact decision uses the tabulated bounds $d_L$ and $d_U$.

**Example:** residuals $2, 3, 1, 2, -1, -2, -3, -2, 1, -1$.

- $\sum (\Delta e)^2 = 31$ and $\sum e^2 = 38$, so $d = 31/38 = 0.816$.

- $\hat\rho = \sum e_t e_{t-1}/\sum e^2 = 20/38 = 0.526$, and $2(1 - \hat\rho) = 0.947$.

- Well below 2: suspect positive autocorrelation. The approximation is rough because $n$ is small.

---

## 5. Multicollinearity

- Predictors that are nearly linear combinations of one another inflate standard errors and make coefficients unstable.

$$VIF_j = \frac{1}{1 - R_j^2},$$

where $R_j^2$ comes from regressing $x_j$ on the other predictors.

| VIF | $R_j^2$ | Reading |
| :--- | :--- | :--- |
| 1 | 0 | No collinearity |
| 5 | 0.80 | Worth attention |
| 10 | 0.90 | Serious |

These thresholds are rules of thumb. The standard error of $\hat\beta_j$ is inflated by $\sqrt{VIF_j}$.

### Worked VIF Example

For the three variables of Topic 2, used here as three predictors:

| Predictor | $R_j^2$ | VIF |
| :--- | :--- | :--- |
| $X_1$ | 0.9045 | 10.47 |
| $X_2$ | 0.9423 | 17.35 |
| $X_3$ | 0.8791 | 8.27 |

$X_2$ overlaps most with the others. Remedies: drop or combine variables, collect more varied data, or use ridge regression.

**Two predictors:** $VIF = 1/(1 - r_{12}^2)$. With $r_{12} = 0.829$ (Topic 4) both VIFs are $3.19$.

---

## 6. Outliers, Leverage and Influence

| Term | Meaning | Measure |
| :--- | :--- | :--- |
| Outlier | Unusual $y$ for its $x$ | $\lvert t_i \rvert > 2$ or $3$ |
| High leverage | Unusual $x$ | $h_{ii} > 2p/n$ |
| Influential | Removing it changes the fit a lot | Cook's $D_i$ |

In simple regression

$$h_{ii} = \frac1n + \frac{(x_i - \bar{x})^2}{S_{xx}}, \qquad \sum h_{ii} = p.$$

Cook's distance:

$$D_i = \frac{r_i^2}{p} \cdot \frac{h_{ii}}{1 - h_{ii}}.$$

Flag $D_i > 1$ (or compare with $4/n$ as a looser screen).

### Worked Example

Data: $x = 1, 2, 3, 4, 5, 10$ and $y = 2.1, 3.9, 6.2, 7.8, 10.1, 14.0$.

Fit: $\hat{y} = 1.903 + 1.307x$, $SSE = 5.911$, $s^2 = 1.478$, $\bar{x} = 4.167$, $S_{xx} = 50.83$.

| $x$ | $e$ | $h_{ii}$ | $r_i$ | $D_i$ |
| :--- | :--- | :--- | :--- | :--- |
| 1 | -1.110 | 0.364 | -1.145 | 0.375 |
| 2 | -0.618 | 0.259 | -0.590 | 0.061 |
| 3 | 0.375 | 0.193 | 0.344 | 0.014 |
| 4 | 0.668 | 0.167 | 0.602 | 0.036 |
| 5 | 1.661 | 0.180 | 1.509 | 0.250 |
| 10 | -0.975 | 0.836 | -1.982 | 10.015 |

- The last point has $h = 0.836 > 2p/n = 0.667$ and $D = 10.0$: it is highly influential.

- Its raw residual is not the largest, because it pulls the line towards itself.

- Without it the fit is $\hat{y} = 0.05 + 1.99x$. The slope changes from 1.31 to 1.99.

- Do not delete a point just because it is influential. First check whether it is an error or shows that the linear form breaks down.

---

## 7. Validation and Overfitting

- **Overfitting:** the model learns noise, so training error is small but new-data error is large.

- **Train/test split:** fit on one part, evaluate on the held-out part.

- **k-fold cross-validation:** split into $k$ parts; each part is the test set once; average the errors.

- **Leave-one-out** ($k = n$) has a shortcut for least squares:

$$PRESS = \sum \left(\frac{e_i}{1 - h_{ii}}\right)^2.$$

For the data above, $PRESS = 44.11$ against $SSE = 5.91$. The gap is driven mostly by the influential point.

```mermaid
flowchart LR
    A["Fit model"] --> B["Check residual plots"]
    B --> C{"Assumptions hold?"}
    C -- "No" --> D["Transform or change model"]
    D --> A
    C -- "Yes" --> E["Cross-validate"]
    E --> F["Report and use"]
```

---

## 8. Error Metrics and Information Criteria

$$MAE = \frac1n\sum \lvert y_i - \hat{y}_i\rvert, \quad RMSE = \sqrt{\frac1n\sum (y_i - \hat{y}_i)^2}, \quad MAPE = \frac{100}{n}\sum \left\lvert\frac{y_i - \hat{y}_i}{y_i}\right\rvert.$$

**Example:** actual $100, 120, 80, 150, 200$; predicted $110, 115, 90, 140, 190$.

- $MAE = 9.0$, $RMSE = 9.22$, $MAPE = 7.67\%$.

- RMSE punishes large errors more. MAPE fails when any $y_i = 0$.

For Normal linear models, up to an additive constant,

$$AIC = n\ln\frac{SSE}{n} + 2p, \qquad BIC = n\ln\frac{SSE}{n} + p\ln n.$$

- Lower is better, comparing models on the same data and response.

- BIC penalises extra parameters more heavily when $n \ge 8$.

---

## 9. R Tie-In

```r
x <- c(1, 2, 3, 4, 5, 10)
y <- c(2.1, 3.9, 6.2, 7.8, 10.1, 14.0)
fit <- lm(y ~ x)
par(mfrow = c(2, 2)); plot(fit); par(mfrow = c(1, 1))
hatvalues(fit)          # last value 0.836
rstandard(fit)          # last value -1.98
rstudent(fit)           # last value -12.76
cooks.distance(fit)     # last value 10.02
shapiro.test(resid(fit))                 # W = 0.919, p = 0.498
e <- resid(fit)
sum(diff(e)^2) / sum(e^2)                # Durbin-Watson 1.565
sum((e / (1 - hatvalues(fit)))^2)        # PRESS 44.11
AIC(fit); BIC(fit)      # R includes constants and counts sigma
```

For VIF without extra packages:

```r
X1 <- c(12, 15, 14, 19, 20, 22, 25, 25)
X2 <- c(5, 7, 8, 9, 10, 12, 13, 16)
X3 <- c(2, 3, 5, 4, 7, 6, 8, 9)
diag(solve(cor(cbind(X1, X2, X3))))      # 10.47 17.35 8.27
```

> [!NOTE]
> The `car` package offers `car::vif(model)` and `car::durbinWatsonTest(model)`, and `lmtest::bptest(model)` runs Breusch-Pagan. These must be installed separately.

---

## 10. Common Mistakes

- **Testing normality of $y$ instead of the residuals.**

- **Judging a model by training $R^2$ only.**

- **Running Durbin-Watson on data with no time or sequence order.**

- **Treating high leverage as automatically bad.** A far point that agrees with the trend can be useful.

---

## 11. Exam Notes

### Checklist

- [ ] Four diagnostic plots and their warning patterns.
- [ ] $d \approx 2(1 - \hat\rho)$, range 0 to 4.
- [ ] $VIF_j = 1/(1 - R_j^2)$.
- [ ] $h_{ii}$, Cook's $D_i$ and their cut-offs.
- [ ] Cross-validation, RMSE, MAE, AIC, BIC.

### Likely Questions and Short Answers

- **Q: A funnel shape appears in residuals vs fitted. What is wrong?**

  - **A:** Non-constant variance; try a log transform or weighted least squares.

- **Q: $R_j^2 = 0.95$. Find the VIF.**

  - **A:** $1/0.05 = 20$, serious multicollinearity.

- **Q: Difference between an outlier and a leverage point?**

  - **A:** An outlier is unusual in $y$ given $x$; a leverage point is unusual in $x$.
