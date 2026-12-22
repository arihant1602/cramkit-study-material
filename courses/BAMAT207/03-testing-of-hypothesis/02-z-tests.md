---
title: "Parametric Z-Tests for Means and Proportions"
summary: "Assumptions, standard-error derivations, critical-value tables, R syntax, and fully worked numericals for all four Z-tests: single mean, two independent means, single proportion, and two proportions (highlighting pooled vs. unpooled SE)."
---

## 1. When to Use a Z-Test

A **Z-test** uses the Standard Normal distribution $N(0, 1)$ as the null sampling distribution of its test statistic:

- **For means:** population $\sigma$ is **known** (any $n$ if Normal; $n \ge 30$ via CLT if non-Normal) — *or* $n \ge 30$ large enough that sample SD $s$ safely approximates $\sigma$.

- **For proportions:** large sample satisfying **$n p_0 \ge 10$ and $n(1 - p_0) \ge 10$** (some textbooks allow $\ge 5$), so CLT makes $\hat{p}$ approximately Normal.

### Standard Normal Critical Values Table (Memorize!)

| Significance Level $\alpha$ | One-Tailed ($<$ or $>$) | Two-Tailed ($\ne$) |
| :--- | :--- | :--- |
| **$0.10$ ($10\%$)** | $-1.2816$ or $+1.2816$ | $\pm 1.6449$ |
| **$0.05$ ($5\%$)** | $-1.6449$ or $+1.6449$ | $\pm 1.9600$ |
| **$0.01$ ($1\%$)** | $-2.3263$ or $+2.3263$ | $\pm 2.5758$ |

### Rejection & $p$-Value Rules (Universal for All 4 Z-Tests)

- **Two-tailed ($H_1 : \ne$):** Reject if $|Z_{\text{calc}}| \ge z_{\alpha/2}$; $\quad p = 2\,[1 - \Phi(|Z_{\text{calc}}|)]$.

- **Left-tailed ($H_1 : <$):** Reject if $Z_{\text{calc}} \le -z_{\alpha}$; $\quad p = \Phi(Z_{\text{calc}})$.

- **Right-tailed ($H_1 : >$):** Reject if $Z_{\text{calc}} \ge +z_{\alpha}$; $\quad p = 1 - \Phi(Z_{\text{calc}})$.

---

## 2. Summary of All Four Z-Tests

| Z-Test | Null Hypothesis $H_0$ | Test Statistic $Z$ | Standard Error (SE) Derivation Note |
| :--- | :--- | :--- | :--- |
| **1. One mean** | $\mu = \mu_0$ | $\dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}$ | $\text{Var}(\bar{X}) = \sigma^2 / n$ |
| **2. Two indep. means** | $\mu_1 - \mu_2 = \delta_0$ (often $0$) | $\dfrac{(\bar{x}_1 - \bar{x}_2) - \delta_0}{\sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}}$ | Indep.: $\text{Var}(\bar{X}_1 - \bar{X}_2) = \frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}$ |
| **3. One proportion** | $p = p_0$ | $\dfrac{\hat{p} - p_0}{\sqrt{\frac{p_0(1 - p_0)}{n}}}$ | Under $H_0$, $X \sim B(n, p_0) \implies \text{Var}(\hat{p}) = \frac{p_0(1-p_0)}{n}$ |
| **4. Two proportions** | $p_1 = p_2$ | $\dfrac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1 - \hat{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}$ | Pooled $\hat{p} = \dfrac{x_1 + x_2}{n_1 + n_2}$ under $H_0$ |

> [!WARNING]
> **Pooled vs. Unpooled SE for Proportions (Classic Exam Trap!):**
>
> - **Hypothesis test ($H_0 : p_1 = p_2$):** Because $H_0$ assumes a *single common* $p$, **pool** the samples: $\hat{p} = \dfrac{x_1 + x_2}{n_1 + n_2}$ and use $\text{SE}_{\text{pool}} = \sqrt{\hat{p}(1 - \hat{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}$.
>
> - **Confidence interval for $p_1 - p_2$:** There is *no* $H_0$ forcing $p_1 = p_2$, so use the **unpooled** $\text{SE}_{\text{CI}} = \sqrt{\frac{\hat{p}_1(1-\hat{p}_1)}{n_1} + \frac{\hat{p}_2(1-\hat{p}_2)}{n_2}}$!
>
> - Similarly, in a **single-proportion test**, use **$p_0$** (from $H_0$) in the denominator—**NOT** $\hat{p}$! (In a CI, use $\hat{p}$.)

---

## 3. Fully Worked Numericals (All 4 Z-Tests!)

### Example 1: Single-Sample Mean Z-Test

A battery maker claims average lifetime is $\mu = 500$ hours, with known population $\sigma = 25$ hours. A random sample of $n = 64$ batteries yields $\bar{x} = 493$ hours. Test at $\alpha = 0.05$ whether the mean differs from $500$ hours (and also check the left-tailed test).

**Solution.**

- **Step 1 (Hypotheses):** $H_0 : \mu = 500$ vs. $H_1 : \mu \ne 500$ (two-tailed).

- **Step 2 (Test statistic):**

$$\text{SE} = \frac{\sigma}{\sqrt{n}} = \frac{25}{\sqrt{64}} = \frac{25}{8} = 3.125.$$

$$Z = \frac{\bar{x} - \mu_0}{\text{SE}} = \frac{493 - 500}{3.125} = \frac{-7}{3.125} = -2.24.$$

- **Step 3 (Critical value & $p$-value):**

  - Two-tailed critical values at $\alpha = 0.05$: $\pm 1.96$.

  - Since $|-2.24| = 2.24 > 1.96$, **reject $H_0$**!

  - $p$-value $= 2\,\Phi(-2.24) = 2(0.01255) = 0.02509 < 0.05$. $\checkmark$

- **Step 4 (Conclusion):** There is sufficient evidence at the $5\%$ level that the true mean lifetime differs from $500$ hours.

- *(If the test had been **left-tailed**, $H_1 : \mu < 500$: critical value $= -1.6449$, $p = 0.01255 < 0.05$, also reject $H_0$!)*

---

### Example 2: Two-Sample Independent Means Z-Test

Two compilers are benchmarked on independent programs:

- **Compiler A:** $n_1 = 40$, $\bar{x}_1 = 124$ ms, $s_1 = 12$ ms.

- **Compiler B:** $n_2 = 50$, $\bar{x}_2 = 130$ ms, $s_2 = 15$ ms.

Since both samples are large ($n_1, n_2 \ge 30$), use a two-sample Z-test at $\alpha = 0.05$ to test whether mean compile times differ.

**Solution.**

- **Hypotheses:** $H_0 : \mu_1 = \mu_2$ vs. $H_1 : \mu_1 \ne \mu_2$ (two-tailed).

- **Standard error:**

$$\text{SE} = \sqrt{\frac{12^2}{40} + \frac{15^2}{50}} = \sqrt{\frac{144}{40} + \frac{225}{50}} = \sqrt{3.6 + 4.5} = \sqrt{8.1} \approx 2.8460.$$

- **Test statistic:**

$$Z = \frac{124 - 130}{2.8460} = \frac{-6}{2.8460} \approx -2.1082.$$

- **Decision:** $|-2.1082| > 1.96$ (and $p = 2\,\Phi(-2.1082) \approx 0.03501 < 0.05$) $\implies$ **Reject $H_0$**.

- **Conclusion:** Sufficient evidence at the $5\%$ level that Compiler A and Compiler B have different mean compile times.

---

### Example 3: Single-Sample Proportion Z-Test (Left-Tailed)

A cloud provider claims at least $85\%$ of support tickets are resolved within 1 hour. In a random sample of $n = 400$ tickets, $x = 324$ were resolved within 1 hour. Test the claim at $\alpha = 0.05$.

**Solution.**

- **Check CLT conditions:** $n p_0 = 400(0.85) = 340 \ge 10$ and $n(1 - p_0) = 400(0.15) = 60 \ge 10$. Valid!

- **Hypotheses:** $H_0 : p \ge 0.85$ vs. $H_1 : p < 0.85$ (left-tailed).

- **Sample proportion:** $\hat{p} = \dfrac{324}{400} = 0.81$.

- **Standard error (use $p_0 = 0.85$, NOT $\hat{p}$!):**

$$\text{SE} = \sqrt{\frac{0.85(0.15)}{400}} = \sqrt{\frac{0.1275}{400}} = \sqrt{0.00031875} \approx 0.01785.$$

- **Test statistic:**

$$Z = \frac{0.81 - 0.85}{0.01785} = \frac{-0.04}{0.01785} \approx -2.2404.$$

- **Decision:** $Z = -2.2404 < -1.6449$ (and $p = \Phi(-2.2404) \approx 0.01253 < 0.05$) $\implies$ **Reject $H_0$**.

- **Conclusion:** Sufficient evidence at the $5\%$ level that fewer than $85\%$ of tickets are resolved within 1 hour.

---

### Example 4: Two-Sample Proportions Z-Test (Two-Tailed)

Two website layouts are A/B tested for checkout conversion:

- **Layout A:** $x_1 = 168$ conversions out of $n_1 = 300$ ($\hat{p}_1 = 0.56$).

- **Layout B:** $x_2 = 132$ conversions out of $n_2 = 300$ ($\hat{p}_2 = 0.44$).

Test whether conversion rates differ at $\alpha = 0.05$.

**Solution.**

- **Hypotheses:** $H_0 : p_1 = p_2$ vs. $H_1 : p_1 \ne p_2$ (two-tailed).

- **Pooled proportion:**

$$\hat{p} = \frac{x_1 + x_2}{n_1 + n_2} = \frac{168 + 132}{300 + 300} = \frac{300}{600} = 0.50.$$

- **Pooled standard error:**

$$\text{SE}_{\text{pool}} = \sqrt{0.50(0.50)\left(\frac{1}{300} + \frac{1}{300}\right)} = \sqrt{0.25 \cdot \frac{2}{300}} = \sqrt{\frac{1}{600}} \approx 0.04082.$$

- **Test statistic:**

$$Z = \frac{0.56 - 0.44}{0.04082} = \frac{0.12}{0.04082} \approx +2.9394.$$

- **Decision:** $|2.9394| > 1.96$ (and $p = 2[1 - \Phi(2.9394)] \approx 0.00329 < 0.05$) $\implies$ **Reject $H_0$**.

- **Conclusion:** Strong evidence at the $5\%$ level that Layout A and Layout B have different conversion rates. *(Note: The unpooled SE for a CI would be $\sqrt{\frac{0.56\cdot 0.44}{300} + \frac{0.44\cdot 0.56}{300}} \approx 0.04053$—slightly different from $\text{SE}_{\text{pool}}$!)*

---

## 4. R Lab Tie-In

```r
# 1-sample mean Z-test (two-tailed)
z <- (493 - 500) / (25 / sqrt(64))
p_val <- 2 * pnorm(-abs(z))              # 0.02509

# 1-sample proportion Z-test (disable Yates CC to match exact Z^2!)
prop.test(324, 400, p = 0.85, alternative = "less", correct = FALSE)

# 2-sample proportion Z-test
prop.test(c(168, 132), c(300, 300), correct = FALSE)
```

*(Note: Base R has no built-in `z.test()`, which is why the BAMAT207 lab computes `z` manually and evaluates `pnorm()`. `prop.test(..., correct = FALSE)` reports $\chi^2 = Z^2$ with the exact same $p$-value!)*

---

## 5. Common Mistakes and Misconceptions

- **Using $\hat{p}$ in the denominator of a 1-proportion Z-test.**

  - *Fix:* Testing assumes $H_0 : p = p_0$, so use **$p_0(1 - p_0)/n$**.

- **Forgetting to pool $\hat{p}$ in a 2-proportion Z-test.**

  - *Fix:* Always pool $\hat{p} = (x_1 + x_2)/(n_1 + n_2)$ when testing $H_0 : p_1 = p_2$.

- **Forgetting to double the tail area for a two-tailed $p$-value.**

  - *Fix:* Always write `2 * pnorm(-abs(z))` for $H_1 : \ne$!

- **Using a Z-test for small $n < 30$ with unknown $\sigma$.**

  - *Fix:* Unknown $\sigma$ with small $n$ requires a **$t$-test** (next topic!).

- **Ignoring $n$ inside $\text{SE} = \sigma / \sqrt{n}$.**

  - *Fix:* Never divide by $\sigma$ alone; that standardizes one observation $X$, not the sample mean $\bar{X}$!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] $Z$ critical values ($\alpha = 0.10, 0.05, 0.01$): 1-tail `1.282, 1.645, 2.326`; 2-tail `1.645, 1.960, 2.576`.
- [ ] 1-mean: $(\bar{x} - \mu_0)/(\sigma/\sqrt{n})$.
- [ ] 2-mean: $(\bar{x}_1 - \bar{x}_2)/\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}$.
- [ ] 1-prop: $(\hat{p} - p_0)/\sqrt{p_0(1 - p_0)/n}$ (uses $p_0$!).
- [ ] 2-prop: $(\hat{p}_1 - \hat{p}_2)/\sqrt{\hat{p}(1 - \hat{p})(1/n_1 + 1/n_2)}$ (uses pooled $\hat{p}$!).
- [ ] CLT proportion condition: $np_0 \ge 10$ and $n(1 - p_0) \ge 10$.

### Likely Exam Questions and Short Answers

- **Q: Why do we use pooled $\hat{p}$ in the two-proportion Z-test but unpooled $\hat{p}_1, \hat{p}_2$ in the CI for $p_1 - p_2$?**

  - **A:** The test operates under $H_0 : p_1 = p_2$, so the best estimate of the single common proportion is $\hat{p} = (x_1 + x_2)/(n_1 + n_2)$. A CI makes no assumption that $p_1 = p_2$, so it estimates each variance separately with $\hat{p}_1$ and $\hat{p}_2$.

- **Q: In a two-tailed Z-test, $Z = -2.10$. What is the $p$-value?**

  - **A:** $p = 2\,\Phi(-2.10) = 2(0.01786) \approx 0.0357$ (reject $H_0$ at $\alpha = 0.05$, fail to reject at $\alpha = 0.01$).

- **Q: What conditions justify a single-proportion Z-test?**

  - **A:** Independent Bernoulli trials (random sample, $n/N \le 0.05$ if without replacement) and large sample such that $np_0 \ge 10$ and $n(1 - p_0) \ge 10$.
