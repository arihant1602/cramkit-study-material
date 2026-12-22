---
title: "Sampling Distributions: Chi-Square, t, and F (Concept Only)"
summary: "Conceptual overview of parameters vs. statistics, standard error, degrees of freedom, and the Chi-square, Student's t, and Snedecor's F sampling distributions with a relationship flowchart, comparison table, and short conceptual examples."
---

> [!NOTE]
> **Syllabus Scope — Concept Only:** Per the BAMAT207 syllabus (*"Sampling Distributions – t, F, Chi-square (Concept Only)"*), Module 2 focuses on definitions, properties, shapes, degrees of freedom, and relationships between these distributions—**not** full hypothesis-test calculations or PDF derivations (those tests are applied in Module 3!).

---

## 1. Core Statistical Vocabulary

- **Parameter:** A fixed (usually unknown) numerical constant describing the entire **population** (e.g., $\mu, \sigma^2, p$).

- **Statistic:** A numerical quantity computed purely from a **random sample** (e.g., $\bar{X}, S^2, \hat{p}$). Because samples vary randomly, **every statistic is a random variable!**

- **Sampling distribution:** The probability distribution of a statistic across all possible random samples of size $n$ from the same population.

- **Standard error (SE):** The **standard deviation** of a statistic's sampling distribution (e.g., $\text{SE}(\bar{X}) = \sigma / \sqrt{n}$).

- **Degrees of freedom ($\nu$ or $\text{df}$):** The number of **independent pieces of information** free to vary when computing a statistic.

  - *Classic intuition:* When computing sample variance $S^2 = \dfrac{1}{n - 1} \sum_{i=1}^{n} (X_i - \bar{X})^2$, the $n$ deviations $(X_i - \bar{X})$ are forced to obey $\sum (X_i - \bar{X}) = 0$. Once you pick $n - 1$ deviations, the last one is locked! So you have **$\nu = n - 1$ degrees of freedom**.

---

## 2. How $Z$, $\chi^2$, $t$, and $F$ Connect (Visual Map)

All three sampling distributions are built directly from **independent Standard Normal** variables $Z \sim N(0, 1)$:

```mermaid
flowchart TD
    Z["Standard Normal Z ~ N(0, 1)"] -->|"Sum of nu squared independent Z_i"| CHI["Chi-square: X = sum(Z_i^2) ~ chi2(nu)"]
    Z -->|"Divide Z by sqrt(V / nu), indep. V"| T["Student's t: T = Z / sqrt(V / nu) ~ t(nu)"]
    CHI -->|"V ~ chi2(nu)"| T
    CHI -->|"Ratio of two indep. U/nu1 and V/nu2"| F["Snedecor's F: F = (U/nu1) / (V/nu2) ~ F(nu1, nu2)"]
    T -->|"Square T"| TSQ["T^2 ~ F(1, nu)"]
    TSQ --> F
```

---

## 3. Chi-Square Distribution ($\chi^2_{\nu}$)

- **Definition:** If $Z_1, Z_2, \ldots, Z_{\nu}$ are i.i.d. $N(0, 1)$, then the sum of their squares follows a **Chi-square distribution with $\nu$ degrees of freedom**:

$$V = \sum_{i=1}^{\nu} Z_i^2 \sim \chi^2_{\nu}.$$

- **Connection to Gamma:** $\chi^2_{\nu} = \Gamma\!\left(\text{shape} = \dfrac{\nu}{2},\; \text{rate} = \dfrac{1}{2}\right)$.

- **Key properties:**

  - **Support:** $[0, \infty)$ (always non-negative, since it is a sum of squares!).

  - **Mean:** $E[\chi^2_{\nu}] = \nu$.

  - **Variance:** $\text{Var}(\chi^2_{\nu}) = 2\nu$ ($\text{SD} = \sqrt{2\nu}$).

  - **Shape & skewness:** Right-skewed with $\gamma_1 = \sqrt{8 / \nu}$; mode $= \max(0, \nu - 2)$; becomes increasingly symmetric (bell-shaped, $\approx N(\nu, 2\nu)$) as $\nu \to \infty$!

  - **Additive property:** If $U \sim \chi^2_{\nu_1}$ and $V \sim \chi^2_{\nu_2}$ are independent, then **$U + V \sim \chi^2_{\nu_1 + \nu_2}$**.

- **Sampling link to $S^2$ (Normal population):** If $X_1, \ldots, X_n \stackrel{\text{i.i.d.}}{\sim} N(\mu, \sigma^2)$, then $\bar{X}$ and $S^2$ are independent and:

$$\frac{(n - 1)S^2}{\sigma^2} \sim \chi^2_{n - 1}.$$

- **Primary uses (Module 3):**

  - Goodness-of-fit tests (observed vs. expected frequencies).

  - Test of independence of attributes (contingency tables).

  - Confidence intervals and tests for a single population variance $\sigma^2$.

---

## 4. Student's $t$-Distribution ($t_{\nu}$)

- **Definition:** If $Z \sim N(0, 1)$ and $V \sim \chi^2_{\nu}$ are **independent**, then:

$$T = \frac{Z}{\sqrt{V / \nu}} \sim t_{\nu}.$$

- **Why it replaces $Z$ in real life:** When sampling from $N(\mu, \sigma^2)$ with **$\sigma$ unknown**, we plug in sample SD $S$ instead of $\sigma$:

$$T = \frac{\bar{X} - \mu}{S / \sqrt{n}} = \frac{(\bar{X} - \mu)/(\sigma/\sqrt{n})}{\sqrt{\left[(n - 1)S^2/\sigma^2\right] / (n - 1)}} \sim t_{n - 1}!$$

  - Estimating $\sigma$ with noisy $S$ adds extra uncertainty—especially for small $n$—so the $t$-distribution puts **more probability in the tails** than $N(0, 1)$!

- **Key properties:**

  - **Support:** $(-\infty, \infty)$.

  - **Symmetry:** Bell-shaped and perfectly symmetric about $0$ ($\text{Mean} = \text{Median} = \text{Mode} = 0$, mean exists for $\nu > 1$).

  - **Variance:** $\text{Var}(t_{\nu}) = \dfrac{\nu}{\nu - 2}$ for **$\nu > 2$** (always **$> 1$**—heavier tails than $N(0, 1)$!).

  - **Special case $\nu = 1$:** $t_1$ is the **standard Cauchy distribution** (mean and variance do not exist!).

  - **Limit as $\nu \to \infty$:** As $n$ grows large, $S$ estimates $\sigma$ precisely and **$t_{\nu} \to N(0, 1)$** (practically close once $\nu \ge 30$!).

- **Primary uses (Module 3):**

  - One-sample, two-sample, and paired $t$-tests for population means when $\sigma$ is unknown.

  - Confidence intervals for $\mu$ when $\sigma$ is unknown.

  - Testing significance of regression slopes (Module 4).

---

## 5. Snedecor's $F$-Distribution ($F_{\nu_1, \nu_2}$)

- **Definition:** If $U \sim \chi^2_{\nu_1}$ and $V \sim \chi^2_{\nu_2}$ are **independent**, the ratio of each divided by its own degrees of freedom follows the **$F$-distribution** with numerator df $\nu_1$ and denominator df $\nu_2$:

$$F = \frac{U / \nu_1}{V / \nu_2} \sim F_{\nu_1, \nu_2}.$$

  - *(**Order matters!** $F_{5, 10}$ is **NOT** the same distribution as $F_{10, 5}$!)*

- **Sampling link to two sample variances (Normal populations):**

$$F = \frac{S_1^2 / \sigma_1^2}{S_2^2 / \sigma_2^2} \sim F_{n_1 - 1,\; n_2 - 1} \qquad \left(\text{under } \sigma_1^2 = \sigma_2^2:\; F = \frac{S_1^2}{S_2^2}\right).$$

- **Key properties:**

  - **Support:** $[0, \infty)$ (ratio of two non-negative variables).

  - **Shape:** Right-skewed (unimodal near $1$ when df are moderate/large).

  - **Mean:** $E[F] = \dfrac{\nu_2}{\nu_2 - 2}$ for $\nu_2 > 2$ (always slightly $> 1$, independent of $\nu_1$!).

  - **Variance:** $\text{Var}(F) = \dfrac{2\nu_2^2(\nu_1 + \nu_2 - 2)}{\nu_1(\nu_2 - 2)^2(\nu_2 - 4)}$ for $\nu_2 > 4$.

  - **Reciprocal symmetry property (huge table-lookup rule!):**

$$\frac{1}{F_{\nu_1, \nu_2}} \sim F_{\nu_2, \nu_1} \implies F_{1 - \alpha;\; \nu_1, \nu_2} = \frac{1}{F_{\alpha;\; \nu_2, \nu_1}}.$$

  - **Relation to $t$-distribution:** If $T \sim t_{\nu}$, then **$T^2 \sim F_{1, \nu}$** (since $T^2 = \frac{Z^2 / 1}{V / \nu}$ where $Z^2 \sim \chi^2_1$!).

- **Primary uses (Modules 3, 4, and 5):**

  - $F$-test comparing two population variances ($\sigma_1^2$ vs. $\sigma_2^2$).

  - **ANOVA** (comparing three or more group means via between-group / within-group variance ratio).

  - Overall significance test in multiple linear regression.

---

## 6. Side-by-Side Comparison Table

| Feature | $\chi^2_{\nu}$ | $t_{\nu}$ | $F_{\nu_1, \nu_2}$ |
| :--- | :--- | :--- | :--- |
| **Built from $Z_i$** | $\sum_{i=1}^{\nu} Z_i^2$ | $Z / \sqrt{V / \nu}$ | $(U/\nu_1) / (V/\nu_2)$ |
| **Parameters (df)** | $\nu$ | $\nu$ | $\nu_1$ (num), $\nu_2$ (den) |
| **Support** | $[0, \infty)$ | $(-\infty, \infty)$ | $[0, \infty)$ |
| **Shape** | Right-skewed | Symmetric, heavy tails | Right-skewed |
| **Mean** | $\nu$ | $0$ ($\nu > 1$) | $\frac{\nu_2}{\nu_2 - 2}$ ($\nu_2 > 2$) |
| **Variance** | $2\nu$ | $\frac{\nu}{\nu - 2}$ ($\nu > 2$) | $\frac{2\nu_2^2(\nu_1+\nu_2-2)}{\nu_1(\nu_2-2)^2(\nu_2-4)}$ ($\nu_2 > 4$) |
| **As df $\to \infty$** | $\approx N(\nu, 2\nu)$ | $\to N(0, 1)$ | Concentrates near $1$ (if both $\to \infty$) |
| **R Functions** | `d/p/q/rchisq(x, df)` | `d/p/q/rt(x, df)` | `d/p/q/rf(x, df1, df2)` |

---

## 7. Short Conceptual Worked Examples

### Example 1: Degrees of Freedom, Mean, and Variance

- **Chi-square:** For $\chi^2_{10}$ ($\nu = 10$):

  - Mean $= 10$; $\quad$ Variance $= 2(10) = 20$; $\quad$ SD $= \sqrt{20} \approx 4.4721$.

  - Skewness $= \sqrt{8 / 10} = \sqrt{0.8} \approx 0.8944$ (moderately right-skewed).

- **Student's $t$:** For $t_6$ ($\nu = 6$):

  - Mean $= 0$; $\quad$ Variance $= \dfrac{6}{6 - 2} = 1.5$; $\quad$ SD $= \sqrt{1.5} \approx 1.2247$ (wider than $N(0, 1)$'s SD $= 1$!).

  - Excess kurtosis $= \dfrac{6}{6 - 4} = 3$ (so $\beta_2 = 6$, double Normal's $\beta_2 = 3$—much heavier tails!).

- **Snedecor's $F$:** For $F_{5, 10}$ ($\nu_1 = 5, \nu_2 = 10$):

  - Mean $= \dfrac{10}{10 - 2} = \dfrac{10}{8} = 1.25$.

  - Variance $= \dfrac{2(10^2)(5 + 10 - 2)}{5(10 - 2)^2(10 - 4)} = \dfrac{2600}{1920} = \dfrac{65}{48} \approx 1.3542$.

---

### Example 2: Identifying the Distribution & Degrees of Freedom

Suppose $Z_1, Z_2, Z_3, Z_4, Z_5$ are i.i.d. $N(0, 1)$:

- $U = Z_1^2 + Z_2^2 \implies U \sim \chi^2_2$.

- $V = Z_3^2 + Z_4^2 + Z_5^2 \implies V \sim \chi^2_3$ (independent of $U$!).

- $U + V \sim \chi^2_{2 + 3} = \chi^2_5$.

- $\dfrac{U / 2}{V / 3} \sim F_{2, 3}$, and its reciprocal $\dfrac{V / 3}{U / 2} \sim F_{3, 2}$.

- If $Z_0 \sim N(0, 1)$ is independent of $V$, then $\dfrac{Z_0}{\sqrt{V / 3}} \sim t_3$, and its square $\dfrac{Z_0^2}{V / 3} \sim F_{1, 3}$!

---

### Example 3: Reading Lower-Tail $F$ Critical Values via Reciprocal Symmetry

Suppose you need the lower $5\%$ critical value $F_{0.05;\; 5, 10}$ (area $0.05$ to the left), while printed $F$-tables only list **upper** $5\%$ critical values.

- Use the reciprocal property: $F_{\text{lower } 0.05;\; 5, 10} = \dfrac{1}{F_{\text{upper } 0.05;\; 10, 5}}$ (swap $\nu_1 = 5$ and $\nu_2 = 10$!).

- Most textbooks only print upper tails precisely because this identity gives all lower tails for free!

---

## 8. Common Mistakes and Misconceptions

- **Swapping $\nu_1$ and $\nu_2$ in $F_{\nu_1, \nu_2}$.**

  - *Fix:* $\nu_1$ is always the **numerator** df and $\nu_2$ is the **denominator** df; notice $E[F]$ depends *only* on $\nu_2$!

- **Using $\chi^2$ or $t$ for negative/positive confusion.**

  - *Fix:* $\chi^2$ and $F$ are **strictly non-negative** ($[0, \infty)$); $t$ is **symmetric over $(-\infty, \infty)$**.

- **Forgetting to divide by $\nu$ inside $t$ and $F$.**

  - *Fix:* $t = Z / \sqrt{V / \nu}$ (NOT $Z / \sqrt{V}$); $F = (U/\nu_1)/(V/\nu_2)$ (NOT $U/V$!).

- **Thinking $t_{\nu}$ has smaller variance than $N(0, 1)$.**

  - *Fix:* $\text{Var}(t_\nu) = \frac{\nu}{\nu - 2} > 1$, so $t_\nu$ has **heavier tails** and a slightly **flatter peak** than $N(0, 1)$.

- **Assuming $\text{df} = n$ for sample variance $S^2$.**

  - *Fix:* Estimating $\mu$ with $\bar{X}$ costs $1$ degree of freedom, so $(n - 1)S^2/\sigma^2 \sim \chi^2_{n - 1}$.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Parameter (population constant) vs. statistic (sample RV); SE = SD of a sampling distribution.
- [ ] $\chi^2_{\nu} = \sum_{i=1}^{\nu} Z_i^2$: support $[0, \infty)$, $E = \nu$, $\text{Var} = 2\nu$, additive, $\frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}$.
- [ ] $t_{\nu} = Z / \sqrt{V / \nu}$ ($Z \perp V$): symmetric at $0$, $\text{Var} = \frac{\nu}{\nu - 2} > 1$ ($\nu > 2$), heavier tails than $N(0,1)$, $\to N(0,1)$ as $\nu \to \infty$, $t_1 =$ Cauchy.
- [ ] $F_{\nu_1, \nu_2} = (U/\nu_1)/(V/\nu_2)$ ($U \perp V$): support $[0, \infty)$, $E = \frac{\nu_2}{\nu_2 - 2}$, reciprocal symmetry $1/F_{\nu_1,\nu_2} \sim F_{\nu_2,\nu_1}$.
- [ ] Golden link: $T \sim t_{\nu} \implies T^2 \sim F_{1, \nu}$.

### Likely Exam Questions and Short Answers

- **Q: Define $\chi^2_{\nu}$, $t_{\nu}$, and $F_{\nu_1, \nu_2}$ in terms of independent Standard Normal variables.**

  - **A:** $\chi^2_{\nu} = \sum_{i=1}^{\nu} Z_i^2$; $\;t_{\nu} = Z / \sqrt{V/\nu}$ with independent $V \sim \chi^2_{\nu}$; $\;F_{\nu_1, \nu_2} = (U/\nu_1)/(V/\nu_2)$ with independent $U \sim \chi^2_{\nu_1}, V \sim \chi^2_{\nu_2}$.

- **Q: How does Student's $t$-distribution compare to the Standard Normal $N(0, 1)$?**

  - **A:** Both are symmetric and bell-shaped around $0$, but $t_{\nu}$ has a lower peak and **heavier tails** ($\text{Var} = \frac{\nu}{\nu - 2} > 1$ for $\nu > 2$) to account for estimating unknown $\sigma$ with $S$. As $\nu \to \infty$, $t_{\nu} \to N(0, 1)$.

- **Q: State the exact relationship between the $t$-distribution and the $F$-distribution.**

  - **A:** If $T \sim t_{\nu}$, then $T^2 \sim F_{1, \nu}$ (because $T^2 = \frac{Z^2 / 1}{V / \nu}$, where $Z^2 \sim \chi^2_1$ is independent of $V \sim \chi^2_{\nu}$).

- **Q: State the mean and variance of $\chi^2_{\nu}$ and state which classic applications use $\chi^2$, $t$, and $F$.**

  - **A:** $E[\chi^2_{\nu}] = \nu$, $\text{Var}(\chi^2_{\nu}) = 2\nu$. Uses: $\chi^2$ (goodness-of-fit, independence of attributes, single variance), $t$ (means with unknown $\sigma$, CIs), $F$ (two-variance comparison, ANOVA).
