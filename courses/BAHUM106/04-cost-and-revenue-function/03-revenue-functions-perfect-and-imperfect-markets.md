---
title: "Revenue Functions: Perfect and Imperfect Markets"
summary: "TR, AR, and MR definitions, revenue geometry in perfect versus imperfect competition (twice-the-slope proof), complete derivation of the Amoroso-Robinson formula, plots, and worked numericals."
---

# Revenue Functions: Perfect and Imperfect Markets

## Plain-Language Intuition

Cost tells you what leaves the cash register; **revenue** tells you what flows *in* when you sell goods.

- If you are a tiny wheat farmer in a **perfectly competitive market**, you **cannot set price** — every extra bag sells at the exact same market price.
- If you are a **monopolist or branded firm** (*imperfect market*), selling more units forces you to **lower your price** — creating a gap between **Average Revenue** and **Marginal Revenue**!

---

## Definitions: $TR$, $AR$, and $MR$

- **Total Revenue ($TR$):** Total cash earned from selling $Q$ units at price $P$:

$$TR = P \times Q$$

- **Average Revenue ($AR$):** Revenue earned **per unit sold** — **identically equal to price $P$** (assuming single uniform pricing):

$$AR = \frac{TR}{Q} = \frac{P \cdot Q}{Q} = \mathbf{P}$$

*(Therefore, the **$AR$ curve IS the firm's demand curve**!)*

- **Marginal Revenue ($MR$):** Extra revenue earned from selling **one additional unit**:

  - **Discrete:** $MR_n = TR_n - TR_{n-1} = \dfrac{\Delta TR}{\Delta Q}$
  - **Continuous:** $MR = \dfrac{d(TR)}{dQ}$

---

## Case 1: Revenue Under Perfect Competition (Price Taker)

Each tiny firm faces a **constant market price** $\bar{P}$:

- **$TR = \bar{P} \cdot Q$:** Straight ray upward from the **origin $(0, 0)$** with constant slope $\bar{P}$.
- **$AR = \bar{P}$** and **$MR = \dfrac{d(\bar{P}Q)}{dQ} = \bar{P}$**:

$$\mathbf{P = AR = MR} \qquad \text{(identical horizontal straight line, } |E_d| = \infty \text{!)}$$

```plot
x: 0, 10
y: 0, 105
y = 10*x
y = 10
```

- Upward ray ($y = 10x$): **$TR$** when price $\bar{P} = 10$.
- Flat horizontal line ($y = 10$): **$P = AR = MR$**!

---

## Case 2: Revenue Under Imperfect Competition (Monopoly / Monopolistic / Oligopoly)

A firm with market power faces a **downward-sloping linear demand ($AR$) curve**:

$$P = AR = a - bQ \qquad (a > 0,\ b > 0)$$

### Proof: $MR$ Has the Same Intercept ($a$) and Twice the Slope ($-2b$)!

Multiply $P$ by $Q$ to form $TR$, then differentiate:

$$TR = P \cdot Q = (a - bQ)Q = aQ - bQ^2$$

$$MR = \frac{d(TR)}{dQ} = \mathbf{a - 2bQ}$$

- **$Y$-intercept:** Both $AR$ and $MR$ start at **$a$** ($Q = 0$).
- **Slope:** Slope of $AR$ is **$-b$**; slope of $MR$ is **$-2b$** (*twice as steep*, falling **halfway** to the $X$-axis!).
- **$X$-intercepts:** $MR = 0$ at **$Q = \dfrac{a}{2b}$** (exact **midpoint** of demand, where **$TR$ reaches its maximum**!); $AR = 0$ at $Q = \dfrac{a}{b}$.

*(Why is $MR < P$? To sell 1 extra unit, the firm must **cut price on ALL earlier units too**, not just the new unit — losing price-cut revenue on prior sales!)*

---

### Complete Numerical Schedule & Plots ($P = 100 - 2Q$)

So $TR = 100Q - 2Q^2$ and $MR = 100 - 4Q$ (derivative check: $dQ/dP = -0.5 \implies |E_d| = 0.5 P/Q$):

| $Q$ | $P = AR$ | $TR = PQ$ | $MR = 100 - 4Q$ | $|E_d|$ | Check $AR\!\left(1 - \frac{1}{|E_d|}\right)$ | Phase |
|---|---|---|---|---|---|---|
| 0 | 100 | 0 | 100 | $\infty$ | — | Start |
| 10 | 80 | 800 | **+60** | 4.00 | $80(1 - 0.25) = \mathbf{60}$ | $TR$ rising ($|E_d| > 1$) |
| 20 | 60 | 1,200 | **+20** | 1.50 | $60(1 - 0.667) = \mathbf{20}$ | $TR$ rising ($|E_d| > 1$) |
| **25** | **50** | **1,250** *(max!)* | **0** | **1.00** | $50(1 - 1.0) = \mathbf{0}$ | **$TR$ max ($|E_d| = 1$)** |
| 30 | 40 | 1,200 | **−20** | 0.67 | $40(1 - 1.5) = \mathbf{-20}$ | $TR$ falling ($|E_d| < 1$) |
| 40 | 20 | 800 | **−60** | 0.25 | $20(1 - 4.0) = \mathbf{-60}$ | $TR$ falling ($|E_d| < 1$) |
| 50 | 0 | 0 | −100 | 0.00 | — | $AR = 0$ |

#### $AR$ and $MR$ ($P = 100 - 2Q$ vs. $MR = 100 - 4Q$)

```plot
x: 0, 50
y: -100, 105
y = 100 - 2*x
y = 100 - 4*x
```

- Notice **$MR$ hits zero at $Q = 25$** — literally **halfway** to $AR$'s $X$-intercept ($Q = 50$)!

---

## The Amoroso–Robinson Formula (Linking $AR$, $MR$, and $|E_d|$!)

### Complete Calculus Derivation

Start from $TR = P \cdot Q$, and differentiate using the **product rule** (since $P$ depends on $Q$!):

$$MR = \frac{d(P \cdot Q)}{dQ} = P \cdot \frac{dQ}{dQ} + Q \cdot \frac{dP}{dQ} = P + Q \cdot \frac{dP}{dQ}$$

Factor out $P$:

$$MR = P \left(1 + \frac{Q}{P} \cdot \frac{dP}{dQ}\right)$$

Now recognize that price elasticity is $E_d = \dfrac{dQ}{dP} \cdot \dfrac{P}{Q}$, so its **reciprocal** is $\dfrac{1}{E_d} = \dfrac{Q}{P} \cdot \dfrac{dP}{dQ}$!

Substituting (and using $P = AR$ and $E_d = -|E_d|$ for downward-sloping demand):

$$MR = AR \left(1 + \frac{1}{E_d}\right) = \mathbf{AR \left(1 - \frac{1}{|E_d|}\right)}$$

### Three Golden Elasticity Regions

| Elasticity | Formula Result | Sign of $MR$ | Effect on $TR$ as $Q \uparrow$ |
|---|---|---|---|
| **Elastic ($|E_d| > 1$)** | $1 - \frac{1}{|E_d|} > 0$ | **$MR > 0$** | **$TR$ rises** |
| **Unitary ($|E_d| = 1$)** | $1 - 1 = 0$ | **$MR = 0$** | **$TR$ reaches maximum!** |
| **Inelastic ($|E_d| < 1$)** | $1 - \frac{1}{|E_d|} < 0$ | **$MR < 0$** | **$TR$ falls** |
| **Perfectly Elastic ($|E_d| = \infty$)** | $1 - 0 = 1$ | **$MR = AR = P$** | Linear $TR$ (Perfect Competition!) |

*(Huge Module 5 takeaway: a monopolist with $MC > 0$ sets $MR = MC > 0$, so it **NEVER** operates on the inelastic portion of its demand curve!)*

---

## Side-by-Side Comparison: Perfect vs. Imperfect Market Revenue

| Feature | Perfect Competition | Imperfect Competition (Monopoly / Monopolistic / Oligopoly) |
|---|---|---|
| **Price Behavior** | Constant (price taker) | Falls to sell more (price maker) |
| **$AR$ Curve** | Horizontal straight line | Downward-sloping curve |
| **Relation of $AR$ & $MR$** | **$AR = MR = P$** | **$MR < AR$** (for $Q > 0$) |
| **Linear Slope Ratio** | Both slope $= 0$ | $MR$ is **twice as steep** as $AR$ |
| **$TR$ Curve Shape** | Straight line from origin | Inverted parabola (rises, peaks, falls) |
| **Can $MR$ Be Negative?** | **No** (always equals $P > 0$) | **Yes** (once $|E_d| < 1$) |

---

## Worked Numericals (Amoroso–Robinson Formula)

- **Case A:** Given **$AR = \text{₹}120$** and **$|E_d| = 3$** → find $MR$:
  $$MR = 120\left(1 - \frac{1}{3}\right) = 120 \times \frac{2}{3} = \mathbf{\text{₹}80}$$

- **Case B:** Given **$MR = \text{₹}40$** and **$|E_d| = 2$** → find price ($AR$):
  $$40 = AR\left(1 - \frac{1}{2}\right) = 0.5\,AR \implies AR = \mathbf{\text{₹}80}$$

- **Case C:** Given **$AR = \text{₹}100$** and **$|E_d| = 0.5$** → find $MR$:
  $$MR = 100\left(1 - \frac{1}{0.5}\right) = 100(1 - 2) = \mathbf{-\text{₹}100} \qquad (\text{negative because inelastic!})$$

---

## Common Mistakes and Misconceptions

- **Assuming $MR = P$ in monopoly:** Only true under **perfect competition**! Under downward-sloping demand, $MR < P$ for every $Q > 0$.

- **Saying $TR$ peaks when $AR = 0$:** False! $TR$ is **ZERO** when $AR = 0$. $TR$ **peaks when $MR = 0$** (halfway!).

- **Plugging a *negative* $E_d$ into $AR(1 - 1/E_d)$:** Double-negative trap! Use either $AR(1 + 1/E_d)$ with negative $E_d$, OR $AR(1 - 1/|E_d|)$ with positive $|E_d|$ — never both minuses!

---

## Exam Notes

### Memorisation Checklist

- [ ] Perfect competition: $P = AR = MR$ (horizontal), $TR = PQ$ (ray from origin).
- [ ] Linear monopoly $P = a - bQ \implies TR = aQ - bQ^2,\ MR = a - 2bQ$ (same intercept, $2\times$ slope!).
- [ ] **Amoroso–Robinson:** $MR = AR\left(1 - \frac{1}{|E_d|}\right)$.
- [ ] $|E_d| > 1 \implies MR > 0$; $|E_d| = 1 \implies MR = 0$ ($TR$ max); $|E_d| < 1 \implies MR < 0$.

### Likely Exam Questions & Crisp Answers

- **Q: Prove that for a linear demand curve $P = a - bQ$, the $MR$ curve has twice the slope of the $AR$ curve. (2 marks)**
  **A:** $TR = P\cdot Q = aQ - bQ^2$. Differentiating gives $MR = d(TR)/dQ = a - 2bQ$. Both $AR = a - bQ$ and $MR$ share intercept $a$, while $MR$'s slope ($-2b$) is exactly twice $AR$'s slope ($-b$).

- **Q: Derive the relationship between $AR$, $MR$, and price elasticity of demand. (3 marks)**
  **A:** Differentiate $TR = PQ$: $MR = P + Q(dP/dQ) = P[1 + (Q/P)(dP/dQ)] = P(1 + 1/E_d) = AR(1 - 1/|E_d|)$.

- **Q: If a firm's $AR = \text{₹}60$ and $MR = \text{₹}30$, find the price elasticity of demand. (2 marks)**
  **A:** $30 = 60(1 - 1/|E_d|) \implies 0.5 = 1 - 1/|E_d| \implies 1/|E_d| = 0.5 \implies \mathbf{|E_d| = 2.0}$ (elastic).
