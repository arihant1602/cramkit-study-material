---
title: "Production Possibility Frontier"
summary: "Complete theory of the Production Possibility Frontier (PPF/PPC): assumptions, schedule, MRT and law of increasing opportunity cost, concave vs linear vs convex shapes, efficiency regions, shifts versus rotations, and four worked numericals."
---

# Production Possibility Frontier

## Plain-Language Intuition

Picture a campus café with one kitchen, two chefs, and a fixed pile of batter and oil. Suppose it sells only **dosas** and **idlis**. If it spends every minute steaming idlis, it gets zero dosas. If it shifts one chef to the griddle to make dosas, idli output must fall.

Now scale that café up to an entire country producing only **Apples** and **Wine** (the exact pair used in your Module 1 `PPF.pdf` slides!). The **Production Possibility Frontier (PPF)** draws the outer boundary of *every* maximum combination of the two goods the economy can produce when every worker, acre, and machine is working at full speed.

It is the single most useful diagram in Module 1 because one picture simultaneously shows **scarcity, choice, trade-offs, opportunity cost, efficiency, unemployment, economic growth, and comparative advantage**.

---

## Formal Definition and Core Assumptions

### Definition

The **Production Possibility Frontier (PPF)**—also called the **Production Possibility Curve (PPC)**, **Transformation Curve**, or **Production Possibility Boundary**—is a curve showing all maximum combinations of two goods (or baskets of goods) that an economy can produce within a given time period using its **fixed supply of resources** and **existing technology**, when all resources are **fully and efficiently employed**.

### Five Standard Assumptions

1. **Two goods only:** The economy produces exactly two commodities (e.g., Apples $X$ and Wine $Y$, or Consumer Goods and Capital Goods) so we can plot them in two dimensions.
2. **Fixed quantity of resources:** Total endowments of land, labor, capital, and entrepreneurship remain unchanged during the analysis.
3. **Fixed state of technology:** Production techniques and scientific knowledge do not change.
4. **Full and efficient employment:** All available resources are actively utilized with zero idle capacity and zero waste.
5. **Resources are not equally adaptable (heterogeneous):** Workers, land, and machines suited for Wine are not identically productive at growing Apples. *(Relaxing this assumption produces a straight-line PPF—see Shapes below!)*

*(Also implicit for a domestic PPF: a closed economy with no international trade. Trade allows an economy to **consume** beyond its own production frontier!)*

---

## Production Possibility Schedule and Graph

Suppose an economy uses fixed land and labor to produce **Apples ($X$)** on the horizontal axis and **Wine ($Y$)** on the vertical axis (following `PPF.pdf` notation, with intercepts **M** on the vertical axis and **N** on the horizontal axis):

| Combination | Apples ($X$, units) | Wine ($Y$, units) | $\Delta X$ (gain) | $\Delta Y$ (loss) | $\text{MRT}_{XY} = \left\lvert\dfrac{\Delta Y}{\Delta X}\right\rvert$ | $\text{MRT}_{YX} = \left\lvert\dfrac{\Delta X}{\Delta Y}\right\rvert$ |
|---|---|---|---|---|---|---|
| **M** | 0 | 15 | — | — | — | — |
| **A** | 1 | 14 | $+1$ | $-1$ | **1** Wine per Apple | $1.00$ Apple per Wine |
| **B** | 2 | 12 | $+1$ | $-2$ | **2** Wine per Apple | $0.50$ Apple per Wine |
| **C** | 3 | 9 | $+1$ | $-3$ | **3** Wine per Apple | $0.33$ Apple per Wine |
| **D** | 4 | 5 | $+1$ | $-4$ | **4** Wine per Apple | $0.25$ Apple per Wine |
| **N** | 5 | 0 | $+1$ | $-5$ | **5** Wine per Apple | $0.20$ Apple per Wine |

*(Every point satisfies the exact quadratic frontier $Y = 15 - 0.5 X^2 - 0.5 X$. Verify: at $X = 3$, $Y = 15 - 4.5 - 1.5 = 9$!)*

### Graphical View

```mermaid
xychart-beta
  title "Concave Production Possibility Frontier (Wine vs Apples)"
  x-axis "Apples (X)" [0, 1, 2, 3, 4, 5]
  y-axis "Wine (Y)" 0 --> 16
  line [15, 14, 12, 9, 5, 0]
```

- At **point M $(0, 15)$**: *all* resources go to Wine; zero Apples are produced.
- At **point N $(5, 0)$**: *all* resources go to Apples; zero Wine is produced.
- Moving **M → A → B → C → D → N** sacrifices increasingly larger amounts of Wine ($1, 2, 3, 4, 5$) for each extra unit of Apples!

> [!NOTE]
> In `PPF.pdf` Slide 4, there is a small typographical error saying *"it would not have any resources to produce orange"* when discussing point M—based on the diagram on Slide 3, the horizontal axis is **Apples** (so read it as *apples*, not *orange*).

---

## Marginal Opportunity Cost (MOC) & Marginal Rate of Transformation (MRT)

### Exact Formulas

The **slope** of the PPF measures the rate at which one good must be sacrificed to produce one extra unit of the other. Economists call its positive magnitude the **Marginal Opportunity Cost (MOC)** or **Marginal Rate of Transformation (MRT)**:

- **Discrete changes (from a table):**

$$\text{MRT}_{XY} = \text{MOC}_X = \left\lvert\frac{\Delta Y}{\Delta X}\right\rvert = -\frac{\Delta Y}{\Delta X} = \frac{\text{Units of } Y \text{ sacrificed}}{\text{Extra units of } X \text{ gained}}$$

- **Continuous curve (calculus):**

$$\text{MRT}_{XY} = \left\lvert\frac{dY}{dX}\right\rvert = -\frac{dY}{dX}$$

- **Opposite direction (cost of $Y$ in terms of $X$):**

$$\text{MRT}_{YX} = \frac{1}{\text{MRT}_{XY}} = \left\lvert\frac{\Delta X}{\Delta Y}\right\rvert$$

### Sign Convention and Key Distinctions

- **Geometric slope** of the PPF is **negative** ($\Delta Y / \Delta X < 0$) because producing more $X$ forces giving up $Y$ (downward sloping!).
- **MRT / MOC** is conventionally quoted as a **positive number** (e.g., *"MRT at step B→C is 3 units of Wine per Apple"*).
- **Total Opportunity Cost** vs. **Marginal Opportunity Cost:** Moving from M $(0, 15)$ to C $(3, 9)$ has a **Total OC** of $15 - 9 = 6$ units of Wine (giving up $1 + 2 + 3 = 6$ Wine to get $3$ Apples). The **Average OC** per Apple across M→C is $6 / 3 = 2$ Wine/Apple. The **Marginal OC** of the *3rd* Apple alone (B→C) is **3 Wine/Apple**.

---

## The Three Shapes of the PPF

The curvature of the PPF reveals how opportunity cost behaves as production shifts toward Good $X$. Compare all three curves—each anchored at the exact same endpoints $(0, 15)$ and $(5, 0)$:

```plot
x: 0, 5
y: 0, 16
y = 15 - 0.5*x^2 - 0.5*x
y = 15 - 3*x
y = 0.5*x^2 - 5.5*x + 15
```

- **Top curve (Concave / bowed out):** $y = 15 - 0.5x^2 - 0.5x$ → MRT rises ($1, 2, 3, 4, 5$).
- **Middle line (Straight line):** $y = 15 - 3x$ → MRT is constant ($3, 3, 3, 3, 3$).
- **Bottom curve (Convex / bowed in):** $y = 0.5x^2 - 5.5x + 15$ → MRT falls ($5, 4, 3, 2, 1$).

### Complete Comparison of Shapes

| Property | Concave (Bowed Out) | Straight Line (Linear) | Convex (Bowed In) |
|---|---|---|---|
| **Behavior of $\text{MRT}_{XY}$** | **Increasing** as $X$ rises | **Constant** everywhere | **Decreasing** as $X$ rises |
| **Economic Law** | **Law of Increasing Opportunity Cost** | Constant Opportunity Cost | Decreasing Opportunity Cost |
| **Second Derivative $\frac{d^2Y}{dX^2}$** | Negative ($< 0$) | Zero ($= 0$) | Positive ($> 0$) |
| **Resource Adaptability** | **Specialized / heterogeneous** (not equally good at both goods) | **Perfectly adaptable / homogeneous** (identical productivity ratio) | Strong **economies of scale / learning-by-doing** |
| **Realism & Example** | **Most realistic economy-wide case** (e.g., Wine vs Apples; Wheat vs Semiconductors) | Simple closely-related goods (e.g., chocolate vs vanilla muffins using the same ovens) or linear trade models | Rare at full-economy scale; theoretical special case |

### Why Is the Standard PPF Concave? (Law of Increasing Opportunity Cost)

Because **resources are not equally efficient at producing both goods**:

1. Initially (M → A), when the economy grows almost zero Apples, it pulls the **least wine-suited, most apple-friendly** land (flat fertile valley soil) away from vineyards. Wine output barely drops (**MRT = 1**).
2. As Apple output keeps expanding (C → D → N), the economy runs out of apple-friendly land and must convert **steep, rocky hillside vineyards** into orchards—land terrible for apples yet ideal for wine! Each extra Apple now destroys huge quantities of Wine (**MRT = 4, then 5**).

That rising sacrifice bows the curve outward away from the origin.

---

## Regions of the PPF: On, Inside, and Outside

Using our schedule above, inspect three distinct regions (matching `PPF.pdf` Pages 3–5):

| Point Location | Example Coordinate | Attainable? | Efficiency Status | Economic Meaning |
|---|---|---|---|---|
| **On the PPF** | $A(1, 14),\ B(2, 12),\ C(3, 9)$ | **Yes** | **Productively Efficient** | Full employment, zero waste. Impossible to make more of one good without giving up some of the other. |
| **Inside the PPF** | $U(2, 5)$ *(max Wine at $X=2$ is 12!)* | **Yes** | **Inefficient** | Unemployment, idle factories, recession, strikes, poor management, or misallocated resources. **7 units of Wine are wasted!** |
| **Outside the PPF** | $F(4, 12)$ *(max Wine at $X=4$ is 5!)* | **No** *(Unattainable)* | — | Impossible with *current* fixed resources and technology. Requires **economic growth** (to produce) or **trade** (to consume). |

### Subtle Exam Distinction: Productive vs. Pareto vs. Allocative Efficiency

- **Productive Efficiency:** Operating *anywhere on* the PPF—minimum cost, zero idle or wasted resources.
- **Pareto Efficiency (in production):** `PPF.pdf` labels points on the PPF **Pareto Efficient** because you cannot increase output of one good without reducing output of the other. (At an inside point like $U(2, 5)$, moving to $B(2, 12)$ produces +7 Wine with *zero* Apples lost—a **Pareto improvement**!)
- **Allocative Efficiency:** Picking the **single specific point** on the PPF that best matches society's preferences. Producing at $M(0, 15)$ (100% Wine, zero food) is *productively* efficient, yet could be *allocatively* terrible if citizens are starving!

---

## Movements Along vs. Shifts vs. Rotations

Exam questions love testing whether an event causes a **movement along**, a **parallel shift**, or a **rotation (pivot)** of the PPF.

```mermaid
flowchart TD
    EV["Economic Event"] --> Q1{"Do resources or technology change?"}
    Q1 -- "No" --> M{"From idle to active, or reallocating?"}
    M -- "Idle to Active (e.g., unemployment falls)" --> IN["Movement from INSIDE PPF toward PPF (NOT a shift!)"]
    M -- "Changing tastes / policy mix" --> AL["Movement ALONG the PPF (trade-off!)"]
    Q1 -- "Yes" --> Q2{"Affects both goods or only one?"}
    Q2 -- "Both goods" --> SH["SHIFT of entire PPF (Outward = Growth, Inward = Contraction)"]
    Q2 -- "Only one good" --> RT["ROTATION / Pivot (One intercept fixed, other moves)"]
```

### 1. Parallel / Symmetric Shifts (Both Goods Affected)

```plot
x: 0, 6.5
y: 0, 19
y = 12 - 0.75*x^2
y = 15 - 0.6*x^2
y = 18 - 0.5*x^2
```

- **Middle curve (Original PPF):** $y = 15 - 0.6x^2$ — intercepts $(0, 15)$ and $(5, 0)$.
- **Top curve (Outward Shift — Economic Growth):** $y = 18 - 0.5x^2$ — intercepts $(0, 18)$ and $(6, 0)$. Triggered by:
  - Growth in resource quantity (population/labor force growth, capital accumulation, discovering oil/minerals, immigration of skilled workers).
  - Improvement in resource quality (better education, training, healthcare).
  - General technological progress boosting *both* sectors (electricity, computing, broadband, AI).
- **Bottom curve (Inward Shift — Contraction):** $y = 12 - 0.75x^2$ — intercepts $(0, 12)$ and $(4, 0)$. Triggered by:
  - Wars, earthquakes, floods, severe cyclones destroying factories and roads.
  - Severe epidemics/pandemics reducing the labor force.
  - Resource exhaustion (soil erosion, depleted mines) or brain drain.

### 2. Rotations / Pivots (Biased, Good-Specific Change)

```plot
x: 0, 8.5
y: 0, 17
y = 16 - x^2
y = 16 - 0.25*x^2
```

- **Inner curve (Original PPF):** $y = 16 - x^2$ — intercepts $(0, 16)$ and $(4, 0)$.
- **Outer pivoted curve (Outward Rotation along X-axis):** $y = 16 - 0.25x^2$ — intercepts $(0, 16)$ and $(8, 0)$.
  - **Cause:** Technological breakthrough or resource discovery *specific to Apples ($X$)*—for example, a high-yield, pest-resistant apple variety. Maximum Wine stays 16, while maximum Apples doubles from 4 to 8!
  - **Subtle Mankiw Insight:** Even though the breakthrough happened *only* in Apples, society can **consume more of BOTH goods**! By taking slightly fewer resources to grow Apples, it can redirect freed land/workers into making more Wine too (e.g., at $X=3$, original max Wine was $16 - 9 = 7$, while rotated max Wine is $16 - 0.25(9) = 13.75$!).
- **Outward Rotation along Y-axis:** Technology improves *only* in Wine ($Y$); X-intercept stays fixed while Y-intercept shifts up.
- **Inward Rotation along X-axis:** Blight, targeted ban, or resource loss hitting *only* Apples ($X$).

---

## How the PPF Illustrates All Core Module 1 Concepts

| Concept | How the PPF Shows It |
|---|---|
| **Scarcity** | The frontier acts as a hard ceiling—points outside (like $F$) are unattainable. |
| **Central Problem 1: *What to produce?*** | Choosing a specific mix **on** the PPF (e.g., point B vs point C). |
| **Central Problem 2: *How to produce?*** | Using an inefficient technique traps you **inside** the PPF; the least-cost efficient method puts you **on** it. |
| **Central Problem 3: *For whom to produce?*** | *Not* directly visible on the two-good PPF itself—depends on income distribution and market/state allocation. *(An important exam distinction!)* |
| **Extended Problem: *Fuller utilization*** | Reducing unemployment moves the economy from **inside** the PPF up **onto** the PPF. |
| **Extended Problem: *Economic growth*** | Plot **Capital Goods** ($Y$) vs **Consumer Goods** ($X$). Choosing higher Capital Goods today sacrifices current consumption, yet shifts tomorrow's PPF **farther outward**! |
| **Comparative Advantage** | Comparing slopes (opportunity costs) of two producers' PPFs immediately identifies who specializes in which good (as `PPF.pdf` Page 1 emphasizes). |

---

## Four Fully Worked Numerical Problems

### Problem 1: Discrete Schedule, MRT in Both Directions, and Point Classification

Given the production possibilities for **Laptops ($X$)** and **Rice ($Y$, thousand tonnes)**:

| Combo | $X$ (Laptops) | $Y$ (Rice) |
|---|---|---|
| $P_0$ | 0 | 20 |
| $P_1$ | 1 | 18 |
| $P_2$ | 2 | 15 |
| $P_3$ | 3 | 11 |
| $P_4$ | 4 | 6 |
| $P_5$ | 5 | 0 |

**Tasks:** (a) Compute $\text{MRT}_{XY}$ and $\text{MRT}_{YX}$ for each step. (b) Identify the shape and explain why. (c) Classify points $(3, 8)$, $(2, 15)$, and $(4, 10)$.

**Solution:**

**(a) MRT calculations:**

| Step | $\Delta X$ | $\Delta Y$ | $\text{MRT}_{XY} = \lvert\Delta Y/\Delta X\rvert$ | $\text{MRT}_{YX} = \lvert\Delta X/\Delta Y\rvert$ |
|---|---|---|---|---|
| $P_0 \to P_1$ | $+1$ | $-2$ | $2/1 = \mathbf{2}$ | $1/2 = \mathbf{0.50}$ |
| $P_1 \to P_2$ | $+1$ | $-3$ | $3/1 = \mathbf{3}$ | $1/3 \approx \mathbf{0.33}$ |
| $P_2 \to P_3$ | $+1$ | $-4$ | $4/1 = \mathbf{4}$ | $1/4 = \mathbf{0.25}$ |
| $P_3 \to P_4$ | $+1$ | $-5$ | $5/1 = \mathbf{5}$ | $1/5 = \mathbf{0.20}$ |
| $P_4 \to P_5$ | $+1$ | $-6$ | $6/1 = \mathbf{6}$ | $1/6 \approx \mathbf{0.17}$ |

**(b) Shape:** As $X$ rises from 0 to 5, $\text{MRT}_{XY}$ strictly rises ($2 \to 3 \to 4 \to 5 \to 6$). Therefore, the PPF is **concave to the origin** (bowed out), reflecting the **Law of Increasing Opportunity Cost** because resources are not equally adaptable between electronics factories and rice farms.

**(c) Point classifications:**

- **$(3, 8)$:** At $X = 3$, maximum feasible $Y$ is **11** ($P_3$). Since $8 < 11$, point $(3, 8)$ lies **inside the PPF → Attainable but Inefficient**.
- **$(2, 15)$:** Matches $P_2$ identically → **On the PPF → Attainable and Productively Efficient**.
- **$(4, 10)$:** At $X = 4$, maximum feasible $Y$ is **6** ($P_4$). Since $10 > 6$, point $(4, 10)$ lies **outside the PPF → Unattainable**.

---

### Problem 2: Calculus-Based PPF Equation

An economy's PPF is given by:

$$X^2 + 4Y = 100 \qquad (X \ge 0,\ Y \ge 0)$$

**Tasks:** (a) Solve for $Y$ as a function of $X$ and find both intercepts. (b) Derive $\text{MRT}_{XY}$ and prove concavity. (c) Evaluate $\text{MRT}_{XY}$ at $X = 2$, $X = 6$, and $X = 8$. (d) Classify $P(6, 12)$, $Q(8, 12)$, and $R(4, 21)$.

**Solution:**

**(a) Explicit equation and intercepts:**

$$4Y = 100 - X^2 \implies Y = 25 - 0.25 X^2$$

- **Y-intercept** ($X = 0$): $Y = 25 - 0 = 25 \implies (0, 25)$.
- **X-intercept** ($Y = 0$): $0 = 25 - 0.25 X^2 \implies X^2 = 100 \implies X = 10$ (since $X \ge 0$) $\implies (10, 0)$.

**(b) Derive $\text{MRT}_{XY}$ and prove concavity:**

- First derivative (slope): $\dfrac{dY}{dX} = -0.5 X$.
- $\text{MRT}_{XY} = -\dfrac{dY}{dX} = \mathbf{0.5 X}$.
- Second derivative: $\dfrac{d^2 Y}{dX^2} = \mathbf{-0.5 < 0}$. Because the second derivative is strictly negative (and $\text{MRT}_{XY} = 0.5 X$ increases as $X$ grows), the curve is **strictly concave to the origin**.

**(c) Evaluate at $X = 2, 6, 8$:**

- At $X = 2$: $Y = 25 - 0.25(4) = 24$; $\text{MRT}_{XY} = 0.5(2) = \mathbf{1}$. *(Check: $2^2 + 4(24) = 4 + 96 = 100$.)*
- At $X = 6$: $Y = 25 - 0.25(36) = 16$; $\text{MRT}_{XY} = 0.5(6) = \mathbf{3}$. *(Check: $6^2 + 4(16) = 36 + 64 = 100$.)*
- At $X = 8$: $Y = 25 - 0.25(64) = 9$; $\text{MRT}_{XY} = 0.5(8) = \mathbf{4}$. *(Check: $8^2 + 4(9) = 64 + 36 = 100$.)*

**(d) Classify points using $X^2 + 4Y$ vs. $100$:**

- **$P(6, 12)$:** $6^2 + 4(12) = 36 + 48 = 84 < 100$ → **Inside the PPF (Inefficient)**.
- **$Q(8, 12)$:** $8^2 + 4(12) = 64 + 48 = 112 > 100$ → **Outside the PPF (Unattainable)**.
- **$R(4, 21)$:** $4^2 + 4(21) = 16 + 84 = 100 = 100$ → **On the PPF (Efficient)**.

---

### Problem 3: Linear PPF, Constant Opportunity Cost, and Comparative Advantage

Two countries each have **100 labor hours** available per week to make **Laptops ($L$)** and **Smartphones ($S$)**:

- **Country A:** 1 Laptop requires **5 hours**; 1 Smartphone requires **2 hours**.
- **Country B:** 1 Laptop requires **4 hours**; 1 Smartphone requires **4 hours**.

**Tasks:** (a) Write both PPF equations and find intercepts. (b) Compute the constant opportunity costs of Laptops and Smartphones in both countries. (c) Determine absolute and comparative advantage.

**Solution:**

**(a) Equations and intercepts:**

- **Country A:** $5L + 2S = 100 \implies S = 50 - 2.5L$ (or $L = 20 - 0.4S$).
  - Max Laptops ($S = 0$): $100 / 5 = \mathbf{20}$. Max Smartphones ($L = 0$): $100 / 2 = \mathbf{50}$.
- **Country B:** $4L + 4S = 100 \implies S = 25 - L$ (or $L = 25 - S$).
  - Max Laptops ($S = 0$): $100 / 4 = \mathbf{25}$. Max Smartphones ($L = 0$): $100 / 4 = \mathbf{25}$.

*(Both PPFs are **straight lines** because labor is assumed homogeneous across both goods within each country.)*

**(b) Opportunity costs (from PPF slopes):**

- **Country A:**
  - OC of 1 Laptop $= \lvert dS / dL \rvert = 5 / 2 = \mathbf{2.5}$ Smartphones.
  - OC of 1 Smartphone $= \lvert dL / dS \rvert = 2 / 5 = \mathbf{0.4}$ Laptops. *(Check: $1 / 2.5 = 0.4$.)*
- **Country B:**
  - OC of 1 Laptop $= 4 / 4 = \mathbf{1}$ Smartphone.
  - OC of 1 Smartphone $= 4 / 4 = \mathbf{1}$ Laptop.

**(c) Advantages:**

- **Absolute advantage:** Country B in **Laptops** ($25 > 20$); Country A in **Smartphones** ($50 > 25$).
- **Comparative advantage:**
  - **Laptops:** Country B gives up $1 < 2.5$ Smartphones → **Country B** specializes in **Laptops**.
  - **Smartphones:** Country A gives up $0.4 < 1$ Laptop → **Country A** specializes in **Smartphones**.

---

### Problem 4: Diagnosing Shifts, Rotations, and Movements (6 Scenarios)

| # | Scenario | Effect on PPF (Apples $X$ vs. Wine $Y$) | Reason |
|---|---|---|---|
| **1** | National unemployment drops from 9% to 4% | **Movement from inside PPF closer to the PPF** *(no shift!)* | Idle existing workers are now employed; total *capacity* didn't grow. |
| **2** | Nationwide high-speed broadband boosts output in *both* sectors | **Outward parallel shift** | General technological improvement expands maximum output of both goods. |
| **3** | A fungal blight wipes out half of all apple orchards (vineyards unharmed) | **Inward rotation along the X-axis** | Destroys resources specific to Apples; Wine max stays fixed. |
| **4** | A major earthquake destroys power plants, roads, and factories across the region | **Inward parallel shift** | Economy-wide capital and infrastructure capacity shrinks. |
| **5** | Consumer tastes shift strongly from Wine to Apples | **Movement along the PPF** toward $N$ *(no shift!)* | Preferences alter *which* efficient point society picks, not what it *can* make. |
| **6** | Skilled immigration expands the workforce across all industries | **Outward parallel shift** | Higher total labor endowment raises productive capacity for both goods. |

---

## Common Mistakes and Misconceptions

1. **Saying unemployment shifts the PPF inward:** *The single biggest Module 1 exam trap!* Unemployment means the economy fails to use existing resources—it sits **inside** the unchanged PPF. Only a *loss of capacity* (deaths, emigration, destroyed factories) shifts the PPF inward!
2. **Saying consumer tastes/demand shift the PPF:** Tastes change **which point** on the curve society chooses (movement *along* the PPF), not the curve itself.
3. **Reporting MRT as a negative number:** The *slope* of the PPF is negative, while **MRT / MOC** is quoted as a **positive magnitude** ("3 units of $Y$ sacrificed per extra $X$").
4. **Flipping numerator and denominator:** The opportunity cost of **Good $X$** is $\left\lvert \Delta Y / \Delta X \right\rvert$ (*$Y$ sacrificed divided by $X$ gained*). Always double-check the units: "Wine *per* Apple" means Wine goes on top!
5. **Assuming *every* point on the PPF is socially ideal:** Every point on the PPF is *productively* efficient, yet society might strongly prefer a balanced mix ($B$ or $C$) over an extreme corner ($M$ or $N$).
6. **Assuming PPFs are always curved:** If resources are perfectly interchangeable with identical productivity across both goods, the PPF is a **straight line**.
7. **Forgetting "What PPF does *not* show":** A standard two-good PPF does **not** directly show prices, demand/tastes, or *for whom* the goods are distributed.

---

## Exam Notes

### Memorisation Checklist

- [ ] **4+1 Assumptions:** 2 goods, fixed resources, fixed tech, full & efficient use, (+ unequal adaptability for concavity).
- [ ] $\text{MRT}_{XY} = \text{MOC}_X = \lvert \Delta Y / \Delta X \rvert = -dY/dX$; $\text{MRT}_{YX} = 1/\text{MRT}_{XY}$.
- [ ] **Shapes:** Concave ($\uparrow$ MRT, specialized inputs) | Straight (constant MRT, homogeneous inputs) | Convex ($\downarrow$ MRT, economies of scale).
- [ ] **Regions:** On = efficient (Pareto / productive) | Inside = inefficient / idle | Outside = unattainable.
- [ ] **Unemployment** = inside point (NOT inward shift); **Growth** = outward shift; **Tastes** = movement along; **One-good tech** = rotation.
- [ ] **Future growth link:** Capital goods vs consumer goods today shifts tomorrow's PPF outward.

### Likely Exam Questions & Crisp Answers

1. **Q: Why is the Production Possibility Frontier normally concave to the origin? (2–3 marks)**
   **A:** Because of the **Law of Increasing Opportunity Cost**: resources are not equally adaptable to producing both goods. As output of one good expands, progressively less suited resources must be shifted from the other good, forcing a rising Marginal Rate of Transformation ($\text{MRT}_{XY}$).

2. **Q: Distinguish between a point inside the PPF and a point outside the PPF. (2 marks)**
   **A:** A point **inside** the PPF is *attainable but inefficient* (some resources are idle, unemployed, or wasted). A point **outside** the PPF is *unattainable* given current fixed resources and technology.

3. **Q: How does massive unemployment affect the PPF? Does it shift the curve? (2 marks)**
   **A:** It does **not** shift the PPF because the *supply* of resources and technology have not changed. Instead, the economy operates at a point **inside** the existing PPF.

4. **Q: Differentiate between a shift and a rotation of the PPF with one example each. (3 marks)**
   **A:** A *shift* moves the entire frontier (both intercepts) when resources or technology change for **both goods** (e.g., nationwide broadband growth → outward shift). A *rotation* keeps one intercept fixed and pivots the other when change affects **only one good** (e.g., a disease-resistant apple seed → outward rotation along the Apples axis).

5. **Q: Under what condition is the PPF a straight line? (2 marks)**
   **A:** When **Marginal Opportunity Cost ($\text{MRT}_{XY}$) is constant**, which occurs if all resources are **homogeneous / perfectly adaptable** (equally efficient) in producing both goods.

6. **Q: State the relationship between a producer's PPF slope and comparative advantage. (2 marks)**
   **A:** The magnitude of the PPF slope equals the **opportunity cost** of the horizontal-axis good in terms of the vertical-axis good. Comparing PPF slopes between two producers reveals who faces the **lower opportunity cost**—and hence holds comparative advantage—in each good.

7. **Q: Explain how the PPF illustrates the trade-off between present consumption and future economic growth. (3 marks)**
   **A:** Plot *consumer goods* against *capital goods* (machines, factories, infrastructure). Choosing more consumer goods today raises immediate satisfaction but slows capital accumulation. Sacrificing some current consumption to produce more capital goods enlarges productive capacity, shifting future PPFs **farther outward**.
