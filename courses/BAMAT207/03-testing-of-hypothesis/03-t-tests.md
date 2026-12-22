---
title: "Student's t-Tests (One-Sample, Two-Sample, and Paired)"
summary: "Why Student's t replaces Z when sigma is unknown, complete formulas and R syntax for one-sample, pooled and Welch two-sample, and paired t-tests, Z-vs-t decision table, and fully worked numericals."
---

## 1. Why Student's $t$ Replaces $Z$

- In real experiments, the population standard deviation $\sigma$ is almost always **unknown**.

- Replacing $\sigma$ with the sample standard deviation $s = \sqrt{\dfrac{1}{n - 1}\sum_{i=1}^n (x_i - \bar{x})^2}$ introduces **extra randomness**—especially when $n$ is small ($n < 30$).

- Therefore, for a Normal population with unknown $\sigma$, the standardized statistic follows **Student's $t$-distribution** (heavier tails than $N(0, 1)$!) rather than $Z$:

$$t = \frac{\bar{X} - \mu_0}{S / \sqrt{n}} \sim t_{n - 1}.$$

- **Core assumption:** underlying population(s) are **approximately Normal** (crucial for small $n < 15$; fairly robust to mild non-normality for $n \ge 30$).

---

## 2. Z-Test vs. t-Test Decision Table

| Question | Answer | Test to Use |
| :--- | :--- | :--- |
| Is $\sigma$ **known**? | Yes (Normal pop., or $n \ge 30$) | **Z-test** |
| Is $\sigma$ **unknown**? | Small sample ($n < 30$), Normal pop. | **t-test** |
| Is $\sigma$ **unknown**? | Large sample ($n \ge 30$) | **t-test** (exact/preferred; Z closely approximates it) |
| Testing **proportions**? | Large $np_0, nq_0 \ge 10$ | **Z-test** (never $t$!) |
| Two samples: **same subjects** before/after? | Yes (dependent pairs) | **Paired t-test** ($\text{df} = n - 1$) |
| Two samples: **independent** groups, $\sigma_1^2 \approx \sigma_2^2$? | Yes (confirmed by $F$-test!) | **Pooled two-sample t-test** ($\text{df} = n_1 + n_2 - 2$) |
| Two samples: **independent** groups, $\sigma_1^2 \ne \sigma_2^2$? | Unequal variances | **Welch's t-test** (R's default!) |

---

## 3. Formulas for All Three $t$-Tests

### 3.1 One-Sample $t$-Test

- **Hypotheses:** $H_0 : \mu = \mu_0$ vs. $H_1 : \mu \ne \mu_0$ (or $<$, $>$).

- **Statistic and degrees of freedom:**

$$t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \qquad \text{df} = n - 1.$$

---

### 3.2 Two-Sample Independent $t$-Test (Pooled vs. Welch)

- **Assumes:** Two **independent** random samples from Normal populations ($H_0 : \mu_1 = \mu_2$, or $\mu_1 - \mu_2 = \delta_0$).

**Version A — Pooled (equal variances assumed: $\sigma_1^2 = \sigma_2^2$):**

- Pooled sample variance (weighted average of $s_1^2$ and $s_2^2$ by their degrees of freedom!):

$$s_p^2 = \frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}.$$

- Test statistic and degrees of freedom:

$$t = \frac{\bar{x}_1 - \bar{x}_2}{s_p \sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}}, \qquad \text{df} = n_1 + n_2 - 2.$$

**Version B — Welch's (unequal variances: $\sigma_1^2 \ne \sigma_2^2$, safest default!):**

- Test statistic:

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}}}.$$

- **Welch–Satterthwaite degrees of freedom:**

$$\text{df} = \frac{\left(\dfrac{s_1^2}{n_1} + \dfrac{s_2^2}{n_2}\right)^2}{\dfrac{(s_1^2 / n_1)^2}{n_1 - 1} + \dfrac{(s_2^2 / n_2)^2}{n_2 - 1}}$$

*(For manual table lookups, round down to the nearest integer—conservative! R uses the exact fractional df.)*

---

### 3.3 Paired $t$-Test (Dependent Samples)

- **Use when:** Each observation $x_i$ is naturally matched to one $y_i$ (before/after on the *same* unit, left/right eye, matched twins, same algorithm on the *same* benchmark inputs).

- **Core idea:** Compute differences **$d_i = x_i - y_i$** ($i = 1, \ldots, n$), collapsing two columns into a **single one-sample $t$-test** on $d_i$!

- **Statistic and degrees of freedom** ($H_0 : \mu_d = 0$, or $\mu_d = \delta_0$):

$$t = \frac{\bar{d} - 0}{s_d / \sqrt{n}}, \qquad \text{df} = n - 1,$$

where $\bar{d} = \dfrac{1}{n}\sum d_i$ and $s_d = \sqrt{\dfrac{1}{n - 1}\sum (d_i - \bar{d})^2}$.

---

## 4. Fully Worked Numericals (All 3 $t$-Tests!)

### Example 1: One-Sample $t$-Test

Eight steel rods have breaking strengths (kN): $51, 47, 50, 48, 46, 52, 49, 45$. Test whether the population mean breaking strength is $50$ kN at $\alpha = 0.05$.

**Solution.**

- **Hypotheses:** $H_0 : \mu = 50$ vs. $H_1 : \mu \ne 50$ (two-tailed).

- **Sample statistics** ($n = 8$):

  - Sum $= 51 + 47 + 50 + 48 + 46 + 52 + 49 + 45 = 388 \implies \bar{x} = \dfrac{388}{8} = 48.5$ kN.

  - Sum of squared deviations $\sum(x_i - 48.5)^2$:

    $(2.5)^2 + (-1.5)^2 + (1.5)^2 + (-0.5)^2 + (-2.5)^2 + (3.5)^2 + (0.5)^2 + (-3.5)^2$

    $= 6.25 + 2.25 + 2.25 + 0.25 + 6.25 + 12.25 + 0.25 + 12.25 = 42.0$.

  - Sample variance: $s^2 = \dfrac{42.0}{8 - 1} = \dfrac{42}{7} = 6.0 \implies s = \sqrt{6} \approx 2.4495$.

  - Standard error: $\text{SE} = \dfrac{s}{\sqrt{8}} = \sqrt{\dfrac{6}{8}} = \sqrt{0.75} \approx 0.8660$.

- **Test statistic:**

$$t = \frac{48.5 - 50}{0.8660} = \frac{-1.5}{\sqrt{3}/2} = -\sqrt{3} \approx -1.7321, \qquad \text{df} = 7.$$

- **Critical value & $p$-value:** $t_{0.025, 7} = 2.3646$.

  - Since $|-1.7321| = 1.7321 < 2.3646$ (and $p = 0.1269 > 0.05$), **fail to reject $H_0$**.

- **Conclusion:** Insufficient evidence at the $5\%$ level that the mean breaking strength differs from $50$ kN.

---

### Example 2: Two-Sample Independent $t$-Test (Pooled AND Welch!)

Two independent manufacturing methods yield outputs (units/hr):

- **Method A** ($n_1 = 6$): $22, 25, 24, 21, 26, 20$.

- **Method B** ($n_2 = 8$): $27, 29, 25, 31, 28, 30, 26, 24$.

Test $H_0 : \mu_A = \mu_B$ vs. $H_1 : \mu_A \ne \mu_B$ at $\alpha = 0.05$ using **both** Pooled and Welch $t$-tests.

**Solution.**

- **Sample summaries:**

  - Method A: $\bar{x}_1 = \dfrac{138}{6} = 23.0$; $\quad \sum(x - 23)^2 = 1 + 4 + 1 + 4 + 9 + 9 = 28 \implies s_1^2 = \dfrac{28}{5} = 5.6000$ ($s_1 \approx 2.3664$).

  - Method B: $\bar{x}_2 = \dfrac{220}{8} = 27.5$; $\quad \sum(x - 27.5)^2 = 0.25 + 2.25 + 6.25 + 12.25 + 0.25 + 6.25 + 2.25 + 12.25 = 42 \implies s_2^2 = \dfrac{42}{7} = 6.0000$ ($s_2 \approx 2.4495$).

  - *(In Topic 4, the $F$-test confirms $s_1^2$ and $s_2^2$ do not differ significantly: $F = 1.0714, p = 0.9738$!)*

- **Method A — Pooled $t$-test:**

$$s_p^2 = \frac{5(5.6) + 7(6.0)}{6 + 8 - 2} = \frac{28 + 42}{12} = \frac{70}{12} \approx 5.8333 \implies s_p \approx 2.4152.$$

$$\text{SE}_{\text{pool}} = 2.4152\sqrt{\frac{1}{6} + \frac{1}{8}} = \sqrt{5.8333 \times \frac{7}{24}} \approx 1.3044.$$

$$t = \frac{23.0 - 27.5}{1.3044} = \frac{-4.5}{1.3044} \approx -3.4499, \qquad \text{df} = 12.$$

  - Critical value $t_{0.025, 12} = 2.1788$; $p = 0.00481 < 0.05$ $\implies$ **Reject $H_0$**.

- **Method B — Welch's $t$-test:**

$$\text{SE}_W = \sqrt{\frac{5.6}{6} + \frac{6.0}{8}} = \sqrt{0.9333 + 0.7500} = \sqrt{1.6833} \approx 1.2974.$$

$$t_W = \frac{-4.5}{1.2974} \approx -3.4684.$$

$$\text{df}_W = \frac{(0.9333 + 0.7500)^2}{\frac{(0.9333)^2}{5} + \frac{(0.7500)^2}{7}} = \frac{2.8336}{0.17422 + 0.08036} \approx 11.131.$$

  - Critical value $t_{0.025, 11} = 2.2010$ (exact df $11.131$: $2.1978$); $p = 0.00517 < 0.05$ $\implies$ **Reject $H_0$**.

- **Conclusion:** Both tests agree strongly—Method B produces significantly higher mean output than Method A!

---

### Example 3: Paired $t$-Test (Right-Tailed)

Six database queries were timed (ms) **before** and **after** adding an index:

| Query | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Before ($x_i$)** | $48$ | $52$ | $46$ | $55$ | $50$ | $49$ |
| **After ($y_i$)** | $44$ | $49$ | $45$ | $50$ | $46$ | $48$ |
| **$d_i = x_i - y_i$** | **$+4$** | **$+3$** | **$+1$** | **$+5$** | **$+4$** | **$+1$** |

Test at $\alpha = 0.05$ whether the index **reduces** latency (i.e., $\mu_d = \mu_{\text{before}} - \mu_{\text{after}} > 0$).

**Solution.**

- **Hypotheses:** $H_0 : \mu_d \le 0$ vs. $H_1 : \mu_d > 0$ (right-tailed).

- **Difference statistics** ($n = 6$ pairs, $\text{df} = 5$):

  - $\bar{d} = \dfrac{4 + 3 + 1 + 5 + 4 + 1}{6} = \dfrac{18}{6} = 3.0$ ms.

  - $\sum(d_i - 3)^2 = 1 + 0 + 4 + 4 + 1 + 4 = 14 \implies s_d^2 = \dfrac{14}{5} = 2.8 \implies s_d \approx 1.6733$.

  - $\text{SE} = \dfrac{1.6733}{\sqrt{6}} = \sqrt{\dfrac{2.8}{6}} \approx 0.6831$.

- **Test statistic:**

$$t = \frac{3.0 - 0}{0.6831} \approx +4.3916, \qquad \text{df} = 5.$$

- **Decision:** One-tailed critical value $t_{0.05, 5} = 2.0150$. Since $4.3916 > 2.0150$ (and $p = 0.00354 < 0.05$), **reject $H_0$**.

- **Conclusion:** Strong evidence at the $5\%$ level that adding the index reduces mean query latency!

---

## 5. R Lab Tie-In (Exact Verified Calls)

```r
# 1. One-sample t-test
t.test(x, mu = 50)                                  # t = -1.7321, df = 7, p = 0.1269

# 2. Two-sample pooled t-test (equal variances)
t.test(A, B, var.equal = TRUE)                      # t = -3.4499, df = 12, p = 0.004806

# 3. Two-sample Welch t-test (R's DEFAULT!)
t.test(A, B, var.equal = FALSE)                     # t = -3.4684, df = 11.131, p = 0.005167

# 4. Paired t-test (right-tailed)
t.test(before, after, paired = TRUE, alternative = "greater")  # t = 4.3916, df = 5, p = 0.003539
```

*(By default, R runs **Welch's** $t$-test (`var.equal = FALSE`), which is safer than assuming equal variances without checking!)*

---

## 6. Common Mistakes and Misconceptions

- **Running an independent two-sample $t$-test on paired before/after data.**

  - *Why it hurts:* Query-to-query baseline variation hides the real improvement! Pairing eliminates between-subject noise and shrinks SE dramatically.

- **Using $\text{df} = 2n - 2$ for a paired $t$-test.**

  - *Fix:* Paired data collapses to **one** column of $n$ differences, so **$\text{df} = n - 1$**!

- **Simple-averaging variances $s_p^2 = \frac{s_1^2 + s_2^2}{2}$ when $n_1 \ne n_2$.**

  - *Fix:* Only equal to the pooled variance when $n_1 = n_2$! Always weight by $(n_i - 1)$.

- **Forgetting `paired = TRUE` or `var.equal = TRUE` in R's `t.test()`.**

  - *Fix:* R defaults to `paired = FALSE` and `var.equal = FALSE` (Welch).

- **Using $s_d = \sqrt{s_1^2 + s_2^2}$ in a paired test.**

  - *Fix:* Because $X$ and $Y$ are correlated, $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y) - 2\text{Cov}(X, Y)$. Compute $d_i$ first and find $s_d$ directly from the $d_i$ column!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] One-sample $t$: $(\bar{x} - \mu_0)/(s/\sqrt{n})$, $\text{df} = n - 1$.
- [ ] Pooled two-sample $t$: $s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$, $\text{df} = n_1 + n_2 - 2$.
- [ ] Welch's two-sample $t$: SE $= \sqrt{s_1^2/n_1 + s_2^2/n_2}$ + Welch–Satterthwaite df formula.
- [ ] Paired $t$: $d_i = x_i - y_i$, $t = \bar{d}/(s_d/\sqrt{n})$, $\text{df} = n - 1$.
- [ ] Assumption: Normal population(s); unknown $\sigma$.
- [ ] R default: `t.test(x, y)` runs **Welch's** unpaired two-sided test.

### Likely Exam Questions and Short Answers

- **Q: When must you choose a paired $t$-test over an independent two-sample $t$-test?**

  - **A:** When the two samples consist of naturally matched pairs measured on the same subjects/units (e.g., before/after measurements), making the two samples dependent.

- **Q: What are the degrees of freedom for (a) one-sample $t$ ($n=10$), (b) pooled two-sample $t$ ($n_1=10, n_2=12$), (c) paired $t$ ($10$ pairs)?**

  - **A:** (a) $10 - 1 = 9$, (b) $10 + 12 - 2 = 20$, (c) $10 - 1 = 9$.

- **Q: Why is Welch's $t$-test generally preferred over the pooled $t$-test as a default?**

  - **A:** It does not require the often-violated assumption $\sigma_1^2 = \sigma_2^2$, yet loses almost no power when variances actually happen to be equal.
