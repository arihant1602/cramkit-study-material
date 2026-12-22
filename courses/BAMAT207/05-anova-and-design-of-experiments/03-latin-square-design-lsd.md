---
title: "Latin Square Design (LSD)"
summary: "Two-directional blocking with the Latin square design, its model and ANOVA, post-hoc comparisons, relative efficiency, worked problems and comparison with CRD and RBD."
---

# Latin Square Design (LSD)

## 1. Plain-Language Intuition

- Sometimes units vary in **two directions**, such as fertility along rows and moisture along columns, or operator and day.

- A **Latin square** of order $m$ arranges $m$ treatments in an $m \times m$ grid so that each appears **exactly once in every row and every column**.

- Row and column variation are both removed from the error.

> [!NOTE]
> Here "LSD" means Latin Square Design, not Fisher's Least Significant Difference. The latter is called the critical difference (CD) below.

---

## 2. Layout and Randomisation

| | C1 | C2 | C3 | C4 |
| :--- | :--- | :--- | :--- | :--- |
| R1 | A | B | C | D |
| R2 | B | C | D | A |
| R3 | C | D | A | B |
| R4 | D | A | B | C |

- Start from a standard square like this one.

- Randomly permute rows and columns, and randomly assign real treatments to the letters.

- Number of rows, columns and treatments must all be $m$. Sizes 5 to 8 are the practical range.

---

## 3. Model, Assumptions, Hypotheses

$$y_{ijk} = \mu + \rho_i + \gamma_j + \tau_k + \varepsilon_{ijk},$$

with row effects $\rho_i$, column effects $\gamma_j$, treatment effects $\tau_k$, each summing to zero. Only $m^2$ of the $m^3$ combinations are observed.

**Assumptions:**

- Errors independent $N(0, \sigma^2)$.

- No interaction among rows, columns and treatments.

**Main hypothesis:** $H_0: \tau_1 = \dots = \tau_m = 0$. Rows and columns have similar hypotheses.

---

## 4. Sum-of-Squares Derivation

The residual is

$$e_{ijk} = y_{ijk} - \bar{y}_{i\cdot\cdot} - \bar{y}_{\cdot j \cdot} - \bar{y}_{\cdot\cdot k} + 2\bar{y}.$$

So each deviation splits as

$$y - \bar{y} = (\bar{y}_R - \bar{y}) + (\bar{y}_C - \bar{y}) + (\bar{y}_T - \bar{y}) + e.$$

Because every treatment meets every row and every column exactly once, the four parts are mutually orthogonal and the cross terms vanish:

$$TSS = SSR + SSC + SSTr + SSE.$$

### Shortcut Formulas

$$CF = \frac{G^2}{m^2}, \quad TSS = \sum y^2 - CF, \quad SSR = \frac{\sum R_i^2}{m} - CF,$$

$$SSC = \frac{\sum C_j^2}{m} - CF, \quad SSTr = \frac{\sum T_k^2}{m} - CF, \quad SSE = TSS - SSR - SSC - SSTr.$$

| Source | df | MS | F |
| :--- | :--- | :--- | :--- |
| Rows | $m-1$ | $MSR$ | $MSR/MSE$ |
| Columns | $m-1$ | $MSC$ | $MSC/MSE$ |
| Treatments | $m-1$ | $MSTr$ | $MSTr/MSE$ |
| Error | $(m-1)(m-2)$ | $MSE$ | |
| Total | $m^2-1$ | | |

**Critical difference:**

$$CD = t_{\alpha/2,\,(m-1)(m-2)}\sqrt{\frac{2\,MSE}{m}}.$$

Coding $u = (y-a)/h$ leaves every F ratio unchanged.

---

## 5. Worked Example 1: 4 × 4

| | C1 | C2 | C3 | C4 | $R_i$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| R1 | A 20 | B 25 | C 23 | D 19 | 87 |
| R2 | B 26 | C 24 | D 18 | A 22 | 90 |
| R3 | C 27 | D 17 | A 23 | B 29 | 96 |
| R4 | D 16 | A 22 | B 28 | C 26 | 92 |
| $C_j$ | 89 | 88 | 92 | 96 | $G = 365$ |

**Treatment totals:** A $= 87$, B $= 108$, C $= 100$, D $= 70$.

- $CF = 365^2/16 = 8326.5625$ and $\sum y^2 = 8563$.

- $TSS = 236.4375$.

- $SSR = 10.6875$, $SSC = 9.6875$, $SSTr = 206.6875$.

- $SSE = 9.375$.

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Rows | 3 | 10.6875 | 3.5625 | 2.28 |
| Columns | 3 | 9.6875 | 3.2292 | 2.07 |
| Treatments | 3 | 206.6875 | 68.8958 | 44.09 |
| Error | 6 | 9.375 | 1.5625 | |
| Total | 15 | 236.4375 | | |

- $F_{0.05;3,6} = 4.757$.

- Treatments differ ($p = 0.0002$). Rows ($p = 0.18$) and columns ($p = 0.21$) do not.

**Post hoc:** means are A 21.75, B 27.00, C 25.00, D 17.50, and $CD = 2.447\sqrt{2(1.5625)/4} = 2.163$.

- A-B $= 5.25$, A-C $= 3.25$, A-D $= 4.25$, B-D $= 9.5$, C-D $= 7.5$: different.

- B-C $= 2.00$: not different.

---

## 6. Worked Example 2: 5 × 5 with Coded Data

Entries are $u = y - 30$.

| | C1 | C2 | C3 | C4 | C5 | $R_i$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R1 | A -2 | B 3 | C 5 | D 0 | E -1 | 5 |
| R2 | B 2 | C 6 | D 1 | E -2 | A 0 | 7 |
| R3 | C 7 | D 2 | E 0 | A 1 | B 4 | 14 |
| R4 | D 1 | E -1 | A 3 | B 5 | C 6 | 14 |
| R5 | E -3 | A 2 | B 4 | C 5 | D 1 | 9 |
| $C_j$ | 5 | 12 | 13 | 9 | 10 | $G = 49$ |

**Treatment totals:** A $= 4$, B $= 18$, C $= 29$, D $= 5$, E $= -7$.

- $CF = 49^2/25 = 96.04$, $\sum u^2 = 281$, $TSS = 184.96$.

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Rows | 4 | 13.36 | 3.34 | 4.51 |
| Columns | 4 | 7.76 | 1.94 | 2.62 |
| Treatments | 4 | 154.96 | 38.74 | 52.35 |
| Error | 12 | 8.88 | 0.74 | |
| Total | 24 | 184.96 | | |

- $F_{0.05;4,12} = 3.259$.

- Treatments and rows are significant; columns are not.

- Original means: A 30.8, B 33.6, C 35.8, D 31.0, E 28.6.

- $CD = 2.179\sqrt{2(0.74)/5} = 1.185$. Only A and D (difference 0.2) are not significantly different. C is best.

---

## 7. Relative Efficiency

**LSD compared with RBD using rows as blocks** (column control given up):

$$RE = \frac{MSC + (m-1)MSE}{m\,MSE}.$$

**Using columns as blocks:**

$$RE = \frac{MSR + (m-1)MSE}{m\,MSE}.$$

**LSD compared with CRD:**

$$RE = \frac{MSR + MSC + (m-1)MSE}{(m+1)MSE}.$$

| Comparison | Example 1 | Example 2 |
| :--- | :--- | :--- |
| vs RBD, rows as blocks | 1.27 | 1.32 |
| vs RBD, columns as blocks | 1.32 | 1.70 |
| vs CRD | 1.47 | 1.86 |

Values above 1 favour the Latin square.

---

## 8. One Missing Value

$$x = \frac{m(R' + C' + T') - 2G'}{(m-1)(m-2)},$$

with totals taken over available observations.

**Example:** drop R2, C3 (treatment D, value 18) from Example 1. Then $R' = 72$, $C' = 74$, $T' = 52$, $G' = 347$, giving $x = (4 \times 198 - 694)/6 = 16.33$. Reduce error and total df by 1.

---

## 9. CRD, RBD and LSD Compared

| Feature | CRD | RBD | LSD |
| :--- | :--- | :--- | :--- |
| Directions of control | 0 | 1 | 2 |
| Layout | Free | Blocks | Square |
| Replication | Any, may differ | $b$ per treatment | Exactly $m$ |
| Error df | $N - t$ | $(t-1)(b-1)$ | $(m-1)(m-2)$ |
| Main limit | Needs uniform units | Blocks must be uniform | Treatments = rows = columns |
| Missing value | Simple | Estimate | Estimate, more involved |

- A $2 \times 2$ square has zero error df, so it cannot be analysed on its own.

- Large squares are awkward because replication must equal the number of treatments.

---

## 10. R Tie-In

```r
y <- c(20,25,23,19, 26,24,18,22, 27,17,23,29, 16,22,28,26)
row <- factor(rep(1:4, each = 4))
col <- factor(rep(1:4, times = 4))
trt <- factor(c("A","B","C","D", "B","C","D","A",
                "C","D","A","B", "D","A","B","C"))
fit <- aov(y ~ row + col + trt)
summary(fit)                 # F: row 2.28, col 2.07, trt 44.09
TukeyHSD(fit, "trt")

u <- c(-2,3,5,0,-1, 2,6,1,-2,0, 7,2,0,1,4, 1,-1,3,5,6, -3,2,4,5,1)
r5 <- factor(rep(1:5, each = 5))
c5 <- factor(rep(1:5, times = 5))
t5 <- factor(unlist(strsplit("ABCDEBCDEACDEABDEABCEABCD", "")))
summary(aov(u ~ r5 + c5 + t5))   # F: 4.51, 2.62, 52.35
```

---

## 11. Common Mistakes

- **Totalling treatments by position.** Collect $T_k$ by letter, not by row or column.

- **Using error df $(m-1)^2$.** It is $(m-1)(m-2)$.

- **A layout that is not Latin.** Check that each letter appears once per row and column.

- **Entering row or column as numbers in R** instead of factors.

---

## 12. Exam Notes

### Checklist

- [ ] Definition and a sample $4 \times 4$ square.
- [ ] $TSS = SSR + SSC + SSTr + SSE$.
- [ ] Error df $(m-1)(m-2)$.
- [ ] CD, RE and missing-value formulas.

### Likely Questions and Short Answers

- **Q: Error df for a $6 \times 6$ square?**

  - **A:** $5 \times 4 = 20$.

- **Q: Can we have 4 treatments, 4 rows and 5 columns?**

  - **A:** Not as a Latin square.

- **Q: When is LSD preferred over RBD?**

  - **A:** When there are two distinct nuisance sources and the number of treatments can equal the levels of both.
