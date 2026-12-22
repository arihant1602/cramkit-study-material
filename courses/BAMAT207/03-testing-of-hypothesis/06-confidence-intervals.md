---
title: "Confidence Intervals and Estimation"
summary: "Point estimator properties (unbiasedness, efficiency, consistency), exact frequentist CI interpretation, CI-to-hypothesis-test duality, master formula table and worked numericals for means, proportions, variances, and variance ratios, sample-size formulas, and R commands."
---

## 1. Point Estimation vs. Interval Estimation

- **Point estimate:** A single number estimating an unknown parameter $\theta$ (e.g., $\bar{x}$ for $\mu$, $s^2$ for $\sigma^2$, $\hat{p}$ for $p$).

- **Three desirable properties of a point estimator $\hat{\theta}$:**

  - **Unbiasedness:** $E[\hat{\theta}] = \theta$ (hits the target on average; e.g., $E[\bar{X}] = \mu$ and $E[S^2] = \sigma^2$ because of the $n - 1$ denominator!).

  - **Efficiency:** Among unbiased estimators, smaller variance $\text{Var}(\hat{\theta})$ is better (more tightly clustered around $\theta$).

  - **Consistency:** As $n \to \infty$, $\hat{\theta}_n$ converges in probability to $\theta$ (e.g., $\text{Var}(\bar{X}) = \sigma^2/n \to 0$).

- **Interval estimate (Confidence Interval):** A random interval $[L, U]$ built from the sample so that:

$$P(L \le \theta \le U) = 1 - \alpha$$

(typically $90\%$, $95\%$, or $99\%$, giving **confidence level** $100(1 - \alpha)\%$!).

- **General symmetric form (for $Z$ and $t$ intervals):**

$$\text{Point Estimate} \;\pm\; \underbrace{(\text{Critical Value}) \times (\text{Standard Error})}_{\text{Margin of Error (ME or } E\text{)}}.$$

---

## 2. Exact Interpretation & Hypothesis-Test Duality

### 2.1 Frequentist Coverage Meaning (Exam Favorite!)

- **Correct interpretation of a $95\%$ CI:** *"If we repeatedly drew independent random samples of size $n$ and constructed a $95\%$ CI from each one, about **$95\%$ of those intervals** would trap the true fixed parameter $\theta$."*

- **Wrong interpretation:** *"There is a $95\%$ probability that $\theta$ lies in $(46.45, 50.55)$."*

  - *Why it is wrong:* Once computed, $(46.45, 50.55)$ is fixed and $\theta$ is a fixed constant—either $\theta$ is inside ($P = 1$) or outside ($P = 0$)! The randomness lives in the *procedure* generating the interval!

### 2.2 What Controls CI Width?

- **Higher confidence level ($95\% \to 99\%$):** Larger critical value ($1.96 \to 2.576$) $\implies$ **wider** interval (more certainty, less precision!).

- **Larger sample size ($n \uparrow$):** Smaller SE ($\propto 1/\sqrt{n}$) $\implies$ **narrower** interval.

- **Smaller variability ($\sigma \downarrow$):** Smaller SE $\implies$ **narrower** interval.

### 2.3 Duality Between Two-Sided CIs and Two-Tailed Tests

For any parameter $\theta$ and matching significance level $\alpha$:

- **Reject $H_0 : \theta = \theta_0$** (two-tailed, level $\alpha$) $\iff$ **$\theta_0$ lies OUTSIDE** the $100(1 - \alpha)\%$ two-sided CI!

- **Fail to reject $H_0 : \theta = \theta_0$** $\iff$ **$\theta_0$ lies INSIDE** the $100(1 - \alpha)\%$ two-sided CI!

*(Bonus: CIs give **more** information than a bare $p$-value—they tell you both statistical significance **and** the plausible magnitude/practical importance of the effect!)*

---

## 3. Master Formula Table: All Confidence Intervals

| Parameter | Condition | $100(1 - \alpha)\%$ Confidence Interval |
| :--- | :--- | :--- |
| **Mean $\mu$** | $\sigma$ known (or large $n$) | $\bar{x} \pm z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}$ |
| **Mean $\mu$** | $\sigma$ unknown (Normal pop.) | $\bar{x} \pm t_{\alpha/2,\; n - 1}\,\dfrac{s}{\sqrt{n}}$ |
| **Diff. $\mu_1 - \mu_2$** | Indep., $\sigma_1, \sigma_2$ known | $(\bar{x}_1 - \bar{x}_2) \pm z_{\alpha/2}\sqrt{\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}}$ |
| **Diff. $\mu_1 - \mu_2$** | Indep., $\sigma_1 = \sigma_2$ unknown | $(\bar{x}_1 - \bar{x}_2) \pm t_{\alpha/2,\; n_1 + n_2 - 2}\,s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}$ |
| **Paired diff. $\mu_d$** | Matched pairs ($d_i = x_i - y_i$) | $\bar{d} \pm t_{\alpha/2,\; n - 1}\,\dfrac{s_d}{\sqrt{n}}$ |
| **Proportion $p$** | Large $n$ (**Wald**) | $\hat{p} \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$ |
| **Diff. $p_1 - p_2$** | Large $n_1, n_2$ (**unpooled!**) | $(\hat{p}_1 - \hat{p}_2) \pm z_{\alpha/2}\sqrt{\dfrac{\hat{p}_1(1-\hat{p}_1)}{n_1} + \dfrac{\hat{p}_2(1-\hat{p}_2)}{n_2}}$ |
| **Variance $\sigma^2$** | Normal pop. | $\left(\dfrac{(n - 1)s^2}{\chi^2_{\alpha/2,\; n - 1}},\;\; \dfrac{(n - 1)s^2}{\chi^2_{1 - \alpha/2,\; n - 1}}\right)$ |
| **Ratio $\sigma_1^2 / \sigma_2^2$** | Indep. Normal pops. | $\left(\dfrac{s_1^2 / s_2^2}{F_{\alpha/2;\; \nu_1, \nu_2}},\;\; \dfrac{s_1^2}{s_2^2}\,F_{\alpha/2;\; \nu_2, \nu_1}\right)$ |

- **Note on Wilson Score CI for a single proportion** (much better than Wald when $n$ is small or $\hat{p}$ is near $0$ or $1$—used by R's `prop.test()`!):

$$\frac{\hat{p} + \dfrac{z^2}{2n} \pm z\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n} + \dfrac{z^2}{4n^2}}}{1 + \dfrac{z^2}{n}}, \qquad z = z_{\alpha/2}.$$

---

## 4. Worked Numericals (Demonstrating CI ↔ Test Duality!)

### Example 1: Mean CIs ($\sigma$ Known vs. Unknown)

- **(a) $\sigma$ known** (from Z-test Example 1: $\bar{x} = 493, \sigma = 25, n = 64$, $95\%$ CI):

  - $\text{ME} = 1.96 \times \dfrac{25}{8} = 6.125$.

  - $95\%$ CI $= 493 \pm 6.125 = \mathbf{(486.875,\; 499.125)}$.

  - *Duality check:* $500$ is **OUTSIDE** $\leftrightarrow$ our two-tailed Z-test **rejected** $H_0 : \mu = 500$! $\checkmark$

- **(b) $\sigma$ unknown** (from $t$-test Example 1: $\bar{x} = 48.5, s = 2.4495, n = 8, \text{df} = 7$, $95\%$ CI):

  - $t_{0.025, 7} = 2.3646$; $\quad \text{ME} = 2.3646 \times \dfrac{2.4495}{\sqrt{8}} = 2.048$.

  - $95\%$ CI $= 48.5 \pm 2.048 = \mathbf{(46.452,\; 50.548)}$.

  - *Duality check:* $50$ is **INSIDE** $\leftrightarrow$ our two-tailed $t$-test **failed to reject** $H_0 : \mu = 50$! $\checkmark$

---

### Example 2: Difference of Two Means (Pooled $t$)

From $t$-test Example 2 ($n_A = 6, \bar{x}_A = 23.0; \; n_B = 8, \bar{x}_B = 27.5; \; s_p = 2.4152, \text{df} = 12$):

- $\text{SE} = 1.3044$; $\quad t_{0.025, 12} = 2.1788$; $\quad \text{ME} = 2.1788(1.3044) = 2.842$.

- $95\%$ CI for $\mu_A - \mu_B$: $(23.0 - 27.5) \pm 2.842 = \mathbf{(-7.342,\; -1.658)}$.

- *Duality check:* $0$ is **OUTSIDE** (entire interval is negative!) $\leftrightarrow$ pooled $t$-test **rejected** $H_0 : \mu_A = \mu_B$! $\checkmark$

---

### Example 3: Proportions (Single Wald/Wilson + Two-Sample Unpooled!)

- **(a) Single proportion** ($n = 400, x = 324, \hat{p} = 0.81$, $95\%$ CI):

  - **Wald:** $\text{ME} = 1.96\sqrt{\dfrac{0.81(0.19)}{400}} = 0.0384 \implies \mathbf{(0.7716,\; 0.8484)}$.

  - **Wilson:** $\mathbf{(0.7687,\; 0.8454)}$ (slightly shifted toward $0.5$, guaranteed to stay inside $[0, 1]$!).

- **(b) Two proportions — UNPOOLED!** (from Z-test Example 4: $\hat{p}_1 = 0.56, \hat{p}_2 = 0.44, n_1 = n_2 = 300$, $95\%$ CI):

  - $\text{SE}_{\text{unpool}} = \sqrt{\dfrac{0.56(0.44)}{300} + \dfrac{0.44(0.56)}{300}} = 0.04053$.

  - $\text{ME} = 1.96(0.04053) = 0.0794$.

  - $95\%$ CI for $p_1 - p_2$: $0.12 \pm 0.0794 = \mathbf{(0.0406,\; 0.1994)}$.

  - *Duality check:* $0$ is **OUTSIDE** $\leftrightarrow$ two-proportion Z-test **rejected** $H_0 : p_1 = p_2$! $\checkmark$

---

### Example 4: Variance $\sigma^2$ and Variance Ratio $\sigma_1^2 / \sigma_2^2$

- **(a) Single variance & SD** (from $\chi^2$ Example 3: $n = 16, s^2 = 40.96, \text{df} = 15$, $95\%$ CI):

  - Critical values: $\chi^2_{0.025, 15} = 27.4884$ (goes in **LEFT** denominator!) and $\chi^2_{0.975, 15} = 6.2621$ (goes in **RIGHT** denominator!).

  - Variance CI: $\left(\dfrac{15 \times 40.96}{27.4884},\; \dfrac{15 \times 40.96}{6.2621}\right) = \mathbf{(22.351,\; 98.113)}\,\Omega^2$.

  - SD CI (take square roots): $\mathbf{(4.728,\; 9.905)}\,\Omega$.

  - *Duality check:* $\sigma_0^2 = 25$ is **INSIDE** $\leftrightarrow$ two-tailed $\chi^2$ test **failed to reject** $H_0 : \sigma^2 = 25$! $\checkmark$

- **(b) Variance ratio $\sigma_1^2 / \sigma_2^2$** (from $F$-test Example 2: $n_1 = 10, s_1^2 = 18.4; \; n_2 = 12, s_2^2 = 4.0$, $95\%$ CI):

  - $s_1^2 / s_2^2 = 4.60$; $\quad F_{0.025;\; 9, 11} = 3.5879$; $\quad F_{0.025;\; 11, 9} = 3.9121$.

  - Ratio CI: $\left(\dfrac{4.60}{3.5879},\; 4.60 \times 3.9121\right) = \mathbf{(1.282,\; 17.996)}$.

  - *Duality check:* $1$ is **OUTSIDE** $\leftrightarrow$ $F$-test **rejected** $H_0 : \sigma_1^2 = \sigma_2^2$! $\checkmark$

---

## 5. Sample-Size Determination for Target Margin of Error $E$

To guarantee a $100(1 - \alpha)\%$ CI with half-width (margin of error) at most $E$ — **always round UP ($\lceil \cdot \rceil$)!**:

- **For population mean $\mu$** (known or planning $\sigma$):

$$n = \left\lceil \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2 \right\rceil.$$

- **For population proportion $p$** (with prior estimate $p^*$, OR conservative **worst-case $p^* = 0.5$** where $p^*(1 - p^*) = 0.25$ is maximized!):

$$n = \left\lceil p^*(1 - p^*)\left(\frac{z_{\alpha/2}}{E}\right)^2 \right\rceil, \qquad \text{worst-case: } n = \left\lceil \frac{z_{\alpha/2}^2}{4E^2} \right\rceil.$$

**Quick worked examples ($95\%$ CI, $z_{0.025} = 1.96$):**

- **Mean** ($\sigma = 18$, $E = 3$): $n = \left(\dfrac{1.96 \times 18}{3}\right)^2 = 138.30 \implies \mathbf{n = 139}$.

- **Proportion worst-case** ($p^* = 0.5$, $E = 0.04$): $n = 0.25\left(\dfrac{1.96}{0.04}\right)^2 = 600.25 \implies \mathbf{n = 601}$.

- **Proportion with prior $p^* = 0.20$** ($E = 0.04$): $n = 0.16\left(\dfrac{1.96}{0.04}\right)^2 = 384.16 \implies \mathbf{n = 385}$ (saves $216$ surveys!).

---

## 6. R Lab Tie-In

```r
# Mean CI (sigma unknown)
t.test(x, conf.level = 0.95)$conf.int

# Two-sample mean CI (pooled vs Welch)
t.test(A, B, var.equal = TRUE, conf.level = 0.95)$conf.int

# Proportion CI (Wilson score via prop.test without Yates CC)
prop.test(324, 400, correct = FALSE, conf.level = 0.95)$conf.int

# Variance ratio CI
var.test(line1, line2, conf.level = 0.95)$conf.int
```

---

## 7. Common Mistakes and Misconceptions

- **Swapping the two $\chi^2$ critical values in the variance CI.**

  - *Fix:* Dividing by the **larger** $\chi^2_{\alpha/2}$ gives the **lower** bound; dividing by the **smaller** $\chi^2_{1 - \alpha/2}$ gives the **upper** bound!

- **Using the *pooled* $\hat{p}$ in a two-proportion CI.**

  - *Fix:* CIs always use **unpooled** $\hat{p}_1(1-\hat{p}_1)/n_1 + \hat{p}_2(1-\hat{p}_2)/n_2$.

- **Saying "95% chance $\mu$ falls in this specific computed interval."**

  - *Fix:* Say "$95\%$ of intervals constructed by this procedure capture $\mu$."

- **Rounding sample size $n = 600.23$ down to $600$.**

  - *Fix:* Always round **UP** to $601$ to guarantee margin of error $\le E$!

- **Assuming a $\chi^2$ or $F$ CI is symmetric around $s^2$ or $s_1^2/s_2^2$.**

  - *Fix:* Neither $\chi^2$ nor $F$ is symmetric—notice $(22.35, 98.11)$ around $40.96$ extends $18.61$ below and $57.15$ above!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Unbiased ($E[\hat{\theta}] = \theta$), efficient (smallest variance), consistent ($\hat{\theta}_n \to \theta$).
- [ ] Correct frequentist CI coverage interpretation (repeat sampling!).
- [ ] Two-sided CI ↔ two-tailed test duality ($\theta_0$ outside CI $\iff$ reject $H_0$).
- [ ] Master formulas: $Z$-mean, $t$-mean, $Z$/pooled-$t$/paired-$t$ difference, Wald/Wilson prop, unpooled 2-prop, $\chi^2$ variance (flip $\chi^2$ in denominators!), $F$ variance ratio (flip df on upper bound!).
- [ ] Sample sizes: mean $n = \lceil (z\sigma/E)^2 \rceil$; worst-case prop $n = \lceil z^2/(4E^2) \rceil$.

### Likely Exam Questions and Short Answers

- **Q: A $95\%$ CI for $\mu_1 - \mu_2$ is $(-7.34, -1.66)$. What is the conclusion of testing $H_0 : \mu_1 = \mu_2$ at $\alpha = 0.05$ (two-tailed)?**

  - **A:** Reject $H_0$, because the null value $0$ lies outside the $95\%$ confidence interval (entire interval is negative, indicating $\mu_1 < \mu_2$).

- **Q: Why is a $95\%$ CI for $\sigma^2$ asymmetric around the point estimate $s^2$?**

  - **A:** Because it is built by inverting the right-skewed Chi-square distribution $\frac{(n-1)s^2}{\sigma^2} \sim \chi^2_{n-1}$, whose upper and lower quantiles are not equidistant from $n - 1$.

- **Q: What value of $p^*$ gives the most conservative (largest) sample size for estimating a population proportion?**

  - **A:** $p^* = 0.5$, because $p(1 - p)$ attains its global maximum of $0.25$ at $p = 0.5$.

- **Q: What happens to CI width if you (a) increase confidence from $95\%$ to $99\%$, (b) quadruple sample size $n$?**

  - **A:** (a) Gets **wider** (critical value rises from $1.96$ to $2.576$); (b) gets **half as wide** (margin of error scales as $1/\sqrt{n}$).
