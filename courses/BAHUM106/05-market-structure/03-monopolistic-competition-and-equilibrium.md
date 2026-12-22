---
title: "Monopolistic Competition and Equilibrium"
summary: "Product differentiation, short-run and long-run (tangency) equilibrium, selling costs, excess capacity, and comparison with perfect competition and monopoly."
---

# Monopolistic Competition and Equilibrium

## Plain-Language Intuition

Think of restaurants near a campus. There are many of them, but no two are quite alike. Each has some loyal customers, so it can raise its price a little without losing everyone. New ones can open whenever the business looks profitable.

So each firm has a small **monopoly** over its own brand, inside a **competitive** market. The model is associated with Edward Chamberlin (and, separately, Joan Robinson's work on imperfect competition).

---

## Characteristics

- **Many firms**, each with a small market share.

- **Differentiated products:** close but not perfect substitutes. Differences may be real (quality, location) or perceived (brand, packaging).

- **Free entry and exit** in the long run.

- **Independent decisions:** one firm's price has little effect on any single rival.

- **Selling costs:** advertising and promotion.

- **Downward-sloping, highly elastic demand** for each firm.

Chamberlin called the set of firms making close substitutes a **product group**, in place of an industry.

---

## Equilibrium Conditions

$$MR = MC, \qquad MC \text{ cutting } MR \text{ from below}$$

The price is then read from the firm's own demand ($AR$) curve.

---

## Short-Run Equilibrium

The number of firms is fixed. Take $P = 60 - 2q$ and $TC = F + 12q + q^2$.

$$MR = 60 - 4q, \quad MC = 12 + 2q \implies q^* = 8,\ P^* = 44$$

Revenue is $352$ and variable cost is $96 + 64 = 160$.

| Fixed cost $F$ | $AC$ at $q = 8$ | Profit | Case |
|---|---|---|---|
| 100 | 32.5 | 92 | Supernormal profit |
| 192 | 44 | 0 | Normal profit |
| 250 | 51.25 | $-58$ | Loss, but produce since $P = 44 > AVC = 20$ |

---

## Long-Run Equilibrium: The Tangency Solution

- **Profit** draws in new brands. Each existing firm's demand curve shifts left and becomes more elastic.

- **Losses** push firms out, and the survivors' demand shifts right.

- It stops when the demand curve is **tangent** to $LAC$.

The long-run conditions are

$$MR = LMC \quad \text{and} \quad P = AR = LAC$$

At the tangency, the slopes of $AR$ and $LAC$ are equal. Demand slopes downward, so $LAC$ must also be **falling**. The tangency is therefore to the **left of minimum $LAC$**.

### Worked Numerical: Tangency

Let $LTC = q^3 - 12q^2 + 60q$, so $LAC = q^2 - 12q + 60$ and $LMC = 3q^2 - 24q + 60$. After entry, the firm's demand is $P = 44 - 4q$.

```plot
x: 1, 9
y: 0, 50
y = 44 - 4*x
y = x^2 - 12*x + 60
y = 44 - 8*x
y = 3*x^2 - 24*x + 60
```

The curves, in the order listed in the caption, are $AR$, $LAC$, $MR$ and $LMC$.

**Check the tangency at $q = 4$:**

| Test | Demand side | Cost side |
|---|---|---|
| Level | $AR = 44 - 16 = 28$ | $LAC = 16 - 48 + 60 = 28$ |
| Slope | $-4$ | $2(4) - 12 = -4$ |
| Marginal | $MR = 44 - 32 = 12$ | $LMC = 48 - 96 + 60 = 12$ |

Also $LAC - AR = (q - 4)^2 \ge 0$, so demand only touches $LAC$. Every other output makes a loss.

- $q^* = 4$, $P^* = 28$, economic profit $= 0$.

- Lerner index $= (28 - 12)/28 = 0.571$.

- Elasticity $= \tfrac14 \times 28/4 = 1.75$, and $1/1.75 = 0.571$.

---

## Excess Capacity Theorem

**Statement:** in long-run equilibrium, a monopolistically competitive firm produces less than the output that minimises $LAC$.

$$\text{Excess capacity} = q_c - q^*$$

In the numerical, $dLAC/dq = 2q - 12 = 0$ gives $q_c = 6$ with $\min LAC = 24$.

| Measure | Actual | Cost-minimising |
|---|---|---|
| Output | 4 | 6 |
| Average cost | 28 | 24 |
| Price | 28 | 24 under perfect competition |

- Excess capacity is 2 units, one third of $q_c$.

- Price exceeds marginal cost by $28 - 12 = 16$.

### Inefficiency or the Price of Variety?

**Case for inefficiency:**

- $P > MC$, so there is a deadweight loss.

- Plants are under-used; fewer, larger firms would cost less per unit.

- Some advertising may only shift customers between brands.

**Case in favour:**

- Consumers value choice.

- Excess capacity is the cost of having many brands, locations and styles.

- Brands can signal quality and encourage innovation.

There is no general verdict on whether a market has too many or too few firms.

---

## Selling Costs and Advertising

- **Production cost** makes and delivers the good to meet existing demand.

- **Selling cost** tries to shift demand in the firm's favour.

Selling costs aim to move $AR$ to the right and make it less elastic. They also raise $AC$. A firm should expand advertising while the extra contribution exceeds the extra spending.

### Worked Example

Using $F = 100$: spending $A = 50$ on advertising shifts demand from $P = 60 - 2q$ to $P = 72 - 2q$.

- $72 - 4q = 12 + 2q \implies q = 10,\ P = 52$.

- Profit $= 520 - (100 + 120 + 100) - 50 = 150$.

- This beats 92 without advertising, so it is worth doing in the short run.

In the long run, rivals advertise and new firms enter, which again pushes economic profit to zero.

---

## Three Structures Side by Side

| Feature | Perfect Competition | Monopolistic Competition | Monopoly |
|---|---|---|---|
| Firms | Very many | Many | One |
| Product | Identical | Differentiated | No close substitute |
| Entry | Free | Free | Blocked |
| Demand | Horizontal | Highly elastic, downward | Market demand, downward |
| Equilibrium | $P = MR = MC$ | $MR = MC < P$ | $MR = MC < P$ |
| Short-run profit | Any sign | Any sign | Any sign |
| Long-run profit | Zero | Zero | Can be positive |
| Long-run output | At $\min LAC$ | Left of $\min LAC$ | Need not be at $\min LAC$ |
| Markup | None | Small to moderate | Potentially large |
| Selling costs | None | Important | Limited, mainly informative |
| Supply curve | Yes | No | No |
| Deadweight loss | None | Present | Present, usually larger |

---

## Second Numerical: Finding the Long-Run Demand Curve

**Question:** $LAC = q^2 - 12q + 60$, and long-run equilibrium output is $q = 5$. Find the linear demand curve $P = a - bq$ tangent there.

**Solution:**

- Level: $LAC(5) = 25 - 60 + 60 = 25$.

- Slope: $2(5) - 12 = -2$, so $b = 2$.

- Intercept: $25 = a - 2(5) \implies a = 35$.

- So $P = 35 - 2q$. Check: $MR = 35 - 4q = 15$ and $LMC = 75 - 120 + 60 = 15$.

- Excess capacity is $6 - 5 = 1$ unit.

A flatter (more elastic) demand curve gives a tangency closer to $\min LAC$, and so less excess capacity.

---

## Common Mistakes

- **Drawing the tangency at minimum $LAC$.** A downward-sloping line cannot be tangent at a point of zero slope.

- **Forgetting $MR = MC$ at the tangency.** Both conditions hold at the same output.

- **Saying zero profit means efficiency.** $P > MC$ and cost is above the minimum.

- **Using the monopoly long-run result.** Here free entry removes profit.

- **Treating selling cost as production cost.** It is meant to change demand.

---

## Exam Notes

### Memorisation Checklist

- [ ] Features: many firms, differentiation, free entry, selling costs.
- [ ] Short run: $MR = MC$, any profit sign.
- [ ] Long run: $MR = LMC$ and $AR$ tangent to $LAC$.
- [ ] Tangency is on the falling part of $LAC$.
- [ ] Excess capacity $= q_c - q^*$.
- [ ] Three-way comparison table.

### Likely Exam Questions and Short Answers

- **Q: Why is long-run profit zero?**
  **A:** Entry shifts each firm's demand left until it only touches $LAC$.

- **Q: What is excess capacity?**
  **A:** The gap between the cost-minimising output and the output actually produced in long-run equilibrium.

- **Q: How does it differ from monopoly?**
  **A:** There are close substitutes and free entry, so demand is more elastic and long-run profit disappears.

- **Q: What is the purpose of selling costs?**
  **A:** To increase demand for the firm's brand and make buyers less willing to switch.
