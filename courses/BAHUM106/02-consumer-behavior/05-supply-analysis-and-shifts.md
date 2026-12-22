---
title: "Supply Analysis and Shifts in Supply"
summary: "Supply versus stock, supply function and determinants, Law of Supply and exceptions, horizontal market summation, and extension/contraction versus increase/decrease in supply."
---

# Supply Analysis and Shifts in Supply

## Plain-Language Intuition

Farmers growing potatoes might store **100 tonnes** in a warehouse, yet release only **20 tonnes** to the market this week because prices are low.

That single gap captures the difference between **stock** (everything sitting available) and **supply** (what sellers actually *offer for sale* at a given price and time).

---

## Supply vs. Stock

### Formal Definition

- **Supply** is the quantity of a commodity that producers are **willing and able to offer for sale** in a given market, at a **given price**, during a **given period of time**.

- **Stock** is the **total quantity** currently held by producers or in warehouses ready for potential sale (a *stock* variable at an instant in time, not tied to price).

| Feature | Stock | Supply |
|---|---|---|
| **Meaning** | Total available quantity held | Quantity offered for sale at a price |
| **Role of Price** | Independent of price | Strictly tied to price |
| **Time Dimension** | Measured at a *point* in time | **Flow** over a *period* of time |
| **Relative Size** | Stock $\ge$ Supply (perishables: equal) | Usually a *subset* of stock |

*(Note: for highly perishable items like fresh milk or cut flowers, stock and supply are nearly identical because sellers cannot store unsold units long.)*

---

## The Supply Function and Determinants

$$Q_s = f(P_x,\ C,\ T_{\text{tech}},\ P_r,\ G,\ E,\ N_s,\ F_n,\ L)$$

| Symbol | Determinant | Direction of Effect on $Q_s$ | Concrete Example |
|---|---|---|---|
| **$P_x$** | Own price of the good | **Direct** (movement along curve) | Higher mango price $\implies$ more offered |
| **$C$** | Cost of inputs / production | **Inverse** | Diesel / wage spike $\implies$ supply shifts left |
| **$T_{\text{tech}}$** | Technology & inventions | **Direct** | Automation cuts unit cost $\implies$ right shift |
| **$P_r$** | Price of related goods (in production) | **Inverse** for production substitutes | Wheat price $\uparrow \implies$ farmers grow less barley |
| **$G$** | Indirect taxes & subsidies | Taxes **$-$**; subsidies **$+$** | GST hike shifts left; solar subsidy shifts right |
| **$E$** | Expected future prices | Expect higher price $\implies$ **sell less now** | Hoard grain today expecting peak price next month |
| **$N_s$** | Number of firms / sellers | **Direct** | New EV startups enter $\implies$ market supply $\uparrow$ |
| **$F_n$** | Natural / weather factors | Favorable **$+$**; adverse **$-$** | Good monsoon $\uparrow$ crops; drought $\downarrow$ crops |
| **$L$** | Transport & logistics | Better infra **$+$** | Faster highways bring more farm produce to market |

*(Also note **joint supply** / production complements: raising beef cattle simultaneously increases supply of leather hides!)*

> [!NOTE]
> Look closely at **expected future prices**: if a seller expects prices to **rise** tomorrow, they hold back stock and supply **less** today (not more!). One classroom slide accidentally omitted the word *"less"* — keep it sharp on exams!

---

## The Law of Supply

### Formal Statement

- *Ceteris paribus* (all other factors remaining constant), **as the price of a commodity rises, its quantity supplied increases (extends); as its price falls, its quantity supplied decreases (contracts)**.

- Expressed mathematically:

$$\frac{\partial Q_s}{\partial P_x} > 0 \qquad \text{(direct / positive relationship)}$$

### Why Does the Supply Curve Slope Upward?

- **Profit motive:** Higher market prices widen the gap between price and unit cost, making production more profitable.

- **Rising marginal cost:** Expanding output rapidly forces firms to pay overtime or use less efficient machines/land (diminishing returns) — so they need a **higher price** to justify extra units.

- **Entry of new producers:** Higher prices attract less efficient, higher-cost firms into the industry, increasing total quantity supplied.

### Assumptions (*Ceteris Paribus*)

- Input prices (wages, raw materials, energy) stay constant.
- Production **technology** stays unchanged.
- **Taxes and subsidies** remain unchanged.
- **Prices of related goods** and **number of firms** remain fixed.
- **Weather** and **seller price expectations** stay unchanged.

---

### Exceptions to the Law of Supply

Situations where quantity supplied fails to expand as price rises (vertical or backward-bending curves):

- **Rare / Fixed-Supply Goods:** Original paintings (e.g., *Mona Lisa*), antiques, or historic land — no price jump can produce a second copy (vertical supply curve!).

- **Perishable Goods:** Fresh fish, milk, or tomatoes must be sold quickly before spoiling, even if prices drop sharply.

- **Distress Sales (Urgent Cash Need):** Cash-strapped farmers or firms needing to repay urgent debts may sell **more** even at falling prices just to meet a fixed cash target.

- **Backward-Bending Labor Supply Curve:** At moderate wages, higher pay encourages workers to work *more* hours (**substitution effect** dominates). At very high wages, workers feel rich enough to buy more leisure and work **fewer** hours (**income effect** dominates)!

- **Agricultural Shocks / Long Gestation:** Even if coffee or onion prices triple overnight, farmers cannot harvest new crops until the next growing cycle.

---

## Individual Supply vs. Market Supply (Horizontal Summation)

Market supply at each price equals the **horizontal sum** of individual sellers' quantities (remembering quantities cannot be negative!):

$$Q_S(P) = Q_{s1}(P) + Q_{s2}(P)$$

Suppose **Firm 1** has $Q_{s1} = \max(0,\ 2P - 10)$ (enters at **$P = 5$**) and **Firm 2** has $Q_{s2} = \max(0,\ 3P - 30)$ (enters at **$P = 10$**):

| Price (₹) | Firm 1 ($2P - 10$) | Firm 2 ($3P - 30$) | Market Supply ($Q_{s1} + Q_{s2}$) |
|---|---|---|---|
| 5 | 0 | 0 | **0** |
| 10 | 10 | 0 | **10** *(kink — Firm 2 enters!)* |
| 15 | 20 | 15 | **35** |
| 20 | 30 | 30 | **60** |
| 25 | 40 | 45 | **85** |
| 30 | 50 | 60 | **110** |

- **For $5 \le P \le 10$:** Only Firm 1 supplies → **$Q_S = 2P - 10$**.
- **For $P \ge 10$:** Both supply → **$Q_S = (2P - 10) + (3P - 30) = 5P - 40$**.

*(Double-check at $P = 20$: $5(20) - 40 = 60$. Matches table!)*

---

## Movement Along vs. Shift in the Supply Curve

```plot
x: 0, 60
y: 0, 45
y = 0.5*x
y = 10 + 0.5*x
y = 20 + 0.5*x
```

*(Axes: vertical = Price $P$, horizontal = Quantity $Q$. Middle line: **original supply** $P = 10 + 0.5Q$. Lower-right line: **increase / rightward shift** $P = 0.5Q$. Upper-left line: **decrease / leftward shift** $P = 20 + 0.5Q$. Check at $P = 20$: decrease $Q=0$, original $Q=20$, increase $Q=40$!)*

| Feature | Movement Along the Curve | Shift of the Supply Curve |
|---|---|---|
| **Exact Terms** | **Extension / Expansion** (up-right) & **Contraction** (down-left) | **Increase** (rightward/downward) & **Decrease** (leftward/upward) |
| **Triggering Cause** | Change in the good's **own price ($P_x$)** ONLY | Change in **any non-price factor** ($C, T_{\text{tech}}, G, E, N_s, F_n$) |
| **What Changes?** | **Quantity supplied** ($Q_s$) changes | Entire **supply** schedule shifts |
| **Curve Position** | Stays on the **same curve** | Jumps to a **new curve** |

### Quick Classification Scenarios

- **Potato price jumps ₹20 → ₹35/kg:** **Extension** (up-right movement along *same* supply curve).
- **Fertilizer cost surges 40%:** **Decrease** in crop supply (leftward/upward shift).
- **New robotic assembly line cuts factory cost:** **Increase** in supply (rightward/downward shift).
- **Government imposes ₹50/unit carbon tax:** **Decrease** in supply (upward shift by ₹50).
- **Bumper monsoon doubles wheat harvest:** **Increase** in wheat supply (rightward shift).

---

## Common Mistakes and Misconceptions

- **Calling a *leftward* supply shift a "shift down":** Watch carefully! A **decrease** in supply moves **left AND up** (sellers demand a *higher* price for the same quantity). An **increase** in supply moves **right AND down** (willing to sell the same quantity at a *lower* price!).

- **Confusing *change in supply* with *change in quantity supplied*:** Reserve *quantity supplied* for own-price movements and *supply* for non-price shifts.

- **Treating stock and supply as identical:** Stock sits in warehouses; supply is only the portion actively offered at a stated price.

- **Forgetting the sign on input costs and taxes:** Higher input prices or taxes **decrease** supply (shift left), *not* right!

---

## Exam Notes

### Memorisation Checklist

- [ ] **Stock** = total held (point in time); **Supply** = offered for sale at a price (flow over time).
- [ ] **Law of Supply:** direct relation between $P_x$ and $Q_s$, *ceteris paribus* ($\partial Q_s/\partial P_x > 0$).
- [ ] **3 reasons for upward slope:** profit motive, rising marginal cost, entry of higher-cost firms.
- [ ] **Exceptions:** rare/unique goods, perishables, distress sales, backward-bending labor supply, agricultural lags.
- [ ] **Leftward/upward shift** = decrease (higher cost / tax); **rightward/downward shift** = increase (tech / subsidy / bumper crop).

### Likely Exam Questions & Crisp Answers

- **Q: Differentiate between stock and supply with an example. (2 marks)**
  **A:** *Stock* is the total quantity of a good available with sellers at a point in time, independent of price (e.g., 100 tonnes of wheat in a silo). *Supply* is the portion offered for sale at a specific price over a period (e.g., 25 tonnes offered this week at ₹2,500/quintal).

- **Q: Why does a rise in the price of wheat cause a decrease in the supply of barley? (2 marks)**
  **A:** Wheat and barley are **substitutes in production** competing for the same farmland. Higher wheat prices make wheat more profitable, so farmers divert acreage from barley to wheat, shifting barley's supply curve **left**.

- **Q: How does an excise tax differ from a rise in the good's own price on the supply curve? (2 marks)**
  **A:** A rise in the good's *own price* causes an **extension** (movement upward along the *same* supply curve). An *excise tax* raises sellers' effective cost, causing a **decrease in supply** (leftward/upward *shift* of the entire curve).

- **Q: What happens to market supply if sellers expect the price of onions to double next month? (2 marks)**
  **A:** Sellers hold back existing stock to profit from higher future prices, so **current supply decreases** (shifts left) today.
