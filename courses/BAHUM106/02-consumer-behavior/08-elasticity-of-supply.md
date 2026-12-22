---
title: "Elasticity of Supply and Tax Incidence"
summary: "Price elasticity of supply formulas, all five degrees, algebraic proof of the origin-intercept geometric rule, Marshall's three time periods, determinants, Ed vs Es comparison, tax incidence formula, and worked numericals."
---

# Elasticity of Supply and Tax Incidence

## Plain-Language Intuition

If smartphone prices jump 20% tomorrow, a factory with idle machines can ramp up output fast (**elastic supply**).

If mango prices jump 20% tomorrow, farmers cannot grow ripe mango trees overnight (**inelastic supply**).

**Price Elasticity of Supply ($E_s$)** measures how quickly and strongly sellers adjust **quantity supplied** when market price changes.

---

## Formulas for Price Elasticity of Supply ($E_s$)

Because price and quantity supplied normally move in the **same direction**, **$E_s$ is non-negative ($E_s \ge 0$)**.

- **Percentage (Proportionate) Method:**

$$E_s = \frac{\%\,\Delta Q_s}{\%\,\Delta P} = \frac{\Delta Q_s / Q_s}{\Delta P / P} = \frac{\Delta Q_s}{\Delta P} \cdot \frac{P}{Q_s}$$

- **Arc (Midpoint) Method (for large discrete changes):**

$$E_s^{\text{arc}} = \frac{Q_2 - Q_1}{Q_1 + Q_2} \cdot \frac{P_1 + P_2}{P_2 - P_1}$$

- **Point (Calculus) Method (for smooth nonlinear curves):**

$$E_s^{\text{point}} = \frac{dQ_s}{dP} \cdot \frac{P}{Q_s}$$

---

## Five Degrees of Price Elasticity of Supply

| Degree | Value of $E_s$ | Curve Shape | Response to Price Rise | Real-World Example |
|---|---|---|---|---|
| **Perfectly Inelastic** | $E_s = 0$ | **Vertical** line ($Q = \text{const}$) | Quantity *cannot* change | Original Picasso painting; fixed stadium seats tonight |
| **Relatively Inelastic** | $0 < E_s < 1$ | **Steep** upward curve (hits **$X$-axis**) | $Q_s$ rises *less* % than $P$ | Agricultural crops in short run; oil extraction |
| **Unitary Elastic** | $E_s = 1$ | Straight line through **Origin $(0, 0)$** | $Q_s$ rises *exact same* % as $P$ | Theoretical benchmark |
| **Relatively Elastic** | $1 < E_s < \infty$ | **Flat** upward curve (hits **$Y$-axis**) | $Q_s$ rises *more* % than $P$ | Digital software copies; factory goods with spare capacity |
| **Perfectly Elastic** | $E_s = \infty$ | **Horizontal** line ($P = \text{const}$) | Tiny price dip drops $Q_s \to 0$ | Constant-cost competitive industry (long run) |

---

## The Origin-Intercept Geometric Trick (With Complete Algebraic Proof!)

Students often assume *"flat = elastic, steep = inelastic"* for linear supply curves — **that is FALSE!** For *any* straight-line upward-sloping supply curve, elasticity depends purely on **which axis the extended line intercepts**!

```plot
x: 0, 70
y: 0, 40
y = 20
y = 10 + 0.5*x
y = 0.5*x
y = 0.5*x - 10
```

*(ALL three sloped lines above share the **exact same slope** $0.5$, yet have completely different elasticities!)*

- Horizontal ($y = 20$): **$E_s = \infty$**.
- Upper line ($y = 10 + 0.5x$, hits **positive $Y$-axis** at 10): **$E_s > 1$** (elastic!).
- Middle line ($y = 0.5x$, passes through **origin**): **$E_s = 1$** (unitary!).
- Lower line ($y = 0.5x - 10$, hits **positive $X$-axis** at 20): **$E_s < 1$** (inelastic!).
- *(Perfectly inelastic $E_s = 0$ is a vertical line $x = \text{constant}$.)*

### Complete Algebraic Proof

Write any linear supply curve in **inverse form** ($P$ on vertical axis):

$$P = a + bQ \qquad (b > 0)$$

- Its slope is $\dfrac{dP}{dQ} = b$, so $\dfrac{dQ}{dP} = \dfrac{1}{b}$.

- Substitute $bQ = P - a$ into the elasticity formula:

$$E_s = \frac{dQ}{dP} \cdot \frac{P}{Q} = \frac{1}{b} \cdot \frac{P}{Q} = \frac{P}{bQ} = \mathbf{\frac{P}{P - a}}$$

Now inspect all three cases for any point with $P > 0, Q > 0$ (so $P - a = bQ > 0$):

1. **Line passes through the origin ($a = 0$):**

$$E_s = \frac{P}{P - 0} = \mathbf{1} \qquad (\text{unitary elastic at EVERY point!})$$

2. **Line cuts the positive $Y$-axis ($a > 0$):** Denominator $P - a < P$, so:

$$E_s = \frac{P}{P - a} > \mathbf{1} \qquad (\text{elastic at EVERY point!})$$

3. **Line cuts the positive $X$-axis ($a < 0$):** Denominator $P - a = P + |a| > P$, so:

$$E_s = \frac{P}{P + |a|} < \mathbf{1} \qquad (\text{inelastic at EVERY point!})$$

**Quick numerical verification at $P = 20$** (matching our plot lines with $b = 0.5$):

- $Q_s = 2P$ ($a = 0$): $Q = 40 \implies E_s = 2 \times (20/40) = \mathbf{1.00}$.
- $Q_s = -20 + 2P$ ($a = +10$): $Q = 20 \implies E_s = 2 \times (20/20) = \mathbf{2.00 > 1}$.
- $Q_s = 20 + 2P$ ($a = -10$): $Q = 60 \implies E_s = 2 \times (20/60) = \mathbf{0.67 < 1}$.

---

## Marshall's Three Time Periods and Supply Elasticity

Alfred Marshall showed that **time is the single biggest driver of $E_s$**:

| Time Period | What Can Firms Adjust? | Supply Curve Shape | Elasticity ($E_s$) | Example |
|---|---|---|---|---|
| **Very Short Run (Market Period)** | *Nothing* — output fixed to existing stock | Vertical | **$E_s = 0$** (or near 0) | Fresh fish caught this morning |
| **Short Run** | Variable inputs (labor, raw materials), *not* plant size | Steep upward | **$0 < E_s < 1$** (inelastic) | Factory adding night shifts |
| **Long Run** | *All* inputs — build factories, firms enter/exit | Flat upward (or horizontal) | **$E_s > 1$** (very elastic) | Opening new semiconductor fabs |

---

## Other Key Determinants of $E_s$

- **Spare / excess production capacity:** Idle machines allow rapid expansion (**elastic**); factories at 100% capacity cannot surge quickly (**inelastic**).

- **Storability & inventories:** Goods easily stored in warehouses (grains, metal, electronics) $\implies$ **more elastic**; perishables (milk, flowers) $\implies$ **inelastic**.

- **Factor mobility & input availability:** Easily available workers/parts $\implies$ **elastic**; scarce specialized surgeons or rare-earth minerals $\implies$ **inelastic**.

- **Production time / gestation period:** Rapidly manufactured apps/clothing $\implies$ **elastic**; timber, coffee trees, or nuclear plants $\implies$ **inelastic**.

- **Nature of production technique & cost behavior:** Slowly rising marginal cost $\implies$ **elastic**; sharply rising marginal cost $\implies$ **inelastic**.

---

## Comparison: Price Elasticity of Demand ($E_d$) vs. Supply ($E_s$)

| Feature | Price Elasticity of Demand ($E_d$) | Price Elasticity of Supply ($E_s$) |
|---|---|---|
| **Meaning** | Responsiveness of $Q_d$ to own price | Responsiveness of $Q_s$ to own price |
| **Sign** | **Negative** (inverse; often $|E_d|$) | **Positive** (direct; $E_s \ge 0$) |
| **Linear Curve Rule** | Varies top ($\infty$) $\to$ mid ($1$) $\to$ bottom ($0$) | **Intercept rule:** $Y$-axis ($>1$), origin ($=1$), $X$-axis ($<1$) |
| **Key Driver** | Availability of **substitutes** | **Time period** & spare capacity |
| **Total Revenue Link** | Governs whether $P\uparrow$ raises or lowers $TR$ | Higher $P$ *always* raises $TR$ (since $Q_s$ also rises!) |

---

## Application: Elasticity & Tax Incidence

Earlier (Topic 06), we put a **₹12 per-unit tax** legally on **sellers** and got a shocking result: **buyers paid ₹8** while **sellers paid only ₹4**!

**Elasticity explains WHY.** *The more **inelastic** side of the market cannot easily walk away — so it bears the **larger share** of the tax burden!*

### Exact Tax-Incidence Formula

$$\frac{\text{Buyer's Burden}}{\text{Seller's Burden}} = \frac{E_s}{|E_d|}$$

$$\text{Buyer's Share of } t = t \cdot \frac{E_s}{E_s + |E_d|}, \qquad \text{Seller's Share of } t = t \cdot \frac{|E_d|}{E_s + |E_d|}$$

- **Extreme Case 1:** Perfectly inelastic demand ($|E_d| = 0$) $\implies$ **buyers pay 100%** of the tax!
- **Extreme Case 2:** Perfectly inelastic supply ($E_s = 0$) $\implies$ **sellers pay 100%** of the tax!

### Exact Verification Against Topic 06's Market!

In Topic 06: $Q_d = 100 - 2P$, $Q_s = -20 + 4P$, equilibrium **$P^* = 20, Q^* = 60$**, tax **$t = \text{₹}12$**:

- $|E_d| = \left\lvert -2 \times \dfrac{20}{60} \right\rvert = \dfrac{2}{3} \approx 0.667$ (demand is *more inelastic*).
- $E_s = 4 \times \dfrac{20}{60} = \dfrac{4}{3} \approx 1.333$ (supply is *more elastic*).
- Ratio: $\dfrac{E_s}{|E_d|} = \dfrac{4/3}{2/3} = \mathbf{2 : 1}$!
- **Predicted Buyer Burden:** $12 \times \dfrac{4/3}{4/3 + 2/3} = 12 \times \dfrac{2}{3} = \mathbf{\text{₹}8/\text{unit}}$!
- **Predicted Seller Burden:** $12 \times \dfrac{2/3}{2} = 12 \times \dfrac{1}{3} = \mathbf{\text{₹}4/\text{unit}}$!

*(Matches Topic 06's $P_b = 28, P_s = 16$ **to the exact rupee**!)*

---

## Three Fully Worked Numerical Problems

### Problem 1: Percentage vs. Arc Supply Elasticity

Price rises from **$P_1 = \text{₹}40 \to P_2 = \text{₹}50$**; quantity supplied rises from **$Q_1 = 200 \to Q_2 = 280$**.

- **Percentage method:**

$$E_s = \frac{(280 - 200)/200}{(50 - 40)/40} = \frac{+0.40}{+0.25} = \mathbf{1.60} \qquad (\text{elastic})$$

- **Arc (Midpoint) method:** Average $Q = 240$, average $P = 45$:

$$E_s^{\text{arc}} = \frac{80 / 240}{10 / 45} = \frac{1/3}{2/9} = \frac{9}{6} = \mathbf{1.50} \qquad (\text{elastic})$$

---

### Problem 2: Point Calculus Elasticity (Nonlinear Supply Function)

Given $Q_s = 5P^2 - 10$, find $E_s$ at **$P = 4$**.

- **Step 1 — Quantity at $P = 4$:** $Q_s = 5(4)^2 - 10 = 5(16) - 10 = 80 - 10 = \mathbf{70}$.
- **Step 2 — Derivative:** $\dfrac{dQ_s}{dP} = 10P \implies$ at $P = 4$, $\dfrac{dQ_s}{dP} = \mathbf{40}$.
- **Step 3 — Elasticity:**

$$E_s = \frac{dQ_s}{dP} \cdot \frac{P}{Q_s} = 40 \times \frac{4}{70} = \frac{160}{70} = \mathbf{2.286} \qquad (\text{relatively elastic!})$$

---

### Problem 3: Quick Intercept Classification (Without Calculating!)

Classify the following linear supply curves:

- **$Q_s = 5P$** → Hits origin $(0,0)$ $\implies$ **$E_s = 1$** (unitary elastic everywhere).
- **$P = 15 + 3Q$** → Hits positive $Y$-axis ($a = +15 > 0$) $\implies$ **$E_s > 1$** (elastic everywhere).
- **$Q_s = 40 + 3P$** → At $P = 0$, $Q_s = 40$ (hits positive $X$-axis!) $\implies$ **$E_s < 1$** (inelastic everywhere).

---

## Common Mistakes and Misconceptions

- **Judging linear supply elasticity purely by visual steepness:** Two lines with the exact same slope can have $E_s > 1$ (cuts $Y$-axis) and $E_s < 1$ (cuts $X$-axis)! **Always check the intercept!**

- **Claiming $E_s = 1$ means a $45^\circ$ angle:** False! Axis scale changes angles visually. *Any* straight line through the origin has $E_s = 1$ regardless of its angle ($10^\circ$, $45^\circ$, or $80^\circ$)!

- **Forgetting $E_s$ is positive:** Only demand normally carries a minus sign.

- **Thinking the legally taxed party pays the tax:** Elasticity, **not** statute, decides the burden split.

---

## Exam Notes

### Memorisation Checklist

- [ ] $E_s = \frac{\Delta Q_s}{\Delta P} \cdot \frac{P}{Q_s} \ge 0$ (percentage, arc, point calculus).
- [ ] Origin-intercept proof: $P = a + bQ \implies E_s = \frac{P}{P - a}$ ($a=0 \to 1$; $a>0 \to >1$; $a<0 \to <1$).
- [ ] Marshall's 3 periods: Very short run ($E_s=0$), Short run ($0<E_s<1$), Long run ($E_s>1$).
- [ ] Tax incidence: $\frac{\text{Buyer}}{\text{Seller}} = \frac{E_s}{|E_d|}$ — **more inelastic side bears more tax**.

### Likely Exam Questions & Crisp Answers

- **Q: Prove that any straight-line supply curve passing through the origin has unitary elasticity regardless of slope. (3 marks)**
  **A:** For a line through the origin, $P = bQ$ ($a = 0$), so $dQ/dP = 1/b$. Therefore $E_s = \frac{dQ}{dP} \cdot \frac{P}{Q} = \frac{1}{b} \cdot \frac{bQ}{Q} = \mathbf{1}$ at every point, independent of slope $b$.

- **Q: Why is long-run supply generally more elastic than short-run supply? (2 marks)**
  **A:** In the short run, plant size and heavy equipment are fixed, limiting output expansion. In the long run, all inputs become variable — existing firms can build new factories and new firms can enter the industry.

- **Q: If demand is inelastic ($|E_d| = 0.5$) and supply is elastic ($E_s = 1.5$), who bears most of a ₹20 per-unit tax? Compute both shares. (3 marks)**
  **A:** Buyers (the more inelastic side) bear most of the tax. Buyer share $= 20 \times \frac{1.5}{1.5 + 0.5} = \mathbf{\text{₹}15/\text{unit}}$; seller share $= 20 \times \frac{0.5}{2.0} = \mathbf{\text{₹}5/\text{unit}}$.
