---
title: "One-Way ANOVA and the Completely Randomised Design"
summary: "Principles of experimental design, the one-way ANOVA model, sum-of-squares derivation, shortcut formulas, post-hoc comparisons and worked CRD problems."
---

# One-Way ANOVA and the Completely Randomised Design

## 1. Plain-Language Intuition

- We want to compare the means of $k \ge 3$ treatments. Running many pairwise t-tests inflates the chance of a false positive.

- **ANOVA** compares two sources of variation: differences **between** treatment means and scatter **within** treatments.

- If the between variation is much larger than the within variation, the means are probably not all equal.

---

## 2. Principles of Design

| Principle | Meaning | Purpose |
| :--- | :--- | :--- |
| Randomisation | Assign treatments to units by chance | Removes bias |
| Replication | Repeat each treatment | Estimates error, improves precision |
| Local control | Group similar units (blocking) | Reduces error variance |

A **Completely Randomised Design (CRD)** uses randomisation and replication only. It suits homogeneous units, such as laboratory samples.

---

## 3. Model, Assumptions, Hypotheses

For observation $j$ on treatment $i$ ($i = 1,\dots,k$; $j = 1,\dots,n_i$; $N = \sum n_i$):

$$y_{ij} = \mu + \tau_i + \varepsilon_{ij}, \qquad \sum n_i \tau_i = 0.$$

**Assumptions:**

- Errors are independent.

- $\varepsilon_{ij} \sim N(0, \sigma^2)$.

- The variance $\sigma^2$ is the same for every treatment.

- Effects are additive and fixed.

**Hypotheses:**

$$H_0: \tau_1 = \tau_2 = \dots = \tau_k = 0 \quad (\mu_1 = \dots = \mu_k), \qquad H_1: \text{at least one differs}.$$

---

## 4. Sum-of-Squares Derivation

Let $\bar{y}_{i\cdot}$ be a treatment mean and $\bar{y}_{\cdot\cdot}$ the grand mean. Then

$$y_{ij} - \bar{y}_{\cdot\cdot} = (\bar{y}_{i\cdot} - \bar{y}_{\cdot\cdot}) + (y_{ij} - \bar{y}_{i\cdot}).$$

Square and sum over $i$ and $j$. The cross term is

$$2\sum_i (\bar{y}_{i\cdot} - \bar{y}_{\cdot\cdot}) \sum_j (y_{ij} - \bar{y}_{i\cdot}) = 0,$$

because deviations from a group's own mean add to zero. Hence

$$\underbrace{\sum\sum (y_{ij} - \bar{y}_{\cdot\cdot})^2}_{TSS} = \underbrace{\sum n_i (\bar{y}_{i\cdot} - \bar{y}_{\cdot\cdot})^2}_{SSTr} + \underbrace{\sum\sum (y_{ij} - \bar{y}_{i\cdot})^2}_{SSE}.$$

- $E[MSE] = \sigma^2$.

- $E[MSTr] = \sigma^2 + \dfrac{\sum n_i \tau_i^2}{k-1}$.

So under $H_0$ the ratio $MSTr/MSE \sim F_{k-1,\,N-k}$, and large values count against $H_0$.

---

## 5. Shortcut Formulas

With treatment totals $T_i$ and grand total $G$:

$$CF = \frac{G^2}{N}, \quad TSS = \sum\sum y_{ij}^2 - CF, \quad SSTr = \sum \frac{T_i^2}{n_i} - CF, \quad SSE = TSS - SSTr.$$

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Treatments | $k-1$ | $SSTr$ | $MSTr = SSTr/(k-1)$ | $MSTr/MSE$ |
| Error | $N-k$ | $SSE$ | $MSE = SSE/(N-k)$ | |
| Total | $N-1$ | $TSS$ | | |

### Coding (Change of Origin and Scale)

- Replace $y$ by $u = (y - a)/h$.

- All sums of squares are divided by $h^2$, so **F is unchanged**.

- To return to original units: multiply SS and MS by $h^2$; a mean is $a + h\bar{u}$.

---

## 6. Post-Hoc Comparison

A significant F says "not all equal" but not which pairs differ.

### Critical Difference (Fisher's LSD)

$$CD = t_{\alpha/2,\,N-k}\sqrt{MSE\left(\frac{1}{n_i} + \frac{1}{n_j}\right)}.$$

Declare treatments $i$ and $j$ different if $\lvert \bar{y}_i - \bar{y}_j\rvert > CD$. Use it only after a significant F.

### Tukey's HSD (equal replication $r$)

$$HSD = q_{\alpha;\,k,\,N-k}\sqrt{MSE/r}.$$

It controls the overall error rate across all pairs, so it is stricter.

---

## 7. Worked Example 1: Equal Replication

Three fertilisers, five plots each (yield).

| Treatment | Observations | $T_i$ | Mean |
| :--- | :--- | :--- | :--- |
| A | 20, 22, 19, 21, 23 | 105 | 21 |
| B | 25, 27, 24, 26, 28 | 130 | 26 |
| C | 22, 23, 21, 24, 20 | 110 | 22 |

- $G = 345$, $N = 15$, $CF = 345^2/15 = 7935$.

- $\sum y^2 = 8035$, so $TSS = 100$.

- $SSTr = (105^2 + 130^2 + 110^2)/5 - 7935 = 8005 - 7935 = 70$.

- $SSE = 100 - 70 = 30$.

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Treatments | 2 | 70 | 35.0 | 14.0 |
| Error | 12 | 30 | 2.5 | |
| Total | 14 | 100 | | |

- $F_{0.05;2,12} = 3.885$ and $p = 0.00073$. **Reject** $H_0$.

**Post hoc:** $CD = 2.179\sqrt{2 \times 2.5/5} = 2.179$. Tukey $HSD = 3.773\sqrt{2.5/5} = 2.668$.

| Pair | Difference | Verdict (both methods) |
| :--- | :--- | :--- |
| A, B | 5 | Different |
| B, C | 4 | Different |
| A, C | 1 | Not different |

**Conclusion:** B gives the highest yield.

---

## 8. Worked Example 2: Unequal Replication with Coding

Marks under three teaching methods.

| Method | Observations | Coded $u = y - 50$ | $T_i$ (coded) | $n_i$ |
| :--- | :--- | :--- | :--- | :--- |
| A | 47, 52, 49, 52 | -3, 2, -1, 2 | 0 | 4 |
| B | 55, 58, 53 | 5, 8, 3 | 16 | 3 |
| C | 46, 44, 48, 45, 47 | -4, -6, -2, -5, -3 | -20 | 5 |

- $G = -4$, $N = 12$, $CF = 16/12 = 1.3333$.

- $\sum u^2 = 206$, so $TSS = 204.667$.

- $SSTr = 0 + 256/3 + 400/5 - 1.3333 = 164$.

- $SSE = 40.667$.

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Methods | 2 | 164 | 82 | 18.15 |
| Error | 9 | 40.667 | 4.519 | |
| Total | 11 | 204.667 | | |

- $F_{0.05;2,9} = 4.256$, $p = 0.00069$. The methods differ.

**Means:** A $= 50$, B $= 55.33$, C $= 46$.

**CD** with $t_{0.025,9} = 2.262$:

| Pair | Difference | CD | Verdict |
| :--- | :--- | :--- | :--- |
| A, B | 5.33 | 3.67 | Different |
| A, C | 4.00 | 3.23 | Different |
| B, C | 9.33 | 3.51 | Different |

---

## 9. Checking Assumptions

- Plot residuals $y_{ij} - \bar{y}_{i\cdot}$ against treatment means, and draw a Q-Q plot.

- Equal variances: Bartlett's or Levene's test.

- If variances are unequal, use Welch's ANOVA (`oneway.test`) or a transformation.

- For clearly non-Normal data, the Kruskal-Wallis test is the rank-based alternative.

---

## 10. CRD: Merits and Limits

| Merits | Limits |
| :--- | :--- |
| Simplest to plan and analyse | Inefficient if units vary |
| Any number of treatments and replicates | All unit-to-unit variation goes into error |
| Maximum error df | No local control |
| Missing values cause no difficulty | |

---

## 11. R Tie-In

```r
y <- c(20,22,19,21,23, 25,27,24,26,28, 22,23,21,24,20)
g <- factor(rep(c("A","B","C"), each = 5))
fit <- aov(y ~ g)
summary(fit)        # F = 14, p = 0.00073
TukeyHSD(fit)
bartlett.test(y ~ g)

y2 <- c(47,52,49,52, 55,58,53, 46,44,48,45,47)
g2 <- factor(rep(c("A","B","C"), times = c(4,3,5)))
summary(aov(y2 ~ g2))   # F = 18.15
```

---

## 12. Common Mistakes

- **Dividing $T_i^2$ by $N$ instead of $n_i$.**

- **Forgetting to subtract CF** from both TSS and SSTr.

- **Concluding that all means differ** after rejecting $H_0$.

- **Comparing totals with the CD.** CD applies to means.

---

## 13. Exam Notes

### Checklist

- [ ] Model and four assumptions.
- [ ] Proof of $TSS = SSTr + SSE$.
- [ ] $CF = G^2/N$ and df $k-1$, $N-k$, $N-1$.
- [ ] CD formula.

### Likely Questions and Short Answers

- **Q: Does subtracting 100 from every observation change F?**

  - **A:** No. Deviations are unaffected.

- **Q: With $k = 2$, how does ANOVA relate to the t-test?**

  - **A:** $F = t^2$ for the pooled two-sample test.

- **Q: What if $F < 1$?**

  - **A:** There is no evidence of treatment differences; do not reject $H_0$.
