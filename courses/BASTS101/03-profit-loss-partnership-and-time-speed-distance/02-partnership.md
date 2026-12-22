---
title: "Partnership"
summary: "Master simple and compound partnerships, capital-time ratios, working vs sleeping partner salaries, mid-year capital changes, charity deductions, and missing-term problems."
---

# Partnership

## 1. Fundamental Principle

When two or more partners pool money into a business, profits (or losses) are shared in direct proportion to **both how much money** each invests **and how long** it stays invested.

$$\text{Profit Share} \propto \text{Capital} \times \text{Time}$$

$$P_1 : P_2 : P_3 = (C_1 \times T_1) : (C_2 \times T_2) : (C_3 \times T_3)$$

- **Simple Partnership:** All partners keep their capital invested for the **exact same duration** ($T_1 = T_2 = T_3$).
  - Time cancels out: $P_1 : P_2 : P_3 = C_1 : C_2 : C_3$.

- **Compound Partnership:** Partners invest for **different durations** (or change capital mid-year).
  - Always multiply each capital slab by the **number of months (or years)** it remained active — keep the **time unit identical** for every partner!

- **Inverse relations (solving for missing capital or time):**
  - $\text{Time ratio:} \quad T_1 : T_2 : T_3 = \dfrac{P_1}{C_1} : \dfrac{P_2}{C_2} : \dfrac{P_3}{C_3}$.
  - $\text{Capital ratio:} \quad C_1 : C_2 : C_3 = \dfrac{P_1}{T_1} : \dfrac{P_2}{T_2} : \dfrac{P_3}{T_3}$.

---

## 2. Key Structural Variations

### 2.1 Working (Active) vs Sleeping (Dormant) Partner

- **Sleeping partner:** Contributes capital only — earns profit share only.

- **Working partner:** Manages the business — receives a **fixed salary or % commission** for their work.

- **CRITICAL ORDER OF DISTRIBUTION:**
  1. **First**, deduct any charity, reserve fund, and working-partner salary/commission from **Total Profit**.
  2. **Second**, divide ONLY the **remaining distributable profit** in the $C \times T$ ratio!
  3. **Finally**, add the salary/commission back to the working partner's share to find their **total payout**.

*(Note: Check carefully whether a percentage commission is stated as "of **total** profit" or "of **remaining** profit after salary/charity"!)*

### 2.2 Adding or Withdrawing Capital Mid-Year

Compute **effective capital-months** by summing every distinct slab separately:

$$\text{Effective } C \cdot T = (C_{\text{initial}} \times t_1) + (C_{\text{updated}} \times t_2) + \dots$$

- Example: Start with `₹50,000`; add `₹10,000` after `4` months in a `1`-year business $\implies (50000 \times 4) + (60000 \times 8) = 680000$ rupee-months.

- **Speed tip:** Cancel common trailing zeros (`000` or `0000`) from **every partner's capital** before multiplying!

### 2.3 Charity / Reserve Fund Before Split

If **$k\%$ of total profit** goes to charity (or a reserve fund) before splitting in ratio $a : b$:

$$\text{Partner A's Share} = \left(1 - \frac{k}{100}\right) \times P_{\text{total}} \times \frac{a}{a + b}$$

- Reverse it cleanly when given Partner A's share to find $P_{\text{total}}$!

---

## 3. Decision Flowchart

```mermaid
flowchart TD
    S["Partnership problem"] --> Q1{"Any charity, reserve, or working salary?"}
    Q1 -->|"Yes"| D1["Deduct from total profit first"]
    Q1 -->|"No"| Q2
    D1 --> Q2{"Same time for everyone & constant capital?"}
    Q2 -->|"Yes (Simple)"| R1["Profit ratio = C1 : C2 : C3"]
    Q2 -->|"No (Compound)"| R2["Sum (Capital slab × Months) for each partner"]
    R1 --> F["Split remaining profit, then add back working salary"]
    R2 --> F
```

---

## 4. Fully Worked Examples

### Example 1: Simple Partnership

**Problem:** $A$, $B$, and $C$ invest **₹30,000**, **₹45,000**, and **₹75,000** for a full year. Divide an annual profit of **₹50,000**.

**Solution:**

- Cancel `₹15,000` from each capital: $A : B : C = \mathbf{2 : 3 : 5}$ (total `10` parts).

- Each part $= \dfrac{50000}{10} = \text{₹}5000$.

- **Shares:** $A = \mathbf{\text{₹}10,000}$, $B = \mathbf{\text{₹}15,000}$, $C = \mathbf{\text{₹}25,000}$.

---

### Example 2: Compound Partnership (Different Durations)

**Problem:** $A$ invests **₹20,000** for `12` months, $B$ invests **₹30,000** for `8` months, and $C$ invests **₹40,000** for `6` months. Split a profit of **₹45,000**.

**Solution:**

- Drop `000`s and multiply `C × T`:
  - $A = 20 \times 12 = 240$
  - $B = 30 \times 8 = 240$
  - $C = 40 \times 6 = 240$

- Ratio $= 240 : 240 : 240 = \mathbf{1 : 1 : 1}$ (equal!).

- **Shares:** **`₹15,000` each**.

---

### Example 3: Working vs Sleeping Partner

**Problem:** $A$ and $B$ invest in ratio `3 : 2`. $A$ is a working partner and gets **`10%` of total profit** as management fee; the balance is shared in their capital ratio. Total profit is **₹60,000**. Find each partner's total payout.

**Solution:**

- $A$'s management fee $= 10\%$ of $60000 = \text{₹}6000$.

- Remaining distributable profit $= 60000 - 6000 = \text{₹}54000$.

- Split `₹54,000` in ratio `3 : 2` (`5` parts, each `₹10,800`):
  - $A$'s capital share $= 3 \times 10800 = \text{₹}32400$.
  - $B$'s share $= 2 \times 10800 = \mathbf{\text{₹}21600}$.

- **$A$'s total payout** $= 6000 + 32400 = \mathbf{\text{₹}38400}$.

- **Check:** $38400 + 21600 = 60000$. Exact!

---

### Example 4: Mid-Year Capital Addition and Withdrawal

**Problem:** $A$ starts with **₹50,000** and adds **₹10,000** after `4` months. $B$ starts with **₹60,000** and withdraws **₹20,000** after `6` months. Split a 1-year profit of **₹64,000**.

**Solution:**

- Drop `000`s and sum capital-months over `12` months:
  - $A$: $(50 \times 4) + (60 \times 8) = 200 + 480 = 680$.
  - $B$: $(60 \times 6) + (40 \times 6) = 360 + 240 = 600$.

- Simplify ratio `680 : 600` (divide by `40`): **`17 : 15`** (total `32` parts).

- Each part $= \dfrac{64000}{32} = \text{₹}2000$.

- **Shares:** $A = 17 \times 2000 = \mathbf{\text{₹}34,000}$, $B = 15 \times 2000 = \mathbf{\text{₹}30,000}$.

---

### Example 5: Charity Deduction Before Profit Split

**Problem:** $A$ and $B$ invest in ratio **`3 : 2`**. `5%` of total profit goes to charity. If $A$ receives **₹17,100**, find total profit and the charity amount.

**Solution:**

- Distributable fraction $= 100\% - 5\% = 95\% = 0.95$.

- $A$'s fraction of total profit $= 0.95 \times \dfrac{3}{5}$.

- Set equal to `₹17,100`:
  $$P_{\text{total}} = \frac{17100 \times 5}{0.95 \times 3} = \frac{5700 \times 5}{0.95} = \frac{28500}{0.95} = \mathbf{\text{₹}30,000}$$

- Charity amount $= 5\%$ of $30000 = \mathbf{\text{₹}1,500}$.

---

### Example 6: Finding When a Partner Joined (Missing Duration)

**Problem:** $A$ starts a business with **₹45,000**. After $x$ months, $B$ joins with **₹54,000**. At the end of `1` year, profit is split **`2 : 1`**. Find $x$.

**Solution:**

- $A$'s duration = `12` months; $B$'s duration = **`(12 - x)` months**.

- Ratio equation (drop `000`s):
  $$\frac{45 \times 12}{54 \times (12 - x)} = \frac{2}{1} \implies \frac{540}{54(12 - x)} = 2 \implies \frac{10}{12 - x} = 2$$

- Solve: $12 - x = 5 \implies \mathbf{x = 7\text{ months}}$.

---

### Example 7: Recovering Capital Ratio from Profit and Time Ratios

**Problem:** Three partners invested for durations in ratio **`4 : 5 : 6`**, and shared profits in ratio **`8 : 15 : 12`**. Find their investment ratio.

**Solution:**

- Use $C_i \propto \dfrac{P_i}{T_i}$:
  $$C_1 : C_2 : C_3 = \frac{8}{4} : \frac{15}{5} : \frac{12}{6} = \mathbf{2 : 3 : 2}$$

---

## 5. Timed Drill (4 Problems with Full Solutions)

1. **(Target: 6 sec)** $A$ puts in ₹40,000 for `12` months; $B$ puts in ₹60,000 joining after `4` months. Split ₹30,000 profit.

2. **(Target: 10 sec)** `10%` of profit goes to charity; rest splits `5 : 4` between $A$ and $B$. If $B$ receives ₹16,000, find total profit.

3. **(Target: 6 sec)** $A$ invests ₹12,000 for `12` months and $B$ invests ₹18,000 for $m$ months. If profits are equal, find $m$.

4. **(Target: 4 sec)** Capitals are in ratio `3 : 4` and durations in ratio `2 : 3`. Find the profit ratio.

### Step-by-Step Solutions

1. **Effective products:** $A = 40 \times 12 = 480$, $B = 60 \times 8 = 480$ $\implies 1 : 1 \implies$ **`₹15,000` each**.

2. **Charity reversal:** $0.90 \times \frac{4}{9} \times P = 16000 \implies 0.40\,P = 16000 \implies P = \mathbf{\text{₹}40,000}$.

3. **Equal profit:** $12 \times 12 = 18 \times m \implies m = \dfrac{144}{18} = \mathbf{8\text{ months}}$.

4. **Compound ratio:** $(3 \times 2) : (4 \times 3) = 6 : 12 = \mathbf{1 : 2}$.

---

## 6. Common Mistakes and Misconceptions

- **Using "after $x$ months" as $B$'s active time instead of `12 - x`.**
  - *Fix:* Always ask "how many months was the money **actually inside** the business?"

- **Applying the $C \times T$ ratio to total profit BEFORE subtracting working-partner salary or charity.**
  - *Fix:* Charity/salary ALWAYS come off the top first; only the leftover is split!

- **Forgetting the first slab when capital is increased mid-year** (multiplying the **new** capital by all `12` months!).
  - *Fix:* Old capital runs for `t_1` months; new capital runs **only** for `12 - t_1` months.

- **Mixing years with months** (e.g., multiplying $A$ by `1` year and $B$ by `6` months!).
  - *Fix:* Convert every partner's duration to **months**.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Profit ratio $= (C_1 T_1) : (C_2 T_2) : (C_3 T_3)$ (same time unit for all!).
- [ ] Capital ratio $= \frac{P_1}{T_1} : \frac{P_2}{T_2} : \frac{P_3}{T_3}$; Time ratio $= \frac{P_1}{C_1} : \frac{P_2}{C_2} : \frac{P_3}{C_3}$.
- [ ] Order of payout: deduct **charity / reserve / working-partner salary** $\to$ split remaining profit $\to$ add salary back to working partner.
- [ ] Joining after $x$ months in a $12$-month year $\implies$ active time is **`12 - x`**.

### Likely Exam Questions and Crisp Answers

- **Q: In a 1-year business, if $B$ joins after `5` months with ₹60,000, what is $B$'s capital-months value?**
  - **A:** Active time $= 12 - 5 = 7$ months $\implies 60000 \times 7 = \mathbf{420,000}$ rupee-months.

- **Q: Why must a sleeping partner NOT share in the working partner's salary?**
  - **A:** The salary compensates **labour/management**, not capital, so it is deducted before dividing profits in the $C \times T$ ratio.

- **Q: If profits are in ratio `6 : 5` and capitals are in ratio `3 : 2`, what is the ratio of investment durations?**
  - **A:** $\frac{6}{3} : \frac{5}{2} = 2 : \frac{5}{2} = \mathbf{4 : 5}$.
