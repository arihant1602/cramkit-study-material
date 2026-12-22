---
title: "Two-Way ANOVA and the Randomised Block Design"
summary: "The randomised block design and two-way ANOVA with and without replication, including derivations, post-hoc comparisons, relative efficiency, missing values and worked problems."
---

# Two-Way ANOVA and the Randomised Block Design

## 1. Plain-Language Intuition

- Experimental units are rarely identical. Soil fertility, machine operator or day can vary.

- A **Randomised Block Design (RBD)** groups similar units into **blocks**, then applies every treatment once in each block, in random order.

- Block-to-block variation is removed from the error, so treatment differences are easier to detect.

---

## 2. Model, Assumptions, Hypotheses

With $t$ treatments and $b$ blocks:

$$y_{ij} = \mu + \tau_i + \beta_j + \varepsilon_{ij}, \qquad \sum \tau_i = 0, \quad \sum \beta_j = 0.$$

**Assumptions:**

- Errors are independent $N(0, \sigma^2)$.

- **Additivity:** there is no treatment by block interaction.

- Units within a block are homogeneous.

**Hypotheses:**

- Treatments: $H_{0T}: \tau_1 = \dots = \tau_t = 0$.

- Blocks: $H_{0B}: \beta_1 = \dots = \beta_b = 0$.

---

## 3. Sum-of-Squares Derivation

Write each deviation from the grand mean as three parts:

$$y_{ij} - \bar{y} = (\bar{y}_{i\cdot} - \bar{y}) + (\bar{y}_{\cdot j} - \bar{y}) + (y_{ij} - \bar{y}_{i\cdot} - \bar{y}_{\cdot j} + \bar{y}).$$

Squaring and summing, every cross term vanishes because the residual part sums to zero over each row and each column, and the effects sum to zero. Hence

$$TSS = SSTr + SSB + SSE.$$

### Shortcut Formulas

$$CF = \frac{G^2}{bt}, \quad TSS = \sum\sum y_{ij}^2 - CF,$$

$$SSTr = \frac{\sum T_i^2}{b} - CF, \quad SSB = \frac{\sum B_j^2}{t} - CF, \quad SSE = TSS - SSTr - SSB.$$

| Source | df | SS | MS | F |
| :--- | :--- | :--- | :--- | :--- |
| Treatments | $t-1$ | $SSTr$ | $MSTr$ | $MSTr/MSE$ |
| Blocks | $b-1$ | $SSB$ | $MSB$ | $MSB/MSE$ |
| Error | $(t-1)(b-1)$ | $SSE$ | $MSE$ | |
| Total | $bt-1$ | $TSS$ | | |

Coding $u = (y - a)/h$ leaves both F ratios unchanged.

### Post-Hoc Comparison

$$CD = t_{\alpha/2,\,(t-1)(b-1)}\sqrt{\frac{2\,MSE}{b}}.$$

---

## 4. Worked Example 1

Three treatments in four blocks.

| Treatment | Block 1 | Block 2 | Block 3 | Block 4 | $T_i$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A | 12 | 14 | 11 | 15 | 52 |
| B | 18 | 19 | 17 | 22 | 76 |
| C | 15 | 17 | 13 | 19 | 64 |
| $B_j$ | 45 | 50 | 41 | 56 | $G = 192$ |

- $CF = 192^2/12 = 3072$ and $\sum y^2 = 3188$, so $TSS = 116$.

- $SSTr = (52^2 + 76^2 + 64^2)/4 - 3072 = 72$.

- $SSB = (45^2 + 50^2 + 41^2 + 56^2)/3 - 3072 = 42$.

- $SSE = 116 - 72 - 42 = 2$.

| Source | df | SS | MS | F | Critical (5%) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Treatments | 2 | 72 | 36 | 108 | 5.14 |
| Blocks | 3 | 42 | 14 | 42 | 4.76 |
| Error | 6 | 2 | 0.3333 | | |
| Total | 11 | 116 | | | |

- Both are significant ($p < 0.001$).

- Means are $13, 19, 16$. $CD = 2.447\sqrt{2 \times 0.3333/4} = 0.999$, so all pairs differ.

---

## 5. Relative Efficiency of RBD over CRD

It estimates how many times more replicates a CRD would need for the same precision.

$$RE = \frac{(b-1)MSB + b(t-1)MSE}{(bt-1)MSE}.$$

With small error df, multiply by $\dfrac{(f_1+1)(f_2+3)}{(f_1+3)(f_2+1)}$, where $f_1 = (t-1)(b-1)$ and $f_2 = t(b-1)$.

**For Example 1:**

- $RE = (3 \times 14 + 4 \times 2 \times 0.3333)/(11 \times 0.3333) = 12.18$; corrected, $11.37$.

- Blocking was very effective.

- Analysed as a CRD, $SSE = 2 + 42 = 44$ on 9 df, and $F$ would drop from 108 to $7.36$.

---

## 6. Worked Example 2: Coded Data

Five varieties in four blocks. Original yields are $50 + u$; the table shows $u$.

| Variety | I | II | III | IV | $T_i$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| V1 | -3 | 0 | 4 | 7 | 8 |
| V2 | 1 | 3 | 6 | 10 | 20 |
| V3 | -2 | -1 | 3 | 4 | 4 |
| V4 | 0 | 2 | 5 | 9 | 16 |
| V5 | -4 | -2 | 1 | 5 | 0 |
| $B_j$ | -8 | 2 | 19 | 35 | $G = 48$ |

- $CF = 48^2/20 = 115.2$, $\sum u^2 = 406$, $TSS = 290.8$.

- $SSTr = 736/4 - 115.2 = 68.8$.

- $SSB = 1654/5 - 115.2 = 215.6$.

- $SSE = 6.4$.

| Source | df | SS | MS | F | Critical (5%) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Varieties | 4 | 68.8 | 17.2 | 32.25 | 3.26 |
| Blocks | 3 | 215.6 | 71.87 | 134.75 | 3.49 |
| Error | 12 | 6.4 | 0.5333 | | |
| Total | 19 | 290.8 | | | |

- Varieties differ significantly.

- Original means: V1 52, V2 55, V3 51, V4 54, V5 50.

- $CD = 2.179\sqrt{2(0.5333)/4} = 1.125$.

- V2 is highest but its gap over V4 is $1$, below the CD. The adjacent pairs (V2, V4), (V1, V3), (V3, V5) are not significantly different.

- $RE$ over CRD is $22.12$ ($21.57$ corrected).

---

## 7. One Missing Value

If one observation is missing, estimate it by minimising SSE:

$$x = \frac{t\,T' + b\,B' - G'}{(t-1)(b-1)},$$

where $T', B', G'$ are the treatment, block and grand totals of the available values.

**Example:** remove B in block 3 from Example 1. Then $T' = 59$, $B' = 24$, $G' = 175$, so $x = (3 \times 59 + 4 \times 24 - 175)/6 = 16.33$.

Then analyse as usual, but **reduce error df and total df by 1**.

---

## 8. Two-Way ANOVA with Replication

With factor A ($a$ levels), factor B ($c$ levels) and $r$ replicates per cell, interaction can be tested:

$$y_{ijk} = \mu + \alpha_i + \beta_j + (\alpha\beta)_{ij} + \varepsilon_{ijk}.$$

- $SS_{cells} = \sum T_{ij}^2/r - CF$.

- $SS_{AB} = SS_{cells} - SS_A - SS_B$.

- $SSE = TSS - SS_{cells}$, with $ac(r-1)$ df.

### Worked Example 3

| | $B_1$ | $B_2$ | $B_3$ | Total |
| :--- | :--- | :--- | :--- | :--- |
| $A_1$ | 10, 12 | 14, 16 | 15, 17 | 84 |
| $A_2$ | 13, 15 | 19, 21 | 26, 28 | 122 |
| Total | 50 | 70 | 86 | 206 |

Cell totals: $22, 30, 32$ and $28, 40, 54$. $CF = 206^2/12 = 3536.33$.

| Source | df | SS | MS | F | Critical (5%) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| A | 1 | 120.33 | 120.33 | 60.17 | 5.99 |
| B | 2 | 162.67 | 81.33 | 40.67 | 5.14 |
| A × B | 2 | 34.67 | 17.33 | 8.67 | 5.14 |
| Error | 6 | 12 | 2 | | |
| Total | 11 | 329.67 | | | |

- Interaction is significant ($p = 0.017$): the gain from $A_2$ depends on the level of B.

- Interpret cell means, not main effects alone.

---

## 9. CRD vs RBD

| Feature | CRD | RBD |
| :--- | :--- | :--- |
| Local control | None | One direction |
| Error df | $N - t$ | $(t-1)(b-1)$ |
| Replication | May be unequal | Each treatment once per block |
| Best when | Units homogeneous | Units vary in one direction |
| Missing data | Easy | Needs estimation |

---

## 10. R Tie-In

```r
y <- c(12,14,11,15, 18,19,17,22, 15,17,13,19)
trt <- factor(rep(c("A","B","C"), each = 4))
blk <- factor(rep(1:4, times = 3))
fit <- aov(y ~ trt + blk)
summary(fit)                      # F: trt 108, blk 42
TukeyHSD(fit, "trt")

# Two factors with replication and interaction
z <- c(10,12, 14,16, 15,17, 13,15, 19,21, 26,28)
A <- factor(rep(1:2, each = 6))
B <- factor(rep(rep(1:3, each = 2), times = 2))
summary(aov(z ~ A * B))           # F: 60.17, 40.67, 8.67
interaction.plot(B, A, z)
```

---

## 11. Common Mistakes

- **Swapping divisors.** A treatment total is over $b$ observations, a block total over $t$.

- **Using error df $N - t$ in an RBD.**

- **Testing interaction with one observation per cell.** It cannot be separated from error.

- **Forgetting the blocks in R**, which silently turns the analysis into a CRD.

---

## 12. Exam Notes

### Checklist

- [ ] Model, additivity assumption, two hypotheses.
- [ ] $TSS = SSTr + SSB + SSE$.
- [ ] Error df $(t-1)(b-1)$.
- [ ] RE formula and missing-value formula.

### Likely Questions and Short Answers

- **Q: Why block?**

  - **A:** To remove a known source of variation from experimental error.

- **Q: What does $RE = 2$ mean?**

  - **A:** A CRD would need about twice as many replicates for the same precision.

- **Q: Is blocking always helpful?**

  - **A:** No. If blocks do not differ, error df are lost with little reduction in SSE.
