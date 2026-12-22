---
title: "Break-Even Analysis and Profit Maximization"
summary: "Linear break-even formulas (BEP, contribution margin, CMR, margin of safety, target profit, operating leverage), shutdown versus break-even point, quadratic double-BEP case with plot, profit-maximization rules, limitations, and four worked numericals."
---

# Break-Even Analysis and Profit Maximization

## Plain-Language Intuition

Every startup founder asks one urgent question before launching:

**"How many units must I sell just to cover ALL my bills and stop losing money?"**

That zero-profit survival milestone is the **Break-Even Point (BEP)** — where **Total Revenue equals Total Cost ($TR = TC$)**, meaning zero *economic* profit (still earning normal profit!).

---

## Linear Break-Even Analysis (Exact Formulas)

Assume constant selling price **$P$**, constant variable cost per unit **$AVC$**, and fixed cost **$TFC$**:

$$TR = P \cdot Q, \qquad TC = TFC + AVC \cdot Q$$

Set $TR = TC$: $P \cdot Q = TFC + AVC \cdot Q \implies (P - AVC) Q = TFC$.

| Metric | Exact Formula | Plain Meaning |
|---|---|---|
| **Contribution Margin ($CM$)** | $P - AVC$ | Rupees left per unit to cover fixed cost & profit |
| **CM Ratio ($CMR$ / P/V Ratio)** | $\dfrac{P - AVC}{P} = \dfrac{CM}{P}$ | Fraction of every sales rupee contributing to fixed costs |
| **BEP in Units ($Q_{BEP}$)** | $\dfrac{TFC}{P - AVC} = \dfrac{TFC}{CM}$ | Minimum units to break even |
| **BEP in Sales Value ($S_{BEP}$)** | $Q_{BEP} \times P = \dfrac{TFC}{CMR}$ | Minimum revenue (₹) to break even |
| **Margin of Safety ($MoS$)** | $Q_{\text{actual}} - Q_{BEP}$ *(or %: $\frac{MoS}{Q_{\text{actual}}} \times 100$)* | Sales cushion before hitting losses |
| **Target-Profit Output ($Q_{\pi}$)** | $\dfrac{TFC + \pi_{\text{target}}}{P - AVC}$ | Units needed to earn desired profit $\pi_{\text{target}}$ |
| **Degree of Operating Leverage ($DOL$)** | $\dfrac{Q(P - AVC)}{Q(P - AVC) - TFC} = \dfrac{\text{Total CM}}{\text{Profit}}$ | Sensitivity of profit to a 1% sales change! |

*(Handy shortcut: **Profit $= MoS_{\text{units}} \times CM$** — every unit sold *past* BEP drops straight to profit at rate $CM$!)*

---

## Profit Maximization: $TR - TC$ vs. $MR - MC$ Approaches

**Be careful:** Break-even maximizes **nothing** — profit is zero! To **maximize profit** ($\pi = TR - TC$):

### First-Order Condition (FOC)

$$\frac{d\pi}{dQ} = \frac{dTR}{dQ} - \frac{dTC}{dQ} = 0 \implies \mathbf{MR = MC}$$

- If $MR > MC$: produce **more** (profit rises!).
- If $MR < MC$: produce **less** (profit falls!).

### Second-Order Condition (SOC) — Do NOT Skip!

$$\frac{d^2\pi}{dQ^2} = MR' - MC' < 0 \implies \mathbf{MR' < MC'}$$

- *$MC$ must cut $MR$ **from below** (slope of $MC$ steeper than slope of $MR$)!*
- *(If $MC$ cuts $MR$ from above, you hit a **profit minimum / maximum loss**!)*

---

## Break-Even Point vs. Shutdown Point (Short Run!)

Students routinely mix these two up! Using Module 4 Topic 01's exact cost curve ($TC = 98 + 60Q - 12Q^2 + Q^3$):

| Milestone | Price Condition | Output ($Q$) | Economic Decision |
|---|---|---|---|
| **Break-Even Price** | $P = \min AC = \mathbf{\text{₹}39}$ | $Q = 7$ | Zero economic profit (covers $TFC + TVC$) |
| **Loss-Minimizing Zone** | **$24 < P < 39$** | $6 < Q < 7$ | **Stay OPEN in short run!** Covers *all* $TVC$ + *part* of $TFC$ |
| **Shutdown Point** | $P = \min AVC = \mathbf{\text{₹}24}$ | $Q = 6$ | Indifferent between producing (loss $= TFC$) and shutting down |
| **Below Shutdown** | $P < \mathbf{\text{₹}24}$ | $Q = 0$ | **Shut down immediately!** Otherwise loses $TFC$ + part of $TVC$ |

**Quick check at $P = \text{₹}30$** (inside the ₹24–₹39 loss zone):

- Optimal $MC = 30 \implies Q^* \approx 6.45$ units.
- $TR = \text{₹}193.48$, $TVC = \text{₹}156.09 \implies$ positive contribution **₹37.39** toward fixed cost ₹98!
- Loss $= -\text{₹}60.61$, **strictly better than shutting down (loss $= -\text{₹}98$)!**

---

## Non-Linear (Curvilinear) Analysis: Double Break-Even Points!

In imperfect markets (or with rising $MC$), $TR$ bends down and $TC$ bends up — producing **TWO break-even points** (a *lower* BEP and an *upper* BEP), with a **profit-maximizing output in between**!

### Exact Visual Plot ($TR = 72Q - Q^2$, $TC = 160 + 24Q + Q^2$)

```plot
x: 0, 24
y: 0, 1350
y = 72*x - x^2
y = 160 + 24*x + x^2
```

- **Lower BEP ($Q_1 = 4$):** Curves first cross at **$TR = TC = \text{₹}272$**.
- **Profitable zone ($4 < Q < 20$):** $TR$ sits **above** $TC$!
- **Max Profit ($Q^* = 12$):** Widest vertical gap — **$TR = 720, TC = 592, \text{Profit} = \text{₹}128$**!
- **Upper BEP ($Q_2 = 20$):** Rising $MC$ and falling $P$ make curves cross again at **$TR = TC = \text{₹}1{,}040$**.
- **Beyond $Q = 20$:** Firm returns to **losses**!

---

## Four Fully Worked Numerical Problems

### Problem 1: Complete Linear Break-Even Toolkit

A gadget firm has **$TFC = \text{₹}4{,}00{,}000$**, selling price **$P = \text{₹}500$**, variable cost **$AVC = \text{₹}300$**, and currently sells **$3{,}000$ units**.

- **CM per unit:** $500 - 300 = \mathbf{\text{₹}200}$.
- **CMR (P/V ratio):** $200 / 500 = \mathbf{0.40}$ (**40%**).
- **BEP in units:** $4{,}00{,}000 / 200 = \mathbf{2{,}000\text{ units}}$.
- **BEP in sales value:** $4{,}00{,}000 / 0.40 = \mathbf{\text{₹}10{,}00{,}000}$ *(check: $2{,}000 \times 500$!)*.
- **Margin of Safety:** $3{,}000 - 2{,}000 = \mathbf{1{,}000\text{ units}}$ ($\text{₹}5{,}00{,}000$, or **$33.33\%$** of sales).
- **Current Profit:** $1{,}000 \times 200 = \mathbf{\text{₹}2{,}00{,}000}$ *(check: $TR = 15\text{L}, TC = 4\text{L} + 9\text{L} = 13\text{L} \implies 2\text{L}$!)*.
- **Target Profit of ₹3,00,000:** $Q_{\pi} = \dfrac{4{,}00{,}000 + 3{,}00{,}000}{200} = \mathbf{3{,}500\text{ units}}$ ($\text{₹}17{,}50{,}000$ sales).
- **Operating Leverage ($DOL$) at 3,000 units:** $\dfrac{3{,}000 \times 200}{2{,}00{,}000} = \mathbf{3.0}$ *(a 10% sales rise jumps profit by 30%!)*.

---

### Problem 2: Quadratic Double-BEP & Calculus Profit Maximization

Given **$TR(Q) = 72Q - Q^2$** and **$TC(Q) = 160 + 24Q + Q^2$**:

- **Step 1 — Solve both Break-Even Points ($TR = TC$):**
  $$72Q - Q^2 = 160 + 24Q + Q^2 \implies 2Q^2 - 48Q + 160 = 0$$
  $$Q^2 - 24Q + 80 = 0 \implies (Q - 4)(Q - 20) = 0 \implies \mathbf{Q_1 = 4,\ Q_2 = 20}$$
  - Verify $Q_1 = 4$: $TR = 288 - 16 = 272$; $TC = 160 + 96 + 16 = 272$. **Profit = 0!**
  - Verify $Q_2 = 20$: $TR = 1{,}440 - 400 = 1{,}040$; $TC = 160 + 480 + 400 = 1{,}040$. **Profit = 0!**

- **Step 2 — Profit-maximizing output ($MR = MC$):**
  - $MR = 72 - 2Q$; $MC = 24 + 2Q$.
  - $72 - 2Q = 24 + 2Q \implies 4Q = 48 \implies \mathbf{Q^* = 12}$.
  - **SOC check:** $MR' = -2 < MC' = +2 \implies \dfrac{d^2\pi}{dQ^2} = -4 < 0$ (**strict maximum!**).
  - **Max profit:** $TR(12) - TC(12) = 720 - 592 = \mathbf{\text{₹}128}$.

---

### Problem 3: Sensitivity Check (What Shifts BEP?)

Starting from Problem 1 ($TFC = 4\text{L}, P = 500, AVC = 300 \implies Q_{BEP} = 2{,}000$):

- **Scenario A — Price rises to ₹550:** New $CM = 250 \implies Q_{BEP} = 4{,}00{,}000 / 250 = \mathbf{1{,}600\text{ units}}$ (*falls*!).
- **Scenario B — Fixed cost rises to ₹5,00,000:** New $Q_{BEP} = 5{,}00{,}000 / 200 = \mathbf{2{,}500\text{ units}}$ (*rises*!).

---

### Problem 4: Quick Shutdown Decision

A firm's $TFC = \text{₹}1{,}00{,}000$, $TVC = \text{₹}60{,}000$, and total revenue $TR = \text{₹}75{,}000$. Should it shut down in the short run?

- **Total loss if open:** $75{,}000 - 1{,}60{,}000 = -\text{₹}85{,}000$.
- **Total loss if shut down:** $-\text{₹}1{,}00{,}000$ (still owes fixed rent/loans!).
- **Decision:** **STAY OPEN in the short run!** Revenue covers all $TVC$ (₹60k) plus ₹15k toward $TFC$, saving **₹15,000** vs shutting down!

---

## Limitations of Linear Break-Even Analysis

- Assumes **constant price ($P$)** — ignores price cuts needed to sell larger quantities.
- Assumes **constant $AVC$** — ignores overtime spikes, bulk discounts, and diminishing returns.
- Assumes **all output produced is sold** (zero inventory changes).
- Assumes **single product** (or fixed multi-product sales mix).
- **Static short-run snapshot** — ignores time value of money and step-fixed cost jumps.

---

## Common Mistakes and Misconceptions

- **Dividing $TFC$ by $P$ instead of $(P - AVC)$:** Huge error! Every unit must pay for its *own* variable cost first; only the leftover **contribution margin ($P - AVC$)** pays off $TFC$!

- **Confusing *break-even* ($P = \min AC$) with *shutdown* ($P = \min AVC$):** Operating at a loss is rational whenever **$AVC < P < AC$** in the short run!

- **Stopping at $MR = MC$ without checking SOC ($MR' < MC'$):** A quadratic or cubic can hit a profit *minimum* where $MR = MC$ too!

- **Thinking BEP = zero *accounting* profit:** In economics, $TC$ includes normal profit — so BEP yields **zero economic profit** (which is *positive* accounting profit!).

---

## Exam Notes

### Memorisation Checklist

- [ ] $CM = P - AVC$; $CMR = CM/P$; $Q_{BEP} = TFC/CM$; $S_{BEP} = TFC/CMR$.
- [ ] $MoS = Q - Q_{BEP}$; Profit $= MoS \times CM$; $DOL = \text{Total CM} / \text{Profit}$.
- [ ] Target profit: $Q_{\pi} = (TFC + \pi) / CM$.
- [ ] Profit max: **$MR = MC$ AND $MR' < MC'$** ($MC$ cuts $MR$ from below).
- [ ] Shutdown ($P < \min AVC$) vs Operate at loss ($\min AVC < P < \min AC$) vs BEP ($P = \min AC$).

### Likely Exam Questions & Crisp Answers

- **Q: Define Contribution Margin and explain its role in break-even analysis. (2 marks)**
  **A:** *Contribution Margin* ($P - AVC$) is the amount each unit sold contributes toward covering fixed costs ($TFC$) first, and generating profit once fixed costs are fully paid. Dividing $TFC$ by $CM$ gives the exact break-even unit volume.

- **Q: A firm sells a product at ₹100 with variable cost ₹60 and fixed cost ₹2,00,000. Find BEP in units, sales value, and output for ₹80,000 target profit. (3 marks)**
  **A:** $CM = 100 - 60 = \text{₹}40$; $CMR = 0.40$. $Q_{BEP} = 2{,}00{,}000 / 40 = \mathbf{5{,}000\text{ units}}$; $S_{BEP} = \mathbf{\text{₹}5{,}00{,}000}$. Target profit: $(2{,}00{,}000 + 80{,}000)/40 = \mathbf{7{,}000\text{ units}}$.

- **Q: Why is it rational for a firm to continue producing at a loss when $AVC < P < AC$ in the short run? (2 marks)**
  **A:** Because fixed costs are unavoidable in the short run. Selling above $AVC$ covers 100% of variable cost and pays part of fixed cost, making total loss **smaller** than shutting down (where loss equals the entire $TFC$).
