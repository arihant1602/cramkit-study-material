---
title: "Monopoly and Equilibrium"
summary: "Sources of monopoly power, profit-maximising equilibrium, the Lerner index, deadweight loss, price discrimination and regulation, with verified numericals."
---

# Monopoly and Equilibrium

## Plain-Language Intuition

A **monopoly** is a market with a single seller of a product that has no close substitute. The firm and the industry are the same thing.

The monopolist chooses a point on the demand curve. It can pick a high price and sell little, or a low price and sell more. It cannot pick both a high price and a large quantity.

---

## Characteristics

- One seller and many buyers.

- No close substitutes.

- Entry is blocked.

- The firm is a **price maker**.

- The demand curve slopes downward, so $MR < AR = P$.

## Sources of Monopoly Power (Barriers to Entry)

| Barrier | Meaning | Example |
|---|---|---|
| **Control of a key resource** | One firm owns an essential input | A single source of a mineral |
| **Legal grant** | Patent, copyright, licence or franchise | A patented drug |
| **Government monopoly** | The state reserves the activity | Atomic power generation |
| **Natural monopoly** | One firm serves the market more cheaply than two, because $AC$ keeps falling | Water pipelines |
| **Network effects** | Value rises with the number of users | A dominant messaging platform |
| **Strategic barriers** | Limit pricing, exclusive contracts | Long supply tie-ups |

---

## Equilibrium of the Monopoly Firm

$$\pi(Q) = TR(Q) - TC(Q)$$

- **First-order condition:** $MR = MC$.

- **Second-order condition:** $\dfrac{dMR}{dQ} < \dfrac{dMC}{dQ}$, so $MC$ cuts $MR$ from below.

**Steps to solve:**

1. Write demand as $P = f(Q)$ and find $TR = PQ$.
2. Differentiate to get $MR$.
3. Set $MR = MC$ and solve for $Q^*$.
4. Put $Q^*$ into the **demand curve** (not $MR$) to get $P^*$.
5. Compute $\pi = (P^* - AC)\,Q^*$.
6. Check that $P^* \ge AVC$.

---

## The Lerner Index and Markup Pricing

From Module 4, $MR = P\left(1 - \dfrac{1}{\lvert E_d \rvert}\right)$. Set it equal to $MC$:

$$P\left(1 - \frac{1}{\lvert E_d \rvert}\right) = MC \implies P - MC = \frac{P}{\lvert E_d \rvert}$$

$$L = \frac{P - MC}{P} = \frac{1}{\lvert E_d \rvert}$$

Equivalently, the **markup rule** is

$$P = \frac{MC}{1 - 1/\lvert E_d \rvert}$$

- $L = 0$ under perfect competition.

- $L$ closer to 1 means more market power.

- Since $MC > 0$ requires $MR > 0$, a monopolist always operates where $\lvert E_d \rvert > 1$.

- Less elastic demand gives a larger markup.

---

## Why a Monopolist Has No Supply Curve

A supply curve gives one quantity for each price, whatever the demand curve. A monopolist's choice depends on the **shape of demand**, not on price alone. Take $MC = 20$.

| Demand | $MR$ | $Q^*$ | $P^*$ |
|---|---|---|---|
| $P = 100 - 2Q$ | $100 - 4Q$ | 20 | 60 |
| $P = 60 - Q$ | $60 - 2Q$ | 20 | 40 |
| $P = 100 - 4Q$ | $100 - 8Q$ | 10 | 60 |

- Rows 1 and 2: the same quantity goes with two prices.

- Rows 1 and 3: the same price goes with two quantities.

So there is no unique price and quantity relationship.

---

## Short-Run Equilibrium: Profit, Normal Profit and Loss

Take $P = 100 - 2Q$ and $TC = TFC + 20Q$. Then $MR = 100 - 4Q = 20$ gives $Q^* = 20$ and $P^* = 60$ in every case, because fixed cost does not affect $MC$.

Operating surplus is $TR - TVC = 1200 - 400 = 800$.

| $TFC$ | $AC$ at $Q = 20$ | $\pi$ | Result |
|---|---|---|---|
| 300 | 35 | 500 | Supernormal profit |
| 800 | 60 | 0 | Normal profit |
| 900 | 65 | $-100$ | Loss, but produce since $P = 60 > AVC = 20$ |

A monopoly does **not** guarantee profit. If demand is weak or costs are high, it can lose money.

## Long-Run Equilibrium

- Condition: $MR = LMC$.

- Barriers stop entry, so **supernormal profit can persist**.

- A firm making a long-run loss will exit.

- The monopolist need not produce at minimum $LAC$. It can be below, at or above the optimum plant size, depending on the market.

---

## Monopoly Against Perfect Competition: Deadweight Loss

Demand is $P = 100 - 2Q$ and $MC = 4 + 2Q$ (from $TC = 20 + 4Q + Q^2$). For the competitive case, this $MC$ curve is the industry supply curve.

```plot
x: 0, 35
y: 0, 105
y = 100 - 2*x
y = 100 - 4*x
y = 4 + 2*x
```

- **Competition:** demand meets $MC$: $100 - 2Q = 4 + 2Q$, so $Q = 24$ and $P = 52$.

- **Monopoly:** $MR$ meets $MC$: $100 - 4Q = 4 + 2Q$, so $Q = 16$ and $P = 68$.

- At $Q = 16$, $MC = 36$, far below the price of 68.

### Surplus Calculations

| Measure | Perfect competition | Monopoly |
|---|---|---|
| $Q$ | 24 | 16 |
| $P$ | 52 | 68 |
| Consumer surplus | $\tfrac12(100-52)(24) = 576$ | $\tfrac12(100-68)(16) = 256$ |
| Producer surplus | $\tfrac12(52-4)(24) = 576$ | $68(16) - \int_0^{16}(4+2Q)\,dQ = 768$ |
| Total surplus | 1152 | 1024 |
| Deadweight loss | 0 | 128 |

Check the triangle:

$$DWL = \tfrac12 (68 - 36)(24 - 16) = 128$$

- Consumers lose 320. The producer gains 192. The remaining 128 goes to nobody.

- Monopoly is allocatively inefficient because $P > MC$.

---

## Price Discrimination

**Price discrimination** is selling the same good at different prices for reasons not based on cost.

**Conditions required:**

- The seller has market power.

- Buyers can be separated by willingness to pay.

- Resale between them can be prevented.

- For two markets, their elasticities differ.

| Degree | How price varies | Example | Consumer surplus |
|---|---|---|---|
| **First (perfect)** | Each unit at the buyer's maximum | Individually negotiated fees | All captured |
| **Second** | By quantity or block | Electricity slabs, bulk packs | Partly captured |
| **Third** | By identifiable group or market | Student and adult tickets | Partly captured |

### First Degree

With $P = 100 - 2Q$ and $MC = 20$, the firm sells every unit for which willingness to pay is at least 20, so $Q = 40$.

- Profit (before fixed cost) $= \tfrac12(100 - 20)(40) = 1600$.

- Consumer surplus is 0 and deadweight loss is 0. Output is efficient, but all the gain goes to the seller.

### Second Degree

Same demand. Charge 60 for the first 20 units and 40 for the next 10.

- Operating profit $= 20(40) + 10(20) = 1000$, compared with 800 at a single price.

- Consumer surplus $= 2100 - 1600 = 500$, where 2100 is the area under demand up to 30.

### Third Degree: Worked Two-Market Numerical

Market A: $P_A = 100 - 2q_A$. Market B: $P_B = 60 - q_B$. Common $MC = 20$, with no fixed cost.

**Rule:** $MR_A = MR_B = MC$.

- A: $100 - 4q_A = 20 \implies q_A = 20,\ P_A = 60$.

- B: $60 - 2q_B = 20 \implies q_B = 20,\ P_B = 40$.

**Elasticities:**

$$\lvert E_A \rvert = \frac{1}{2}\cdot\frac{60}{20} = 1.5, \qquad \lvert E_B \rvert = 1\cdot\frac{40}{20} = 2$$

So the **higher price goes to the less elastic market** (A).

**Why this holds in general:**

$$P_A\left(1 - \frac{1}{\lvert E_A \rvert}\right) = P_B\left(1 - \frac{1}{\lvert E_B \rvert}\right) \implies \frac{P_A}{P_B} = \frac{1 - 1/\lvert E_B \rvert}{1 - 1/\lvert E_A \rvert}$$

Here the ratio is $(1/2)/(1/3) = 1.5 = 60/40$.

**Profit:** $40(20) + 20(20) = 1200$.

**Compare with one uniform price** (when both markets buy, $Q = 110 - 1.5P$):

$$\pi = (P - 20)(110 - 1.5P) \implies 140 - 3P = 0 \implies P = 46.67$$

- $Q = 40$ and $\pi = 1066.67$.

- Discrimination raises profit by 133.33, with the same total output in this linear case.

- Selling only to A at 60 would earn just 800.

---

## Regulating a Natural Monopoly

Let $P = 100 - 2Q$ and $TC = 600 + 20Q$. $AC = 600/Q + 20$ falls continuously and $MC = 20$.

| Policy | Rule | $Q$ | $P$ | Profit | Deadweight loss |
|---|---|---|---|---|---|
| Unregulated | $MR = MC$ | 20 | 60 | 200 | 400 |
| Marginal cost pricing | $P = MC$ | 40 | 20 | $-600$ | 0 |
| Average cost pricing | $P = AC$ | 30 | 40 | 0 | 100 |

For average cost pricing: $100 - 2Q = 600/Q + 20$ gives $Q^2 - 40Q + 300 = 0$, so $Q = 10$ or $30$. The regulator takes the larger output, 30.

- **$MC$ pricing** is efficient, but the firm loses its fixed cost and needs a subsidy.

- **$AC$ pricing** covers cost without subsidy, with some inefficiency. It also weakens the incentive to cut costs.

---

## Common Mistakes

- **Setting $P = MC$ for a monopolist.** Set $MR = MC$, then read price from demand.

- **Saying a monopolist can charge any price.** Demand limits it.

- **Assuming monopoly always earns profit.** It can break even or lose.

- **Drawing a monopoly supply curve.** There is none.

- **Charging the elastic market more.** The less elastic market pays more.

- **Calling every price difference discrimination.** A difference that reflects cost is not discrimination.

---

## Exam Notes

### Memorisation Checklist

- [ ] Barriers to entry.
- [ ] $MR = MC$, price from demand.
- [ ] $L = (P - MC)/P = 1/\lvert E_d \rvert$.
- [ ] No supply curve, with a reason.
- [ ] Deadweight loss triangle.
- [ ] Three degrees of discrimination and their conditions.
- [ ] $MC$ pricing against $AC$ pricing.

### Likely Exam Questions and Short Answers

- **Q: Why does a monopolist never produce on the inelastic part of demand?**
  **A:** There $MR < 0$, so it cannot equal a positive $MC$. Cutting output would raise revenue and lower cost.

- **Q: $MC = 30$ and $\lvert E_d \rvert = 3$. Find the price.**
  **A:** $P = 30/(1 - 1/3) = 45$.

- **Q: What is deadweight loss?**
  **A:** The total surplus lost because units valued above their marginal cost are not produced.

- **Q: Give the conditions for price discrimination.**
  **A:** Market power, separable buyers with different elasticities, and no resale.
