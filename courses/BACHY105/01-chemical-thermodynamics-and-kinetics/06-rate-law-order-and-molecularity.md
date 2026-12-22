---
title: "Rate Law, Order and Molecularity of Reactions"
summary: "Reaction rate, rate equation and rate constant, order versus molecularity, elementary steps, and ways of finding order."
---

# Rate Law, Order and Molecularity of Reactions

Thermodynamics tells whether a reaction **can** go. **Chemical kinetics** tells how **fast** it goes and by what steps.

---

## 1. Rate of reaction

For $aA + bB \rightarrow cC + dD$:

$$\text{rate} = -\frac1a\frac{d[A]}{dt} = -\frac1b\frac{d[B]}{dt} = \frac1c\frac{d[C]}{dt} = \frac1d\frac{d[D]}{dt}$$

Unit: $\text{mol L}^{-1}\text{s}^{-1}$. The rate is always positive.

- **Average rate:** $\Delta[\,]/\Delta t$ over an interval.
- **Instantaneous rate:** slope of the concentration curve at one instant.
- **Initial rate:** slope at $t = 0$.

Factors: concentration (or pressure), temperature, catalyst, surface area, solvent, light.

---

## 2. Rate law (rate equation)

$$\text{rate} = k[A]^x[B]^y$$

- $x$, $y$: **partial orders**. $x + y$: **overall order**.
- $k$: **rate constant**. It is the rate when all concentrations are 1 mol L$^{-1}$. It depends on temperature and catalyst, not on concentration.
- $x$ and $y$ are found **by experiment**. They need not equal $a$ and $b$.

### Units of $k$

$$\text{unit of } k = (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$$

| Order $n$ | Unit of $k$ |
| :---: | :--- |
| 0 | $\text{mol L}^{-1}\text{s}^{-1}$ |
| 1 | $\text{s}^{-1}$ |
| 2 | $\text{L mol}^{-1}\text{s}^{-1}$ |
| 3 | $\text{L}^2\text{mol}^{-2}\text{s}^{-1}$ |

---

## 3. Order versus molecularity

**Molecularity** is the number of molecules, atoms or ions that collide in one **elementary step**.

| Order | Molecularity |
| :--- | :--- |
| Sum of powers in the experimental rate law | Number of species reacting in one elementary step |
| Experimental | Theoretical (from the mechanism) |
| Can be 0, fractional, even negative | Positive integer only: 1, 2, rarely 3 |
| Defined for the overall reaction | Defined only for elementary steps |
| Can change with conditions | Fixed for a given step |

| Molecularity | Elementary step | Rate law of that step |
| :--- | :--- | :--- |
| Unimolecular | $A \rightarrow P$ | $k[A]$ |
| Bimolecular | $A + B \rightarrow P$ | $k[A][B]$ |
| Termolecular | $2\text{NO} + \text{O}_2 \rightarrow P$ (as a simple picture) | $k[\text{NO}]^2[\text{O}_2]$ |

Three-body collisions are very rare, so molecularity above 3 does not occur.

### Rate determining step

In a multistep mechanism, the slowest step limits the overall rate.

For $\text{NO}_2 + \text{CO} \rightarrow \text{NO} + \text{CO}_2$ below about 500 K:

1. $2\text{NO}_2 \rightarrow \text{NO}_3 + \text{NO}$ (slow)
2. $\text{NO}_3 + \text{CO} \rightarrow \text{NO}_2 + \text{CO}_2$ (fast)

Rate $= k[\text{NO}_2]^2$. CO is zero order.

### Pseudo order

If one reactant is in large excess, its concentration stays nearly constant and folds into $k$. Acid catalysed ester hydrolysis:

$$\text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}$$

$$\text{rate} = k'[\text{ester}][\text{H}_2\text{O}] \approx k[\text{ester}]$$

It is **pseudo first order**, but the slow step involves two species (ester, already protonated, and water), so its molecularity is 2. Other example: inversion of cane sugar.

---

## 4. Finding the order

| Method | Idea |
| :--- | :--- |
| Initial rates | Change one concentration at a time and compare rates |
| Integration | See which integrated equation gives a constant $k$ or a straight line |
| Half life | $t_{1/2} \propto [A]_0^{1-n}$ |
| Isolation | Flood all reactants but one |
| Differential (van 't Hoff) | $\log(\text{rate}) = \log k + n\log[A]$; slope is $n$ |

---

## 5. Worked examples

### Example 1: initial rates

For $2A + B \rightarrow C$:

| Run | $[A]_0$ (M) | $[B]_0$ (M) | Initial rate (M s$^{-1}$) |
| :---: | :---: | :---: | :---: |
| 1 | 0.10 | 0.10 | $2.0\times10^{-3}$ |
| 2 | 0.20 | 0.10 | $8.0\times10^{-3}$ |
| 3 | 0.20 | 0.20 | $1.6\times10^{-2}$ |

- Runs 1 to 2: $[A]$ doubles, rate goes up 4 times, so $x = 2$.
- Runs 2 to 3: $[B]$ doubles, rate doubles, so $y = 1$.

Rate $= k[A]^2[B]$, overall order 3.

$$k = \frac{2.0\times10^{-3}}{(0.10)^2(0.10)} = 2.0\ \text{L}^2\text{mol}^{-2}\text{s}^{-1}$$

The same $k$ comes out of runs 2 and 3.

### Example 2: half life method

A reaction has $t_{1/2} = 480$ s when $[A]_0 = 0.10$ M and $240$ s when $[A]_0 = 0.20$ M.

$$\frac{t_1}{t_2} = \left(\frac{a_2}{a_1}\right)^{n-1} \Rightarrow n = 1 + \frac{\log(480/240)}{\log(0.20/0.10)} = 2$$

### Example 3: rates of different species

For $2\text{N}_2\text{O}_5 \rightarrow 4\text{NO}_2 + \text{O}_2$, if $\text{O}_2$ forms at $1.5\times10^{-4}$ M s$^{-1}$:

- rate $= 1.5\times10^{-4}$
- $\text{NO}_2$ forms at $4 \times 1.5\times10^{-4} = 6.0\times10^{-4}$ M s$^{-1}$
- $\text{N}_2\text{O}_5$ disappears at $2 \times 1.5\times10^{-4} = 3.0\times10^{-4}$ M s$^{-1}$

The experimental rate law is $k[\text{N}_2\text{O}_5]$: first order, although the coefficient is 2.

---

## Rate law from a mechanism

If a fast equilibrium comes before the slow step, the intermediate must be removed from the rate law.

### Example 4: oxidation of NO

1. $2\text{NO} \rightleftharpoons \text{N}_2\text{O}_2$ (fast, constant $K$)
2. $\text{N}_2\text{O}_2 + \text{O}_2 \rightarrow 2\text{NO}_2$ (slow, $k_2$)

Rate $= k_2[\text{N}_2\text{O}_2][\text{O}_2]$. From step 1, $[\text{N}_2\text{O}_2] = K[\text{NO}]^2$, so

$$\text{rate} = k_2K[\text{NO}]^2[\text{O}_2]$$

The order is 3, yet every step is at most bimolecular.

### Example 5: a negative order

Ozone decomposition, $2\text{O}_3 \rightarrow 3\text{O}_2$:

1. $\text{O}_3 \rightleftharpoons \text{O}_2 + \text{O}$ (fast)
2. $\text{O} + \text{O}_3 \rightarrow 2\text{O}_2$ (slow)

$[\text{O}] = K[\text{O}_3]/[\text{O}_2]$, so rate $= k[\text{O}_3]^2[\text{O}_2]^{-1}$. More product oxygen slows the reaction.

---

## 6. Common mistakes

- Reading orders from the balanced equation.
- Quoting molecularity for an overall multistep reaction.
- Giving $k$ without units, or the wrong units for the order.
- Forgetting to divide by the stoichiometric coefficient.

---

## Exam notes

**Memorise**

- Rate expression with coefficients, rate law, unit formula for $k$.
- Five differences between order and molecularity.
- Pseudo first order examples.

**Likely questions**

1. *Can order be zero? Can molecularity?* Order yes (photochemical $\text{H}_2 + \text{Cl}_2$, decomposition of $\text{NH}_3$ on hot platinum at high pressure). Molecularity no.
2. *Ester hydrolysis: order and molecularity?* Pseudo first order; molecularity of the slow step is 2.
3. *Unit of $k$ for a 3/2 order reaction?* $\text{L}^{1/2}\text{mol}^{-1/2}\text{s}^{-1}$.
4. *Why are high molecularities impossible?* The chance of many particles colliding at the same instant with the right energy and orientation is almost zero.
