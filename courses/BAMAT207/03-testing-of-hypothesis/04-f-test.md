---
title: "F-Test for Equality of Two Population Variances"
summary: "Snedecor's F-test for comparing two population variances covering numerator ordering conventions, reciprocal critical-value rules, normality sensitivity warning, R var.test syntax, three worked numericals (linking directly to pooled vs. Welch t-tests), and ANOVA/regression previews."
---

## 1. Plain-Language Intuition

- While $Z$-tests and $t$-tests compare **centers** (means $\mu_1$ vs. $\mu_2$), the **$F$-test** compares **spread** (variances $\sigma_1^2$ vs. $\sigma_2^2$): *"Is Machine A more consistent than Machine B?"*

- Because we compare variances by taking a **ratio** ($F = s_1^2 / s_2^2$), equality corresponds to **$F \approx 1$** (not $0$!).

- Values far above $1$ (or far below $1$ in a two-tailed test) contradict $H_0 : \sigma_1^2 = \sigma_2^2$.

---

## 2. Theory, Assumptions, and Test Statistic

### 2.1 Assumptions

- Two **independent** random samples of sizes $n_1$ and $n_2$.

- **Both underlying populations are Normally distributed** (see warning below!).

> [!WARNING]
> **Severe normality sensitivity!** Unlike the $t$-test (which tolerates moderate skewness once $n$ is decent), the classical $F$-test for variances is **extremely sensitive to non-normality**—heavy tails can inflate Type I error drastically even for large samples! In real-world non-Normal data, practitioners often prefer Levene's test or the Brown–Forsythe test.

---

### 2.2 Test Statistic and Hypotheses

Under $H_0 : \sigma_1^2 = \sigma_2^2$ (i.e., $\sigma_1^2 / \sigma_2^2 = 1$), the ratio of the two unbiased sample variances follows Snedecor's $F$-distribution:

$$F = \frac{s_1^2}{s_2^2} \sim F_{\nu_1, \nu_2}, \qquad \nu_1 = n_1 - 1,\quad \nu_2 = n_2 - 1.$$

*(Check: Remember $s_i^2 = \frac{1}{n_i - 1}\sum(x - \bar{x}_i)^2$ — the **sample variance**, NOT the standard deviation $s_i$! Never forget to square $s_i$!)*

---

### 2.3 Two-Tailed vs. One-Tailed Ordering Convention

Printed $F$-tables usually list **only upper-tail critical values** $F_{\alpha;\; \nu_1, \nu_2}$ (area $\alpha$ to the right). Handle the two cases cleanly:

| Test Type | Hypotheses | How to Compute $F$ | Rejection Rule (Level $\alpha$) |
| :--- | :--- | :--- | :--- |
| **Two-tailed** | $H_0: \sigma_1^2 = \sigma_2^2$ vs. $H_1: \sigma_1^2 \ne \sigma_2^2$ | **Convention:** put **larger** $s^2$ in numerator ($F \ge 1$) | Reject if $F \ge F_{\alpha/2;\; \nu_{\text{num}},\, \nu_{\text{den}}}$ |
| **Two-tailed (fixed order)** | Same | Keep $F = s_1^2 / s_2^2$ in fixed order | Reject if $F \le F_{1-\alpha/2;\; \nu_1, \nu_2}$ or $F \ge F_{\alpha/2;\; \nu_1, \nu_2}$ |
| **Right-tailed** | $H_0: \sigma_1^2 \le \sigma_2^2$ vs. $H_1: \sigma_1^2 > \sigma_2^2$ | **Fixed order:** $F = s_1^2 / s_2^2$ | Reject if $F \ge F_{\alpha;\; \nu_1, \nu_2}$ |
| **Left-tailed** | $H_0: \sigma_1^2 \ge \sigma_2^2$ vs. $H_1: \sigma_1^2 < \sigma_2^2$ | Flip to $F = s_2^2 / s_1^2$ (or keep $s_1^2/s_2^2$) | Reject if $s_2^2/s_1^2 \ge F_{\alpha;\; \nu_2, \nu_1}$ (or $s_1^2/s_2^2 \le 1/F_{\alpha;\; \nu_2, \nu_1}$) |

### 2.4 Reciprocal Critical-Value Rule

To get any **lower-tail** $F$ critical value from an **upper-tail** table, take the reciprocal **and swap the degrees of freedom**:

$$F_{1 - \alpha;\; \nu_1, \nu_2} = \frac{1}{F_{\alpha;\; \nu_2, \nu_1}}.$$

*(Note: Using the "larger $s^2$ on top" shortcut for a two-tailed test means your **upper** threshold is $F_{\alpha/2;\; \nu_{\text{num}}, \nu_{\text{den}}}$—do NOT forget it is $\alpha/2$, NOT $\alpha$!)*

---

## 3. Fully Worked Numericals

### Example 1: Two-Tailed $F$-Test Preceding Pooled vs. Welch $t$-Test

Recall the two manufacturing methods from Topic 3 (`Student's t-Tests`, Example 2):

- **Method A:** $n_A = 6$, $s_A^2 = 5.6000$ ($\text{df}_A = 5$).

- **Method B:** $n_B = 8$, $s_B^2 = 6.0000$ ($\text{df}_B = 7$).

Test $H_0 : \sigma_A^2 = \sigma_B^2$ vs. $H_1 : \sigma_A^2 \ne \sigma_B^2$ at $\alpha = 0.05$ to decide whether a pooled $t$-test is justified.

**Solution.**

- **Put larger variance on top ($s_B^2 > s_A^2$):**

$$F = \frac{s_B^2}{s_A^2} = \frac{6.0000}{5.6000} \approx 1.0714, \qquad \nu_{\text{num}} = 7,\quad \nu_{\text{den}} = 5.$$

- **Critical value (two-tailed, so use $\alpha/2 = 0.025$!):**

$$F_{0.025;\; 7, 5} = 6.8531.$$

  - *(Also note lower critical value for $s_A^2 / s_B^2$: $F_{0.975;\; 5, 7} = 1 / F_{0.025;\; 7, 5} = 1 / 6.8531 \approx 0.1459$.)*

- **Decision:** $1.0714 < 6.8531$ (and $p = 0.9738 \gg 0.05$) $\implies$ **Fail to reject $H_0$**.

- **Conclusion:** No evidence that the population variances differ; using the **pooled** two-sample $t$-test in Topic 3 is statistically justified!

---

### Example 2: Two-Tailed $F$-Test (Rejecting Equal Variances)

Two filling lines are checked for consistency (variance of fill volume in mL$^2$):

- **Line 1:** $n_1 = 10$, $s_1^2 = 18.4$ ($\nu_1 = 9$).

- **Line 2:** $n_2 = 12$, $s_2^2 = 4.0$ ($\nu_2 = 11$).

Test $H_0 : \sigma_1^2 = \sigma_2^2$ vs. $H_1 : \sigma_1^2 \ne \sigma_2^2$ at $\alpha = 0.05$.

**Solution.**

- **Test statistic** (larger variance already on top):

$$F = \frac{18.4}{4.0} = 4.60, \qquad \nu_1 = 9,\quad \nu_2 = 11.$$

- **Critical values ($\alpha/2 = 0.025$):**

  - Upper: $F_{0.025;\; 9, 11} = 3.5879$.

  - Lower (for reference): $F_{0.975;\; 9, 11} = 1 / F_{0.025;\; 11, 9} = 1 / 3.9121 \approx 0.2556$.

- **Decision:** $F = 4.60 > 3.5879$ (and $p = 0.02052 < 0.05$) $\implies$ **Reject $H_0$**.

- **Conclusion:** Significant evidence at the $5\%$ level that the two filling lines have different variances—Line 2 is noticeably more consistent. *(To compare their mean fill volumes, use **Welch's** $t$-test, NOT pooled $t$!)*

---

### Example 3: One-Tailed (Right-Tailed) $F$-Test

A company claims a newly installed machine has **smaller variance** in part thickness than the old machine (equivalently, $\sigma_{\text{old}}^2 > \sigma_{\text{new}}^2$):

- **Old machine:** $n_1 = 9$, sample **SD** $s_1 = 6.5\,\mu\text{m}$.

- **New machine:** $n_2 = 11$, sample **SD** $s_2 = 3.5\,\mu\text{m}$.

Test at $\alpha = 0.05$.

**Solution.**

- **Hypotheses:** $H_0 : \sigma_1^2 \le \sigma_2^2$ vs. $H_1 : \sigma_1^2 > \sigma_2^2$ (right-tailed).

- **Square the SDs first!** $s_1^2 = (6.5)^2 = 42.25$; $\quad s_2^2 = (3.5)^2 = 12.25$.

- **Test statistic:**

$$F = \frac{42.25}{12.25} \approx 3.4490, \qquad \nu_1 = 8,\quad \nu_2 = 10.$$

- **Critical value (one-tailed, so use full $\alpha = 0.05$!):**

$$F_{0.05;\; 8, 10} = 3.0717.$$

- **Decision:** $3.4490 > 3.0717$ (and $p = 0.03542 < 0.05$) $\implies$ **Reject $H_0$**.

- **Conclusion:** Sufficient evidence at the $5\%$ level that the new machine produces parts with significantly lower variance.

---

## 4. Preview: Beyond Two Variances

The $F$-test powers much more than two-sample variance checks:

- **ANOVA (Module 5):** $F = \dfrac{\text{MS}_{\text{between}}}{\text{MS}_{\text{within}}}$ tests whether 3 or more group means are equal!

- **Regression (Module 4):** $F = \dfrac{\text{MS}_{\text{regression}}}{\text{MS}_{\text{residual}}}$ tests whether the regression model explains significant variance overall!

---

## 5. R Lab Tie-In

```r
# Two-tailed F-test comparing variances of B and A (from Example 1)
var.test(B, A)                                   # F = 1.0714, df = (7, 5), p = 0.9738

# One-tailed test H1: var(old) > var(new)
var.test(old_sample, new_sample, alternative = "greater", conf.level = 0.95)

# Upper critical value in R: qf(1 - alpha, df1, df2)
qf(0.975, df1 = 9, df2 = 11)                     # 3.5879
```

---

## 6. Common Mistakes and Misconceptions

- **Dividing sample SDs ($s_1 / s_2$) instead of sample variances ($s_1^2 / s_2^2$).**

  - *Fix:* Read the question carefully! If SD ($s$) is given, **square both** before dividing!

- **Using $F_{0.05}$ instead of $F_{0.025}$ for a two-tailed $\alpha = 0.05$ test with larger $s^2$ on top.**

  - *Fix:* Putting the larger $s^2$ on top folds the left rejection tail onto the right—you still split $\alpha$ into $\alpha/2 = 0.025$ per tail!

- **Forgetting to swap $\nu_1$ and $\nu_2$ in the reciprocal formula.**

  - *Fix:* $F_{1 - \alpha;\; \nu_1, \nu_2} = 1 / F_{\alpha;\; \nu_2, \nu_1}$ — **flip the df order!**

- **Blindly running a one-tailed test with "larger $s^2$ on top."**

  - *Fix:* Only put the larger $s^2$ on top automatically for **two-tailed** tests. For one-tailed tests, $H_1$ dictates which variance goes in the numerator!

- **Ignoring non-normality.**

  - *Fix:* The $F$-test assumes both populations are Normal; outliers and heavy tails break it.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] $F = s_1^2 / s_2^2 \sim F_{n_1 - 1,\; n_2 - 1}$ under $H_0 : \sigma_1^2 = \sigma_2^2$.
- [ ] Always square SDs into variances before dividing!
- [ ] Two-tailed convention: larger $s^2$ on top, compare against $F_{\alpha/2;\; \nu_{\text{num}}, \nu_{\text{den}}}$.
- [ ] Reciprocal rule: $F_{1 - \alpha;\; \nu_1, \nu_2} = 1 / F_{\alpha;\; \nu_2, \nu_1}$.
- [ ] Assumption: independent Normal populations (very sensitive to non-normality!).
- [ ] R function: `var.test(x, y)`.

### Likely Exam Questions and Short Answers

- **Q: Why must we square $s_1$ and $s_2$ when computing the $F$-statistic?**

  - **A:** Because the $F$-distribution is defined as the ratio of two scaled Chi-square variables, and $(n - 1)S^2 / \sigma^2 \sim \chi^2_{n - 1}$ involves sample *variances* $S^2$, not standard deviations $S$.

- **Q: Given $F_{0.025;\; 11, 9} = 3.9121$, find the lower critical value $F_{0.975;\; 9, 11}$.**

  - **A:** $F_{0.975;\; 9, 11} = \dfrac{1}{F_{0.025;\; 11, 9}} = \dfrac{1}{3.9121} \approx 0.2556$.

- **Q: How does an $F$-test help choose between pooled and Welch's two-sample $t$-test?**

  - **A:** Failing to reject $H_0 : \sigma_1^2 = \sigma_2^2$ supports using the pooled $t$-test; rejecting $H_0$ indicates unequal variances, requiring Welch's $t$-test.
