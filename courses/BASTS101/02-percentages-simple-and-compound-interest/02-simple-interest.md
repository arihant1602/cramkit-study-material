---
title: "Simple Interest"
summary: "Master core simple interest formulas, day/month/week conversions with leap-year and banker's rules, variable rates, n-times shortcuts, SI installments, and worked drills."
---

# Simple Interest

## 1. Core Terms and Fundamental Formulas

In **Simple Interest (SI)**, interest is computed **strictly on the original principal** for every period — past interest never earns new interest.

- **Principal ($P$):** The initial sum lent or borrowed.

- **Rate ($R$):** Annual interest percentage per annum (`p.a.`). *(Watch out if a question quotes a monthly or half-yearly rate!)*

- **Time ($T$):** Duration **in years**.

- **Simple Interest ($SI$):** Total interest earned over $T$ years.

- **Amount ($A$):** Total maturity value ($P + SI$).

### Master Formulas

$$SI = \frac{P \times R \times T}{100}$$

$$A = P + SI = P\left(1 + \frac{R \times T}{100}\right)$$

- **Solving for $P$, $R$, or $T$:**

  - $P = \dfrac{100 \times SI}{R \times T}$

  - $R = \dfrac{100 \times SI}{P \times T}$

  - $T = \dfrac{100 \times SI}{P \times R}$

- **Percentage shortcut (no formula needed):**

  - Total interest rate over $T$ years is simply **$R \times T$ percent of $P$**!
  - Amount is simply **$(100 + RT)\%$ of $P$**.
  - Example: $P = 8000$, $R = 7.5\%$, $T = 4$ yrs $\implies RT = 30\% \implies SI = 30\%$ of $8000 = \mathbf{2400}$.

---

## 2. Time Conversions (Months, Weeks, and Days)

Always convert $T$ into **years** before plugging into $\frac{PRT}{100}$.

| Given Unit of $T$ | Conversion to Years | Standard Divisor |
| --- | --- | --- |
| **Months ($m$)** | $\dfrac{m}{12}$ | `12` |
| **Weeks ($w$)** | $\dfrac{w}{52}$ | `52` |
| **Days ($d$) — Ordinary / Exact** | $\dfrac{d}{365}$ | `365` (non-leap year) |
| **Days ($d$) — Leap Year** | $\dfrac{d}{366}$ | `366` (e.g., 2024, 2028) |
| **Days ($d$) — Banker's Rule** | $\dfrac{d}{360}$ | `360` (only when stated!) |

- **Counting exact days between two dates:**
  - Standard convention: **exclude** the deposit day and **include** the withdrawal day (so total days between Jan 15 and Jan 20 is `20 - 15 = 5` days, not `6`).
  - Tip: Multiples of **`73`** are classic exam favorites because $\frac{73}{365} = \frac{1}{5}$, $\frac{146}{365} = \frac{2}{5}$, $\frac{219}{365} = \frac{3}{5}$, and $\frac{292}{365} = \frac{4}{5}$!

> [!WARNING]
> **Leap-year & Banker's Rule Warning:**
> - In a leap year (divisible by `4`, except century years not divisible by `400`), February has **29 days** and the year has **366 days**.
> - Most Indian aptitude textbooks (such as R. S. Aggarwal) use **365 days** for ordinary day-count problems and **366** only when a leap year is involved. Use **360 (banker's rule / ordinary interest)** **only** if a problem explicitly specifies a 360-day year.

---

## 3. Essential Shortcuts and Classic Patterns

### 3.1 Variable-Rate (Piecewise) Simple Interest

If the rate changes across consecutive time intervals ($R_1\%$ for $T_1$ years, $R_2\%$ for $T_2$ years, $R_3\%$ for $T_3$ years) on the same principal $P$:

$$SI = \frac{P}{100}\left(R_1 T_1 + R_2 T_2 + R_3 T_3 + \dots\right)$$

- Just add up the effective **`R × T` percentages** first, then apply once to $P$!

### 3.2 Doubling and $n$-Times Money Shortcut

To make a sum grow to **$n$ times itself** ($A = nP$), the interest earned must be $SI = (n - 1)P$.

Substitute into $SI = \frac{PRT}{100}$ and cancel $P$:

$$T = \frac{(n - 1) \times 100}{R}, \qquad R = \frac{(n - 1) \times 100}{T}$$

- **Comparing two growth milestones at the same SI rate $R$:**

  $$\frac{T_2}{T_1} = \frac{n_2 - 1}{n_1 - 1}$$

  - Example: Doubles ($n_1 = 2$) in `8` years $\implies$ becomes `5` times ($n_2 = 5$) in $\frac{5-1}{2-1} \times 8 = \mathbf{32}$ years!
  - *(Intuition: earning $1P$ of interest takes `8` years; earning $4P$ of interest takes $4 \times 8 = 32$ years!)*

### 3.3 Two Different Amounts (Recovering $P$ and $R$)

Because SI adds the **exact same rupee amount** every single year:

- Given $A(T_1)$ and $A(T_2)$ with $T_2 > T_1$:

  - **Annual SI:** $SI_{1\text{ yr}} = \dfrac{A(T_2) - A(T_1)}{T_2 - T_1}$

  - **Principal:** $P = A(T_1) - T_1 \times SI_{1\text{ yr}}$

  - **Annual Rate:** $R = \dfrac{SI_{1\text{ yr}}}{P} \times 100\%$

### 3.4 Splitting Principal for Equal Simple Interest

If $P = P_1 + P_2$ is split at rates/times $(R_1, T_1)$ and $(R_2, T_2)$ producing **equal SI**:

$$P_1 \cdot R_1 T_1 = P_2 \cdot R_2 T_2 \implies P_1 : P_2 = \frac{1}{R_1 T_1} : \frac{1}{R_2 T_2} = R_2 T_2 : R_1 T_1$$

- For **three** parts with equal SI: $P_1 : P_2 : P_3 = \dfrac{1}{R_1 T_1} : \dfrac{1}{R_2 T_2} : \dfrac{1}{R_3 T_3}$.

### 3.5 Linear SI Growth vs Exponential CI Growth

The graph below compares ₹1 invested at **$20\%$ p.a.** under Simple Interest ($y = 1 + 0.2x$) versus Compound Interest ($y = 1.2^x$) over `10` years.

```plot
x: 0, 10
y: 0, 7
y = 1 + 0.2 * x
y = 1.2 ^ x
```

- **At $t = 0$ and $t = 1$:** Both lines meet — SI equals CI for exactly **1 compounding period**.

- **For $t > 1$:** SI grows as a **straight line** (slope $= 0.2$), while CI curves upward **exponentially** (reaches `6.19` vs `3.00` by Year 10!).

---

## 4. Simple Interest Installments (Complete Derivation)

Suppose a **debt of ₹$D$ due in $n$ years** at $R\%$ p.a. simple interest is discharged by **$n$ equal annual installments of ₹$x$** paid at the **end** of Year $1, 2, \dots, n$.

### Step-by-Step Derivation

- **Installment 1** (paid at end of Year 1) stays deposited for **$n - 1$ years**:
  - Value at Year $n$: $x\left(1 + \frac{(n - 1)R}{100}\right)$.

- **Installment 2** (paid at end of Year 2) earns interest for **$n - 2$ years**:
  - Value at Year $n$: $x\left(1 + \frac{(n - 2)R}{100}\right)$.

- **Installment $n$** (paid at end of Year $n$) earns interest for **$0$ years**:
  - Value at Year $n$: $x$.

- **Sum all $n$ future values and equate to $D$:**

$$D = x\left[n + \frac{R}{100}\bigl(0 + 1 + 2 + \dots + (n - 1)\bigr)\right]$$

- Using the arithmetic-series sum $1 + 2 + \dots + (n - 1) = \dfrac{n(n - 1)}{2}$:

$$D = x\left[n + \frac{R \cdot n(n - 1)}{200}\right]$$

- **Solve for equal installment $x$:**

$$x = \frac{200 D}{n\,[200 + R(n - 1)]}$$

> [!IMPORTANT]
> **Critical Wording Distinction (`due in n years` vs `borrowed today`):**
> - If a question says **"discharge a debt of ₹$D$ due in $n$ years"**, plug $D$ straight into the formula above!
> - If it says **"₹$P$ borrowed today, repaid in $n$ annual SI installments"**, first compute the **total maturity due** $D = P\left(1 + \frac{nR}{100}\right)$, and **then** plug $D$ into the formula!

---

## 5. Fully Worked Examples

### Example 1: Months, Weeks, Ordinary Days, Leap Year, and Banker's Rule

- **(a) Months:** $P = \text{₹}12000$, $R = 8\%$ p.a., $T = 9$ months $= \frac{9}{12} = \frac{3}{4}$ yr.
  - $SI = \dfrac{12000 \times 8 \times 3}{100 \times 4} = \mathbf{\text{₹}720}$; Amount $= \mathbf{\text{₹}12720}$.

- **(b) Days (365-day standard):** $P = \text{₹}7300$, $R = 10\%$ p.a., $T = 146$ days $= \frac{146}{365} = \frac{2}{5}$ yr.
  - $SI = \dfrac{7300 \times 10 \times 2}{100 \times 5} = \mathbf{\text{₹}292}$.

- **(c) Same inputs under Banker's Rule (360-day):**
  - $SI = \dfrac{7300 \times 10 \times 146}{100 \times 360} = \dfrac{106580}{360} = \mathbf{\text{₹}296.06}$ (higher by ₹4.06!).

- **(d) Leap year (2024):** $P = \text{₹}9150$, $R = 12\%$ p.a., from **15 Jan 2024 to 16 Mar 2024**.
  - Days (exclude Jan 15, include Mar 16): Jan $(31 - 15) = 16$, Feb $= \mathbf{29}$ (leap!), Mar $= 16$. Total $= 61$ days.
  - $T = \frac{61}{366} = \frac{1}{6}$ yr.
  - $SI = \dfrac{9150 \times 12}{100 \times 6} = \mathbf{\text{₹}183}$.

- **(e) Weeks:** $P = \text{₹}5200$, $R = 6.5\%$ p.a., $T = 26$ weeks $= \frac{26}{52} = 0.5$ yr.
  - $SI = \dfrac{5200 \times 6.5 \times 0.5}{100} = 52 \times 3.25 = \mathbf{\text{₹}169}$.

---

### Example 2: Variable-Rate (Piecewise) Simple Interest

**Problem:** A man borrows **₹15,000** at `6%` p.a. for the first `2` years, `8%` p.a. for the next `3` years, and `10%` p.a. for the next `4` years. Find the total SI and final amount after `9` years.

**Solution:**

- Total effective percentage: $(6 \times 2) + (8 \times 3) + (10 \times 4) = 12 + 24 + 40 = \mathbf{76\%}$.

- $SI = 76\%$ of $15000 = 0.76 \times 15000 = \mathbf{\text{₹}11400}$.

- Amount $= 15000 + 11400 = \mathbf{\text{₹}26400}$.

---

### Example 3: Doubling and $n$-Times Money Shortcut

- **(a) In how many years will a sum triple itself at $12.5\%$ p.a. SI?**
  - $n = 3 \implies T = \dfrac{(3 - 1) \times 100}{12.5} = \dfrac{200}{12.5} = \mathbf{16\text{ years}}$.

- **(b) A sum doubles in `8` years at SI. How long will it take to become `5` times itself?**
  - Rate $R = \frac{(2-1)\times 100}{8} = 12.5\%$.
  - Using ratio directly: $T_2 = \dfrac{5 - 1}{2 - 1} \times 8 = 4 \times 8 = \mathbf{32\text{ years}}$.

---

### Example 4: Recovering $P$ and $R$ from Two Amounts

**Problem:** A sum at SI amounts to **₹11,200** in `2` years and **₹13,000** in `5` years. Find the principal and rate of interest.

**Solution:**

- SI for $(5 - 2) = 3$ years: $13000 - 11200 = \text{₹}1800$.

- Annual SI (for `1` year): $\dfrac{1800}{3} = \text{₹}600$.

- **Principal:** $P = A(2) - 2(600) = 11200 - 1200 = \mathbf{\text{₹}10000}$.

- **Rate:** $R = \dfrac{600}{10000} \times 100\% = \mathbf{6\%\text{ p.a.}}$

---

### Example 5: Splitting Principal for Equal Simple Interest

**Problem:** **₹10,000** is split into two parts: the first is lent at `8%` p.a. for `3` years, and the second at `10%` p.a. for `4` years. If both yield equal SI, find each part.

**Solution:**

- $R_1 T_1 = 8 \times 3 = 24$, and $R_2 T_2 = 10 \times 4 = 40$.

- Inverse ratio: $P_1 : P_2 = 40 : 24 = \mathbf{5 : 3}$ (total `8` parts).

- $P_1 = \dfrac{5}{8} \times 10000 = \mathbf{\text{₹}6250}$, and $P_2 = \dfrac{3}{8} \times 10000 = \mathbf{\text{₹}3750}$.

- **Check:** $24\%$ of $6250 = \text{₹}1500$, and $40\%$ of $3750 = \text{₹}1500$. Equal!

---

### Example 6: Equal Annual SI Installment (Both Wording Variants!)

- **(a) What annual installment discharges a debt of ₹6,450 *due in 4 years* at `5%` p.a. SI?**
  - Total factor on $x$: $4 + \dfrac{5 \times 4 \times 3}{200} = 4 + 0.30 = 4.30$.
  - $x = \dfrac{6450}{4.30} = \mathbf{\text{₹}1500}$.
  - **Check sum of future values:**
    - End of Yr 1: $1500(1 + 0.15) = 1725$
    - End of Yr 2: $1500(1 + 0.10) = 1650$
    - End of Yr 3: $1500(1 + 0.05) = 1575$
    - End of Yr 4: $1500(1 + 0.00) = 1500$
    - Sum $= 1725 + 1650 + 1575 + 1500 = \mathbf{6450}$!

- **(b) Contrast — if ₹6,450 was *borrowed today* at `5%` p.a. SI for `4` years:**
  - Maturity debt $D = 6450(1 + 0.20) = \text{₹}7740$.
  - Annual installment $x = \dfrac{7740}{4.30} = \mathbf{\text{₹}1800}$.

---

### Example 7: When Rate Numerically Equals Time ($R = T$)

**Problem:** The SI on a sum is $\frac{16}{25}$ of the principal. If the number of years equals the rate percent per annum, find both.

**Solution:**

- Let $R = T = k$.
- $\dfrac{P \cdot k \cdot k}{100} = \dfrac{16}{25} P \implies k^2 = \dfrac{16}{25} \times 100 = 64 \implies k = \mathbf{8}$.
- **Answer:** Rate = **`8% p.a.`**, Time = **`8 years`**.

---

## 6. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 6 sec)** Find SI and Amount on ₹8,000 at `7.5%` p.a. for `4` years.

2. **(Target: 6 sec)** A sum becomes `4` times itself in `15` years at SI. How many years will it take to become `7` times itself?

3. **(Target: 12 sec)** A sum at SI amounts to ₹7,620 in `3` years and ₹8,700 in `5` years. Find $P$ and $R$.

4. **(Target: 12 sec)** What annual payment discharges a debt of ₹1,092 due in `3` years at `12%` p.a. SI?

5. **(Target: 15 sec)** ₹10,000 is lent at `5%` p.a. for `2` years, and then at `7.5%` p.a. until total SI reaches ₹2,500. Find the total time.

### Step-by-Step Solutions

1. **RT% shortcut:** $RT = 7.5 \times 4 = 30\%$. $SI = 0.30 \times 8000 = \mathbf{\text{₹}2400}$, $A = \mathbf{\text{₹}10400}$.

2. **Milestone ratio:** $T_2 = \dfrac{7 - 1}{4 - 1} \times 15 = \dfrac{6}{3} \times 15 = \mathbf{30\text{ years}}$.

3. **Two amounts:**
   - SI for `2` years $= 8700 - 7620 = 1080 \implies$ SI/yr $= 540$.
   - $P = 7620 - 3(540) = 7620 - 1620 = \mathbf{\text{₹}6000}$.
   - $R = \dfrac{540}{6000} \times 100\% = \mathbf{9\%\text{ p.a.}}$

4. **SI installment:**
   - Factor $= 3 + \dfrac{12 \times 3 \times 2}{200} = 3 + 0.36 = 3.36$.
   - $x = \dfrac{1092}{3.36} = \mathbf{\text{₹}325}$.

5. **Piecewise SI:**
   - First `2` years earn $10000 \times \frac{5 \times 2}{100} = \text{₹}1000$.
   - Remaining SI needed $= 2500 - 1000 = \text{₹}1500$.
   - At `7.5%` p.a., annual SI $= \text{₹}750 \implies$ extra time $= \frac{1500}{750} = 2$ years.
   - Total time $= 2 + 2 = \mathbf{4\text{ years}}$.

---

## 7. Common Mistakes and Misconceptions

- **Using $T_2 / T_1 = n_2 / n_1$ instead of $(n_2 - 1)/(n_1 - 1)$.**
  - *Why:* Confusing the **Amount** ($nP$) with the **Interest earned** ($(n-1)P$).
  - *Fix:* Doubling adds $1P$; quadrupling adds $3P$ — so quadrupling takes **3×** as long, NOT 2×!

- **Using $n$ instead of $(n - 1)$ in the SI installment sum.**
  - *Why:* Forgetting that the **last** installment (paid at end of Year $n$) earns interest for `0` years, NOT `1` year.

- **Treating `debt due in n years` as `principal borrowed today`.**
  - *Fix:* Always verify whether $D$ already includes the maturity interest.

- **Counting both start date and end date in day-count questions.**
  - *Fix:* Exclude the deposit day, include the withdrawal day (subtract day numbers inside the same month).

- **Forgetting to adjust `365` to `366` in a leap year** (or dividing months by `10` instead of `12`!).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] $SI = \frac{PRT}{100}$; $A = P\left(1 + \frac{RT}{100}\right)$; total SI is $RT\%$ of $P$.
- [ ] Time conversion: months `/12`, weeks `/52`, days `/365` (leap `/366`; banker's `/360` only if stated).
- [ ] Day-count multiples of `73`: $73/365 = 1/5$, $146/365 = 2/5$, $219/365 = 3/5$, $292/365 = 4/5$.
- [ ] $n$-times money: $T = \frac{(n-1)100}{R}$, and $\frac{T_2}{T_1} = \frac{n_2 - 1}{n_1 - 1}$.
- [ ] Equal SI split: $P_1 : P_2 = R_2 T_2 : R_1 T_1$.
- [ ] SI installment (end-of-year payments discharging maturity debt $D$): $x = \dfrac{200D}{n[200 + R(n-1)]}$.

### Likely Exam Questions and Crisp Answers

- **Q: Why does a sum that doubles in `6` years at SI take `18` years (not `12`) to quadruple?**
  - **A:** Doubling earns $1P$ of interest in `6` years; quadrupling earns $3P$ of interest, which takes $3 \times 6 = \mathbf{18}$ years (whereas tripling earns $2P$ and takes `12` years). Always multiply by $(n - 1)$, not $n$!

- **Q: State the exact difference between ordinary interest (banker's rule) and exact simple interest.**
  - **A:** Banker's rule divides days by **`360`** (slightly higher interest), whereas exact SI divides by **`365`** (`366` in a leap year).

- **Q: If ₹10,000 is repaid via 3 equal annual installments after being *borrowed today* at `10%` p.a. SI, what is the first step?**
  - **A:** Compute the maturity debt due: $D = 10000(1 + 0.30) = \text{₹}13000$, then plug $D = 13000$ into $x = \frac{200D}{n[200 + R(n-1)]}$.

- **Q: Two parts of a sum earn equal SI at `6%` for `4` years and `8%` for `5` years. What is their ratio?**
  - **A:** $P_1 : P_2 = (8 \times 5) : (6 \times 4) = 40 : 24 = \mathbf{5 : 3}$.
