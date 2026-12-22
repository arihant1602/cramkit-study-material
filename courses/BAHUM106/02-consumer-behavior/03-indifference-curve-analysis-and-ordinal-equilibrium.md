---
title: "Indifference Curve Analysis and Ordinal Equilibrium"
summary: "Indifference curves, MRS derivation, proofs of all IC properties, special IC shapes, budget line mechanics, ordinal equilibrium with Cobb-Douglas Lagrangian worked proof, Hicks/Slutsky decomposition, and ICC/PCC/Engel curves."
---

# Indifference Curve Analysis and Ordinal Equilibrium

## Plain-Language Intuition

Suppose you are equally happy with either **(1 apple, 30 mangoes)** or **(2 apples, 24 mangoes)** — you literally could not care which basket you get.

Connect *every* basket that gives you that exact same happiness level. You get an **Indifference Curve (IC)** — think of it like a **contour line on a hiking map**: every point on one ring sits at the exact same altitude (utility), and higher rings sit higher up the mountain!

---

## Indifference Curve (IC) and Indifference Map

### Definitions

- **Indifference Curve (IC):** The locus of all combinations (bundles) of two goods ($X$ and $Y$) that provide the **exact same level of satisfaction** to the consumer, so the consumer is indifferent among them.

- **Indifference Schedule:** A table listing those equally satisfying bundles.

- **Indifference Map:** A family of indifference curves plotted on the same axes, where each curve represents a different level of utility (higher curves = higher utility).

### Assumptions (Hicks & Allen)

- **Ordinal utility:** Preferences are ranked, not measured in utils.
- **Rationality:** Consumer always prefers a higher IC to a lower IC.
- **Completeness & transitivity:** Every pair is comparable and consistent.
- **Monotonicity:** More of a good is always preferred to less (non-satiation).
- **Diminishing MRS:** Consumer values a good more when it is scarcer in their basket.
- **Unchanged tastes, income, and prices** during the analysis.

---

## Marginal Rate of Substitution ($MRS_{XY}$)

### Definition and Schedule

**Marginal Rate of Substitution ($MRS_{XY}$)** is the amount of good $Y$ a consumer is willing to **give up** to obtain **one extra unit of good $X$** while staying on the **same indifference curve** (utility unchanged).

| Combo | Apples ($X$) | Mangoes ($Y$) | Utility | $\Delta Y / \Delta X$ | $MRS_{XY} = \left\lvert\dfrac{\Delta Y}{\Delta X}\right\rvert$ |
|---|---|---|---|---|---|
| A | 1 | 30 | $U_0$ | — | — |
| B | 2 | 24 | $U_0$ | −6 | **6** Mangoes per Apple |
| C | 3 | 19 | $U_0$ | −5 | **5** Mangoes per Apple |
| D | 4 | 15 | $U_0$ | −4 | **4** Mangoes per Apple |
| E | 5 | 12 | $U_0$ | −3 | **3** Mangoes per Apple |
| F | 6 | 10 | $U_0$ | −2 | **2** Mangoes per Apple |
| G | 7 | 9 | $U_0$ | −1 | **1** Mango per Apple |

*(Note: $MRS_{XY}$ falls from $6 \to 5 \to 4 \to 3 \to 2 \to 1$ — the **Law of Diminishing MRS**: the more Apples you already hold, the fewer Mangoes you are willing to sacrifice for yet another Apple!)*

### Proof: $MRS_{XY} = \dfrac{MU_X}{MU_Y}$

Along any single indifference curve, total utility is constant ($U(X, Y) = \bar{U}$), so the **total differential is zero**:

$$dU = \frac{\partial U}{\partial X}\,dX + \frac{\partial U}{\partial Y}\,dY = 0$$

$$MU_X\,dX + MU_Y\,dY = 0 \implies MU_Y\,dY = -MU_X\,dX$$

Rearranging yields the **exact slope formula**:

$$\text{Slope of IC} = \frac{dY}{dX} = -\frac{MU_X}{MU_Y} \qquad \Longrightarrow \qquad MRS_{XY} = -\frac{dY}{dX} = \frac{MU_X}{MU_Y}$$

---

## Six Properties of Well-Behaved Indifference Curves

1. **Downward sloping (left to right):**

   - **Why:** If an IC sloped upward, bundle $B$ would contain *more of both $X$ and $Y$* than bundle $A$. By monotonicity (*more is better*), $B \succ A$, contradicting that both sit on the same IC!

2. **Strictly convex to the origin:**

   - **Why:** Because of **diminishing $MRS_{XY}$** — as you hold more $X$ and less $Y$, you willingly sacrifice fewer units of $Y$ per additional unit of $X$, flattening the slope from left to right.

3. **Higher IC represents higher utility:**

   - **Why:** Take any point on $IC_1$ and move northeast to $IC_2$ — you get more of both goods. By monotonicity, $IC_2$ strictly beats $IC_1$.

4. **Two ICs can NEVER intersect (Proof by Contradiction!):**

   - Suppose $IC_1$ and $IC_2$ intersect at point **$A$**. Pick point **$B$** on $IC_2$ and point **$C$** on $IC_1$ directly below $B$ (same $X$, more $Y$ at $B$).
   - Since $A$ and $B$ lie on $IC_2$: **$A \sim B$**.
   - Since $A$ and $C$ lie on $IC_1$: **$A \sim C$**.
   - By **transitivity**: **$B \sim C$**.
   - **Contradiction!** $B$ has the same $X$ as $C$ and *strictly more $Y$*, so monotonicity demands **$B \succ C$**. Hence, ICs can never cross!

5. **ICs never touch either axis** *(for strictly preferred goods in standard interior analysis)*:

   - Touching the $X$-axis implies $Y = 0$ (consuming zero of $Y$). Classic textbooks assume consumers hold a positive amount of both goods so the curve approaches axes asymptotically (note: curves *can* hit axes for non-essential goods or perfect substitutes!).

6. **ICs need NOT be parallel to each other:**

   - Because $MRS_{XY}$ at a given quantity of $X$ does not have to be identical across different income/utility levels, vertical gaps between $IC_1$ and $IC_2$ can widen or narrow.

---

## Special Shapes of Indifference Curves

When standard assumptions relax, ICs take distinctive shapes:

```plot
x: 0, 10
y: 0, 10
y = 6 - x
y = 16 / x
```

*(Shown: straight line = **perfect substitutes** $U = X + Y$, constant $MRS = 1$; bowed curve = **well-behaved imperfect substitutes** $U = XY$.)*

| Case | Utility Form | $MRS_{XY}$ | IC Shape | Everyday Example |
|---|---|---|---|---|
| **Imperfect Substitutes** *(standard)* | $U = X^\alpha Y^\beta$ | Diminishing | Smooth, convex to origin | Apples and mangoes |
| **Perfect Substitutes** | $U = aX + bY$ | Constant ($a/b$) | Downward **straight lines** | ₹500 notes vs five ₹100 notes; two identical brands of sugar |
| **Perfect Complements** | $U = \min(aX, bY)$ | $0$ or $\infty$ (undefined at kink) | **L-shaped** right angles | Left shoes and right shoes; 1 cup tea + 1 biscuit (strict ratio) |
| **Neutral Good** ($X$ neutral) | $U = Y$ | $0$ (if $X$ on horiz. axis) | **Horizontal lines** | Paperclips (if you only care about books) |
| **Economic "Bad"** ($X$ is a bad, e.g., pollution) | $U = Y - X$ | Negative slope reversed | **Upward sloping** | More pollution requires *more* income $Y$ to stay equally happy |

*(Note: for **perfect complements**, e.g. $U = \min(X, Y)$, adding an extra left shoe alone yields zero extra happiness — only moving along the corner ray $X = Y$ climbs to higher L-shaped curves!)*

---

## The Budget Line (Price Line)

An IC shows what the consumer **wants**; the **budget line** shows what the consumer can **afford**.

### Equation and Intercepts

Given fixed money income $M$ and market prices $P_x, P_y$:

$$P_x X + P_y Y = M \qquad \Longleftrightarrow \qquad Y = \frac{M}{P_y} - \frac{P_x}{P_y} X$$

- **Vertical ($Y$) intercept:** $\dfrac{M}{P_y}$ (maximum $Y$ if all income buys $Y$).
- **Horizontal ($X$) intercept:** $\dfrac{M}{P_x}$ (maximum $X$ if all income buys $X$).
- **Slope of budget line:** $-\dfrac{P_x}{P_y}$ (market opportunity cost of 1 unit of $X$ in terms of $Y$).
- **Budget set (feasible region):** All bundles satisfying $P_x X + P_y Y \le M$.
  - **Outside budget line:** Unattainable (cannot afford).
  - **Inside budget line:** Attainable, **under-spending** (income left idle).
  - **On budget line:** Entire income spent.

### Shifts vs. Pivots (Rotations)

- **Income change ($M$ rises/falls, prices constant):** **Parallel shift** outward (income $\uparrow$) or inward (income $\downarrow$) — slope $-P_x/P_y$ stays unchanged!

- **Price of $X$ changes ($P_x$ falls/rises, $M$ & $P_y$ constant):** **$Y$-intercept fixed; $X$-intercept pivots** outward ($P_x \downarrow$, flatter) or inward ($P_x \uparrow$, steeper).

- **Price of $Y$ changes:** **$X$-intercept fixed; $Y$-intercept pivots**.

- **Both prices double *and* income doubles:** **Zero change** in budget line (no *money illusion* — real purchasing power is identical!).

---

## Ordinal Consumer Equilibrium

A consumer maximizes utility by reaching the **highest attainable indifference curve** that still touches the budget line.

### Two Conditions (Interior Tangency Solution)

1. **First-order (Tangency) condition:** Budget line is tangent to the highest reachable IC (slopes equal):

$$MRS_{XY} = \frac{MU_X}{MU_Y} = \frac{P_x}{P_y}$$

*(Notice this matches the cardinal rule $\frac{MU_X}{P_x} = \frac{MU_Y}{P_y}$ — yet **without** requiring cardinal utils or constant $MU_m$!)*

2. **Second-order (Convexity) condition:** The IC must be **convex to the origin** at the tangency point ($MRS_{XY}$ diminishing).

   - *Why?* If the IC were **concave**, a tangency point would actually **minimize** utility instead of maximizing it (consumer jumps to a corner!).

### Graphical Illustration ($U = \sqrt{XY}$ subject to $4X + 2Y = 32$)

Budget line: $Y = 16 - 2X$. Optimal IC: $U^* = \sqrt{32} \implies Y = 32 / X$, tangent at **$E^*(X^* = 4, Y^* = 8)$**!

```plot
x: 1, 8
y: 0, 18
y = 16 - 2*x
y = 16 / x
y = 32 / x
y = 64 / x
```

- **Straight line:** Budget line $Y = 16 - 2X$ (slope $= -2$).
- **Lowest curve ($Y = 16/X$):** Crosses the budget line twice — *suboptimal* (money wasted below peak utility).
- **Middle curve ($Y = 32/X$):** **Just touches** budget line at **$(4, 8)$** — slope $-32/4^2 = -2 = -P_x/P_y$ → **EQUILIBRIUM!**
- **Highest curve ($Y = 64/X$):** Above budget line — **unattainable**.

### Corner Solutions

Sometimes an interior tangency doesn't exist — the optimal choice hits **one of the axes**:

- **Perfect substitutes ($U = aX + bY$):** Compare $MRS = a/b$ against price ratio $P_x/P_y$:
  - If $a/b > P_x/P_y$: buy **100% $X$, 0 $Y$**.
  - If $a/b < P_x/P_y$: buy **100% $Y$, 0 $X$**.
  - If $a/b = P_x/P_y$: *every* point on the budget line is equally optimal!

- **Concave ICs:** Always yield corner solutions (extremes beat averages).

---

## Worked Calculus Problem: Lagrangian Method (Cobb-Douglas)

**Problem:** Maximize $U(X, Y) = X^2 Y$ subject to the budget constraint $4X + 5Y = 120$ (so $P_x = 4$, $P_y = 5$, $M = 120$).

**Step 1 — Set up the Lagrangian function:**

$$\mathcal{L}(X, Y, \lambda) = X^2 Y + \lambda (120 - 4X - 5Y)$$

**Step 2 — Take First-Order Conditions (set partial derivatives to 0):**

$$\frac{\partial \mathcal{L}}{\partial X} = 2XY - 4\lambda = 0 \implies 2XY = 4\lambda \qquad (1)$$

$$\frac{\partial \mathcal{L}}{\partial Y} = X^2 - 5\lambda = 0 \implies X^2 = 5\lambda \qquad (2)$$

$$\frac{\partial \mathcal{L}}{\partial \lambda} = 120 - 4X - 5Y = 0 \qquad (3)$$

**Step 3 — Divide (1) by (2) to eliminate $\lambda$:**

$$\frac{2XY}{X^2} = \frac{4}{5} \implies \frac{2Y}{X} = \frac{4}{5} \implies Y = \frac{2}{5}X = 0.4X$$

*(Notice $\frac{2Y}{X}$ is literally $MRS_{XY} = \frac{MU_X}{MU_Y}$!)*

**Step 4 — Substitute $Y = 0.4X$ into budget constraint (3):**

$$4X + 5(0.4X) = 120 \implies 4X + 2X = 120 \implies 6X = 120 \implies \mathbf{X^* = 20}$$

$$Y^* = 0.4(20) = \mathbf{8}$$

**Step 5 — Compute maximum utility and verify $\lambda$ (marginal utility of income):**

- Maximum utility: $U^* = (20)^2 \times 8 = 400 \times 8 = \mathbf{3{,}200}$.
- Budget check: $4(20) + 5(8) = 80 + 40 = \mathbf{120}$.
- Marginal utility per rupee: $\frac{MU_X}{P_x} = \frac{2(20)(8)}{4} = \mathbf{80}$ and $\frac{MU_Y}{P_y} = \frac{20^2}{5} = \mathbf{80} = \lambda$. **Exact match!**

*(Handy Cobb-Douglas shortcut for $U = X^\alpha Y^\beta$: consumer spends a fixed share $\frac{\alpha}{\alpha+\beta}$ of income on $X$ and $\frac{\beta}{\alpha+\beta}$ on $Y$! Here $\frac{2}{3}(120) = 80 \implies X = 80/4 = 20$; $\frac{1}{3}(120) = 40 \implies Y = 40/5 = 8$!)*

---

## Price Effect = Substitution Effect + Income Effect

When the price of $X$ falls, **two distinct forces** act simultaneously:

- **Substitution Effect (SE):** Holding *real purchasing power constant*, $X$ is now relatively cheaper than $Y$, so the consumer **always** buys **more $X$** ($\text{SE} > 0$ when $P_x \downarrow$ — *always* moves opposite to price!).

- **Income Effect (IE):** A lower price makes the consumer's fixed rupee income stretch further (**higher real income**).
  - For a **normal good**: higher real income $\implies$ buy **more $X$** ($\text{IE} > 0$).
  - For an **inferior good**: higher real income $\implies$ buy **less $X$** ($\text{IE} < 0$).

$$\text{Price Effect (PE)} = \text{Substitution Effect (SE)} + \text{Income Effect (IE)}$$

### Hicks vs. Slutsky Compensation

- **Hicksian SE:** Reduces income hypothetically just enough to keep the consumer on the **original indifference curve ($U_1$)** (same *utility*) at the new prices.

- **Slutsky SE:** Reduces income hypothetically just enough so the **original bundle ($E_1$)** remains *just affordable* at the new prices (pivots budget line *through $E_1$*).

#### Verified Numerical Decomposition ($U = \sqrt{XY}$, $M = 160$, $P_y = 4$, $P_x$: $4 \to 1$)

- **Initial equilibrium $E_1$:** $X_1 = 80/4 = \mathbf{20}$, $Y_1 = 80/4 = \mathbf{20}$ ($U_1 = \sqrt{400} = 20$).
- **Final equilibrium $E_3$** ($P_x = 1$): $X_3 = 80/1 = \mathbf{80}$, $Y_3 = 80/4 = \mathbf{20}$ ($U_3 = 40$). Total **PE = $+60$ units of $X$**.
- **Hicksian intermediate $E_2$** (keep $XY = 400$ at $MRS = Y/X = 1/4 \implies Y = X/4$):
  - $X^2/4 = 400 \implies X_2 = \mathbf{40}, Y_2 = \mathbf{10}$ (cost $= 1(40) + 4(10) = 80$).
  - **Hicks SE** $= 40 - 20 = \mathbf{+20}$; **Hicks IE** $= 80 - 40 = \mathbf{+40}$; Total $= \mathbf{+60}$.
- **Slutsky intermediate $E_{2S}$** (keep $E_1(20, 20)$ affordable $\implies M' = 1(20) + 4(20) = 100$):
  - $X_{2S} = 50/1 = \mathbf{50}, Y_{2S} = 50/4 = \mathbf{12.5}$ ($U = 25 > U_1$).
  - **Slutsky SE** $= 50 - 20 = \mathbf{+30}$; **Slutsky IE** $= 80 - 50 = \mathbf{+30}$; Total $= \mathbf{+60}$.

### Normal vs. Inferior vs. Giffen Goods (When $P_x$ Falls)

| Good Type | Substitution Effect (SE) | Income Effect (IE) | Which Dominates? | Total Price Effect ($Q_x$) | Demand Curve |
|---|---|---|---|---|---|
| **Normal Good** | $+$ (buy more $X$) | $+$ (buy more $X$) | Both reinforce | **Increases ($\uparrow$)** | Downward sloping |
| **Inferior Good (non-Giffen)** | $+$ (buy more $X$) | $-$ (buy less $X$) | $|\text{SE}| > |\text{IE}|$ | **Increases ($\uparrow$)** | Downward sloping |
| **Giffen Good** *(extreme inferior)* | $+$ (buy more $X$) | $-$ (buy less $X$) | **$|\text{IE}| > |\text{SE}|$** | **Decreases ($\downarrow$)** | **Upward sloping!** |

*(Classic intuition: all Giffen goods are inferior, **but NOT all inferior goods are Giffen**!)*

---

## Derived Curves: ICC, PCC, and Engel Curve

- **Income Consumption Curve (ICC):** Connects equilibrium tangency points as **income $M$ varies** (prices constant).
  - Slopes upward for **normal goods**.
  - Bends backward toward $Y$-axis if **$X$ is inferior**; bends toward $X$-axis if **$Y$ is inferior**.

- **Price Consumption Curve (PCC):** Connects equilibrium tangency points as **$P_x$ varies** (income $M$ and $P_y$ constant).
  - Directly derives the **ordinary demand curve** for $X$ (plotting $P_x$ vs $Q_x$).

- **Engel Curve:** Plots **income $M$** against **optimal quantity $Q_x$** (derived directly from the ICC).
  - Upward sloping for **normal goods** (flatter for luxuries, steeper for necessities when $M$ is on vertical axis!).
  - Downward sloping (bending backward) for **inferior goods**.

---

## Common Mistakes and Misconceptions

- **Claiming ICs can intersect if consumers change their minds:** IC maps represent preferences *at a single moment with fixed tastes* — intersecting ICs violate **transitivity**, not mood swings.

- **Calling tangency alone "sufficient" for equilibrium:** Without **convexity** ($dMRS/dX < 0$), tangency on a *concave* IC is a **utility minimum**, not a maximum!

- **Thinking "inferior" means "low quality":** In economics, inferior strictly means **negative income effect** (you buy less when richer — e.g., cheap instant noodles or bus passes), regardless of hygiene or quality.

- **Confusing Hicks vs. Slutsky compensation:** Hicks holds **utility constant** (same IC); Slutsky holds **purchasing power for the original bundle constant** (line passes through $E_1$).

---

## Exam Notes

### Memorisation Checklist

- [ ] $MRS_{XY} = |\Delta Y/\Delta X| = MU_X/MU_Y$; falls along a convex IC.
- [ ] 6 IC properties: downward sloping, convex, higher = better, never intersect (transitivity proof!), asymptotic to axes, not necessarily parallel.
- [ ] Special ICs: substitutes (straight), complements (L-shape), neutral (horizontal/vertical), bads (upward).
- [ ] Budget line: $P_x X + P_y Y = M$, slope $-P_x/P_y$.
- [ ] Interior equilibrium: **$MRS_{XY} = P_x/P_y$ + IC convex**.
- [ ] Cobb-Douglas share rule: spend $\frac{\alpha}{\alpha+\beta}M$ on $X$, $\frac{\beta}{\alpha+\beta}M$ on $Y$.
- [ ] Giffen condition: inferior good **AND** $|\text{IE}| > |\text{SE}|$.

### Likely Exam Questions & Crisp Answers

- **Q: Prove why two indifference curves can never intersect. (3 marks)**
  **A:** Assume $IC_1$ and $IC_2$ cross at $A$. Pick $B$ on $IC_2$ and $C$ on $IC_1$ with identical $X$ but strictly more $Y$ at $B$. Then $A \sim B$ and $A \sim C$, implying $B \sim C$ by transitivity — contradicting monotonicity ($B \succ C$). Therefore, ICs cannot intersect.

- **Q: Why must an indifference curve be convex to the origin at consumer equilibrium? (2 marks)**
  **A:** Tangency ($MRS_{XY} = P_x/P_y$) is only the first-order condition. Convexity (diminishing $MRS$) guarantees the tangency point is a **utility maximum** rather than a minimum (which happens on concave ICs).

- **Q: Distinguish between an inferior good and a Giffen good using SE and IE. (3 marks)**
  **A:** For *both*, a price fall creates a positive SE and negative IE. For a regular *inferior good*, $|\text{SE}| > |\text{IE}|$, so quantity demanded still rises. For a *Giffen good*, $|\text{IE}| > |\text{SE}|$, causing quantity demanded to **fall** when price drops (upward-sloping demand).

- **Q: Maximize $U = X Y$ subject to $2X + 4Y = 80$. (3 marks)**
  **A:** $MRS = Y/X = 2/4 = 1/2 \implies X = 2Y$. Substitute into $2(2Y) + 4Y = 80 \implies 8Y = 80 \implies Y^* = 10, X^* = 20$ ($U^* = 200$).
