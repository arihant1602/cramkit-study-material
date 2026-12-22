---
title: "Utility: Cardinal vs. Ordinal Approach"
summary: "Definition and features of utility, Total vs Marginal vs Average Utility formulas and graphs, and a complete comparison of the Cardinal (Marshall) and Ordinal (Hicks-Allen) approaches."
---

# Utility: Cardinal vs. Ordinal Approach

## Plain-Language Intuition

Why do you buy a cup of masala chai at ₹20 instead of spending that ₹20 on a pencil?

Because in that moment, the chai gives you **more personal satisfaction** than the pencil.

In economics, that want-satisfying power is called **utility** — and economists have argued over one key question: *can you measure satisfaction in numbers, or can you only rank choices from best to worst?*

---

## Meaning and Key Features of Utility

### Formal Definition

- **Utility** is the **want-satisfying power** of a commodity or service — the subjective satisfaction, pleasure, or benefit a consumer derives from consuming it.

### Core Characteristics of Utility

- **Subjective:** Varies from person to person, and even for the same person across moods, time, and place (an umbrella has huge utility in a monsoon, almost zero in a desert).

- **Relative, not absolute:** Depends on scarcity and urgency of need rather than physical properties.

- **Morally neutral (distinct from *usefulness*):** Utility is **not** healthiness or goodness. Cigarettes and junk food are harmful, yet they still possess economic utility because consumers want them and pay for them.

- **Distinct from *pleasure*:** Bitter medicine gives little pleasure while swallowing, yet high utility because it restores health.

- **Immaterial psychological concept:** Cannot be touched, weighed, or seen directly — only inferred from behavior and choices.

---

## Total Utility, Marginal Utility, and Average Utility

Understanding three related measures unlocks almost every cardinal-theory derivation and numerical.

### Exact Definitions and Formulas

- **Total Utility ($TU$):** The sum of satisfaction obtained from consuming **all** units of a good during a given period.

$$TU_n = MU_1 + MU_2 + MU_3 + \dots + MU_n = \sum_{i=1}^{n} MU_i$$

- **Marginal Utility ($MU$):** The **additional satisfaction** gained from consuming **one extra unit** of the good (keeping consumption of other goods constant).

  - **Discrete form (from a table):**

$$MU_n = TU_n - TU_{n-1} \qquad \text{or} \qquad MU = \frac{\Delta TU}{\Delta Q}$$

  - **Continuous form (calculus):**

$$MU = \frac{dTU}{dQ}$$

- **Average Utility ($AU$):** The satisfaction obtained **per unit** consumed across all units so far.

$$AU = \frac{TU}{Q}$$

> [!NOTE]
> The relation between $TU$ and $MU$ mirrors every total–marginal pair in microeconomics: **$TU$ rises while $MU > 0$, peaks where $MU = 0$, and falls once $MU < 0$.**

---

### Worked Schedule and Continuous Graph

Suppose a consumer's total utility function is:

$$TU(Q) = 20Q - 2Q^2$$

Taking the first derivative gives the continuous marginal utility function:

$$MU_{\text{cont}}(Q) = \frac{dTU}{dQ} = 20 - 4Q$$

And the average utility function (for $Q > 0$) is:

$$AU(Q) = \frac{20Q - 2Q^2}{Q} = 20 - 2Q$$

| Quantity ($Q$) | $TU = 20Q - 2Q^2$ | Discrete $MU = TU_n - TU_{n-1}$ | Continuous $MU = 20 - 4Q$ | $AU = TU / Q$ |
|---|---|---|---|---|
| 0 | 0 | — | 20 | — |
| 1 | 18 | 18 | 16 | 18 |
| 2 | 32 | 14 | 12 | 16 |
| 3 | 42 | 10 | 8 | 14 |
| 4 | 48 | 6 | 4 | 12 |
| 5 | **50** *(max)* | 2 | **0** | 10 |
| 6 | 48 | −2 | −4 | 8 |
| 7 | 42 | −6 | −8 | 6 |

*(Notice the calculus nuance: continuous $MU = 0$ at exactly $Q = 5$, the peak of the smooth curve $TU = 50$! Discrete step $TU_5 - TU_4 = 50 - 48 = +2$ reflects the average slope across the interval $Q = 4$ to $Q = 5$, not at the point $Q = 5$ itself.)*

```plot
x: 0, 7
y: -10, 55
y = 20*x - 2*x^2
y = 20 - 4*x
```

- **Upper parabola:** $TU(Q) = 20Q - 2Q^2$ — rises at a decreasing rate, hits its **maximum (50) at $Q = 5$**, then bends downward.

- **Straight downward line:** $MU(Q) = 20 - 4Q$ — crosses the horizontal axis (**$MU = 0$**) directly beneath the peak of $TU$ at **$Q = 5$**, then turns negative!

---

## Cardinal Utility Approach (Alfred Marshall)

### Core Idea

Developed by classical and neoclassical economists — especially **Alfred Marshall** (building on Gossen, Jevons, and Walras) — the **Cardinal Utility Approach** assumes satisfaction can be **measured in exact numerical units** called **utils**.

- Example: saying pizza gives **30 utils** and chow mein gives **20 utils** claims not only that pizza is better, *but that it yields exactly 10 more utils (1.5 times as much satisfaction)*.

- Marshall proposed using **money** as an indirect measuring rod: the price a consumer is willing to pay for a unit reflects its utility (for instance, ₹1 = 1 util in simplified classroom models).

### Key Assumptions of Cardinal Utility

- **Rationality:** Consumers aim to maximize total utility given limited income and market prices.

- **Cardinal measurability:** Utility is quantifiable in numerical units (*utils*) and behaves additively.

- **Additive / independent utilities:** Utility from good $X$ depends *only* on the quantity of $X$ consumed — not on $Y$:

$$TU = U_1(Q_1) + U_2(Q_2) + \dots + U_n(Q_n)$$

- **Constant marginal utility of money ($MU_m$):** Spending money on a good does not change the satisfaction value of the remaining rupees (needed so money acts like a rigid ruler).

- **Diminishing marginal utility:** Each extra unit of the same good adds less utility than the unit before it.

- **Introspective method:** Assumes consumers can mentally evaluate and attach numbers to their own pleasure.

---

## Ordinal Utility Approach (J. R. Hicks & R. G. D. Allen)

### Core Idea

In the 1930s, **J. R. Hicks** and **R. G. D. Allen** (building on Pareto and Edgeworth) rejected cardinal measurement as unrealistic and introduced the **Ordinal Utility Approach**.

- Satisfaction **cannot be measured** in numbers — you cannot tell whether tea gives *12.4 utils* or *19 utils*.

- Consumers only need to **rank** bundles in order of preference (*1st, 2nd, 3rd*).

  - Say: *"I prefer tea to coffee, and coffee to milk"* — without claiming *by how many utils*.

- Graphically, rankings are represented with **Indifference Curves** (covered in Topic 03).

### Foundational Axioms of Ordinal Preferences

Modern microeconomics assumes consumer rankings satisfy **four core axioms** (plus continuity for smooth curves):

- **Completeness:** Given any two bundles $A$ and $B$, the consumer can always compare them — either $A \succ B$ ($A$ preferred), $B \succ A$ ($B$ preferred), or $A \sim B$ (indifferent).

- **Transitivity (Consistency):** If $A \succ B$ and $B \succ C$, then $A \succ C$ (prevents circular, contradictory preferences).

- **Monotonicity (Non-satiation):** *"More is preferred to less"* — a bundle with more of at least one good and no less of another is strictly preferred (valid for goods, not bads like pollution).

- **Diminishing MRS / Strict Convexity:** Averages are preferred to extremes — giving up units of $Y$ for extra $X$ makes the consumer willing to give up *fewer* $Y$ for each additional $X$.

> [!TIP]
> **Why Ordinal Utility is preserved under *monotonic transformations*:** If $U(X,Y) = XY$ gives bundle $A$ a score of 10 and bundle $B$ a score of 4, then $V = 2U + 5$ gives $25$ vs $13$, and $W = U^2$ gives $100$ vs $16$. **The ranking ($A \succ B$) is unchanged!** In cardinal theory, rescaling nonlinearly breaks the ratios.

---

## Side-by-Side Comparison: Cardinal vs. Ordinal Utility

| Feature | Cardinal Utility | Ordinal Utility |
|---|---|---|
| **Main Proponents** | Alfred Marshall (neoclassical), Gossen, Jevons | J. R. Hicks & R. G. D. Allen, Pareto |
| **Core Assumption** | Utility is **measurable** in numbers | Utility is **rankable** by preference |
| **Unit of Measurement** | **Utils** (or money proxy) | **Preference order** (1st, 2nd, 3rd) |
| **Type of Numbers** | Cardinal ($30 > 20$ means "10 more" / $1.5\times$) | Ordinal (only $A \succ B$ or $A \sim B$) |
| **Utility Independence** | Additive & independent across goods | Interdependent bundles ($U(X, Y)$) |
| **MU of Money ($MU_m$)** | Assumed **constant** | **Not required** (more realistic) |
| **Analytical Tools** | LDMU, Law of Equi-Marginal Utility | Indifference Curves, Budget Line, MRS |
| **Realism** | Less realistic (psychologically implausible) | More realistic (standard modern theory) |
| **Handling Income & Substitution Effects** | Cannot separate them cleanly | Splits Price Effect into **SE + IE** cleanly |
| **Giffen Goods Explanation** | Struggles to explain upward-sloping demand | Explains Giffen paradox rigorously |
| **Allowed Transformations** | Only positive linear ($aU + b$, $a > 0$) | Any strictly increasing (monotonic) $f(U)$ |

---

## Common Mistakes and Misconceptions

- **Confusing *utility* with *usefulness*:** Utility measures **want-satisfaction**, not health or morality. Tobacco and alcohol have positive utility for buyers.

- **Thinking ordinal utility forbids numbers completely:** Modern textbooks still write formulas like $U(X, Y) = X Y$ in ordinal theory! Those numbers are just **order labels** (like jersey ranks), *not* measurable utils — only the order matters.

- **Confusing discrete $MU_n$ with continuous $dTU/dQ$:** In $TU = 20Q - 2Q^2$, $TU_5 - TU_4 = 2$, while $dTU/dQ|_{Q=5} = 0$. Discrete difference measures the change *across* unit 4→5; the derivative measures the slope *at* exactly $Q = 5$.

- **Saying $TU$ falls when $MU$ starts falling:** False! While $MU$ is falling **yet still positive**, $TU$ continues to **rise** (just at a slower pace). $TU$ only falls after $MU$ turns **negative**.

---

## Exam Notes

### Memorisation Checklist

- [ ] Utility = want-satisfying power (subjective, relative, morally neutral).
- [ ] Formulas: $TU = \sum MU$; $MU_n = TU_n - TU_{n-1} = dTU/dQ$; $AU = TU/Q$.
- [ ] Peak of $TU$ occurs exactly where **$MU = 0$**.
- [ ] **Cardinal:** Marshall, *utils*, additive, constant $MU_m$, LDMU & Equi-Marginal Utility.
- [ ] **Ordinal:** Hicks & Allen, *ranking*, IC & MRS, no constant $MU_m$, explains SE/IE & Giffen goods.
- [ ] Four ordinal axioms: Completeness, Transitivity, Monotonicity, Convexity.

### Likely Exam Questions & Crisp Answers

- **Q: Distinguish between utility and usefulness with an example. (2 marks)**
  **A:** *Utility* is the capacity of a good to satisfy a human want, regardless of ethical or health effects. *Usefulness* means objective benefit. Cigarettes harm health (not useful), yet possess economic utility because smokers demand them.

- **Q: Given $TU(Q) = 30Q - 3Q^2$, find $MU$, $AU$, and the quantity that maximizes $TU$. (3 marks)**
  **A:** $MU = dTU/dQ = 30 - 6Q$; $AU = TU/Q = 30 - 3Q$. Setting $MU = 0 \implies 30 - 6Q = 0 \implies Q = 5$ (and $d^2TU/dQ^2 = -6 < 0$, confirming a maximum of $TU = 150 - 75 = 75$).

- **Q: State three major differences between cardinal and ordinal utility. (3 marks)**
  **A:** (1) *Measurement:* cardinal quantifies utility in *utils*, while ordinal only ranks bundles. (2) *MU of money:* cardinal assumes constant $MU_m$; ordinal drops this unrealistic assumption. (3) *Analytical scope:* ordinal cleanly decomposes price effects into income and substitution effects and explains Giffen goods, unlike cardinal theory.

- **Q: What does the transitivity axiom mean in ordinal utility? (2 marks)**
  **A:** It guarantees consistent rankings: if a consumer prefers bundle $A$ to $B$ and $B$ to $C$, then they must also prefer $A$ to $C$ ($A \succ B \land B \succ C \implies A \succ C$).
