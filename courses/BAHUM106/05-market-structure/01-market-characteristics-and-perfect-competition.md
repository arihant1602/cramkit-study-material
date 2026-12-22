---
title: "Market Characteristics and Perfect Competition"
summary: "How markets are classified, and short-run and long-run equilibrium of the firm and industry under perfect competition, with shutdown rule, supply curves and worked numericals."
---

# Market Characteristics and Perfect Competition

## Plain-Language Intuition

A **market** is any arrangement through which buyers and sellers of a good interact. It need not be a physical place.

How a firm behaves depends on how much competition it faces. A wheat farmer has to accept the going price. A railway operator with no rival can choose one. Market structure is the description of that difference.

---

## Characteristics That Classify a Market

- **Number and size of sellers** (and of buyers).

- **Nature of the product:** identical (homogeneous) or differentiated.

- **Entry and exit:** free, restricted or blocked.

- **Information:** whether buyers and sellers know prices and quality.

- **Control over price:** none, some or large.

- **Non-price competition:** advertising, branding, service.

### Master Overview Table

| Feature | Perfect Competition | Monopolistic Competition | Oligopoly | Monopoly |
|---|---|---|---|---|
| **Number of firms** | Very many | Many | Few | One |
| **Product** | Homogeneous | Differentiated | Homogeneous or differentiated | Unique, no close substitute |
| **Entry barriers** | None | None or very low | High | Blocked |
| **Control over price** | None (price taker) | Some | Considerable, but interdependent | Large (price maker) |
| **Firm's demand curve** | Horizontal | Downward, highly elastic | Depends on rivals' reactions | The market demand curve |
| **Long-run economic profit** | Zero | Zero | Can be positive | Can be positive |
| **Example** | Wheat, foreign exchange | Restaurants, salons | Telecom, airlines | Local water supply |

A **duopoly** is an oligopoly with exactly two firms. Real markets only approximate these models.

---

## Perfect Competition

### Assumptions

- **Many buyers and sellers**, each too small to affect the market price.

- **Homogeneous product:** buyers do not care whose unit they get.

- **Free entry and exit** in the long run.

- **Perfect information** about price and quality.

- **Perfect mobility** of factors of production.

- **No transport costs, taxes or collusion** distorting the single price.

- **Objective:** every firm maximises profit.

### Why the Firm is a Price Taker

The **industry** (all firms together) faces a downward-sloping demand curve. Market demand and supply fix the price $P$.

A single firm can sell any amount at that price. If it charges more, buyers go elsewhere. It has no reason to charge less. So its demand curve is horizontal:

$$P = AR = MR, \qquad \lvert E_d \rvert = \infty$$

```mermaid
flowchart LR
    A["Market demand and supply"] --> B["Market price P"]
    B --> C["Each firm takes P as given"]
    C --> D["Firm picks only output q"]
```

---

## Equilibrium Conditions of the Firm

Profit is $\pi(q) = TR(q) - TC(q)$. A firm is in equilibrium when it has no reason to change output.

**First-order condition:**

$$\frac{d\pi}{dq} = MR - MC = 0 \implies P = MR = MC$$

**Second-order condition:**

$$\frac{d^2\pi}{dq^2} = -\frac{dMC}{dq} < 0 \implies MC' > 0$$

- So $MC$ must be **rising** where it cuts the price line.

- If $P > MC$, one more unit adds to profit. If $P < MC$, the last unit lost money.

- A crossing on the falling part of $MC$ gives a profit **minimum**, not a maximum.

Profit per unit is $P - AC$, so

$$\pi = (P - AC)\times q$$

---

## Short-Run Equilibrium: All the Cases

At least one input is fixed, and the number of firms is fixed. We reuse the cost function from Module 4:

$$TC = 98 + 60q - 12q^2 + q^3, \qquad MC = 60 - 24q + 3q^2$$

$$AVC = 60 - 12q + q^2, \qquad AC = \frac{98}{q} + AVC$$

Minimum $AVC = 24$ at $q = 6$. Minimum $AC = 39$ at $q = 7$.

```plot
x: 2, 10
y: 0, 80
y = 60 - 24*x + 3*x^2
y = 98/x + 60 - 12*x + x^2
y = 60 - 12*x + x^2
y = 39
```

- The steepest curve is $MC$. It crosses $AVC$ at $(6, 24)$ and $AC$ at $(7, 39)$.

- The flat line is the break-even price $P = 39$.

- A price line above 39 gives profit. A price between 24 and 39 gives a loss with production. A price below 24 means shutdown.

### Case 1: Supernormal Profit ($P > AC$), at $P = 60$

$$60 = 60 - 24q + 3q^2 \implies 3q(q - 8) = 0 \implies q^* = 8$$

(The root $q = 0$ lies on the falling part of $MC$.)

- $TR = 60 \times 8 = 480$ and $TC = 322$.

- $\pi = 480 - 322 = \mathbf{158}$.

### Case 2: Normal Profit ($P = \min AC$), at $P = 39$

$MC = 39$ at $q^* = 7$, where $AC$ is also 39.

- $TR = 273$, $TC = 273$, $\pi = \mathbf{0}$.

- Zero economic profit still pays the owner the normal return, because that is inside cost.

### Case 3a: Loss but Keep Producing ($\min AVC < P < \min AC$), at $P = 30.75$

$MC = 30.75$ on the rising part at $q^* = 6.5$.

- $TR = 199.875$ and $TC = 255.625$.

- $\pi = \mathbf{-55.75}$.

- Shutting down would lose the whole fixed cost, 98. Producing loses only 55.75, so **produce**.

### Case 3b: Shut Down ($P < \min AVC$), at $P = 15$

$MC = 15$ on the rising part at $q = 5$.

- $TR = 75$, $TC = 223$, so producing loses 148.

- Shutting down loses only $TFC = 98$, so set $q = 0$.

### The Shutdown Rule, Derived

Produce only if the loss from producing is no bigger than $TFC$:

$$TR - TVC - TFC \ge -TFC \iff TR \ge TVC \iff P \ge AVC$$

- **Shutdown point:** $P = \min AVC$ (here 24).

- **Break-even point:** $P = \min AC$ (here 39).

### Summary

| Price range | Output | Profit | Decision |
|---|---|---|---|
| $P > \min AC$ | $P = MC$ | Positive | Produce |
| $P = \min AC$ | $P = MC$ | Zero | Produce (break-even) |
| $\min AVC < P < \min AC$ | $P = MC$ | Loss smaller than $TFC$ | Produce |
| $P = \min AVC$ | 0 or the output at min $AVC$ | Loss equals $TFC$ | Indifferent |
| $P < \min AVC$ | 0 | Loss equals $TFC$ | Shut down |

---

## Short-Run Supply Curve

**Firm:** the supply curve is the **rising part of $MC$ above minimum $AVC$**. Below that price, supply is zero.

For our cost function, solve $P = 60 - 24q + 3q^2$ and take the larger root:

$$q_s(P) = \begin{cases} 4 + \sqrt{\dfrac{P - 12}{3}} & P \ge 24 \\ 0 & P < 24 \end{cases}$$

Check: $q_s(24) = 6$, $q_s(39) = 7$, $q_s(60) = 8$.

**Industry:** add the firms' quantities at each price (horizontal summation). This assumes input prices do not change as the industry expands.

---

## Long-Run Equilibrium of Firm and Industry

All inputs are variable and firms can enter or leave.

- **Profit** attracts entry. Supply rises and price falls.

- **Loss** causes exit. Supply falls and price rises.

- Movement stops when economic profit is **zero**.

The long-run equilibrium condition is

$$P = MR = LMC = \min LAC = SMC = \min SAC$$

- $P = LMC$: the firm is maximising profit.

- $P = LAC$: no reason to enter or exit.

- Both together force output to the minimum of $LAC$.

- The plant used is the optimal one, so $SAC$ is tangent to $LAC$ at that point.

**Efficiency:** $P = MC$ (allocative efficiency) and production at minimum average cost (productive efficiency).

---

## Long-Run Industry Supply Curve

It depends on what happens to input prices when the industry grows.

| Industry type | Input prices as industry expands | $\min LAC$ | Long-run supply curve |
|---|---|---|---|
| **Constant cost** | Unchanged | Unchanged | Horizontal |
| **Increasing cost** | Rise | Shifts up | Upward sloping |
| **Decreasing cost** | Fall (external economies) | Shifts down | Downward sloping |

---

## Worked Numerical 1: Short-Run Industry Equilibrium

There are 100 identical firms, each with $TC = 36 + 2q + q^2$. Market demand is $Q_d = 1600 - 50P$.

**Firm supply:** $MC = 2 + 2q$, so $q = (P - 2)/2$ for $P \ge 2$ (here $AVC = 2 + q$, minimum 2).

**Industry supply:** $Q_s = 100q = 50P - 100$.

**Equilibrium:** $1600 - 50P = 50P - 100 \implies P^* = 17,\ Q^* = 750$.

**Each firm:** $q^* = 7.5$.

- $TR = 17 \times 7.5 = 127.5$.

- $TC = 36 + 15 + 56.25 = 107.25$.

- $\pi = \mathbf{20.25}$, a supernormal profit, so entry will follow.

**Long run (same costs):** $AC = 36/q + 2 + q$ is minimised at $q = 6$, where $AC = 14$. So $P = 14$, $Q_d = 900$ and $N = 900/6 = \mathbf{150}$ firms.

---

## Worked Numerical 2: Long-Run Firm Count

Each firm has $LTC = q^3 - 12q^2 + 60q$. Market demand is $Q = 3000 - 50P$.

$$LAC = q^2 - 12q + 60, \qquad \frac{dLAC}{dq} = 2q - 12 = 0 \implies q^* = 6$$

- $\min LAC = 24$, so $P^* = 24$. Check: $LMC = 3(36) - 24(6) + 60 = 24$.

- $Q^* = 3000 - 1200 = 1800$.

- $N = 1800 / 6 = \mathbf{300}$ firms.

**Demand rises to $Q = 3600 - 50P$.** Assume the minimum-cost output stays at 6 per firm.

| Industry type | New $\min LAC$ | $P$ | $Q$ | $N = Q/6$ |
|---|---|---|---|---|
| Constant cost | 24 | 24 | 2400 | 400 |
| Increasing cost (assumed) | 27 | 27 | 2250 | 375 |
| Decreasing cost (assumed) | 21 | 21 | 2550 | 425 |

---

## Common Mistakes

- **Shutting down whenever there is a loss.** In the short run, compare $P$ with $AVC$, not with $AC$.

- **Forgetting the second-order condition.** When $P = MC$ has two roots, take the one on rising $MC$.

- **Calling all of $MC$ the supply curve.** Only the part above minimum $AVC$ counts.

- **Drawing the industry demand curve as horizontal.** Only the individual firm's demand is horizontal.

- **Reading zero economic profit as no earnings.** Normal profit is still earned.

---

## Exam Notes

### Memorisation Checklist

- [ ] Four structures and their six features.
- [ ] Perfect competition: $P = AR = MR$.
- [ ] Equilibrium: $MR = MC$ and $MC$ rising.
- [ ] Shutdown at $\min AVC$, break-even at $\min AC$.
- [ ] Short-run supply: $MC$ above $\min AVC$.
- [ ] Long run: $P = LMC = \min LAC = SMC = \min SAC$.
- [ ] Constant, increasing and decreasing cost industries.

### Likely Exam Questions and Short Answers

- **Q: Why is the firm's demand curve horizontal?**
  **A:** It is one of very many sellers of an identical product with informed buyers, so it can sell any quantity at the market price and nothing above it.

- **Q: When should a loss-making firm continue in the short run?**
  **A:** When $P \ge AVC$, since revenue covers variable cost and part of fixed cost.

- **Q: Why is long-run economic profit zero?**
  **A:** Free entry removes profit by lowering price, and free exit removes losses by raising price.

- **Q: A firm has $MC = 4q$ and faces $P = 40$. Find output.**
  **A:** $40 = 4q$, so $q = 10$. $MC$ is rising, so this is a maximum (provided $P \ge AVC$).
