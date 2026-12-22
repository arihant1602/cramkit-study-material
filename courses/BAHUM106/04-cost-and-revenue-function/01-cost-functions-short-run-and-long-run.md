---
title: "Cost Functions: Short Run and Long Run"
summary: "Economic versus accounting cost, all seven short-run cost curves with exact calculus proofs and production links, long-run envelope LAC and LMC curves, and three verified worked numericals."
---

# Cost Functions: Short Run and Long Run

## Plain-Language Intuition

When an accountant calculates profit, they subtract **receipts** (wages, rent, electricity).

When an economist calculates profit, they also subtract the **salary you gave up** by running your own shop instead of taking a job, plus **foregone interest** on your own cash invested in the business.

Understanding **cost functions** turns physical production recipes (Module 3) into rupee numbers firms actually use to pick output and prices.

---

## Economic Cost vs. Accounting Cost

### Core Cost Concepts

- **Explicit Costs (Accounting Costs):** Actual cash outflows paid to *external* input owners (wages, raw materials, factory rent, interest on bank loans).

- **Implicit Costs:** Imputed **opportunity cost** of *self-owned* resources used in the firm (owner's foregone salary, foregone rent on owner's building, foregone interest on owner's capital).

- **Normal Profit:** The **minimum** return needed to keep the entrepreneur in this business — **already included inside Economic Cost!** (So zero economic profit still earns normal profit!)

- **Sunk Costs:** Past expenses that cannot be recovered regardless of future decisions (e.g., non-refundable market-research fees, custom logo design) — **ignored** in forward-looking choices!

| Measure | Exact Formula | Used By |
|---|---|---|
| **Accounting Cost** | Explicit costs only | Financial statements, taxes |
| **Economic Cost** | Explicit costs **+** Implicit costs (incl. normal profit) | Optimal firm decision-making |
| **Accounting Profit** | $\text{TR} - \text{Explicit Costs}$ | Accountants |
| **Economic Profit** *(Supernormal)* | $\text{TR} - (\text{Explicit} + \text{Implicit Costs})$ | Economists |

### Worked Example 1: Accounting Profit vs. Economic Profit

A café earns **₹50 lakh** annual revenue with these costs:

- Raw materials (₹18L), staff wages (₹12L), rent (₹5L), utilities (₹3L) → **Explicit = ₹38 lakh**.
- Owner's foregone corporate salary (₹8L) + foregone 10% interest on ₹20L personal savings (₹2L) → **Implicit = ₹10 lakh**.

- **Accounting Profit:** $50 - 38 = \mathbf{\text{₹}12\text{ lakh}}$.
- **Economic Profit:** $50 - (38 + 10) = \mathbf{\text{₹}2\text{ lakh}}$ *(positive supernormal profit — worth staying in business!)*.

*(If revenue dropped to ₹48 lakh, economic profit would be **₹0** — still earning ₹10L normal profit, matching the owner's next best job + savings return!)*

---

## Short-Run Cost Functions (Seven Measures)

In the short run, **fixed inputs** (plant, machinery) create fixed costs; **variable inputs** (labor, raw materials) create variable costs:

| Cost Concept | Symbol | Exact Formula | Behavior as $Q$ Rises |
|---|---|---|---|
| **Total Fixed Cost** | $TFC$ | Constant ($\text{TC}$ at $Q = 0$) | **Horizontal line** |
| **Total Variable Cost** | $TVC$ | $f(Q)$; equals $0$ at $Q = 0$ | Inverse S-shape (rises slow, then fast) |
| **Total Cost** | $TC$ | $TFC + TVC$ | Parallel above $TVC$ by gap $TFC$ |
| **Average Fixed Cost** | $AFC$ | $TFC / Q$ | **Rectangular hyperbola** (falls forever, $>0$) |
| **Average Variable Cost** | $AVC$ | $TVC / Q$ | **U-shaped** |
| **Average Total Cost** | $AC$ or $ATC$ | $TC / Q = AFC + AVC$ | **U-shaped** (vertical gap $= AFC$ shrinks!) |
| **Marginal Cost** | $MC$ | $\dfrac{dTC}{dQ} = \dfrac{dTVC}{dQ} = TC_n - TC_{n-1}$ | **U-shaped** (independent of $TFC$!) |

---

### Complete Exact Short-Run Schedule + Plots

Consider the classic cubic short-run cost function:

$$TC(Q) = 98 + 60Q - 12Q^2 + Q^3$$

- $TFC = 98$; $TVC = 60Q - 12Q^2 + Q^3$
- $AFC = 98 / Q$; $AVC = 60 - 12Q + Q^2$; $AC = 98/Q + 60 - 12Q + Q^2$
- $MC = dTC / dQ = 60 - 24Q + 3Q^2$

| $Q$ | $TFC$ | $TVC$ | $TC$ | $AFC$ | $AVC$ | $AC$ | Cont. $MC$ | Key Milestone |
|---|---|---|---|---|---|---|---|---|
| 0 | 98 | 0 | 98 | — | — | — | 60 | Fixed cost only |
| 1 | 98 | 49 | 147 | 98.00 | 49.00 | 147.00 | 39 | Falling $MC$ |
| 2 | 98 | 80 | 178 | 49.00 | 40.00 | 89.00 | 24 | Falling $MC$ |
| 3 | 98 | 99 | 197 | 32.67 | 33.00 | 65.67 | 15 | Falling $MC$ |
| **4** | 98 | 112 | 210 | 24.50 | 28.00 | 52.50 | **12** | **Min $MC$** |
| 5 | 98 | 125 | 223 | 19.60 | 25.00 | 44.60 | 15 | $MC$ rising, $< AVC$ |
| **6** | 98 | 144 | 242 | 16.33 | **24.00** | 40.33 | **24** | **Min $AVC$ ($MC = AVC$!)** |
| **7** | 98 | 175 | 273 | 14.00 | 25.00 | **39.00** | **39** | **Min $AC$ ($MC = AC$!)** |
| 8 | 98 | 224 | 322 | 12.25 | 28.00 | 40.25 | 60 | $AC$ rising, $MC > AC$ |
| 9 | 98 | 297 | 395 | 10.89 | 33.00 | 43.89 | 87 | Steeply rising $MC$ |

#### Unit Cost Curves ($AVC$, $AC$, and $MC$)

```plot
x: 1, 9
y: 0, 95
y = 60 - 12*x + x^2
y = 98/x + 60 - 12*x + x^2
y = 60 - 24*x + 3*x^2
```

- **$MC$ (steepest U):** Hits bottom **12 at $Q = 4$**, cuts **$AVC$ at $(6, 24)$**, then cuts **$AC$ at $(7, 39)$**!
- **$AVC$ (lower U):** Bottoms at **24 at $Q = 6$**.
- **$AC$ (upper U):** Bottoms at **39 at $Q = 7$** (*always* to the **right** of min $AVC$, because falling $AFC$ pulls $AC$ down even after $AVC$ starts edging up!).

---

### Calculus Proof: $MC$ Cuts Both $AVC$ and $AC$ at Their Minimums!

Differentiate $AC = \dfrac{TC(Q)}{Q}$ using the quotient rule:

$$\frac{d(AC)}{dQ} = \frac{Q \cdot \frac{dTC}{dQ} - TC}{Q^2} = \frac{1}{Q}\left(MC - AC\right)$$

- When **$MC < AC$:** $\frac{d(AC)}{dQ} < 0 \implies$ **$AC$ falls**.
- When **$MC = AC$:** $\frac{d(AC)}{dQ} = 0 \implies$ **$AC$ hits its minimum!**
- When **$MC > AC$:** $\frac{d(AC)}{dQ} > 0 \implies$ **$AC$ rises**.

*(Identical proof applies to $AVC = TVC / Q$, giving $\frac{d(AVC)}{dQ} = \frac{1}{Q}(MC - AVC)$ — so **$MC$ crosses $AVC$ at min $AVC$** too!)*

---

### Direct Link Back to Module 3 (Cost–Product Duality!)

When labor ($L$) is the only variable input at fixed wage **$w$** ($TVC = w \cdot L$):

$$AVC = \frac{TVC}{Q} = \frac{w \cdot L}{Q} = \mathbf{\frac{w}{AP_L}}$$

$$MC = \frac{d(TVC)}{dQ} = w \cdot \frac{dL}{dQ} = \mathbf{\frac{w}{MP_L}}$$

- **Mirror symmetry:** $AVC$ reaches its **minimum** right where **$AP_L$ peaks**; $MC$ reaches its **minimum** right where **$MP_L$ peaks**!

#### Worked Example 2: Computing $MC$ and $AVC$ from Productivities

If daily wage **$w = \text{₹}400$**, **$MP_L = 20$ units**, and **$AP_L = 16$ units**:

- $MC = \dfrac{400}{20} = \mathbf{\text{₹}20\text{ per unit}}$.
- $AVC = \dfrac{400}{16} = \mathbf{\text{₹}25\text{ per unit}}$.

*(Because $MP_L > AP_L$, $MC < AVC$ — so $AVC$ is currently still **falling**!)*

---

## Long-Run Cost Curves: $LAC$ as the Envelope Curve

In the **long run**, **all inputs (including plant size $K$) are variable** — so there are **no fixed costs** ($LTC(0) = 0$).

- **Long-Run Average Cost ($LAC$):** Shows the **lowest possible unit cost** of producing each output level $Q$ when the firm is free to choose its **optimal plant size** (lowest point along its expansion path!).

- **Envelope Curve Property:** Every point on $LAC$ is **tangent** to one Short-Run Average Cost ($SAC$) curve — $LAC$ wraps *underneath* the entire family of $SAC$ curves!

### Crucial Tangency Geometry (Heavily Tested!)

| Region of U-Shaped $LAC$ | Returns / Scale | Where $SAC$ Touches $LAC$ |
|---|---|---|
| **Falling left branch** | Economies of scale | **LEFT of $SAC$'s minimum** (underutilized slightly larger plant beats maxed-out small plant!) |
| **Bottom (MES)** | Constant / optimal scale | **AT $SAC$'s exact minimum** (both slopes $= 0$!) |
| **Rising right branch** | Diseconomies of scale | **RIGHT of $SAC$'s minimum** (slightly overloaded plant) |

#### Verified Envelope Plot ($LAC = 10 + 0.5(Q-6)^2$ with 3 Plants Tangent at $Q = 3, 6, 9$)

```plot
x: 1, 11
y: 8, 30
y = 10 + 0.5*(x - 6)^2
y = 10 + 0.5*(x - 6)^2 + (x - 3)^2
y = 10 + 0.5*(x - 6)^2 + (x - 6)^2
y = 10 + 0.5*(x - 6)^2 + (x - 9)^2
```

- **$SAC_1$ (left parabola):** Min is at $Q = 4$ (cost 13), yet touches $LAC$ **left of its min** at **$Q = 3$** (cost 14.5)!
- **$SAC_2$ (center parabola):** Touches $LAC$ **at its exact minimum** $(Q = 6, \text{cost } 10)$ = **Optimal Plant / MES**!
- **$SAC_3$ (right parabola):** Min is at $Q = 8$ (cost 13), yet touches $LAC$ **right of its min** at **$Q = 9$** (cost 14.5)!

- **Long-Run Marginal Cost ($LMC$):** $\dfrac{dLTC}{dQ}$ — crosses **$LAC$ at $LAC$'s minimum (MES)**, and equals **$SMC$** right at each tangency output $Q_0$ (since $LTC(Q_0) = STC(Q_0)$ and slopes match!).

---

## Common Mistakes and Misconceptions

- **Thinking $MC$ changes when $TFC$ (rent) changes:** False! $\frac{d(TFC)}{dQ} = 0$, so **$TFC$ shifts $TC$ and $AC$, NEVER $TVC, AVC$, or $MC$!**

- **Drawing $LAC$ through the *minimums* of every $SAC$:** *Classic exam blunder!* Only at the **single MES plant** does $LAC$ hit a $SAC$'s minimum; everywhere else, tangency lies **left** (falling side) or **right** (rising side)!

- **Saying $AC$ stops falling when $AVC$ turns up:** False! Check our table at $Q = 6 \to 7$: $AVC$ **rises** ($24 \to 25$), yet $AC$ **still falls** ($40.33 \to 39.00$) because $AFC$ falls faster ($16.33 \to 14.00$)!

- **Confusing *zero economic profit* with *losing money*:** Zero economic profit means earning **100% normal profit** (matching your best alternative!).

---

## Exam Notes

### Memorisation Checklist

- [ ] Economic Cost = Explicit + Implicit (incl. normal profit); ignore **sunk costs**.
- [ ] $TC = TFC + TVC$; $AC = AFC + AVC$; $MC = dTC/dQ = dTVC/dQ$ (independent of $TFC$).
- [ ] **Order of minimums:** $\min MC$ (left) $<$ $\min AVC$ $<$ $\min AC$ (right).
- [ ] Product–cost duality: **$AVC = w / AP_L$** and **$MC = w / MP_L$**.
- [ ] $LAC$ is the **envelope curve**: tangent LEFT of $SAC$ min (falling), AT min (MES), RIGHT of min (rising).

### Likely Exam Questions & Crisp Answers

- **Q: Prove that $MC$ cuts $AC$ at the minimum point of $AC$. (3 marks)**
  **A:** $\frac{d(AC)}{dQ} = \frac{d(TC/Q)}{dQ} = \frac{Q\cdot MC - TC}{Q^2} = \frac{MC - AC}{Q}$. Setting $\frac{d(AC)}{dQ} = 0$ gives $MC = AC$. For $MC < AC$, $AC$ falls; for $MC > AC$, $AC$ rises.

- **Q: Why does minimum $AC$ occur at a larger output than minimum $AVC$? (2 marks)**
  **A:** Because $AC = AVC + AFC$. Right after $AVC$ hits its minimum and begins rising slowly, **$AFC$ is still falling faster**, pulling $AC$ downward until the rise in $AVC$ outweighs the fall in $AFC$.

- **Q: Does an increase in annual factory rent raise Marginal Cost? (2 marks)**
  **A:** **No.** Rent is a **fixed cost ($TFC$)**. Since $MC = d(TFC + TVC)/dQ = dTVC/dQ$, changing $TFC$ shifts $AC$ and $TC$ upward, leaving $MC$ and $AVC$ completely unchanged.
