---
title: "Pearson's and Spearman's Correlation"
summary: "Scatter plots, Pearson's product-moment coefficient and its properties and t-test, Spearman's rank coefficient with tied ranks, and worked numericals with R."
---

# Pearson's and Spearman's Correlation

## 1. Plain-Language Intuition

- **Correlation** measures how strongly two variables move together.

- A **scatter plot** of the pairs $(x_i, y_i)$ is the first thing to draw. It shows direction, shape and odd points that a single number hides.

| Pattern in the scatter plot | Type | Meaning |
| :--- | :--- | :--- |
| Points rise from left to right | Positive | Larger $x$ goes with larger $y$ |
| Points fall from left to right | Negative | Larger $x$ goes with smaller $y$ |
| Shapeless cloud | Zero (no linear) | $x$ tells little about $y$ |
| Points near a straight line | Linear | Pearson's $r$ is appropriate |
| Points near a curve | Curvilinear | Pearson's $r$ can mislead |

---

## 2. Pearson's Product-Moment Coefficient

### 2.1 Definition

Write

$$S_{xx} = \sum (x_i - \bar{x})^2, \quad S_{yy} = \sum (y_i - \bar{y})^2, \quad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}).$$

Then

$$r = \frac{S_{xy}}{\sqrt{S_{xx} S_{yy}}} = \frac{\operatorname{Cov}(x, y)}{s_x s_y}.$$

### 2.2 Computational Form

Expanding $S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}$ (and similarly for the two squares by setting $y = x$) gives

$$r = \frac{n\sum xy - \sum x \sum y}{\sqrt{\left[n\sum x^2 - (\sum x)^2\right]\left[n\sum y^2 - (\sum y)^2\right]}}.$$

---

## 3. Properties

### 3.1 Bounds: $-1 \le r \le 1$

Let $a_i = x_i - \bar{x}$ and $b_i = y_i - \bar{y}$. For every real $t$,

$$0 \le \sum (a_i t - b_i)^2 = S_{xx} t^2 - 2 S_{xy} t + S_{yy}.$$

- A quadratic that is never negative has discriminant at most zero: $4S_{xy}^2 - 4 S_{xx} S_{yy} \le 0$.

- So $S_{xy}^2 \le S_{xx} S_{yy}$ (Cauchy-Schwarz), giving $r^2 \le 1$.

- $r = \pm 1$ exactly when every $b_i = t a_i$, that is, all points lie on one straight line.

### 3.2 Invariance under Change of Origin and Scale

Let $u = (x - a)/h$ and $v = (y - b)/k$ with $h, k \ne 0$.

- Then $u_i - \bar{u} = (x_i - \bar{x})/h$ and $v_i - \bar{v} = (y_i - \bar{y})/k$.

- So $S_{uv} = S_{xy}/(hk)$, $S_{uu} = S_{xx}/h^2$, $S_{vv} = S_{yy}/k^2$.

- Therefore

$$r_{uv} = \frac{S_{xy}/(hk)}{\sqrt{S_{xx}S_{yy}}\,/\,\lvert hk \rvert} = \frac{\lvert hk \rvert}{hk}\, r_{xy} = \operatorname{sign}(hk)\, r_{xy}.$$

- Shifting never changes $r$. Positive rescaling never changes $r$. Only a sign flip in one variable reverses it.

### 3.3 Other Facts

- $r$ is unit-free and symmetric: $r_{xy} = r_{yx}$.

- Independence implies population correlation $\rho = 0$. The converse is false: $y = x^2$ on symmetric $x$ has $r = 0$.

---

## 4. Testing Significance

### 4.1 t-Test for $H_0: \rho = 0$

Assuming $(X, Y)$ is bivariate Normal,

$$t = \frac{r\sqrt{n - 2}}{\sqrt{1 - r^2}} \sim t_{n-2} \quad \text{under } H_0.$$

Reject at level $\alpha$ (two-sided) if $\lvert t \rvert > t_{\alpha/2,\, n-2}$.

### 4.2 Fisher's z-Transform

- For $\rho \ne 0$ the distribution of $r$ is skewed. The transform $z = \tfrac12 \ln\dfrac{1+r}{1-r} = \tanh^{-1} r$ is approximately Normal with standard error $1/\sqrt{n-3}$.

- Build the interval on the $z$ scale, then map back with $\tanh$.

---

## 5. Worked Example 1: Pearson's r

Hours studied ($x$) and test score ($y$) for six students.

| $x$ | $y$ | $x - 6$ | $y - 16$ | $(x-6)^2$ | $(y-16)^2$ | product |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2 | 10 | -4 | -6 | 16 | 36 | 24 |
| 4 | 14 | -2 | -2 | 4 | 4 | 4 |
| 5 | 13 | -1 | -3 | 1 | 9 | 3 |
| 6 | 18 | 0 | 2 | 0 | 4 | 0 |
| 8 | 20 | 2 | 4 | 4 | 16 | 8 |
| 11 | 21 | 5 | 5 | 25 | 25 | 25 |
| **36** | **96** | 0 | 0 | **50** | **94** | **64** |

$$r = \frac{64}{\sqrt{50 \times 94}} = \frac{64}{68.557} = 0.9335.$$

- **Test** $H_0: \rho = 0$: $t = \dfrac{0.9335\sqrt{4}}{\sqrt{1 - 0.8715}} = 5.208$ with df $= 4$.

- Critical value $t_{0.025,4} = 2.776$ and $p = 0.0065$. **Reject** $H_0$.

- **95% interval:** $z = \tanh^{-1}(0.9335) = 1.6852$, SE $= 1/\sqrt{3} = 0.5774$. The interval is $\tanh(1.6852 \pm 1.96 \times 0.5774) = (0.503, 0.993)$.

- The interval is wide because $n$ is small.

```r
x <- c(2, 4, 5, 6, 8, 11)
y <- c(10, 14, 13, 18, 20, 21)
cor(x, y)        # 0.9335
cor.test(x, y)   # t = 5.208, df = 4, p = 0.00648, CI 0.503 to 0.993
```

---

## 6. Correlation Is Not Causation

A large $r$ between $X$ and $Y$ can arise because

- $X$ causes $Y$;

- $Y$ causes $X$ (reverse causation);

- a third variable $Z$ drives both (ice cream sales and drowning both rise with temperature);

- chance, especially with short series that both trend over time (**spurious correlation**).

Only a controlled, randomised experiment (or careful causal analysis) can separate these.

---

## 7. Spearman's Rank Correlation

### 7.1 Idea

- Replace each value by its rank, then ask how well the ranks agree.

- It measures **monotonic** association and is resistant to outliers.

### 7.2 Formula without Ties

With $d_i = R_{x,i} - R_{y,i}$,

$$\rho_s = 1 - \frac{6\sum d_i^2}{n(n^2 - 1)}.$$

This is Pearson's $r$ computed on the ranks, simplified using $\sum R = n(n+1)/2$ and $\sum R^2 = n(n+1)(2n+1)/6$. A quick check: $\sum d_i = 0$ always.

### 7.3 Tied Ranks

- Give tied values the **average** of the ranks they would occupy.

- For each group of $m$ tied values (in either variable) add a correction $\dfrac{m(m^2-1)}{12}$ to $\sum d^2$:

$$\rho_s = 1 - \frac{6\left[\sum d^2 + \sum \dfrac{m(m^2-1)}{12}\right]}{n(n^2-1)}.$$

> [!NOTE]
> The correction formula is the usual hand method, but it is a close approximation to Pearson's $r$ on the average ranks. R computes the latter exactly, so the two can differ in the second decimal when ties exist.

---

## 8. Worked Examples: Spearman

### Example 2: No Ties

Two judges rank eight projects.

| Project | A | B | C | D | E | F | G | H |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Judge 1 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Judge 2 | 2 | 1 | 4 | 3 | 7 | 5 | 8 | 6 |
| $d$ | -1 | 1 | -1 | 1 | -2 | 1 | -1 | 2 |
| $d^2$ | 1 | 1 | 1 | 1 | 4 | 1 | 1 | 4 |

$\sum d^2 = 14$, so

$$\rho_s = 1 - \frac{6 \times 14}{8 \times 63} = 1 - \frac{84}{504} = 0.8333.$$

The judges agree strongly.

### Example 3: With Ties

Marks in two papers for ten students (rank 1 is the highest).

| $x$ | $y$ | $R_x$ | $R_y$ | $d$ | $d^2$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 68 | 62 | 4 | 5 | -1 | 1 |
| 64 | 58 | 6 | 7 | -1 | 1 |
| 75 | 68 | 2.5 | 3.5 | -1 | 1 |
| 50 | 45 | 9 | 10 | -1 | 1 |
| 64 | 81 | 6 | 1 | 5 | 25 |
| 80 | 60 | 1 | 6 | -5 | 25 |
| 75 | 68 | 2.5 | 3.5 | -1 | 1 |
| 40 | 48 | 10 | 9 | 1 | 1 |
| 55 | 50 | 8 | 8 | 0 | 0 |
| 64 | 70 | 6 | 2 | 4 | 16 |

**Ties:**

| Tied value | Variable | Ranks shared | Average | $m$ | Correction |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 75 | $x$ | 2, 3 | 2.5 | 2 | 0.5 |
| 64 | $x$ | 5, 6, 7 | 6 | 3 | 2.0 |
| 68 | $y$ | 3, 4 | 3.5 | 2 | 0.5 |

$\sum d^2 = 72$ and total correction $= 3$.

$$\rho_s = 1 - \frac{6(72 + 3)}{10 \times 99} = 1 - \frac{450}{990} = 0.5455.$$

Ignoring the correction would give $0.5636$. R gives $0.5556$ (Pearson on average ranks).

```r
x <- c(68, 64, 75, 50, 64, 80, 75, 40, 55, 64)
y <- c(62, 58, 68, 45, 81, 60, 68, 48, 50, 70)
cor(x, y, method = "spearman")                       # 0.5556
cor.test(x, y, method = "spearman", exact = FALSE)   # p = 0.0954
cor(x, y)                                            # Pearson: 0.6241

cor(1:8, c(2, 1, 4, 3, 7, 5, 8, 6), method = "spearman")  # 0.8333
```

---

## 9. Pearson vs Spearman

| Feature | Pearson $r$ | Spearman $\rho_s$ |
| :--- | :--- | :--- |
| Measures | Linear association | Monotonic association |
| Data needed | Interval or ratio | At least ordinal |
| Outliers | Very sensitive | Resistant |
| Normality for testing | Assumed | Not needed |
| $y = x^3$, $x = 1,\dots,5$ | 0.943 | 1.000 |
| Typical use | Measurements with linear trend | Rankings, ratings, skewed data |

---

## 10. Common Mistakes

- **Reading $r = 0$ as "no relationship".** It only means no linear relationship.

- **Reading $r = 0.9$ as "90% of points on the line".** It is $r^2 = 0.81$ that is the proportion of variance explained.

- **Ranking the two variables in opposite directions.** Rank both highest-first or both lowest-first.

- **Skipping average ranks for ties.** Tied values must share the same rank.

- **Using df $= n - 1$ in the t-test.** It is $n - 2$.

---

## 11. Exam Notes

### Checklist

- [ ] Both forms of $r$, and $-1 \le r \le 1$ with proof.
- [ ] Invariance: $r_{uv} = \operatorname{sign}(hk)\, r_{xy}$.
- [ ] $t = r\sqrt{n-2}/\sqrt{1-r^2}$, df $= n-2$.
- [ ] $\rho_s$ formula and the $m(m^2-1)/12$ correction.

### Likely Questions and Short Answers

- **Q: Why can coding $u = (x-a)/h$ be used freely?**

  - **A:** $r$ is unchanged for $h, k > 0$, and the arithmetic becomes smaller.

- **Q: $r = 0.6$ with $n = 18$. Is it significant at 5%?**

  - **A:** $t = 0.6 \times 4 / 0.8 = 3.0 > t_{0.025,16} = 2.120$, so yes.

- **Q: When prefer Spearman?**

  - **A:** Ordinal data, monotonic but curved trends, or outliers.
