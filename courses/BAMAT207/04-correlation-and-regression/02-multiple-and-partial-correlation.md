---
title: "Multiple and Partial Correlation"
summary: "Partial and multiple correlation coefficients for three variables, their derivation and interpretation, feasibility of a correlation matrix, and worked numericals."
---

# Multiple and Partial Correlation

## 1. Plain-Language Intuition

- With three variables, a simple correlation $r_{12}$ mixes the direct link between $X_1$ and $X_2$ with anything both share with $X_3$.

- **Partial correlation** $r_{12.3}$: how related are $X_1$ and $X_2$ once the linear effect of $X_3$ is removed from both?

- **Multiple correlation** $R_{1.23}$: how well can $X_1$ be predicted from $X_2$ and $X_3$ together?

---

## 2. The Correlation Matrix

$$R = \begin{pmatrix} 1 & r_{12} & r_{13} \\ r_{12} & 1 & r_{23} \\ r_{13} & r_{23} & 1 \end{pmatrix}$$

- It is symmetric with ones on the diagonal.

- A real data set always gives a **positive semi-definite** matrix, so

$$\det R = 1 - r_{12}^2 - r_{13}^2 - r_{23}^2 + 2 r_{12} r_{13} r_{23} \ge 0.$$

- With every $\lvert r_{ij}\rvert \le 1$ and $\det R \ge 0$, the values are feasible. Check this before computing anything.

---

## 3. Partial Correlation

### 3.1 Definition

Regress $X_1$ on $X_3$ and keep the residuals $e_{1.3}$. Do the same for $X_2$ to get $e_{2.3}$. Then $r_{12.3} = \operatorname{corr}(e_{1.3}, e_{2.3})$.

### 3.2 Formula and Derivation

Standardise the variables (mean 0, variance 1). The residuals are

$$e_{1.3} = z_1 - r_{13} z_3, \qquad e_{2.3} = z_2 - r_{23} z_3.$$

- Covariance: $r_{12} - r_{13}r_{23} - r_{23}r_{13} + r_{13}r_{23} = r_{12} - r_{13}r_{23}$.

- Variances: $1 - r_{13}^2$ and $1 - r_{23}^2$.

Dividing covariance by the two standard deviations,

$$r_{12.3} = \frac{r_{12} - r_{13}r_{23}}{\sqrt{(1 - r_{13}^2)(1 - r_{23}^2)}}.$$

The other two follow by relabelling:

$$r_{13.2} = \frac{r_{13} - r_{12}r_{23}}{\sqrt{(1-r_{12}^2)(1-r_{23}^2)}}, \qquad r_{23.1} = \frac{r_{23} - r_{12}r_{13}}{\sqrt{(1-r_{12}^2)(1-r_{13}^2)}}.$$

### 3.3 Significance Test

For one controlled variable,

$$t = \frac{r_{12.3}\sqrt{n - 3}}{\sqrt{1 - r_{12.3}^2}} \sim t_{n-3}.$$

---

## 4. Multiple Correlation

### 4.1 Definition

$R_{1.23}$ is the ordinary correlation between $X_1$ and its least-squares prediction $\hat{X}_1$ from $X_2, X_3$. It satisfies $0 \le R_{1.23} \le 1$ and is never negative.

### 4.2 Formula

$$R_{1.23}^2 = \frac{r_{12}^2 + r_{13}^2 - 2 r_{12} r_{13} r_{23}}{1 - r_{23}^2} = 1 - \frac{\det R}{1 - r_{23}^2}.$$

It also satisfies $R_{1.23} \ge \lvert r_{12}\rvert$ and $R_{1.23} \ge \lvert r_{13} \rvert$: adding a predictor cannot reduce the fit.

### 4.3 Proof of $1 - R_{1.23}^2 = (1 - r_{12}^2)(1 - r_{13.2}^2)$

- Step 1: predicting $X_1$ from $X_2$ alone leaves residual variance $1 - r_{12}^2$ (standardised units).

- Step 2: now add $X_3$. Only the part of $X_3$ not explained by $X_2$, namely $e_{3.2}$, can help.

- Regressing $e_{1.2}$ on $e_{3.2}$ removes the fraction $r_{13.2}^2$ of what was left.

- Unexplained variance $= (1 - r_{12}^2)(1 - r_{13.2}^2)$, and by definition it also equals $1 - R_{1.23}^2$. $\blacksquare$

### 4.4 Overall Test

With $k = 2$ predictors,

$$F = \frac{R^2/2}{(1 - R^2)/(n - 3)} \sim F_{2,\, n-3}.$$

---

## 5. Worked Example 1: All Six Coefficients

Given $r_{12} = 0.8$, $r_{13} = 0.7$, $r_{23} = 0.6$, $n = 20$.

**Feasibility:** $\det R = 1 - 0.64 - 0.49 - 0.36 + 2(0.336) = 0.182 > 0$.

**Partial correlations:**

$$r_{12.3} = \frac{0.8 - 0.42}{\sqrt{0.51 \times 0.64}} = \frac{0.38}{0.5713} = 0.6651.$$

$$r_{13.2} = \frac{0.7 - 0.48}{\sqrt{0.36 \times 0.64}} = \frac{0.22}{0.48} = 0.4583.$$

$$r_{23.1} = \frac{0.6 - 0.56}{\sqrt{0.36 \times 0.51}} = \frac{0.04}{0.4285} = 0.0933.$$

**Multiple correlations:**

| Coefficient | $R^2$ | $R$ |
| :--- | :--- | :--- |
| $R_{1.23}$ | $(0.64 + 0.49 - 0.672)/0.64 = 0.7156$ | 0.8459 |
| $R_{2.13}$ | $(0.64 + 0.36 - 0.672)/0.51 = 0.6431$ | 0.8020 |
| $R_{3.12}$ | $(0.49 + 0.36 - 0.672)/0.36 = 0.4944$ | 0.7032 |

**Check of the identity:** $(1 - 0.64)(1 - 0.4583^2) = 0.36 \times 0.7899 = 0.2844 = 1 - 0.7156$.

**Tests:**

- $r_{12.3}$: $t = 0.6651\sqrt{17}/\sqrt{1 - 0.4424} = 3.673 > t_{0.025,17} = 2.110$ ($p = 0.0019$). Significant.

- $R_{1.23}$: $F = (0.7156/2)/(0.2844/17) = 21.39 > F_{0.05;2,17} = 3.59$ ($p \approx 2.3 \times 10^{-5}$). Significant.

---

## 6. Worked Example 2: A Correlation That Vanishes

Given $r_{12} = 0.72$, $r_{13} = 0.9$, $r_{23} = 0.8$.

$$r_{12.3} = \frac{0.72 - 0.9 \times 0.8}{\sqrt{0.19 \times 0.36}} = 0.$$

- $X_1$ and $X_2$ look strongly related ($0.72$), but the whole association is explained by $X_3$.

- Example: $X_3$ is temperature, $X_1$ ice cream sales, $X_2$ drownings.

> [!NOTE]
> A related effect is **Simpson's paradox**: an association seen in pooled data weakens, vanishes or even reverses inside each level of a third variable. Partial correlation detects this for linear relationships between numeric variables.

---

## 7. Worked Example 3: From Raw Data

| $X_1$ | 12 | 15 | 14 | 19 | 20 | 22 | 25 | 25 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $X_2$ | 5 | 7 | 8 | 9 | 10 | 12 | 13 | 16 |
| $X_3$ | 2 | 3 | 5 | 4 | 7 | 6 | 8 | 9 |

- Totals: $152, 80, 44$; means $19, 10, 5.5$.

- Sums of squares: $S_{11} = 172$, $S_{22} = 88$, $S_{33} = 42$.

- Cross-products: $S_{12} = 117$, $S_{13} = 76$, $S_{23} = 57$.

$$r_{12} = \frac{117}{\sqrt{172 \times 88}} = 0.9510, \quad r_{13} = \frac{76}{\sqrt{172 \times 42}} = 0.8942, \quad r_{23} = \frac{57}{\sqrt{88 \times 42}} = 0.9376.$$

| Result | Value |
| :--- | :--- |
| $r_{12.3}$ | 0.7234 |
| $r_{13.2}$ | 0.0236 |
| $r_{23.1}$ | 0.6301 |
| $R_{1.23}$ | 0.9510 |

- $r_{13} = 0.89$ looks large, yet $r_{13.2} \approx 0.02$: once $X_2$ is known, $X_3$ adds almost nothing about $X_1$.

- Accordingly $R_{1.23}$ barely exceeds $r_{12}$.

---

## 8. Infeasible Values

Is $r_{12} = 0.9$, $r_{13} = 0.9$, $r_{23} = -0.9$ possible?

$$\det R = 1 - 3(0.81) + 2(-0.729) = -2.888 < 0.$$

No. Such data cannot exist. The formulas would return nonsense such as $r_{12.3} = 9$.

---

## 9. R Verification

```r
X1 <- c(12, 15, 14, 19, 20, 22, 25, 25)
X2 <- c(5, 7, 8, 9, 10, 12, 13, 16)
X3 <- c(2, 3, 5, 4, 7, 6, 8, 9)
R <- cor(cbind(X1, X2, X3)); print(round(R, 4))
det(R)                                    # 0.01156, feasible

# Partial correlation as correlation of residuals
cor(resid(lm(X1 ~ X3)), resid(lm(X2 ~ X3)))   # 0.7234

# Multiple correlation
sqrt(summary(lm(X1 ~ X2 + X3))$r.squared)     # 0.9510

# From coefficients alone
pc <- function(a, b, c) (a - b * c) / sqrt((1 - b^2) * (1 - c^2))
pc(0.8, 0.7, 0.6)                             # 0.6651
```

---

## 10. Common Mistakes

- **Swapping subscripts.** In $r_{12.3}$ the pair before the dot is correlated; the index after the dot is controlled.

- **Treating $R_{1.23}$ and $r_{12.3}$ as the same.** One measures joint prediction, the other a direct link.

- **Giving $R$ a sign.** Multiple correlation is always non-negative.

- **Believing partial correlation proves causation.** It only controls the variables you measured, and only linearly.

---

## 11. Exam Notes

### Checklist

- [ ] $r_{12.3}$ formula and the two relabelled versions.
- [ ] $R_{1.23}^2$ formula and bounds $0 \le R \le 1$.
- [ ] $1 - R_{1.23}^2 = (1 - r_{12}^2)(1 - r_{13.2}^2)$.
- [ ] Feasibility: $\det R \ge 0$.

### Likely Questions and Short Answers

- **Q: If $r_{23} = 0$, what is $R_{1.23}^2$?**

  - **A:** $r_{12}^2 + r_{13}^2$: uncorrelated predictors contribute additively.

- **Q: What does $R_{1.23} = 1$ mean?**

  - **A:** $X_1$ is an exact linear function of $X_2$ and $X_3$.

- **Q: Can $r_{12} > 0$ but $r_{12.3} < 0$?**

  - **A:** Yes, whenever $r_{12} < r_{13}r_{23}$.
