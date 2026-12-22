---
title: "Simple Linear Regression"
summary: "The simple linear model and its assumptions, least-squares derivation, ANOVA decomposition and R-squared, the two regression lines, inference and intervals, with worked numericals."
---

# Simple Linear Regression

## 1. Plain-Language Intuition

- Correlation says **how strong** a linear link is. Regression gives the **equation**, so we can predict $Y$ from $X$.

- A **deterministic** model fixes $y$ exactly: $y = a + bx$.

- A **probabilistic** model adds random scatter:

$$Y_i = \beta_0 + \beta_1 x_i + \varepsilon_i.$$

- $\beta_1$ is the change in the mean of $Y$ per unit increase in $x$. $\beta_0$ is the mean of $Y$ at $x = 0$.

---

## 2. Assumptions (LINE)

| Letter | Assumption | Meaning |
| :--- | :--- | :--- |
| L | Linearity | $E[Y \mid x] = \beta_0 + \beta_1 x$ |
| I | Independence | Errors $\varepsilon_i$ are independent |
| N | Normality | $\varepsilon_i$ are Normal |
| E | Equal variance | $\operatorname{Var}(\varepsilon_i) = \sigma^2$ for all $x$ (homoscedasticity) |

The $x_i$ are treated as fixed, and $E[\varepsilon_i] = 0$.

---

## 3. Least-Squares Derivation

Choose $b_0, b_1$ to minimise

$$Q(b_0, b_1) = \sum (y_i - b_0 - b_1 x_i)^2.$$

Setting both partial derivatives to zero:

$$\frac{\partial Q}{\partial b_0} = -2\sum (y_i - b_0 - b_1 x_i) = 0, \qquad \frac{\partial Q}{\partial b_1} = -2\sum x_i (y_i - b_0 - b_1 x_i) = 0.$$

These give the **normal equations**:

$$\sum y = n b_0 + b_1 \sum x, \qquad \sum xy = b_0 \sum x + b_1 \sum x^2.$$

- The first gives $\hat\beta_0 = \bar{y} - \hat\beta_1 \bar{x}$.

- Substituting into the second gives $\hat\beta_1 = S_{xy}/S_{xx}$.

### Properties of the Fitted Line

With residuals $e_i = y_i - \hat{y}_i$:

- The line passes through $(\bar{x}, \bar{y})$.

- $\sum e_i = 0$ (first normal equation).

- $\sum x_i e_i = 0$ (second normal equation).

- Hence $\sum \hat{y}_i e_i = 0$.

---

## 4. ANOVA Decomposition and R-squared

Write $y_i - \bar{y} = (\hat{y}_i - \bar{y}) + e_i$. Square and sum:

$$\sum (y_i - \bar{y})^2 = \sum (\hat{y}_i - \bar{y})^2 + \sum e_i^2 + 2\sum (\hat{y}_i - \bar{y}) e_i.$$

The cross term is $\sum \hat{y}_i e_i - \bar{y}\sum e_i = 0$. Therefore

$$SST = SSR + SSE.$$

- $SSR = \hat\beta_1 S_{xy} = S_{xy}^2 / S_{xx}$.

- The **coefficient of determination** is

$$R^2 = \frac{SSR}{SST} = \frac{S_{xy}^2}{S_{xx}S_{yy}} = r^2.$$

---

## 5. The Two Regression Lines

| Line | Minimises | Equation | Slope coefficient |
| :--- | :--- | :--- | :--- |
| $Y$ on $X$ | Vertical errors | $y - \bar{y} = b_{yx}(x - \bar{x})$ | $b_{yx} = S_{xy}/S_{xx} = r\, s_y/s_x$ |
| $X$ on $Y$ | Horizontal errors | $x - \bar{x} = b_{xy}(y - \bar{y})$ | $b_{xy} = S_{xy}/S_{yy} = r\, s_x/s_y$ |

- Both pass through $(\bar{x}, \bar{y})$, so that is their intersection.

- $b_{yx} b_{xy} = r^2$, so $r = \pm\sqrt{b_{yx} b_{xy}}$, taking the common sign of the two coefficients.

- Since $r^2 \le 1$, the product cannot exceed 1. If one coefficient exceeds 1 in magnitude, the other is below 1.

- The acute angle $\theta$ between the lines satisfies

$$\tan\theta = \frac{1 - r^2}{\lvert r \rvert} \cdot \frac{s_x s_y}{s_x^2 + s_y^2}.$$

- $r = \pm 1$: the lines coincide. $r = 0$: they are perpendicular.

### Example: Recover Means and r from the Lines

The lines are $4x - 5y + 20 = 0$ and $20x - 9y = 28$.

- Solving them: $\bar{x} = 5$, $\bar{y} = 8$.

- Try the first as $Y$ on $X$: $y = 0.8x + 4$, so $b_{yx} = 0.8$. The second as $X$ on $Y$: $x = 0.45y + 1.4$, so $b_{xy} = 0.45$.

- $r^2 = 0.36 \le 1$, so the choice is valid and $r = +0.6$.

- The opposite choice gives $b_{yx}b_{xy} = 1/0.36 > 1$, which is impossible.

---

## 6. Inference

### 6.1 Error Variance and Standard Errors

$$s^2 = \frac{SSE}{n - 2}, \qquad SE(\hat\beta_1) = \frac{s}{\sqrt{S_{xx}}}, \qquad SE(\hat\beta_0) = s\sqrt{\frac1n + \frac{\bar{x}^2}{S_{xx}}}.$$

### 6.2 Test and Interval for the Slope

$$t = \frac{\hat\beta_1}{SE(\hat\beta_1)} \sim t_{n-2} \ (H_0: \beta_1 = 0), \qquad \hat\beta_1 \pm t_{\alpha/2, n-2}\, SE(\hat\beta_1).$$

In simple regression $F = SSR/s^2 = t^2$.

### 6.3 Mean Response vs New Observation

At $x = x_0$, with $\hat{y}_0 = \hat\beta_0 + \hat\beta_1 x_0$ and $h_0 = \dfrac1n + \dfrac{(x_0 - \bar{x})^2}{S_{xx}}$:

| Interval | Target | Formula |
| :--- | :--- | :--- |
| Confidence | $E[Y \mid x_0]$ | $\hat{y}_0 \pm t\, s\sqrt{h_0}$ |
| Prediction | a new $Y_0$ | $\hat{y}_0 \pm t\, s\sqrt{1 + h_0}$ |

The prediction interval is always wider: it adds the scatter of a single new point. Both widen as $x_0$ moves away from $\bar{x}$.

---

## 7. Worked Example 1: Raw Data

Advertising spend $x$ and sales $y$: $(1,3), (2,5), (3,6), (4,9), (5,12)$.

**Summaries:** $\bar{x} = 3$, $\bar{y} = 7$, $S_{xx} = 10$, $S_{yy} = 50$, $S_{xy} = 22$.

$$\hat\beta_1 = \frac{22}{10} = 2.2, \qquad \hat\beta_0 = 7 - 2.2 \times 3 = 0.4, \qquad \hat{y} = 0.4 + 2.2x.$$

| $x$ | $y$ | $\hat{y}$ | $e$ | $e^2$ |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 3 | 2.6 | 0.4 | 0.16 |
| 2 | 5 | 4.8 | 0.2 | 0.04 |
| 3 | 6 | 7.0 | -1.0 | 1.00 |
| 4 | 9 | 9.2 | -0.2 | 0.04 |
| 5 | 12 | 11.4 | 0.6 | 0.36 |

**ANOVA table:**

| Source | SS | df | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Regression | 48.4 | 1 | 48.4 | 90.75 |
| Error | 1.6 | 3 | 0.5333 | |
| Total | 50.0 | 4 | | |

- $R^2 = 48.4/50 = 0.968$ and $s = 0.7303$.

- $SE(\hat\beta_1) = 0.7303/\sqrt{10} = 0.2309$, so $t = 9.526$, $p = 0.0025$. The slope is significant.

- 95% CI for $\beta_1$ with $t_{0.025,3} = 3.182$: $2.2 \pm 0.735 = (1.465, 2.935)$.

**At $x_0 = 6$:** $\hat{y}_0 = 13.6$ and $h_0 = 0.2 + 9/10 = 1.1$.

- 95% CI for the mean: $(11.16, 16.04)$.

- 95% PI for a new value: $(10.23, 16.97)$.

> [!CAUTION]
> $x_0 = 6$ lies outside the observed range 1 to 5. This is **extrapolation**: the interval assumes the line still holds there, which the data cannot check.

```r
x <- c(1, 2, 3, 4, 5); y <- c(3, 5, 6, 9, 12)
fit <- lm(y ~ x)
summary(fit)    # intercept 0.4, slope 2.2, R^2 0.968, F 90.75
anova(fit)
confint(fit)    # slope 1.465 to 2.935
new <- data.frame(x = 6)
predict(fit, new, interval = "confidence")   # 13.6, 11.16, 16.04
predict(fit, new, interval = "prediction")   # 13.6, 10.23, 16.97
```

---

## 8. Worked Example 2: Summary Statistics

$n = 10$, $\sum x = 60$, $\sum y = 150$, $\sum x^2 = 440$, $\sum y^2 = 2450$, $\sum xy = 1000$.

- $S_{xx} = 440 - 3600/10 = 80$.

- $S_{yy} = 2450 - 22500/10 = 200$.

- $S_{xy} = 1000 - (60)(150)/10 = 100$.

- $\hat\beta_1 = 1.25$, $\hat\beta_0 = 15 - 1.25 \times 6 = 7.5$.

- $SSR = 125$, $SSE = 75$, $R^2 = 0.625$, $s^2 = 75/8 = 9.375$.

- $SE(\hat\beta_1) = \sqrt{9.375/80} = 0.3423$, $t = 3.651$, $p = 0.0065$.

- 95% CI for $\beta_1$ with $t_{0.025,8} = 2.306$: $(0.461, 2.039)$.

At $x_0 = 8$: $\hat{y}_0 = 17.5$, $h_0 = 0.1 + 4/80 = 0.15$.

- CI for the mean: $(14.77, 20.23)$.

- PI: $(9.93, 25.07)$.

---

## 9. Common Mistakes

- **Using the $Y$ on $X$ line to predict $x$ from $y$.** Use the $X$ on $Y$ line.

- **Solving one line for the other.** The two lines are different unless $r = \pm1$.

- **Dividing SSE by $n - 1$.** Two parameters are estimated, so use $n - 2$.

- **Extrapolating far beyond the data.**

- **Reading a large $R^2$ as proof the model is right.** Check residuals as well.

---

## 10. Exam Notes

### Checklist

- [ ] LINE assumptions and the normal equations.
- [ ] $\hat\beta_1 = S_{xy}/S_{xx}$, $\hat\beta_0 = \bar{y} - \hat\beta_1\bar{x}$.
- [ ] Proof of $SST = SSR + SSE$ and $R^2 = r^2$.
- [ ] $r^2 = b_{yx}b_{xy}$ and the sign rule.
- [ ] CI uses $h_0$; PI uses $1 + h_0$.

### Likely Questions and Short Answers

- **Q: $b_{yx} = -0.5$, $b_{xy} = -1.28$. Find $r$.**

  - **A:** $r = -\sqrt{0.64} = -0.8$.

- **Q: Where do the two regression lines meet?**

  - **A:** At $(\bar{x}, \bar{y})$.

- **Q: Why is the PI wider than the CI?**

  - **A:** It includes the variance of a new error term in addition to the uncertainty of the fitted line.
