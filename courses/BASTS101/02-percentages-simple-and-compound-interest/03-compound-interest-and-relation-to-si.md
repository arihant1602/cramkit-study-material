---
title: "Compound Interest and Relation to Simple Interest"
summary: "Master compounding frequencies, EAR, Pascal's-triangle ratio shortcuts, fractional periods, exact CI-SI difference formulas with derivations, CI installments, and Rule of 72."
---

# Compound Interest and Relation to Simple Interest

## 1. Compounding Mechanics and Core Formulas

In **Compound Interest (CI)**, each period's earned interest is **added back to the principal** ("interest on interest"). Growth is therefore **exponential** rather than linear.

$$A = P\left(1 + \frac{R}{100}\right)^n$$

$$CI = A - P = P\left[\left(1 + \frac{R}{100}\right)^n - 1\right]$$

- **Important equivalence:** CI is literally **successive percentage increases** of $+R\%$ applied $n$ times!

- **Compounding for `1` period:** When $n = 1$, **$CI = SI$** (because no prior interest exists yet to compound).

---

## 2. Compounding Frequencies and Effective Annual Rate (EAR)

If nominal rate is **$R\%$ p.a.** compounded **$m$ times per year** over **$T$ years**:

- Rate per period $= \dfrac{R}{m}\%$.

- Total number of compounding periods $= m \times T$.

$$A = P\left(1 + \frac{R}{100m}\right)^{mT}$$

| Frequency | Periods/Year ($m$) | Period Rate | Total Periods | Formula |
| --- | --- | --- | --- | --- |
| **Yearly** | `1` | $R\%$ | $T$ | $P\left(1 + \frac{R}{100}\right)^T$ |
| **Half-yearly** | `2` | $R/2\%$ | $2T$ | $P\left(1 + \frac{R}{200}\right)^{2T}$ |
| **Quarterly** | `4` | $R/4\%$ | $4T$ | $P\left(1 + \frac{R}{400}\right)^{4T}$ |
| **Monthly** | `12` | $R/12\%$ | $12T$ | $P\left(1 + \frac{R}{1200}\right)^{12T}$ |
| **Daily** | `365` | $R/365\%$ | $365T$ | $P\left(1 + \frac{R}{36500}\right)^{365T}$ |
| **Continuous** | $m \to \infty$ | — | — | $P \cdot e^{(R/100)T}$ |

### Effective Annual Rate (EAR)

**EAR** is the equivalent single **annual** compounding rate that yields the same final amount after `1` year:

$$\text{EAR} = \left[\left(1 + \frac{R}{100m}\right)^m - 1\right] \times 100\%$$

- For **continuous compounding:** $\text{EAR} = \left(e^{R/100} - 1\right) \times 100\%$.

- **Illustration at nominal $R = 12\%$ p.a.:**
  - Yearly ($m = 1$): **`12.0000%`**
  - Half-yearly ($m = 2$): **`12.3600%`**
  - Quarterly ($m = 4$): **`12.5509%`**
  - Monthly ($m = 12$): **`12.6825%`**
  - Daily ($m = 365$): **`12.7475%`**
  - Continuous: **`12.7497%`**

*(Notice diminishing returns: jumping from yearly to quarterly adds `0.55%`, while jumping from daily to continuous adds only `0.0022%`!)*

---

## 3. Fast Calculation Shortcuts (Avoid Raising Powers!)

### 3.1 Multiplier / Ratio Method (Pascal's Triangle Shortcut)

From the binomial expansion of $P\left[(1 + r)^n - 1\right] = P\left[\binom{n}{1}r + \binom{n}{2}r^2 + \binom{n}{3}r^3 + \dots\right]$:

- Define a chain of tiny numbers, multiplying each previous value by $r = \frac{R}{100}$:
  - $c_1 = P \cdot r$
  - $c_2 = c_1 \cdot r$
  - $c_3 = c_2 \cdot r$
  - $c_4 = c_3 \cdot r$

- Multiply by the **Pascal's-triangle row** for $n$ years (dropping the leading `1`!):

| Time ($n$ years) | Ratio Weights | CI Formula |
| --- | --- | --- |
| **2 years** | **`2 : 1`** | $2c_1 + 1c_2$ |
| **3 years** | **`3 : 3 : 1`** | $3c_1 + 3c_2 + 1c_3$ |
| **4 years** | **`4 : 6 : 4 : 1`** | $4c_1 + 6c_2 + 4c_3 + 1c_4$ |

- **Bonus insight:** The **first term** ($n \cdot c_1$) is **SI**, and **everything after the first term** is **$CI - SI$**!

### 3.2 Tree Method (Best for Unequal Rates)

For 2 years at rate $R_1$ then $R_2$, or 3 years at different rates:

- **Year 1:** interest on $P$ $= I_1$.

- **Year 2:** interest on $P$ $= I_2$, **plus** interest on $I_1$!

- Total CI = sum of all branches in the tree.

### 3.3 Fractional Time Periods (e.g., $T = 2\frac{1}{3}$ Years)

When interest is compounded **annually** for $k + \frac{p}{q}$ years ($k$ full years plus a fraction $\frac{p}{q}$ of a year):

- Compound normally for the **$k$ full years**, then apply **simple interest** for the leftover fraction $\frac{p}{q}$:

$$A = P\left(1 + \frac{R}{100}\right)^k \left(1 + \frac{\frac{p}{q} \cdot R}{100}\right)$$

*(Note: For half-yearly or quarterly compounding, check if $mT$ is already an integer before using this!)*

### 3.4 $m$-Times Money Shortcut (Exponential Scaling)

If a sum becomes **$m$ times itself** in **$t$ years** at CI:

- It becomes **$m^k$ times itself** in **$k \cdot t$ years**!

- Example: Doubles ($2^1$) in `5` years $\implies$ becomes `8` times ($2^3$) in $3 \times 5 = \mathbf{15}$ years (NOT `35` years like SI!).

---

## 4. Exact Relation Between CI and SI (Full Derivations)

Let $r = \frac{R}{100}$. Compare annual compounding CI against SI on the same principal $P$ and annual rate $R\%$.

### 4.1 Two-Year Difference and Ratios

- $SI_2 = 2Pr$.

- $CI_2 = P\left[(1 + r)^2 - 1\right] = P(2r + r^2) = 2Pr + Pr^2$.

- **Subtracting gives the 2-year difference:**

$$CI_2 - SI_2 = P\left(\frac{R}{100}\right)^2$$

- **Ratio of difference to 2-year SI:**

$$\frac{CI_2 - SI_2}{SI_2} = \frac{Pr^2}{2Pr} = \frac{r}{2} = \frac{R}{200}$$

- **Ratio of 2-year CI to 2-year SI:**

$$\frac{CI_2}{SI_2} = 1 + \frac{R}{200}$$

- **Instant rate finder (when given $CI_2$ and $SI_2$):** Since 1-year SI $= \frac{SI_2}{2}$, the extra interest $CI_2 - SI_2$ is simply `1` year's interest on $\frac{SI_2}{2}$!

  $$R = \frac{CI_2 - SI_2}{SI_2 / 2} \times 100\% = \frac{2(CI_2 - SI_2)}{SI_2} \times 100\%$$

### 4.2 Three-Year Difference

- $SI_3 = 3Pr$.

- $CI_3 = P\left[(1 + r)^3 - 1\right] = P(3r + 3r^2 + r^3)$.

- **Subtracting gives the 3-year difference:**

$$CI_3 - SI_3 = P(3r^2 + r^3) = P\left(\frac{R}{100}\right)^2\left(3 + \frac{R}{100}\right)$$

- **Super-fast ratio linking 3-year and 2-year differences:**

$$\frac{CI_3 - SI_3}{CI_2 - SI_2} = 3 + \frac{R}{100}$$

*(If an exam gives both differences — e.g., 2-yr diff = `200` and 3-yr diff = `620` — divide `620 / 200 = 3.1`, subtract `3`, multiply by `100` $\implies$ **$R = 10\%$** in 3 seconds!)*

### 4.3 Consecutive-Year (and Non-Consecutive) CI Amounts

- **Consecutive years $A_n$ and $A_{n+1}$:** Each year multiplies the **previous amount** by $(1 + r)$, so:

$$R = \frac{A_{n+1} - A_n}{A_n} \times 100\%$$

- **Non-consecutive years $A_n$ and $A_{n+k}$:**

$$\frac{A_{n+k}}{A_n} = \left(1 + \frac{R}{100}\right)^k$$

- Once $R$ is known, recover $P$ via $P = \dfrac{A_n}{(1 + R/100)^n}$.

---

## 5. Compound Interest Installments (Derivation & Shortcut)

Suppose you borrow **$P$** today at **$R\%$ p.a. CI** and repay it in **$n$ equal annual installments of ₹$x$** at the end of Years $1, 2, \dots, n$.

### Present-Value Derivation

Each future payment $x$ made at the end of Year $k$ has a **present value today** of $\dfrac{x}{(1 + r)^k}$ (where $r = \frac{R}{100}$).

The loan closes cleanly when the sum of all present values equals $P$:

$$P = \frac{x}{1 + r} + \frac{x}{(1 + r)^2} + \dots + \frac{x}{(1 + r)^n}$$

- This is a finite geometric series with first term $a = \frac{x}{1 + r}$ and ratio $\frac{1}{1 + r}$. Summing gives:

$$P = x \cdot \frac{1 - (1 + r)^{-n}}{r} \implies x = \frac{P \cdot r}{1 - (1 + r)^{-n}}$$

- **Fast fraction-sum method for exams ($n = 2$ or $3$):**
  - Write $1 + r = \frac{a}{b}$ in lowest terms (e.g., for $R = 10\%$, $\frac{a}{b} = \frac{11}{10}$, so $\frac{1}{1+r} = \frac{10}{11}$).
  - Plug directly:
    - **2 years:** $P = x\left(\frac{b}{a} + \frac{b^2}{a^2}\right) = x \cdot \dfrac{b(a + b)}{a^2}$.
    - **3 years:** $P = x\left(\frac{b}{a} + \frac{b^2}{a^2} + \frac{b^3}{a^3}\right)$.

---

## 6. Rule of 72 (Mental Doubling Estimate)

For rapid intuition on how many years it takes money to **double** at CI rate $R\%$ p.a.:

$$T_{\text{double}} \approx \frac{72}{R}$$

- **Why `72`?** Exact doubling solves $(1 + r)^T = 2 \implies T = \frac{\ln 2}{\ln(1 + r)} \approx \frac{0.693}{r}$. Since `72` is close to `69.3` (accounting for moderate rates `4%`–`12%`) and divisible by `2, 3, 4, 6, 8, 9, 12`, mental division is instant!

| Rate $R$ | Rule of 72 (`72 / R`) | Exact CI Doubling Time |
| --- | --- | --- |
| `4%` | `18.00` yrs | `17.67` yrs |
| `6%` | `12.00` yrs | `11.90` yrs |
| `8%` | `9.00` yrs | `9.01` yrs |
| `9%` | `8.00` yrs | `8.04` yrs |
| `10%` | `7.20` yrs | `7.27` yrs |
| `12%` | `6.00` yrs | `6.12` yrs |
| `18%` | `4.00` yrs | `4.19` yrs |
| `24%` | `3.00` yrs | `3.22` yrs |

*(Notice: best accuracy is between `6%` and `12%`; Rule of 72 is for rough intuition only — use exact $(1+r)^T = 2$ if precision matters!)*

---

## 7. Comparison Table: Simple Interest vs Compound Interest

| Feature | Simple Interest (SI) | Compound Interest (CI) |
| --- | --- | --- |
| **Base for each period** | Always original principal $P$ | Previous period's amount $A_{k-1}$ |
| **Growth curve** | Linear ($P + Prt$) | Exponential ($P(1 + r)^t$) |
| **Period-1 interest** | $Pr$ | $Pr$ (identical to SI!) |
| **Year-2 interest** | $Pr$ (same every year) | $Pr + Pr^2$ (grows each year) |
| **Amount formula** | $P\left(1 + \frac{RT}{100}\right)$ | $P\left(1 + \frac{R}{100m}\right)^{mT}$ |
| **Time to $n\times$ money** | Linear: $(n - 1)$ scales $T$ | Exponential: $m^k$ times in $k \cdot t$ years |
| **Recovering $R$ from amounts** | Constant difference $A_2 - A_1$ | Constant ratio $A_{n+1} / A_n = 1 + r$ |
| **Installment basis** | Sum of **future values** $= D$ | Sum of **present values** $= P$ |

---

## 8. Fully Worked Examples

### Example 1: All Compounding Frequencies ($P = \text{₹}16,000, R = 20\%$ p.a.)

- **(a) Yearly, `1` year:** $A = 16000(1.20) = \mathbf{\text{₹}19200}$; $CI = \mathbf{\text{₹}3200}$.

- **(b) Half-yearly, `1` year** (`10%` per period, `2` periods):
  - $A = 16000(1.10)^2 = 16000(1.21) = \mathbf{\text{₹}19360}$; $CI = \mathbf{\text{₹}3360}$.

- **(c) Quarterly, `1` year** (`5%` per period, `4` periods):
  - $A = 16000(1.05)^4 = 16000(1.21550625) = \mathbf{\text{₹}19448.10}$; $CI = \mathbf{\text{₹}3448.10}$.

- **(d) Half-yearly, `1.5` years** (`10%` per period, `3` periods):
  - $A = 16000(1.10)^3 = 16000(1.331) = \mathbf{\text{₹}21296}$; $CI = \mathbf{\text{₹}5296}$.

- **(e) Monthly, `1` year** (`P = ₹10,000, R = 12%` p.a. $\to$ `1%`/month, `12` periods):
  - $A = 10000(1.01)^{12} = \mathbf{\text{₹}11268.25}$ ($\text{EAR} = 12.68\%$).

- **(f) Continuous, `1` year** (`P = ₹10,000, R = 12%` p.a.):
  - $A = 10000 \cdot e^{0.12} = \mathbf{\text{₹}11274.97}$ ($\text{EAR} = 12.75\%$).

---

### Example 2: Ratio Method (`2:1`, `3:3:1`, `4:6:4:1`)

- **(a) $P = \text{₹}10,000, R = 10\%$ p.a.:**
  - $c_1 = 10\%$ of $10000 = 1000$
  - $c_2 = 10\%$ of $1000 = 100$
  - $c_3 = 10\%$ of $100 = 10$
  - $c_4 = 10\%$ of $10 = 1$
  - **2 years (`2:1`):** $2(1000) + 1(100) = \mathbf{\text{₹}2100}$.
  - **3 years (`3:3:1`):** $3(1000) + 3(100) + 1(10) = \mathbf{\text{₹}3310}$.
  - **4 years (`4:6:4:1`):** $4(1000) + 6(100) + 4(10) + 1(1) = \mathbf{\text{₹}4641}$.

- **(b) Non-round rate — $P = \text{₹}25,000, R = 8\%$ p.a., `3` years:**
  - $c_1 = 8\%$ of $25000 = 2000$
  - $c_2 = 8\%$ of $2000 = 160$
  - $c_3 = 8\%$ of $160 = 12.80$
  - **CI (`3:3:1`):** $3(2000) + 3(160) + 1(12.80) = 6000 + 480 + 12.80 = \mathbf{\text{₹}6492.80}$.
  - *(Instant bonus: $SI_3 = 6000$, and $CI_3 - SI_3 = 480 + 12.80 = \text{₹}492.80$!)*

---

### Example 3: Fractional Time Period ($T = 2\frac{1}{3}$ Years)

**Problem:** Find CI on **₹8,000** at `15%` p.a. compounded annually for **$2\frac{1}{3}$ years**.

**Solution:**

- Full `2` years: $8000 \times (1.15)^2 = 8000 \times 1.3225 = \text{₹}10580$.

- Leftover $\frac{1}{3}$ year at SI rate $\frac{15\%}{3} = \mathbf{5\%}$:
  - $A = 10580 \times 1.05 = 10580 + 529 = \mathbf{\text{₹}11109}$.

- $CI = 11109 - 8000 = \mathbf{\text{₹}3109}$.

---

### Example 4: Two-Year CI − SI Difference & Ratio

**Problem:** The difference between CI and SI for `2` years at `12%` p.a. is **₹216**. Find $P$, $SI_2$, $CI_2$, and verify $\frac{CI_2}{SI_2} = 1 + \frac{R}{200}$.

**Solution:**

- $P\left(\frac{12}{100}\right)^2 = 216 \implies 0.0144 P = 216 \implies P = \dfrac{216}{0.0144} = \mathbf{\text{₹}15000}$.

- $SI_2 = 24\%$ of $15000 = \mathbf{\text{₹}3600}$.

- $CI_2 = 3600 + 216 = \mathbf{\text{₹}3816}$.

- **Ratio checks:**
  - $\dfrac{CI_2 - SI_2}{SI_2} = \dfrac{216}{3600} = 0.06 = \dfrac{12}{200}$. Match!
  - $\dfrac{CI_2}{SI_2} = \dfrac{3816}{3600} = 1.06 = 1 + \dfrac{12}{200}$. Match!

---

### Example 5: Three-Year CI − SI Difference (Plus Ratio Shortcut!)

- **(a) Difference between CI and SI for `3` years at `10%` p.a. is ₹155. Find $P$:**
  - $P(0.10)^2(3 + 0.10) = 155 \implies 0.031 P = 155 \implies P = \dfrac{155}{0.031} = \mathbf{\text{₹}5000}$.
  - *(Check: $SI_3 = 1500$, $CI_3 = 1655$, diff $= 155$!)*

- **(b) On a certain sum, 2-year diff is `₹200` and 3-year diff is `₹620`. Find $R$:**
  - $\dfrac{CI_3 - SI_3}{CI_2 - SI_2} = 3 + \dfrac{R}{100} \implies \dfrac{620}{200} = 3.1 \implies \dfrac{R}{100} = 0.1 \implies \mathbf{R = 10\%}$.

---

### Example 6: Recovering $R$ and $P$ from Consecutive and Non-Consecutive Amounts

- **(a) Consecutive years:** $A_2 = \text{₹}8820$, $A_3 = \text{₹}9261$.
  - $R = \dfrac{9261 - 8820}{8820} \times 100\% = \dfrac{441}{8820} \times 100\% = \mathbf{5\%\text{ p.a.}}$
  - $P = \dfrac{8820}{(1.05)^2} = \dfrac{8820}{1.1025} = \mathbf{\text{₹}8000}$.

- **(b) Non-consecutive years:** $A_2 = \text{₹}4840$, $A_4 = \text{₹}5856.40$.
  - $\dfrac{A_4}{A_2} = \left(1 + \frac{R}{100}\right)^2 = \dfrac{5856.40}{4840} = 1.21 \implies 1 + \frac{R}{100} = 1.1 \implies \mathbf{R = 10\%}$.
  - $P = \dfrac{4840}{1.21} = \mathbf{\text{₹}4000}$.

---

### Example 7: 2-Year CI Installment (with Amortization Verification)

**Problem:** A loan of **₹21,000** at `10%` p.a. CI is repaid in **2 equal annual installments**. Find each installment and total interest paid.

**Solution:**

- $1 + r = \frac{11}{10} \implies \frac{1}{1+r} = \frac{10}{11}$.

- Present-value equation:
  $$x\left(\frac{10}{11} + \frac{100}{121}\right) = 21000 \implies x \cdot \frac{110 + 100}{121} = 21000 \implies x \cdot \frac{210}{121} = 21000$$

- Solve: $x = 21000 \times \dfrac{121}{210} = \mathbf{\text{₹}12100}$.

- **Total interest paid:** $2(12100) - 21000 = 24200 - 21000 = \mathbf{\text{₹}3200}$.

- **Amortization check:**
  - End of Year 1: $21000(1.10) - 12100 = 23100 - 12100 = \text{₹}11000$.
  - End of Year 2: $11000(1.10) - 12100 = 12100 - 12100 = \mathbf{0}$. Exact!

---

### Example 8: 3-Year CI Installment

**Problem:** Borrow **₹66,200** at `10%` p.a. CI, repaid in **3 equal annual installments**. Find each installment.

**Solution:**

- Present-value equation:
  $$x\left(\frac{10}{11} + \frac{100}{121} + \frac{1000}{1331}\right) = 66200 \implies x \cdot \frac{1210 + 1100 + 1000}{1331} = 66200 \implies x \cdot \frac{3310}{1331} = 66200$$

- Solve: $x = 66200 \times \dfrac{1331}{3310} = 20 \times 1331 = \mathbf{\text{₹}26620}$.

- **Amortization check:**
  - Year 1 end: $66200(1.1) - 26620 = 72820 - 26620 = 46200$.
  - Year 2 end: $46200(1.1) - 26620 = 50820 - 26620 = 24200$.
  - Year 3 end: $24200(1.1) - 26620 = 26620 - 26620 = \mathbf{0}$. Exact!

---

## 9. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 5 sec)** Find $CI - SI$ on ₹20,000 at `10%` p.a. for `2` years.

2. **(Target: 10 sec)** For `2` years, $SI = \text{₹}800$ and $CI = \text{₹}840$ on the same sum and rate. Find $R$ and $P$.

3. **(Target: 8 sec)** Find CI on ₹10,000 for `1` year at `8%` p.a. compounded half-yearly.

4. **(Target: 4 sec)** A sum doubles in `5` years at CI. When will it become `8` times itself?

5. **(Target: 10 sec)** The 3-year difference between CI and SI at `10%` p.a. is ₹93. Find $P$.

### Step-by-Step Solutions

1. **2-yr diff:** $20000 \times (0.10)^2 = 20000 \times 0.01 = \mathbf{\text{₹}200}$.

2. **CI/SI link:**
   - 1-year SI $= \frac{800}{2} = 400$; extra interest $= 840 - 800 = 40$.
   - $R = \dfrac{40}{400} \times 100\% = \mathbf{10\%\text{ p.a.}}$
   - $P = \dfrac{400}{0.10} = \mathbf{\text{₹}4000}$.

3. **Half-yearly:** `4%` per half-year, `2` periods.
   - Using `2:1` ratio: $c_1 = 400$, $c_2 = 16$ $\implies CI = 2(400) + 16 = \mathbf{\text{₹}816}$.

4. **Exponential scaling:** $8 = 2^3 \implies 3 \times 5 = \mathbf{15\text{ years}}$.

5. **3-yr diff:** $P(0.01)(3.1) = 93 \implies 0.031 P = 93 \implies P = \mathbf{\text{₹}3000}$.

---

## 10. Common Mistakes and Misconceptions

- **Forgetting to adjust both $R$ and $T$ for half-yearly or quarterly compounding.**
  - *Fix:* Half-yearly: **halve $R$, double $T$**. Quarterly: **divide $R$ by 4, multiply $T$ by 4**.

- **Treating `CI` doubling time like `SI` doubling time** (saying "doubles in 5 yrs $\to$ 8× in 35 yrs").
  - *Fix:* CI scales **exponentially** ($m^k$ in $kt$ years), so $8 = 2^3 \to 3 \times 5 = 15$ years!

- **Using the 2-year difference formula $P(R/100)^2$ for 3 years.**
  - *Fix:* Always include the $(3 + R/100)$ multiplier for 3 years!

- **Writing $A_n - A_{n-1}$ directly as $R\%$ of $P$ instead of $R\%$ of $A_{n-1}$.**
  - *Fix:* In CI, interest each year is calculated on the **previous amount $A_{n-1}$**, never on original $P$!

- **Confusing SI installments (future values) with CI installments (present values).**
  - *Fix:* In CI loans, discount every payment back to **today** ($P = \sum x / (1+r)^k$).

- **Expecting Rule of 72 to give exact decimal answers at extreme rates (like `50%`).**
  - *Fix:* It is an approximation tuned near `6%`–`12%`.

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] $A = P\left(1 + \frac{R}{100m}\right)^{mT}$; continuous: $P e^{(R/100)T}$.
- [ ] EAR $= \left[\left(1 + \frac{R}{100m}\right)^m - 1\right] \times 100\%$.
- [ ] Pascal's ratio weights: 2 yrs **`2:1`**, 3 yrs **`3:3:1`**, 4 yrs **`4:6:4:1`**.
- [ ] Fractional period $k + \frac{p}{q}$: compound $k$ full years, then apply SI for $\frac{p}{q}$ year.
- [ ] 2-yr diff: $P\left(\frac{R}{100}\right)^2$; $\frac{CI_2 - SI_2}{SI_2} = \frac{R}{200}$; $\frac{CI_2}{SI_2} = 1 + \frac{R}{200}$.
- [ ] 3-yr diff: $P\left(\frac{R}{100}\right)^2\left(3 + \frac{R}{100}\right)$; $\frac{\text{3-yr diff}}{\text{2-yr diff}} = 3 + \frac{R}{100}$.
- [ ] Consecutive amounts: $R = \frac{A_{n+1} - A_n}{A_n} \times 100\%$.
- [ ] CI $m$-times rule: $m^k$ times in $k \cdot t$ years.
- [ ] CI installment: $x = \frac{Pr}{1 - (1+r)^{-n}}$ (or fraction-sum PV equation!).
- [ ] Rule of 72: $T_{\text{double}} \approx \frac{72}{R}$.

### Likely Exam Questions and Crisp Answers

- **Q: Prove that for `2` years, $\dfrac{CI}{SI} = 1 + \dfrac{R}{200}$.**
  - **A:** $CI = P(2r + r^2)$ and $SI = 2Pr$ where $r = R/100$. Dividing gives $\frac{2r + r^2}{2r} = 1 + \frac{r}{2} = 1 + \frac{R}{200}$.

- **Q: If the 2-year `CI - SI` difference is `₹150` and 3-year difference is `₹465`, find `R`.**
  - **A:** $\frac{465}{150} = 3.10 = 3 + \frac{R}{100} \implies \mathbf{R = 10\%}$.

- **Q: Calculate the EAR of `12%` p.a. compounded half-yearly.**
  - **A:** $(1 + 0.06)^2 - 1 = 1.1236 - 1 = \mathbf{12.36\%}$.

- **Q: Why is `CI` equal to `SI` for `1` year compounded annually, yet strictly greater if compounded half-yearly?**
  - **A:** Under annual compounding there is only `1` period (no intermediate interest to reinvest). Half-yearly compounding adds the first `6` months' interest to the principal, earning extra interest-on-interest during the second half.

- **Q: Find `CI` on `₹10,000` at `10%` p.a. for `4` years using the ratio shortcut.**
  - **A:** Chain: `1000, 100, 10, 1`. Apply `4:6:4:1`: $4000 + 600 + 40 + 1 = \mathbf{\text{₹}4641}$.
