---
title: "Chi-Square Tests (Goodness-of-Fit, Independence, and Single Variance)"
summary: "Pearson's chi-square statistic, Goodness-of-Fit test with class pooling (Cochran rule) and parameter deduction, Independence of Attributes (including 2x2 shortcut and Yates correction), homogeneity comparison, single-variance test, R chisq.test calls, and three worked numericals."
---

## 1. Plain-Language Intuition

- **Pearson's Chi-square ($\chi^2$)** compares **observed counts $O_i$** (what actually happened in your sample) against **expected counts $E_i$** (what $H_0$ predicts):

$$\chi^2 = \sum_{i} \frac{(O_i - E_i)^2}{E_i}.$$

- If data agrees closely with $H_0$, every $(O_i - E_i)^2$ is tiny $\implies \chi^2 \approx 0$.

- If data deviates sharply from $H_0$, $\chi^2$ grows large $\implies$ **always a right-tailed test** for Goodness-of-Fit and Independence!

- *(Note: Always plug raw **frequencies/counts**, NEVER percentages or proportions, into Pearson's $\chi^2$!)*

---

## 2. Overview of All Chi-Square Tests

| Test | Purpose | Expected Value $E$ | Degrees of Freedom (df) | Tail |
| :--- | :--- | :--- | :--- | :--- |
| **Goodness-of-Fit (GoF)** | Does 1 categorical variable follow a claimed distribution? | $E_i = N \cdot p_i$ | $k - 1 - p$ | Right-tailed |
| **Independence of Attributes** | Are 2 categorical variables independent in 1 sample? | $E_{ij} = \dfrac{R_i C_j}{N}$ | $(r - 1)(c - 1)$ | Right-tailed |
| **Homogeneity** | Do $r$ separate populations share the same distribution? | $E_{ij} = \dfrac{R_i C_j}{N}$ | $(r - 1)(c - 1)$ | Right-tailed |
| **Single Variance** | Does Normal pop. variance $\sigma^2$ equal $\sigma_0^2$? | Test: $\dfrac{(n - 1)s^2}{\sigma_0^2}$ | $n - 1$ | Left, right, or two-tailed |

---

## 3. Rules & Subtleties You Must Memorize

### 3.1 Goodness-of-Fit (GoF) Test

- **Parameter deduction ($p$):** In $\text{df} = k - 1 - p$:

  - $k$ = number of classes **after** pooling!

  - Subtract $1$ because $\sum O_i = \sum E_i = N$ fixes the last class.

  - Subtract **$p$** = number of population parameters **estimated from the sample data**:

    - Fair die / known Mendelian ratios: **$p = 0$** ($\text{df} = k - 1$).

    - Fitted Poisson (estimated $\hat{\lambda} = \bar{x}$): **$p = 1$** ($\text{df} = k - 2$).

    - Fitted Binomial with known $n$ (estimated $\hat{p} = \bar{x}/n$): **$p = 1$** ($\text{df} = k - 2$).

    - Fitted Normal (estimated $\bar{x}$ and $s$): **$p = 2$** ($\text{df} = k - 3$).

- **Pooling rule (Cochran's guideline):** Pearson's $\chi^2$ approximation breaks down when expected frequencies are too small!

  - **Standard rule:** Every class should satisfy **$E_i \ge 5$** (Cochran's relaxed form: no $E_i < 1$, and at most $20\%$ of cells $< 5$).

  - **If any $E_i < 5$:** **Pool (merge)** that class with an adjacent class (summing both $O_i$ and $E_i$!), and recount **$k$** using the *pooled* number of classes!

---

### 3.2 Independence of Attributes & Homogeneity

- **Data:** An $r \times c$ **contingency table** with row totals $R_i$, column totals $C_j$, and grand total $N$.

- **Independence vs. Homogeneity (exact same math, different sampling design!):**

  - **Independence:** *One* random sample of size $N$, cross-classified by two attributes ($H_0$: attributes are independent).

  - **Homogeneity:** *$r$ separate* random samples (fixed row totals $R_i$), comparing their distributions across $c$ categories ($H_0$: all $r$ populations have identical category proportions).

- **$2 \times 2$ Shortcut Formula** (table $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$, total $N = a + b + c + d$, $\text{df} = 1$):

$$\chi^2 = \frac{N(ad - bc)^2}{(a + b)(c + d)(a + c)(b + d)}.$$

- **Yates' Continuity Correction** (optional for $2 \times 2$ tables, especially small $N$ or small $E$):

$$\chi^2_{\text{Yates}} = \sum \frac{\left(|O_i - E_i| - 0.5\right)^2}{E_i} = \frac{N\left(|ad - bc| - N/2\right)^2}{(a + b)(c + d)(a + c)(b + d)}.$$

  - *(Yates makes $\chi^2$ smaller—more conservative—and is turned **ON by default** in R's `chisq.test()` for $2 \times 2$ tables!)*

---

### 3.3 Single-Variance $\chi^2$ Test

- **Assumes:** Random sample of size $n$ from a **Normal** population (very sensitive to non-normality!).

- **Test statistic** ($H_0 : \sigma^2 = \sigma_0^2$):

$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} \sim \chi^2_{n - 1}.$$

- **Two-tailed rejection region:** Reject if $\chi^2 \le \chi^2_{1 - \alpha/2,\; n - 1}$ **OR** $\chi^2 \ge \chi^2_{\alpha/2,\; n - 1}$ (remember $\chi^2$ is **NOT symmetric**, so look up *both* bounds!).

---

## 4. Fully Worked Numericals

### Example 1: Poisson Goodness-of-Fit WITH Class Pooling & Parameter Estimation

Using the defect counts on $N = 200$ circuit boards from Module 2 (`Poisson Distribution`, Example 4), test at $\alpha = 0.05$ whether the data follows a Poisson distribution.

- **Hypotheses:** $H_0$: defect counts follow a Poisson distribution vs. $H_1$: they do not.

- **Estimated parameter:** $\hat{\lambda} = \bar{x} = \dfrac{300}{200} = 1.5$ (so **$p = 1$** parameter estimated!).

**Step 1 — Check expected frequencies ($E_i = 200 \cdot P(X = i)$):**

- $E_0 = 44.626$, $\; E_1 = 66.939$, $\; E_2 = 50.204$, $\; E_3 = 25.102$, $\; E_4 = 9.413$, $\; E_{\ge 5} = 3.715$.

- **Pooling needed!** $E_{\ge 5} = 3.715 < 5$, so merge bin $4$ and bin $\ge 5$ into bin **$\ge 4$**:

  - $O_{\ge 4} = 11 + 4 = 15$, $\quad E_{\ge 4} = 9.413 + 3.715 = 13.128 \ge 5$. $\checkmark$

**Step 2 — Compute Pearson's $\chi^2$ on the $k = 5$ pooled classes:**

| Defects | Observed $O_i$ | Expected $E_i$ | $(O_i - E_i)$ | $(O_i - E_i)^2 / E_i$ |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $46$ | $44.626$ | $+1.374$ | $0.0423$ |
| $1$ | $67$ | $66.939$ | $+0.061$ | $0.0001$ |
| $2$ | $47$ | $50.204$ | $-3.204$ | $0.2045$ |
| $3$ | $25$ | $25.102$ | $-0.102$ | $0.0004$ |
| $\ge 4$ | $15$ | $13.128$ | $+1.872$ | $0.2668$ |
| **Total** | **$200$** | **$199.999 \approx 200$** | **$0$** | **$\chi^2 = 0.5141$** |

- **Degrees of freedom:** $\text{df} = k - 1 - p = 5 - 1 - 1 = 3$.

- **Decision:** $\chi^2_{0.05,\; 3} = 7.8147$. Since $0.5141 < 7.8147$ (and $p = 0.9158 \gg 0.05$), **fail to reject $H_0$**.

- **Conclusion:** Data is completely consistent with a Poisson($\lambda = 1.5$) distribution!

---

### Example 2: Independence of Attributes ($2 \times 3$ Contingency Table)

A survey of $N = 120$ students compares **Study Mode** (Online vs. Offline) against **Grade Tier** (High, Mid, Low). Test independence at $\alpha = 0.05$.

**Observed counts (with row/column totals):**

| Mode \ Grade | High | Mid | Low | Row Total $R_i$ |
| :--- | :--- | :--- | :--- | :--- |
| **Online** | $18$ | $22$ | $10$ | **$50$** |
| **Offline** | $12$ | $28$ | $30$ | **$70$** |
| **Column Total $C_j$** | **$30$** | **$50$** | **$40$** | **$N = 120$** |

- **Hypotheses:** $H_0$: Study Mode and Grade Tier are independent vs. $H_1$: they are dependent (associated).

**Expected counts $E_{ij} = \dfrac{R_i C_j}{120}$:**

- Online: $\frac{50 \times 30}{120} = 12.500$, $\quad \frac{50 \times 50}{120} = 20.833$, $\quad \frac{50 \times 40}{120} = 16.667$.

- Offline: $\frac{70 \times 30}{120} = 17.500$, $\quad \frac{70 \times 50}{120} = 29.167$, $\quad \frac{70 \times 40}{120} = 23.333$.

- *(All $E_{ij} \ge 5$—no pooling needed!)*

**Cell contributions $(O_{ij} - E_{ij})^2 / E_{ij}$:**

- Online: $2.4200 + 0.0653 + 2.6667 = 5.1520$.

- Offline: $1.7286 + 0.0467 + 1.9048 = 3.6801$.

- **Total statistic:** $\chi^2 = 5.1520 + 3.6801 = 8.8320$ (exact: $8.8320$).

- **Degrees of freedom:** $\text{df} = (r - 1)(c - 1) = (2 - 1)(3 - 1) = 2$.

- **Decision:** $\chi^2_{0.05,\; 2} = 5.9915$. Since $8.8320 > 5.9915$ (and $p = 0.01208 < 0.05$), **reject $H_0$**.

- **Conclusion:** Sufficient evidence at the $5\%$ level that Study Mode and Grade Tier are **associated** (not independent).

*(Quick $2 \times 2$ shortcut check on $\begin{pmatrix} 30 & 10 \\ 15 & 25 \end{pmatrix}$, $N = 80$: $\chi^2 = \frac{80(30\cdot 25 - 10\cdot 15)^2}{40 \cdot 40 \cdot 45 \cdot 35} = \frac{80(600)^2}{2{,}520{,}000} = 11.4286$, $p = 0.00072$. With Yates CC: $\chi^2_{\text{Yates}} = 9.9556$, $p = 0.00160$.)*

---

### Example 3: Single-Variance $\chi^2$ Test (Two-Tailed)

Precision resistors are specified to have SD $\sigma_0 = 5\,\Omega$ ($\sigma_0^2 = 25\,\Omega^2$). A sample of $n = 16$ resistors gives sample SD $s = 6.4\,\Omega$ ($s^2 = 40.96\,\Omega^2$). Test $H_0 : \sigma^2 = 25$ vs. $H_1 : \sigma^2 \ne 25$ at $\alpha = 0.05$.

**Solution.**

- **Test statistic:**

$$\chi^2 = \frac{(16 - 1)(40.96)}{25} = \frac{614.4}{25} = 24.5760, \qquad \text{df} = 15.$$

- **Critical values ($\alpha/2 = 0.025$ in EACH tail):**

  - Lower: $\chi^2_{0.975,\; 15} = 6.2621$.

  - Upper: $\chi^2_{0.025,\; 15} = 27.4884$.

- **Decision:** Since $6.2621 < 24.5760 < 27.4884$ (and $p = 0.1119 > 0.05$), **fail to reject $H_0$**.

- **Conclusion:** Insufficient evidence at the $5\%$ level that the true variance differs from $25\,\Omega^2$.

---

## 5. R Lab Tie-In (Verified Outputs!)

```r
# Goodness-of-Fit (note: R sets df = k - 1; subtract p manually for p-value!)
obs <- c(46, 67, 47, 25, 15)
probs <- c(dpois(0:3, 1.5), 1 - ppois(3, 1.5))
chi <- sum((obs - 200 * probs)^2 / (200 * probs))  # 0.5141
pchisq(chi, df = 5 - 1 - 1, lower.tail = FALSE)    # 0.9158

# Independence of attributes (2x3 table)
m <- matrix(c(18, 22, 10, 12, 28, 30), nrow = 2, byrow = TRUE)
chisq.test(m, correct = FALSE)                     # X-squared = 8.832, df = 2, p = 0.01208

# 2x2 table (correct = TRUE gives Yates by default!)
m22 <- matrix(c(30, 10, 15, 25), nrow = 2, byrow = TRUE)
chisq.test(m22, correct = TRUE)                    # X-squared = 9.9556, df = 1, p = 0.001604
```

---

## 6. Common Mistakes and Misconceptions

- **Forgetting to subtract $p$ (estimated parameters) in GoF degrees of freedom.**

  - *Fix:* Always write $\text{df} = k_{\text{pooled}} - 1 - p$ (Poisson/Binomial: $p = 1$; Normal: $p = 2$).

- **Counting $k$ *before* pooling classes with $E_i < 5$.**

  - *Fix:* Pool first, then count $k$!

- **Using percentages/proportions instead of raw counts inside $\sum (O - E)^2 / E$.**

  - *Fix:* $\chi^2$ scales linearly with $N$—never normalize counts to $100$ before computing!

- **Making GoF or Independence two-tailed.**

  - *Fix:* Both are **strictly right-tailed** (only large $\chi^2$ indicates mismatch!). Only the **single-variance** $\chi^2$ test can be left-tailed or two-tailed!

- **R gotcha: forgetting `chisq.test(obs, p = probs)` does NOT subtract $p$ from df.**

  - *Fix:* Always recompute `pchisq(stat, df = k - 1 - p, lower.tail = FALSE)` when parameters were estimated from the sample!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Pearson's statistic: $\chi^2 = \sum (O_i - E_i)^2 / E_i$ (raw counts only!).
- [ ] GoF: $E_i = N p_i$, pool classes with $E_i < 5$, $\text{df} = k_{\text{pooled}} - 1 - p$, right-tailed.
- [ ] Independence: $E_{ij} = R_i C_j / N$, $\text{df} = (r - 1)(c - 1)$, right-tailed.
- [ ] $2 \times 2$ shortcut: $\dfrac{N(ad - bc)^2}{(a+b)(c+d)(a+c)(b+d)}$ (Yates subtracts $N/2$ inside $|\cdot|$).
- [ ] Single variance: $(n - 1)s^2 / \sigma_0^2 \sim \chi^2_{n - 1}$ (Normal pop. required).

### Likely Exam Questions and Short Answers

- **Q: Why must we pool classes with expected frequency $E_i < 5$ in a Chi-square Goodness-of-Fit test?**

  - **A:** Pearson's $\chi^2$ follows the theoretical $\chi^2$ distribution only asymptotically; tiny denominators $E_i < 5$ cause small count fluctuations to inflate $(O_i - E_i)^2 / E_i$ wildly and invalidate the $p$-value.

- **Q: A $3 \times 4$ contingency table tests independence of two attributes. What is the df?**

  - **A:** $\text{df} = (r - 1)(c - 1) = (3 - 1)(4 - 1) = 6$.

- **Q: In fitting a Poisson distribution to $6$ classes, the last class has $E_6 = 3.2 < 5$ and is merged with class $5$. What is the df?**

  - **A:** Pooled classes $k = 5$, estimated parameter $\hat{\lambda}$ gives $p = 1$, so $\text{df} = 5 - 1 - 1 = 3$.

- **Q: What distinguishes a $\chi^2$ test of independence from a $\chi^2$ test of homogeneity?**

  - **A:** Both use identical math ($E_{ij} = R_i C_j / N$, $\text{df} = (r - 1)(c - 1)$), but Independence draws *one* random sample and records two attributes, whereas Homogeneity draws *$r$ independent* samples (fixed row totals) to compare their distributions.
