---
title: "Law of Diminishing Marginal Utility and Cardinal Equilibrium"
summary: "Gossen's First Law (LDMU) with schedule, three phases, assumptions and exceptions; one- and two-commodity cardinal equilibrium (Law of Equi-Marginal Utility) with verified numericals; and derivation of the downward-sloping demand curve."
---

# Law of Diminishing Marginal Utility and Cardinal Equilibrium

## Plain-Language Intuition

Think about eating ice cream on a hot afternoon.

- The **first scoop** feels amazing.
- The **second scoop** is still enjoyable, just slightly less thrilling.
- By the **sixth scoop**, you feel completely full — zero extra joy.
- A **seventh or eighth scoop** actually makes you feel sick!

That universal pattern is the **Law of Diminishing Marginal Utility (LDMU)** — also called **Gossen's First Law** (after German economist Hermann Heinrich Gossen, 1854).

---

## Law of Diminishing Marginal Utility (Gossen's First Law)

### Formal Statement

- Holding consumption of all other goods and tastes constant (*ceteris paribus*), **as a consumer consumes more successive units of the same commodity, the marginal utility ($MU$) derived from each additional unit declines continuously**.

- In calculus terms, for a smooth utility function $TU(X)$:

$$MU = \frac{dTU}{dX} > 0 \text{ (initially)}, \qquad \frac{dMU}{dX} = \frac{d^2TU}{dX^2} < 0$$

### Key Assumptions

The law holds strictly only when these conditions are met:

- **Standard, homogeneous units:** Every unit must be identical in size and quality (e.g., standard cups of tea — not a tiny sip followed by a giant mug).

- **Suitable quantity (no tiny units):** Extremely tiny quantities (like a single drop of water to a thirsty hiker) can cause $MU$ to rise momentarily before falling.

- **Continuity in consumption:** Units must be consumed back-to-back with a short time gap ($\Delta t$ small). Drinking one cup of coffee today and another next week resets the urge.

- **Unchanged tastes, income, and habits:** Consumer preferences and prices of related goods stay constant during the episode.

- **Normal mental condition:** Consumer behaves rationally in an ordinary state of mind (not intoxicated or mentally impaired).

---

### Schedule, Three Phases, and Graph

| Ice Cream Units ($Q$) | Total Utility ($TU$, utils) | Marginal Utility ($MU$, utils) | Phase |
|---|---|---|---|
| 1 | 20 | +20 | **Phase 1: Positive & Falling $MU$** ($TU$ rises at decreasing rate) |
| 2 | 34 | +14 | Phase 1 |
| 3 | 44 | +10 | Phase 1 |
| 4 | 50 | +6 | Phase 1 |
| 5 | 52 | +2 | Phase 1 |
| **6** | **52** *(max)* | **0** | **Phase 2: Point of Satiety / Saturation** |
| 7 | 48 | −4 | **Phase 3: Negative $MU$ / Disutility** ($TU$ falls) |
| 8 | 40 | −8 | Phase 3 |

```mermaid
xychart-beta
  title "Total Utility vs Marginal Utility (Three Phases of LDMU)"
  x-axis "Units Consumed (Q)" [1, 2, 3, 4, 5, 6, 7, 8]
  y-axis "Utils" -10 --> 56
  line [20, 34, 44, 50, 52, 52, 48, 40]
  line [20, 14, 10, 6, 2, 0, -4, -8]
```

*(Upper line = $TU$; lower line = $MU$. Notice $TU$ peaks at **52** at the **6th unit**, right where $MU$ hits **0**!)*

- **Phase 1 — Positive, diminishing $MU$ (Units 1–5):** Each extra unit adds positive yet smaller utility, so $TU$ climbs at a **decreasing rate**.

- **Phase 2 — Zero $MU$ / Point of Satiety (Unit 6):** Consumer is completely satisfied; $TU$ reaches its **maximum (52)**. No rational consumer buys beyond this point even if the good were **free**!

- **Phase 3 — Negative $MU$ / Disutility (Units 7–8):** Extra units actively harm satisfaction (stomach ache), pulling $TU$ **downward**.

---

### Apparent Exceptions and Criticisms

Economists point out several cases that *seem* to violate LDMU — though most dissolve once you check the assumptions carefully:

- **Rare collections (stamps, coins, antiques):** Acquiring the final missing stamp can give huge satisfaction. *(Defense: the units are **not homogeneous** — each rare stamp is unique!)*

- **Intoxicants / addictions:** A second drink or cigarette may increase craving rather than reduce it. *(Defense: violates the **normal mental condition / unchanged tastes** assumption!)*

- **Money and misers:** People seem to always want more money. *(Defense: money is a general claim over *diverse* goods, not one single good; moreover, modern economists argue $MU$ of extra ₹1,000 *is* much lower for a billionaire than for a student!)*

- **Music, poetry, and good books:** Re-reading a favorite book or hearing a symphony can deepen appreciation. *(Defense: **tastes/knowledge evolve**, violating *ceteris paribus*.)*

- **Main theoretical criticisms:** Cardinal measurability in *utils*, unrealistic constant $MU_m$, and inability to apply directly to *indivisible* durable goods (like buying one refrigerator vs two).

*(Conclusion: Like other economic laws, LDMU is a **statement of tendency** that holds when standard assumptions are satisfied.)*

---

## Cardinal Consumer Equilibrium — Case 1: One Commodity

### Equilibrium Condition

A consumer reaches **equilibrium** when total satisfaction (net benefit) is maximized and they have **no incentive to buy more or fewer units**.

- Buying one unit costs price **$P_x$**.

- Giving up ₹1 sacrifices **$MU_m$** utils (the assumed constant marginal utility of a rupee).

- Therefore, the **utility sacrificed** in buying one unit is $P_x \cdot MU_m$, while the **utility gained** is $MU_x$.

**Rule (One-Commodity Case):**

$$MU_x = P_x \cdot MU_m \qquad \Longleftrightarrow \qquad \frac{MU_x}{P_x} = MU_m$$

- If $\frac{MU_x}{P_x} > MU_m$: **Buy more** — extra utility per rupee spent exceeds the value of a rupee kept.

- If $\frac{MU_x}{P_x} < MU_m$: **Buy less** — the last unit costs more satisfaction than it delivers.

- If $\frac{MU_x}{P_x} = MU_m$: **Stop — equilibrium!** (Consumer surplus is maximized.)

*(Special shortcut: when textbooks set $MU_m = 1$ util per rupee, the rule simplifies to **$MU_x = P_x$**.)*

---

### Worked Numerical 1: One-Commodity Equilibrium & Consumer Surplus

Suppose price **$P_x = \text{₹}10$** per unit and the marginal utility of money is constant at **$MU_m = 2\text{ utils per rupee}$**.

- Thus, the rupee-equivalent sacrifice per unit is $P_x \cdot MU_m = 10 \times 2 = \mathbf{20\text{ utils}}$.

- Consumer Surplus (in rupees) $= \dfrac{TU}{MU_m} - (P_x \cdot Q)$ — the excess of total value you'd willingly pay over what you actually pay!

| Units ($Q$) | $MU_x$ (utils) | $MU_x / P_x$ (utils/₹) | $TU_x$ (utils) | $TU_x / MU_m$ (₹ value) | Expenditure $P_x Q$ (₹) | Consumer Surplus (₹) | Action |
|---|---|---|---|---|---|---|---|
| 1 | 36 | 3.6 | 36 | 18.0 | 10 | 8.0 | Buy ($3.6 > 2.0$) |
| 2 | 30 | 3.0 | 66 | 33.0 | 20 | 13.0 | Buy ($3.0 > 2.0$) |
| 3 | 25 | 2.5 | 91 | 45.5 | 30 | **15.5** | Buy ($2.5 > 2.0$) |
| **4** | **20** | **2.0** | **111** | **55.5** | **40** | **15.5** | **Equilibrium ($2.0 = 2.0$)** |
| 5 | 14 | 1.4 | 125 | 62.5 | 50 | 12.5 | Stop! ($1.4 < 2.0$) |
| 6 | 8 | 0.8 | 133 | 66.5 | 60 | 6.5 | Do not buy ($0.8 < 2.0$) |

- **Equilibrium quantity:** **$Q^* = 4$ units** (maximum Consumer Surplus = **₹15.50**).

- *(Units 3 and 4 tie at ₹15.50 because the 4th unit yields exactly 20 utils = its ₹10 price in utils — net gain 0; conventionally the consumer stops at the equality unit $Q = 4$.)*

---

## Cardinal Consumer Equilibrium — Case 2: Two or More Commodities (Law of Equi-Marginal Utility)

Real consumers allocate a fixed income across *many* goods. This rule carries several classic names:

- **Law of Equi-Marginal Utility**
- **Proportionality Rule**
- **Law of Maximum Satisfaction**
- **Law of Substitution**
- **Law of Indifference**
- **Gossen's Second Law**

### Plain-Language Intuition

Every rupee you spend should earn the **same extra joy** regardless of which good it buys. If the last rupee on coffee yields **10 utils** while the last rupee on snacks yields **6 utils**, move a rupee *out* of snacks and *into* coffee — total utility jumps by +4 utils for free!

### Exact Equilibrium Conditions (Necessary + Budget)

For two goods $X$ and $Y$ with prices $P_x, P_y$ and fixed money income $M$:

1. **Equi-marginal (Proportionality) condition:** The last rupee spent on every good gives identical marginal utility:

$$\frac{MU_x}{P_x} = \frac{MU_y}{P_y} = MU_m \qquad \Longleftrightarrow \qquad \frac{MU_x}{MU_y} = \frac{P_x}{P_y}$$

2. **Budget exhaustion condition:** All income is spent on the chosen bundle:

$$P_x X + P_y Y = M$$

*(For $n$ goods: $\dfrac{MU_1}{P_1} = \dfrac{MU_2}{P_2} = \dots = \dfrac{MU_n}{P_n} = MU_m$ and $\sum P_i Q_i = M$.)*

### Adjustment Mechanism When Out of Equilibrium

- **Case A: $\dfrac{MU_x}{P_x} > \dfrac{MU_y}{P_y}$** → Consumer buys **more $X$** and **less $Y$**. By LDMU, $MU_x$ falls and $MU_y$ rises until equality is restored!

- **Case B: $\dfrac{MU_x}{P_x} < \dfrac{MU_y}{P_y}$** → Consumer buys **more $Y$** and **less $X$**, pulling the ratios back into equality.

---

### Worked Numerical 2: Allocating a Fixed Budget (Discrete Table)

Suppose a student has income **$M = \text{₹}26$**, with **$P_x = \text{₹}4$** (Apples) and **$P_y = \text{₹}2$** (Bananas).

| Units ($Q$) | $MU_x$ (Apples) | $MU_x / P_x$ ($P_x = 4$) | $MU_y$ (Bananas) | $MU_y / P_y$ ($P_y = 2$) |
|---|---|---|---|---|
| 1 | 48 | **12** | 28 | **14** |
| 2 | 40 | **10** | 24 | **12** |
| 3 | 32 | **8** | 20 | **10** |
| 4 | 24 | **6** | 16 | **8** |
| 5 | 16 | 4 | 12 | **6** |
| 6 | 8 | 2 | 8 | 4 |
| 7 | 4 | 1 | 4 | 2 |

**Step 1 — Allocate ₹26 greedily to whichever next unit gives the highest $MU / P$:**

- Spend **₹2** on **Y#1** ($MU/P = 14$) → Spent so far: **₹2**
- Spend **₹4** on **X#1** and **₹2** on **Y#2** ($MU/P = 12$ each) → Spent: **₹8**
- Spend **₹4** on **X#2** and **₹2** on **Y#3** ($MU/P = 10$ each) → Spent: **₹14**
- Spend **₹4** on **X#3** and **₹2** on **Y#4** ($MU/P = 8$ each) → Spent: **₹20**
- Spend **₹4** on **X#4** and **₹2** on **Y#5** ($MU/P = 6$ each) → Spent: **₹26** *(Budget exhausted!)*

**Step 2 — Verify both equilibrium conditions at $(X^* = 4, Y^* = 5)$:**

- Proportionality: $\dfrac{MU_x}{P_x} = \dfrac{24}{4} = \mathbf{6}$ and $\dfrac{MU_y}{P_y} = \dfrac{12}{2} = \mathbf{6}$. **Equal!**

- Ratio form: $\dfrac{MU_x}{MU_y} = \dfrac{24}{12} = 2 = \dfrac{4}{2} = \dfrac{P_x}{P_y}$. **Equal!**

- Budget check: $(4 \times 4) + (2 \times 5) = 16 + 10 = \mathbf{\text{₹}26 = M}$. **Exhausted!**

**Step 3 — Verify Total Utility beats every other ₹26 bundle:**

- **$(X = 4, Y = 5)$:** $TU = (48+40+32+24) + (28+24+20+16+12) = 144 + 100 = \mathbf{244\text{ utils}}$ *(maximum!)*
- $(X = 5, Y = 3)$: Cost $= 20 + 6 = \text{₹}26$; $TU = 160 + 72 = 232\text{ utils}$
- $(X = 3, Y = 7)$: Cost $= 12 + 14 = \text{₹}26$; $TU = 120 + 112 = 232\text{ utils}$
- $(X = 6, Y = 1)$: Cost $= 24 + 2 = \text{₹}26$; $TU = 172 + 28 = 200\text{ utils}$

*(Check arithmetic: $144+16+8+4 = 172$, $172+28 = 200$. Every single alternative yields strictly less than 244 utils!)*

> [!WARNING]
> Some classroom slides contain mismatched budget numbers in their equi-marginal example (setting $\frac{MU_A}{P_A} = \frac{MU_B}{P_B}$ while forgetting to verify $P_A A + P_B B = M$). On exams, **ALWAYS check BOTH equations** — equality of ratios alone has multiple candidate rows!

---

### Limitations & Practical Applications of the Equi-Marginal Law

#### Limitations

- **Imperfect knowledge:** Consumers rarely know the exact marginal utility of every alternative before buying.
- **Indivisible goods:** You cannot buy 1.4 motorcycles or 0.3 laptops to fine-tune ratios to exact equality.
- **Uncertain choices & risk:** Future enjoyment of durable goods or insurance is uncertain.
- **Irrational behavior:** Habits, ads, customs, and fashion often override strict utility ratios.
- **No fixed accounting period:** Real budgets blend daily snacks, monthly rent, and multi-year assets.
- **Unmeasurable utility & constant $MU_m$:** Same core weakness as all cardinal analysis.

#### Wide Applications

- **Consumption:** Allocating household income across food, housing, healthcare, and leisure.
- **Saving vs. Present Consumption:** Balancing marginal utility of spending today against saving for tomorrow.
- **Production:** Substituting labor and capital until $\frac{MP_L}{w} = \frac{MP_K}{r}$.
- **Exchange & Price Theory:** Explains why scarce items command higher prices (higher $MU$).
- **Public Finance:** Guides *equal marginal sacrifice* principles in designing progressive taxation.

---

## Derivation of the Downward-Sloping Demand Curve from LDMU

The **Law of Diminishing Marginal Utility** directly explains why an individual demand curve slopes **downward** (using the one-commodity rule $MU_x = P_x \cdot MU_m$):

1. Assume $MU_m$ is **constant** (say $2$ utils per rupee) and consumer faces $MU_x$ falling with quantity:

| Units ($Q$) | $MU_x$ (utils) | Maximum Price Willing to Pay ($P_x = MU_x / MU_m$) |
|---|---|---|
| 1 | 40 | **₹20** |
| 2 | 30 | **₹15** |
| 3 | 20 | **₹10** |
| 4 | 10 | **₹5** |

2. Start in equilibrium at **$P_x = \text{₹}15$**, where the consumer buys **$Q = 2$ units** ($MU_2 / 15 = 30/15 = 2 = MU_m$).

3. Now let price **fall to ₹10**. Immediately, at $Q = 2$:

$$\frac{MU_2}{P_x^{\text{new}}} = \frac{30}{10} = 3 > 2 = MU_m$$

4. To restore equilibrium ($\frac{MU_x}{10} = 2$), the consumer **must push $MU_x$ down to 20** — which happens by **buying more ($Q = 3$ units)**!

5. Thus, **lower price $\implies$ higher quantity demanded** — the **individual demand curve is simply the positive downward-sloping portion of the $MU$ curve scaled by $1/MU_m$**!

*(Important caveat: this cardinal derivation ignores the **income effect** because it holds $MU_m$ constant. Hicks's ordinal approach handles the income effect properly — see Topic 03!)*

---

## Common Mistakes and Misconceptions

- **Forgetting to check the budget constraint in equi-marginal questions:** Finding *two* rows where $MU_x/P_x = MU_y/P_y$ isn't finished until you check $P_x X + P_y Y = M$!

- **Comparing raw $MU_x$ and $MU_y$ instead of $MU_x / P_x$ and $MU_y / P_y$:** A ₹1,000 jacket *should* give more raw utils than a ₹10 pen — equilibrium equalizes **MU per rupee**, *not* raw MU!

- **Equating $MU_x = P_x$ when $MU_m \neq 1$:** Only valid if $MU_m = 1$ util/₹! Always write $MU_x / P_x = MU_m$ first.

- **Thinking a consumer buys units with $MU = 0$ when price is positive:** Zero $MU$ is bought *only* if price is zero (a free good). At any $P_x > 0$, equilibrium stops while **$MU_x > 0$**.

---

## Exam Notes

### Memorisation Checklist

- [ ] **Gossen's 1st Law (LDMU):** $MU$ falls as $Q$ rises (*ceteris paribus*); 3 phases (positive/falling, zero = max $TU$, negative).
- [ ] **5 LDMU assumptions:** standard unit, no tiny units, continuity, unchanged tastes, normal mental state.
- [ ] **One-commodity equilibrium:** $MU_x / P_x = MU_m$.
- [ ] **Gossen's 2nd Law (Equi-Marginal):** $MU_x / P_x = MU_y / P_y = MU_m$ **AND** $P_x X + P_y Y = M$.
- [ ] **Demand curve derivation:** positive part of $MU_x / MU_m$ curve slopes down because $MU_x$ falls as $Q$ rises.

### Likely Exam Questions & Crisp Answers

- **Q: State the three phases of the relationship between Total Utility and Marginal Utility. (3 marks)**
  **A:** (1) When $MU$ is positive and falling, $TU$ increases at a diminishing rate. (2) When $MU = 0$ (point of satiety), $TU$ reaches its maximum. (3) When $MU$ becomes negative (disutility), $TU$ declines.

- **Q: What should a rational consumer do if $MU_x / P_x > MU_y / P_y$? (2 marks)**
  **A:** Buy **more of good $X$** and **less of good $Y$**, because the last rupee spent on $X$ yields more satisfaction than on $Y$. By LDMU, $MU_x$ falls and $MU_y$ rises until $MU_x / P_x = MU_y / P_y$.

- **Q: State two conditions for cardinal consumer equilibrium in the two-commodity case. (2 marks)**
  **A:** (1) Proportionality rule: $\frac{MU_x}{P_x} = \frac{MU_y}{P_y} = MU_m$ (equivalently $\frac{MU_x}{MU_y} = \frac{P_x}{P_y}$). (2) Budget exhaustion: $P_x X + P_y Y = M$.

- **Q: Why does a rare stamp collection not truly violate LDMU? (2 marks)**
  **A:** LDMU assumes **homogeneous (identical) units**. Each rare stamp is unique and completes a set, so adding different stamps violates the homogeneity assumption.
