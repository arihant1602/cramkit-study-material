---
title: "Elasticity of Demand"
summary: "Price elasticity of demand (all five measurement methods, five degrees, revenue link, and determinants), income and cross-price elasticity, and four fully worked numericals."
---

# Elasticity of Demand

## Plain-Language Intuition

The **Law of Demand** tells us the **direction** — higher price lowers quantity demanded.

**Elasticity** tells us **how much** — if price rises by 10%, do buyers barely blink (insulin, salt), or do they flee to rivals overnight (one brand of bottled water)?

---

## Price Elasticity of Demand ($E_d$)

### Formal Definition

- **Price Elasticity of Demand ($E_d$)** measures the responsiveness (sensitivity) of **quantity demanded** to a percentage change in the good's **own price** (*ceteris paribus*):

$$E_d = \frac{\%\,\Delta Q_d}{\%\,\Delta P} = \frac{\Delta Q / Q}{\Delta P / P} = \frac{\Delta Q}{\Delta P} \cdot \frac{P}{Q}$$

- **Sign convention:** Because price and quantity move inversely, $E_d$ is mathematically **negative** (except Giffen goods). Most introductory textbooks report the **absolute value $|E_d|$** (or add a leading minus sign: $E_d = -\frac{\Delta Q}{\Delta P} \cdot \frac{P}{Q}$) — *always state your sign clearly!*

> [!IMPORTANT]
> **Elasticity is NOT the same as slope!** Slope is $\frac{\Delta P}{\Delta Q}$ (depends on units like kg vs grams). Elasticity multiplies $\frac{\Delta Q}{\Delta P}$ by $\frac{P}{Q}$, making $E_d$ **unit-free** and causing $|E_d|$ to vary *along* a straight-line demand curve!

---

## Five Methods of Measuring Price Elasticity

### 1. Percentage (Proportionate) Method

- Compares percentage change relative to the **initial** price $P_1$ and initial quantity $Q_1$:

$$E_d = \frac{(Q_2 - Q_1)/Q_1}{(P_2 - P_1)/P_1}$$

- **Limitation:** Asymmetric! Going from $P_1 \to P_2$ gives a *different* answer than going backward $P_2 \to P_1$.

### 2. Arc (Midpoint) Method

- Solves the direction asymmetry for **large discrete changes** by dividing by the **average (midpoint)** of $P$ and $Q$:

$$E_d^{\text{arc}} = \frac{(Q_2 - Q_1) / \left(\frac{Q_1 + Q_2}{2}\right)}{(P_2 - P_1) / \left(\frac{P_1 + P_2}{2}\right)} = \frac{Q_2 - Q_1}{Q_1 + Q_2} \cdot \frac{P_1 + P_2}{P_2 - P_1}$$

### 3. Point (Calculus) Method

- For **infinitesimally small** changes along a known demand function $Q_d = f(P)$:

$$E_d^{\text{point}} = \frac{dQ}{dP} \cdot \frac{P}{Q}$$

### 4. Geometric (Point-Slope) Method on a Linear Demand Curve

- Draw a straight-line demand curve hitting the $Y$-axis at $A$ and the $X$-axis at $B$. At any point $C$ on $AB$:

$$|E_d| = \frac{\text{Lower segment } (CB)}{\text{Upper segment } (AC)}$$

- **Instant landmarks along any linear demand curve:**
  - At **$Y$-intercept ($A$):** lower = full line, upper = 0 $\implies |E_d| = \mathbf{\infty}$.
  - **Upper half** (above midpoint): $|E_d| > \mathbf{1}$ (elastic).
  - **Exact midpoint:** lower = upper $\implies |E_d| = \mathbf{1}$ (unitary elastic).
  - **Lower half** (below midpoint): $|E_d| < \mathbf{1}$ (inelastic).
  - At **$X$-intercept ($B$):** lower = 0 $\implies |E_d| = \mathbf{0}$.

### 5. Total Outlay (Total Expenditure / Revenue) Method (Marshall)

- Measures elasticity qualitatively by watching what happens to **Total Expenditure / Total Revenue** ($TR = P \times Q$) when price changes:

| Price Change | Total Revenue ($TR = P \times Q$) Change | Elasticity ($|E_d|$) | Intuition |
|---|---|---|---|
| $P \downarrow$ (or $P \uparrow$) | $TR \uparrow$ (or $TR \downarrow$) — **opposite direction** | **Elastic ($|E_d| > 1$)** | Volume surge outweighs price drop |
| $P \downarrow$ (or $P \uparrow$) | $TR$ **unchanged (constant)** | **Unitary Elastic ($|E_d| = 1$)** | Volume % gain exactly offsets price % drop |
| $P \downarrow$ (or $P \uparrow$) | $TR \downarrow$ (or $TR \uparrow$) — **same direction** | **Inelastic ($|E_d| < 1$)** | Tiny volume gain cannot offset price drop |

- **Limitation:** Tells you whether $|E_d|$ is $>1$, $=1$, or $<1$, **not** the exact numeric value!

---

## Five Degrees of Price Elasticity of Demand

| Degree | Value of $|E_d|$ | Curve Shape | Effect of Small Price Rise | Classic Example |
|---|---|---|---|---|
| **Perfectly Inelastic** | $|E_d| = 0$ | **Vertical** line ($Q = \text{const}$) | $Q$ unchanged; $TR \uparrow$ | Life-saving insulin (short run) |
| **Relatively Inelastic** | $0 < |E_d| < 1$ | **Steep** downward curve | $Q$ drops *less* % than $P$; $TR \uparrow$ | Salt, petrol, electricity (short run) |
| **Unitary Elastic** | $|E_d| = 1$ | **Rectangular hyperbola** ($PQ = k$) | $Q$ drops *same* % as $P$; $TR$ constant | Theoretical benchmark |
| **Relatively Elastic** | $1 < |E_d| < \infty$ | **Flat** downward curve | $Q$ drops *more* % than $P$; $TR \downarrow$ | Restaurant meals, branded clothes, flights |
| **Perfectly Elastic** | $|E_d| = \infty$ | **Horizontal** line ($P = \text{const}$) | Even tiny price hike drops $Q \to 0$ | Single firm under perfect competition |

```plot
x: 1, 10
y: 0, 12
y = 5
y = 10 - 0.5*x
y = 20 / x
y = 12 - 2*x
```

- **Horizontal ($y = 5$):** Perfectly elastic ($|E_d| = \infty$).
- **Flat downward ($y = 10 - 0.5x$):** Relatively elastic ($|E_d| > 1$ in upper region).
- **Curved hyperbola ($y = 20 / x$):** Unitary elastic ($|E_d| = 1$ everywhere!).
- **Steep downward ($y = 12 - 2x$):** Relatively inelastic ($|E_d| < 1$ in lower region).
- *(Note: **Perfectly inelastic**, $|E_d| = 0$, is a **vertical line** $x = \text{constant}$, which cannot be written in `y = f(x)` form.)*

---

## Determinants of Price Elasticity of Demand

- **Availability of close substitutes (most important!):** More close substitutes (Pepsi vs Coca-Cola) $\implies$ **more elastic**; few substitutes (salt, insulin) $\implies$ **more inelastic**.

- **Necessity vs. Luxury:** Necessities (rice, medicine) $\implies$ **inelastic**; luxuries (jewelry, vacations) $\implies$ **elastic**.

- **Share of consumer's budget:** Tiny share (matchboxes, toothpicks) $\implies$ **inelastic**; large share (cars, laptops, rent) $\implies$ **elastic**.

- **Time horizon:** **Long run is more elastic** than short run (if petrol doubles, you still drive tomorrow, *but* buy an EV or move closer next year!).

- **Broadness of market definition:** *Narrow* ("Brand X vanilla ice cream") $\implies$ **very elastic**; *broad* ("food") $\implies$ **very inelastic**.

- **Postponability of purchase:** Deferrable items (new sofa) $\implies$ **elastic**; urgent items (emergency plumbing) $\implies$ **inelastic**.

- **Habit / addiction:** Strong habits (cigarettes, daily coffee) $\implies$ **inelastic**.

---

## Income Elasticity ($E_Y$) and Cross-Price Elasticity ($E_{XY}$)

### Income Elasticity of Demand ($E_Y$)

Measures responsiveness of quantity demanded to a change in **consumer income ($Y$)**:

$$E_Y = \frac{\%\,\Delta Q}{\%\,\Delta Y} = \frac{\Delta Q}{\Delta Y} \cdot \frac{Y}{Q}$$

| Value of $E_Y$ | Type of Good | Behavior as Income Rises | Example |
|---|---|---|---|
| **$E_Y > 1$** | **Luxury (Superior) good** | $Q$ rises *faster* % than income | International holidays, sports cars |
| **$0 < E_Y \le 1$** | **Normal necessity** | $Q$ rises *slower* % than income | Rice, milk, toothpaste |
| **$E_Y = 0$** | **Zero-income-elastic** | $Q$ unchanged | Salt |
| **$E_Y < 0$** | **Inferior good** *(incl. Giffen)* | $Q$ **falls** as income rises | Coarse grains, cheap instant noodles |

### Cross-Price Elasticity of Demand ($E_{XY}$)

Measures responsiveness of quantity demanded of **good $X$** to a change in the **price of related good $Y$**:

$$E_{XY} = \frac{\%\,\Delta Q_x}{\%\,\Delta P_y} = \frac{\Delta Q_x}{\Delta P_y} \cdot \frac{P_y}{Q_x}$$

| Value of $E_{XY}$ | Relationship Between $X$ and $Y$ | Intuition | Example |
|---|---|---|---|
| **$E_{XY} > 0$** | **Substitutes** | $P_y \uparrow \implies$ buy *more* $X$ | Tea and coffee |
| **$E_{XY} < 0$** | **Complements** | $P_y \uparrow \implies$ buy *less* $X$ | Printers and ink cartridges; cars and petrol |
| **$E_{XY} = 0$** | **Unrelated (independent)** | $P_y$ has zero effect on $X$ | Butter and textbooks |

*(Keep the **sign** strictly for $E_Y$ and $E_{XY}$! Never take absolute values — the sign tells you the economic relationship!)*

---

## Four Fully Worked Numerical Problems

### Problem 1: Percentage vs. Arc (Midpoint) Price Elasticity

When price rises from **$P_1 = \text{₹}20$** to **$P_2 = \text{₹}25$**, quantity demanded falls from **$Q_1 = 100$** to **$Q_2 = 80$**.

- **Percentage method:**

$$E_d = \frac{(80 - 100)/100}{(25 - 20)/20} = \frac{-0.20}{+0.25} = \mathbf{-0.80} \qquad (|E_d| = 0.80,\ \text{inelastic})$$

- **Arc (Midpoint) method:**
  - Average $Q = \frac{100 + 80}{2} = 90$; average $P = \frac{20 + 25}{2} = 22.5$.

$$E_d^{\text{arc}} = \frac{-20 / 90}{+5 / 22.5} = \frac{-0.2222}{+0.2222} = \mathbf{-1.00} \qquad (|E_d| = 1.00,\ \text{unitary!})$$

*(Notice how large discrete jumps make Percentage vs Arc differ — exams specify which one to use, and **Arc** is standard whenever no direction is given!)*

---

### Problem 2: Point Calculus Elasticity Along a Linear Curve

Given $Q_d = 120 - 4P$, find $E_d$ and Total Revenue ($TR$) at **$P = 10, 15, 20$**.

- Derivative: $\dfrac{dQ}{dP} = \mathbf{-4}$ (constant slope everywhere!).

| Price ($P$) | Quantity ($Q = 120 - 4P$) | $E_d = -4 \times (P/Q)$ | Classification | $TR = P \times Q$ |
|---|---|---|---|---|
| 10 | 80 | $-4(10/80) = \mathbf{-0.50}$ | Inelastic ($|E_d| < 1$) | ₹800 |
| **15** | **60** | $-4(15/60) = \mathbf{-1.00}$ | **Unitary ($|E_d| = 1$)** | **₹900** *(peak!)* |
| 20 | 40 | $-4(20/40) = \mathbf{-2.00}$ | Elastic ($|E_d| > 1$) | ₹800 |

- **Takeaway:** Revenue **peaks at ₹900 right at the midpoint ($P = 15, Q = 60$) where $|E_d| = 1$**!

---

### Problem 3: Total Outlay Method

| Price ($P$, ₹) | Quantity ($Q$) | $TR = P \times Q$ (₹) | Direction ($P$ vs $TR$) | Elasticity | Verified Arc $|E_d|$ |
|---|---|---|---|---|---|
| 10 | 10 | 100 | — | — | — |
| 8 | 15 | 120 | $P \downarrow$, $TR \uparrow$ | **Elastic ($> 1$)** | $1.80$ |
| 6 | 20 | 120 | $P \downarrow$, $TR$ constant | **Unitary ($= 1$)** | $1.00$ |
| 4 | 25 | 100 | $P \downarrow$, $TR \downarrow$ | **Inelastic ($< 1$)** | $0.56$ |

*(Check step 1 arc: $\frac{5/12.5}{2/9} = \frac{0.4}{0.2222} = 1.80$. Check step 2 arc: $\frac{5/17.5}{2/7} = 1.00$. Check step 3 arc: $\frac{5/22.5}{2/5} = 0.556$.)*

---

### Problem 4: Income & Cross-Price Elasticities

**Part A (Income Elasticity):** Household monthly income rises from **₹40,000 → ₹50,000** ($+25\%$).

- **Good X (Dining out):** $4 \to 6$ meals ($+50\%$) $\implies E_Y = \frac{+50\%}{+25\%} = \mathbf{+2.00}$ → **Luxury good** ($E_Y > 1$).
- **Good Y (Milk, L):** $20 \to 22$ L ($+10\%$) $\implies E_Y = \frac{+10\%}{+25\%} = \mathbf{+0.40}$ → **Normal necessity** ($0 < E_Y < 1$).
- **Good Z (Instant noodles):** $10 \to 7$ packs ($-30\%$) $\implies E_Y = \frac{-30\%}{+25\%} = \mathbf{-1.20}$ → **Inferior good** ($E_Y < 0$).

**Part B (Cross-Price Elasticity):** Price of **Tea** rises from **₹20 → ₹25** ($+25\%$).

- **Coffee:** $100 \to 120$ units ($+20\%$) $\implies E_{XY} = \frac{+20\%}{+25\%} = \mathbf{+0.80}$ → **Substitutes** ($> 0$).
- **Sugar:** $50 \to 45$ kg ($-10\%$) $\implies E_{XY} = \frac{-10\%}{+25\%} = \mathbf{-0.40}$ → **Complements** ($< 0$).
- **Notebooks:** $30 \to 30$ units ($0\%$) $\implies E_{XY} = \frac{0\%}{+25\%} = \mathbf{0.00}$ → **Unrelated** ($= 0$).

---

## Common Mistakes and Misconceptions

- **Confusing *slope* with *elasticity*:** A straight line has **constant slope**, yet its elasticity runs from $\infty$ (top) to $1$ (midpoint) to $0$ (bottom)!

- **Dropping the minus sign on *income* or *cross* elasticity:** Only *own-price* elasticity uses $|E_d|$ casually; dropping the sign on $E_Y$ or $E_{XY}$ destroys the entire classification (inferior vs normal, complement vs substitute)!

- **Thinking a price *hike* always raises revenue:** True **only** when demand is **inelastic** ($|E_d| < 1$). If demand is elastic ($|E_d| > 1$), raising price *shrinks* total revenue!

- **Using $P/Q$ upside down:** Always $\frac{\Delta Q}{\Delta P} \times \frac{P}{Q}$ (check: $Q$ cancels with $\Delta Q$, $P$ cancels with $\Delta P$, leaving a unitless number!).

---

## Exam Notes

### Memorisation Checklist

- [ ] $E_d = \frac{\Delta Q}{\Delta P} \cdot \frac{P}{Q}$; arc uses averages $(P_1+P_2)/2$ and $(Q_1+Q_2)/2$; geometric = $\text{Lower}/\text{Upper}$.
- [ ] 5 degrees: $0$ (vertical), $<1$ (steep), $1$ (hyperbola / midpoint), $>1$ (flat), $\infty$ (horizontal).
- [ ] Revenue rule: elastic $\implies P$ & $TR$ move **opposite**; inelastic $\implies P$ & $TR$ move **same**; unitary $\implies TR$ **max/constant**.
- [ ] $E_Y$: $>1$ luxury, $(0,1]$ necessity, $<0$ inferior.
- [ ] $E_{XY}$: $>0$ substitutes, $<0$ complements, $=0$ unrelated.

### Likely Exam Questions & Crisp Answers

- **Q: Why does price elasticity vary along a straight-line demand curve even though its slope is constant? (2 marks)**
  **A:** Because $E_d = \frac{\Delta Q}{\Delta P} \cdot \frac{P}{Q}$. Although the reciprocal slope $\frac{\Delta Q}{\Delta P}$ stays constant, the ratio $\frac{P}{Q}$ falls continuously as you move downward-right (high $P$, low $Q$ at the top; low $P$, high $Q$ at the bottom).

- **Q: If a cinema hall lowers ticket prices and total revenue falls, what is the elasticity of demand? (2 marks)**
  **A:** **Relatively inelastic ($|E_d| < 1$)**, because when price and total revenue move in the *same* direction, percentage quantity gain is smaller than the percentage price cut.

- **Q: Distinguish between income elasticity and cross-price elasticity. (2 marks)**
  **A:** *Income elasticity* measures responsiveness of quantity demanded to a change in **consumer income** (classifies normal vs inferior goods). *Cross-price elasticity* measures responsiveness of demand for one good to a change in the **price of a related good** (classifies substitutes vs complements).
