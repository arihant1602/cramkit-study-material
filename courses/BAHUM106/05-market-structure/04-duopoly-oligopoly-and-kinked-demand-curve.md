---
title: "Duopoly, Oligopoly and the Kinked Demand Curve"
summary: "Interdependence among few firms: Cournot, Bertrand and Stackelberg duopoly, Sweezy's kinked demand curve, price leadership and cartels, with verified numericals."
---

# Duopoly, Oligopoly and the Kinked Demand Curve

## Plain-Language Intuition

When only a few firms sell, each one must ask: **if I change my price or output, what will my rivals do?**

This is **mutual interdependence**. There is no single oligopoly model, because the answer depends on how rivals are assumed to react.

---

## Characteristics of Oligopoly

- **Few sellers** with large market shares.

- **Interdependent decisions.**

- **Barriers to entry:** economies of scale, capital needs, patents, brands.

- **Product** may be homogeneous (cement, steel) or differentiated (cars, phones).

- **Heavy non-price competition.**

- **Sticky prices** are often observed.

- **Tension between collusion and competition:** together firms gain by restricting output, but each gains by cheating.

| Type | Description |
|---|---|
| **Duopoly** | Two sellers |
| **Pure oligopoly** | Few firms, identical product |
| **Differentiated oligopoly** | Few firms, distinct brands |
| **Collusive** | Firms coordinate (cartel, price leadership) |
| **Non-collusive** | Firms decide independently |

---

## Cournot Duopoly (Quantity Competition)

**Assumptions:** two firms sell an identical product, choose **quantities** simultaneously, and each takes the other's output as given.

Demand is $P = 100 - Q$ with $Q = q_1 + q_2$, and each firm has $MC = 10$ with no fixed cost.

### Step 1: Reaction Functions

$$\pi_1 = (100 - q_1 - q_2)q_1 - 10q_1$$

$$\frac{\partial \pi_1}{\partial q_1} = 90 - 2q_1 - q_2 = 0 \implies q_1 = 45 - \frac{q_2}{2}$$

By symmetry, $q_2 = 45 - \dfrac{q_1}{2}$.

```plot
x: 0, 90
y: 0, 90
y = 45 - x/2
y = 90 - 2*x
```

Here $x = q_1$ and $y = q_2$. The flatter line is firm 2's reaction function and the steeper line is firm 1's. They cross at $(30, 30)$.

### Step 2: Solve

$$q_1^* = q_2^* = 30, \quad Q^* = 60, \quad P^* = 40, \quad \pi_1 = \pi_2 = 900$$

This is a Nash equilibrium: neither firm can gain by changing output alone.

### General Result for $n$ Identical Firms

With $P = a - bQ$ and constant $MC = c$:

$$q_i = \frac{a - c}{b(n+1)}, \qquad Q = \frac{n(a - c)}{b(n+1)}$$

As $n$ rises, $Q$ approaches the competitive output.

### Unequal Costs

If $c_1 = 10$ and $c_2 = 25$, the reaction functions are $q_1 = 45 - q_2/2$ and $q_2 = 37.5 - q_1/2$. Then $q_1 = 35$, $q_2 = 20$, $P = 45$, $\pi_1 = 1225$ and $\pi_2 = 400$. The lower-cost firm gets the larger share.

---

## Bertrand Duopoly (Price Competition)

**Assumptions:** identical products, identical constant $MC = 10$, no capacity limits, and both firms choose **prices** simultaneously. The cheaper firm takes the whole market; equal prices split it.

- If both charge 30, either one can cut to 29.9 and nearly double its sales.

- The undercutting continues while $P > MC$.

- Charging below $MC$ loses money.

So the only equilibrium is

$$P_1 = P_2 = MC = 10, \qquad Q = 90, \qquad \pi = 0$$

**Bertrand paradox:** just two firms produce the competitive outcome.

It breaks down with product differentiation, capacity limits, different costs or repeated interaction.

---

## Stackelberg Duopoly (Leader and Follower)

Firm 1 chooses output first. Firm 2 observes it and responds.

**Follower:** $q_2 = 45 - q_1/2$.

**Leader** substitutes this into its own profit:

$$\pi_1 = \left(90 - q_1 - 45 + \frac{q_1}{2}\right)q_1 = \left(45 - \frac{q_1}{2}\right)q_1$$

$$45 - q_1 = 0 \implies q_1 = 45$$

Then $q_2 = 22.5$, $Q = 67.5$ and $P = 32.5$.

- $\pi_1 = 1012.5$ and $\pi_2 = 506.25$.

- The leader earns more than in Cournot (900): a **first-mover advantage**, which depends on the commitment being credible.

---

## Comparing the Outcomes

Demand $P = 100 - Q$ and $MC = 10$.

| Model | $Q$ | $P$ | Industry profit | Consumer surplus | Deadweight loss |
|---|---|---|---|---|---|
| Monopoly or perfect cartel | 45 | 55 | 2025 | 1012.5 | 1012.5 |
| Cournot | 60 | 40 | 1800 | 1800 | 450 |
| Stackelberg | 67.5 | 32.5 | 1518.75 | 2278.125 | 253.125 |
| Bertrand | 90 | 10 | 0 | 4050 | 0 |
| Perfect competition | 90 | 10 | 0 | 4050 | 0 |

---

## Sweezy's Kinked Demand Curve

Paul Sweezy's model explains why oligopoly prices can stay rigid.

**Asymmetric reactions:**

- If a firm **raises** its price, rivals do **not** follow. It loses many customers, so demand is **elastic** above the current price.

- If it **cuts** its price, rivals **match**. It gains few customers, so demand is **less elastic** below.

The demand curve therefore has a **kink** at the current price, and the $MR$ curve has a **vertical gap** below it.

### Worked Numerical

The current point is $Q = 40$, $P = 60$.

| Range | Demand | $MR$ | $MR$ at $Q = 40$ |
|---|---|---|---|
| $Q \le 40$ (price rise) | $P = 80 - 0.5Q$ | $80 - Q$ | 40 |
| $Q > 40$ (price cut) | $P = 100 - Q$ | $100 - 2Q$ | 20 |

So there is an $MR$ gap from **20 to 40**.

Kinked demand curve:

```plot
x: 0, 80
y: 0, 90
y = min(80 - 0.5*x, 100 - x)
```

Marginal revenue with the gap, and $MC = 30$:

```plot
x: 0, 60
y: -10, 90
y = (80 - x)*(1 - sign(x - 40))/2 + (100 - 2*x)*(1 + sign(x - 40))/2
y = 30
```

The near-vertical stroke at $Q = 40$ is the gap. The flat $MC$ line passes through it.

**Elasticities at the kink:**

- Above the price: $\lvert E \rvert = 60/(0.5 \times 40) = 3$.

- Below the price: $\lvert E \rvert = 60/(1 \times 40) = 1.5$.

- Gap $= P\left(\dfrac{1}{\lvert E_{lower} \rvert} - \dfrac{1}{\lvert E_{upper} \rvert}\right) = 60\left(\dfrac23 - \dfrac13\right) = 20$.

Here "upper" and "lower" refer to the price segments above and below the kink.

### Price Stays Rigid While $MC$ Is Inside the Gap

| $MC$ | Where $MR = MC$ | $Q^*$ | $P^*$ |
|---|---|---|---|
| 10 | Lower segment: $100 - 2Q = 10$ | 45 | 55 |
| 25 | In the gap | 40 | 60 |
| 30 | In the gap | 40 | 60 |
| 35 | In the gap | 40 | 60 |
| 45 | Upper segment: $80 - Q = 45$ | 35 | 62.5 |

- Any $MC$ from 20 to 40 leaves price and quantity unchanged.

- Only a large enough cost change moves the price.

- With $TC = 400 + 30Q$, profit at the kink is $2400 - 1600 = 800$.

**Limitation:** the model explains why a price stays where it is, not how that price was first set. It also does not fit periods of general inflation, when rivals often follow price rises.

---

## Price Leadership

One firm sets the price and the others follow, without a formal agreement.

| Type | Who leads |
|---|---|
| **Dominant firm** | The largest firm; small firms act as price takers |
| **Low-cost firm** | The firm with the lowest cost, which others cannot undercut |
| **Barometric** | A firm that reads market conditions well |

### Dominant-Firm Numerical

Market demand is $Q = 100 - P$. The fringe supplies $q_f = P - 10$. The dominant firm has $MC = 10$.

- Residual demand: $q_d = 100 - P - (P - 10) = 110 - 2P$, so $P = 55 - q_d/2$.

- $MR = 55 - q_d = 10 \implies q_d = 45$.

- $P = 32.5$, $q_f = 22.5$, total $Q = 67.5$.

---

## Cartels and Collusion

A **cartel** is a formal agreement to fix price or output and act like a single monopolist. **OPEC** is the standard example: it coordinates oil production quotas among member countries.

**Joint profit maximisation:** total output is set where industry $MR = MC$, and quotas are allocated so that each member's $MC$ is equal.

In our market the cartel makes 45 units. With a half share, each makes 22.5 and earns 1012.5.

**Incentive to cheat:** if firm 2 keeps to 22.5, firm 1's best response is $45 - 22.5/2 = 33.75$.

- Price falls to 43.75.

- The cheater earns 1139.06 and the loyal firm only 759.38.

**Why cartels are unstable:**

- Cheating is profitable and may be hard to detect.

- Members have different costs and interests.

- Non-members expand output.

- Demand becomes more elastic over time.

- Competition law makes many cartels illegal.

---

## Four-Market Comparison

| Feature | Perfect Competition | Monopolistic Competition | Oligopoly | Monopoly |
|---|---|---|---|---|
| Firms | Very many | Many | Few | One |
| Product | Identical | Differentiated | Either | Unique |
| Entry | Free | Free | Restricted | Blocked |
| Interdependence | None | Negligible | Strong | No rivals |
| Price | $P = MC$ | $P > MC$ | Model dependent | $P > MC$ |
| Long-run profit | Zero | Zero | Can be positive | Can be positive |
| Price behaviour | Follows market | Small brand differences | Often rigid or led | Set by firm |

---

## Common Mistakes

- **Differentiating Cournot profit with respect to total $Q$.** Differentiate with respect to the firm's own $q_i$.

- **Substituting symmetry before differentiating.** Set $q_1 = q_2$ only afterwards.

- **Mixing up Cournot and Bertrand.** Cournot chooses quantity, Bertrand chooses price.

- **Reversing the kink.** Demand is elastic above the kink and less elastic below.

- **Using Stackelberg symmetry.** Solve the follower first and substitute into the leader's profit.

---

## Exam Notes

### Memorisation Checklist

- [ ] Features of oligopoly, especially interdependence.
- [ ] Cournot: two reaction functions solved together.
- [ ] Bertrand: $P = MC$.
- [ ] Stackelberg: backward solution, leader advantage.
- [ ] Kinked demand: asymmetric reactions, $MR$ gap, rigid price.
- [ ] Order of output: monopoly, Cournot, Stackelberg, competition.
- [ ] Why cartels break down.

### Likely Exam Questions and Short Answers

- **Q: Why is price rigid in the kinked demand model?**
  **A:** $MR$ is discontinuous at the kink, so $MC$ can shift within the gap without changing the profit-maximising price or output.

- **Q: State the Bertrand paradox.**
  **A:** Two firms with identical products and costs, competing on price, end with $P = MC$ and zero profit.

- **Q: $P = 100 - Q$, $MC = 10$. Give the Cournot output of each duopolist.**
  **A:** $(100 - 10)/3 = 30$.

- **Q: Why does a cartel member cheat?**
  **A:** Given that others keep their quotas, expanding output raises its own profit even though joint profit falls.
