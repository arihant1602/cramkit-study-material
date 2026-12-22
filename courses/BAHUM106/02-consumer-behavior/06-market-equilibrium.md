---
title: "Market Equilibrium, Comparative Statics, and Intervention"
summary: "Equilibrium price and quantity, shortage/surplus adjustments, all eight comparative-statics cases, consumer and producer surplus numericals, price ceilings/floors, and per-unit tax incidence."
---

# Market Equilibrium, Comparative Statics, and Intervention

## Plain-Language Intuition

Demand pulls prices **down** (buyers want bargains); supply pushes prices **up** (sellers want profit).

**Market equilibrium** is the exact tug-of-war balance point where the quantity buyers want equals the quantity sellers offer — zero unsold leftovers and zero empty-handed buyers.

---

## Equilibrium Price, Quantity, and Adjustment Mechanics

### Definition

- **Market Equilibrium** occurs at price **$P^*$** and quantity **$Q^*$** where **quantity demanded equals quantity supplied**:

$$Q_d(P^*) = Q_s(P^*) = Q^*$$

- Also called the **market-clearing price** (zero pressure for price to move).

### How Markets Self-Correct When Out of Equilibrium

- **Excess Supply (Surplus) — $P > P^*$:** Sellers offer *more* than buyers want ($Q_s > Q_d$). Unsold stock piles up $\implies$ sellers cut prices to clear inventory $\implies$ $Q_s$ contracts and $Q_d$ expands until $P \to P^*$!

- **Excess Demand (Shortage) — $P < P^*$:** Buyers want *more* than sellers offer ($Q_d > Q_s$). Queues form $\implies$ frustrated buyers bid prices up $\implies$ $Q_d$ contracts and $Q_s$ expands until $P \to P^*$!

---

## Fully Worked Equilibrium Numerical + Graph

Suppose a competitive market has:

$$Q_d = 100 - 2P \qquad \text{and} \qquad Q_s = -20 + 4P$$

### Step 1 — Solve for $P^*$ and $Q^*$

$$100 - 2P = -20 + 4P \implies 120 = 6P \implies \mathbf{P^* = \text{₹}20}$$

$$Q^* = 100 - 2(20) = \mathbf{60\text{ units}} \qquad \text{(check: } -20 + 4(20) = 60\text{)}$$

### Step 2 — Convert to Inverse Form for Graphing ($P$ on Vertical Axis)

- Inverse demand: $2P = 100 - Q \implies \mathbf{P = 50 - 0.5Q}$ *(choke price = ₹50)*
- Inverse supply: $4P = Q + 20 \implies \mathbf{P = 5 + 0.25Q}$ *(minimum seller price = ₹5)*

```plot
x: 0, 100
y: 0, 55
y = 50 - 0.5*x
y = 5 + 0.25*x
```

- Downward line ($P = 50 - 0.5Q$) crosses upward line ($P = 5 + 0.25Q$) right at **$(Q^* = 60,\ P^* = 20)$**!

- **Check disequilibrium points:**
  - At **$P = 15$:** $Q_d = 70$, $Q_s = 40 \implies$ **Shortage of 30 units** (bids $P$ up!).
  - At **$P = 30$:** $Q_d = 40$, $Q_s = 100 \implies$ **Surplus of 60 units** (pushes $P$ down!).

---

## Comparative Statics: All 8 Cases (Shifts & Simultaneous Shifts)

When demand and/or supply shift, compare the **old** and **new** equilibria. **Never miss the 4 simultaneous-shift cases** — one variable *always* becomes **ambiguous (indeterminate)** without knowing which shift is larger!

### Single Shifts (Cases 1–4)

| Case | Event | Curve Shift | Effect on $P^*$ | Effect on $Q^*$ |
|---|---|---|---|---|
| **1** | Demand increases (e.g., income $\uparrow$) | $D \to$ right | **Rises ($\uparrow$)** | **Rises ($\uparrow$)** |
| **2** | Demand decreases (e.g., tastes fall) | $D \to$ left | **Falls ($\downarrow$)** | **Falls ($\downarrow$)** |
| **3** | Supply increases (e.g., better tech) | $S \to$ right | **Falls ($\downarrow$)** | **Rises ($\uparrow$)** |
| **4** | Supply decreases (e.g., cost spike) | $S \to$ left | **Rises ($\uparrow$)** | **Falls ($\downarrow$)** |

### Simultaneous Shifts (Cases 5–8)

| Case | Combined Shifts | Effect on $P^*$ | Effect on $Q^*$ | Why Indeterminate? |
|---|---|---|---|---|
| **5** | **$D \uparrow$ AND $S \uparrow$** | **Indeterminate (?)** | **Rises ($\uparrow$)** | $D\uparrow$ pushes $P\uparrow$, $S\uparrow$ pushes $P\downarrow$ |
| **6** | **$D \downarrow$ AND $S \downarrow$** | **Indeterminate (?)** | **Falls ($\downarrow$)** | $D\downarrow$ pushes $P\downarrow$, $S\downarrow$ pushes $P\uparrow$ |
| **7** | **$D \uparrow$ AND $S \downarrow$** | **Rises ($\uparrow$)** | **Indeterminate (?)** | $D\uparrow$ pulls $Q\uparrow$, $S\downarrow$ pulls $Q\downarrow$ |
| **8** | **$D \downarrow$ AND $S \uparrow$** | **Falls ($\downarrow$)** | **Indeterminate (?)** | $D\downarrow$ pulls $Q\downarrow$, $S\uparrow$ pulls $Q\uparrow$ |

> [!TIP]
> **Exam shortcut for simultaneous shifts:** Resolve $D$ alone and $S$ alone. Where both arrows agree, the result is **certain**; where arrows clash, it is **indeterminate** (depends on relative magnitude — e.g., if $D\uparrow > S\uparrow$ in Case 5, $P^*$ rises!).

---

## Consumer Surplus (CS) and Producer Surplus (PS)

- **Consumer Surplus (CS):** Maximum amount buyers are willing to pay minus what they actually pay (**area below Demand, above $P^*$**, from $0$ to $Q^*$).

- **Producer Surplus (PS):** Amount sellers actually receive minus their minimum acceptable price (**area above Supply, below $P^*$**, from $0$ to $Q^*$).

- **Total Social Surplus (TS):** $\text{TS} = \text{CS} + \text{PS}$ — **maximized at competitive equilibrium $(P^*, Q^*)$**!

### Worked Surplus Calculation (Continuing $Q_d = 100 - 2P$, $Q_s = -20 + 4P$)

- Demand vertical intercept ($Q = 0$): **$P_d = \text{₹}50$**.
- Supply vertical intercept ($Q = 0$): **$P_s = \text{₹}5$**.
- Equilibrium: **$P^* = \text{₹}20$, $Q^* = 60$**.

$$\text{CS} = \frac{1}{2} \times Q^* \times (P_d - P^*) = \frac{1}{2} \times 60 \times (50 - 20) = \frac{1}{2} \times 60 \times 30 = \mathbf{\text{₹}900}$$

$$\text{PS} = \frac{1}{2} \times Q^* \times (P^* - P_s) = \frac{1}{2} \times 60 \times (20 - 5) = \frac{1}{2} \times 60 \times 15 = \mathbf{\text{₹}450}$$

$$\text{Total Surplus} = 900 + 450 = \mathbf{\text{₹}1{,}350}$$

---

## Government Interventions (Price Controls & Per-Unit Tax)

### 1. Binding Price Ceiling (Maximum Legal Price)

- **When binding:** Set **below** equilibrium ($P_c < P^*$), e.g., rent control or capped medicine prices.
- **Result:** Creates a **persistent shortage** ($Q_d > Q_s$), queues, black markets, and lower quality.
- **Numerical check at $P_c = \text{₹}15$:**
  - $Q_d = 100 - 2(15) = 70$; $Q_s = -20 + 4(15) = 40 \implies$ **Shortage = 30 units**.
  - Only **$Q = 40$** units actually get traded (*short side rules!*).
  - Deadweight Loss (**DWL** — lost surplus triangle between $Q = 40$ and $Q^* = 60$):
    - Demand price at $Q = 40$: $P_d(40) = 50 - 0.5(40) = 30$.
    - Supply price at $Q = 40$: $P_s(40) = 5 + 0.25(40) = 15$.

$$\text{DWL} = \frac{1}{2} \times (30 - 15) \times (60 - 40) = \frac{1}{2} \times 15 \times 20 = \mathbf{\text{₹}150}$$

*(Note: a price ceiling set **above** $P^*$ is **non-binding** — zero effect on the market!)*

### 2. Binding Price Floor (Minimum Legal Price)

- **When binding:** Set **above** equilibrium ($P_f > P^*$), e.g., Minimum Support Price (MSP) for crops or minimum wage.
- **Result:** Creates a **persistent surplus** ($Q_s > Q_d$) — e.g., unsold farm stockpiles or involuntary unemployment.
- **Numerical check at $P_f = \text{₹}30$:**
  - $Q_d = 100 - 2(30) = 40$; $Q_s = -20 + 4(30) = 100 \implies$ **Surplus = 60 units**.
  - Without government buying the excess, only **$Q = 40$** units trade $\implies$ **DWL = ₹150** (same lost-trade triangle from $Q = 40$ to $60$!).

### 3. Per-Unit Excise Tax (Preview of Tax Incidence)

Suppose government levies a **₹12 per-unit tax** on sellers in the same market ($Q_d = 100 - 2P$, $Q_s = -20 + 4P$).

- Sellers now receive $P_s = P_b - 12$, so supply becomes:

$$Q_s^{\text{tax}} = -20 + 4(P_b - 12) = 4P_b - 68$$

- *(Inverse form shifts **up by ₹12**: $P_b = 17 + 0.25Q$!)*

```plot
x: 0, 100
y: 0, 55
y = 50 - 0.5*x
y = 5 + 0.25*x
y = 17 + 0.25*x
```

- Set $Q_d = Q_s^{\text{tax}}$:

$$100 - 2P_b = 4P_b - 68 \implies 6P_b = 168 \implies \mathbf{P_b = \text{₹}28}$$

- **Seller net price:** $P_s = 28 - 12 = \mathbf{\text{₹}16}$.
- **New quantity traded:** $Q_t = 100 - 2(28) = \mathbf{44\text{ units}}$ (down 16 units!).
- **Tax burden split:**
  - **Buyer burden:** $P_b - P^* = 28 - 20 = \mathbf{\text{₹}8/\text{unit}}$ (two-thirds!)
  - **Seller burden:** $P^* - P_s = 20 - 16 = \mathbf{\text{₹}4/\text{unit}}$ (one-third!)
- **Government tax revenue:** $t \times Q_t = 12 \times 44 = \mathbf{\text{₹}528}$.
- **Deadweight Loss:** $\frac{1}{2} \times t \times (Q^* - Q_t) = \frac{1}{2} \times 12 \times (60 - 44) = \frac{1}{2} \times 12 \times 16 = \mathbf{\text{₹}96}$.

*(Notice the statutory rule doesn't matter: taxing buyers ₹12 gives the **exact same** $P_b = 28$, $P_s = 16$, $Q_t = 44$! Topic 08 proves **why** buyers bore twice the burden using elasticities!)*

### 4. Per-Unit Subsidy

- A subsidy works as a **negative tax**: shifts supply **right/down** by the subsidy amount $s$, lowers buyer price ($P_b < P^*$), raises seller price ($P_s > P^*$), and expands output ($Q > Q^*$).

---

## Common Mistakes and Misconceptions

- **Assuming a ceiling *above* $P^*$ or floor *below* $P^*$ changes the market:** Both are **non-binding** — price simply stays at $P^*$.

- **Thinking a tax placed legally on *sellers* is paid 100% by sellers:** False! Tax incidence splits between buyers and sellers depending on **relative elasticities** (Topic 08), *not* who mails the check to the government.

- **Mixing up shortage vs. surplus formulas:** Shortage $= Q_d - Q_s$ (when $P < P^*$); Surplus $= Q_s - Q_d$ (when $P > P^*$).

- **Claiming both $P^*$ and $Q^*$ change deterministically when both curves shift:** One variable is **always** ambiguous unless relative shift sizes are given.

---

## Exam Notes

### Memorisation Checklist

- [ ] Equilibrium: $Q_d = Q_s$; surplus ($P > P^*$) pushes $P \downarrow$; shortage ($P < P^*$) pushes $P \uparrow$.
- [ ] Simultaneous shifts: $D\uparrow + S\uparrow \implies Q\uparrow, P?$; $D\uparrow + S\downarrow \implies P\uparrow, Q?$.
- [ ] $\text{CS} = \frac{1}{2} Q^* (P_d - P^*)$; $\text{PS} = \frac{1}{2} Q^* (P^* - P_s)$; maximized at equilibrium.
- [ ] Binding **ceiling** ($P_c < P^*$) $\to$ shortage; binding **floor** ($P_f > P^*$) $\to$ surplus.
- [ ] Tax wedge: $P_b - P_s = t$; Revenue $= t \cdot Q_t$; $\text{DWL} = \frac{1}{2} t (Q^* - Q_t)$.

### Likely Exam Questions & Crisp Answers

- **Q: What happens to equilibrium price and quantity if demand rises while supply falls simultaneously? (2 marks)**
  **A:** Equilibrium **price definitely rises** (both shifts push price up). Equilibrium **quantity is indeterminate** (higher demand pulls quantity up while lower supply pulls it down; depends on which shift is larger).

- **Q: Solve $Q_d = 80 - P$, $Q_s = 20 + 2P$ for $P^*, Q^*$, and Producer Surplus (note: $Q_s$ hits $P = 0$ at $Q = 20$!). (3 marks)**
  **A:** $80 - P = 20 + 2P \implies 3P = 60 \implies P^* = 20, Q^* = 60$ (demand intercept $P_d = 80$, so $\text{CS} = \frac{1}{2}(60)(60) = 1{,}800$; for PS, supply curve starts at $(Q=20, P=0)$, so area between $P=20$ and supply is trapezoid $= 20(20) + \frac{1}{2}(40)(20) = 400 + 400 = \mathbf{800}$!).

- **Q: Why does a binding price ceiling create deadweight loss? (2 marks)**
  **A:** Because at $P_c < P^*$, sellers only supply $Q_s < Q^*$, preventing mutually beneficial trades between $Q_s$ and $Q^*$ where buyers value the good *more* than sellers' marginal cost.
