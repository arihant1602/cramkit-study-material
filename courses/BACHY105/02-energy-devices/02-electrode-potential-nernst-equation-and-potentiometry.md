---
title: "Electrode Potential, Cell EMF, Nernst Equation and Potentiometry"
summary: "Standard potentials, cell EMF, the Nernst equation, links with Gibbs energy and equilibrium constant, and redox potentiometry of iron."
---

# Electrode Potential, Cell EMF, Nernst Equation and Potentiometry

The **electrode potential** measures the tendency of a half cell to gain electrons. Only differences can be measured, so the **standard hydrogen electrode** (Pt, $\text{H}_2$ at 1 bar, $a_{H^+} = 1$) is defined as 0 V at every temperature.

---

## 1. Standard reduction potentials (298 K)

| Half reaction | $E^\circ$ (V) |
| :--- | ---: |
| $\text{Li}^+ + e^- \rightarrow \text{Li}$ | $-3.04$ |
| $\text{Zn}^{2+} + 2e^- \rightarrow \text{Zn}$ | $-0.76$ |
| $\text{Fe}^{2+} + 2e^- \rightarrow \text{Fe}$ | $-0.44$ |
| $\text{Cd}^{2+} + 2e^- \rightarrow \text{Cd}$ | $-0.40$ |
| $\text{Ni}^{2+} + 2e^- \rightarrow \text{Ni}$ | $-0.25$ |
| $2\text{H}^+ + 2e^- \rightarrow \text{H}_2$ | $0.00$ |
| $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$ | $+0.34$ |
| $\text{Fe}^{3+} + e^- \rightarrow \text{Fe}^{2+}$ | $+0.77$ |
| $\text{Ag}^+ + e^- \rightarrow \text{Ag}$ | $+0.80$ |
| $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$ | $+1.23$ |
| $\text{MnO}_4^- + 8\text{H}^+ + 5e^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$ | $+1.51$ |

More negative = stronger reducing agent. More positive = stronger oxidising agent.

$$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}\quad(\text{both as reduction potentials})$$

**EMF** is the potential difference between the electrodes when no current is drawn.

---

## 2. Nernst equation

From $\Delta G = \Delta G^\circ + RT\ln Q$ and $\Delta G = -nFE$:

$$-nFE = -nFE^\circ + RT\ln Q \quad\Rightarrow\quad E = E^\circ - \frac{RT}{nF}\ln Q$$

At 298 K:

$$E = E^\circ - \frac{0.0591}{n}\log_{10}Q$$

- $Q$ = products over reactants; pure solids and liquids are 1.
- For $\text{Zn} + \text{Cu}^{2+}$: $Q = [\text{Zn}^{2+}]/[\text{Cu}^{2+}]$.

### Equilibrium and Gibbs energy

At equilibrium $E = 0$ and $Q = K$:

$$\log K = \frac{nE^\circ}{0.0591}, \qquad \Delta G^\circ = -nFE^\circ$$

### Concentration cell

Same electrodes, different concentrations. $E^\circ = 0$:

$$E = \frac{0.0591}{n}\log\frac{c_{cathode}}{c_{anode}}$$

---

## 3. Potentiometry

**Potentiometry** measures the EMF of a cell at (nearly) zero current to find concentrations. It needs:

- an **indicator electrode** whose potential follows the analyte (Pt for redox, glass for pH),
- a **reference electrode** of constant potential (saturated calomel, $+0.244$ V, or Ag/AgCl).

### Iron in carbon steel with $\text{KMnO}_4$

1. Dissolve a weighed steel sample in acid and reduce all iron to $\text{Fe}^{2+}$; make up to a known volume.
2. Put an aliquot with dilute $\text{H}_2\text{SO}_4$ in a beaker with a Pt and a calomel electrode.
3. Add $\text{KMnO}_4$ in small portions, stir, read the EMF.
4. The sharp jump marks the end point. Locate it from the maximum of $\Delta E/\Delta V$.

$$\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \rightarrow \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$$

Potential along the titration (versus SHE, $[\text{H}^+] = 1$ M):

| Stage | Governing couple | Formula |
| :--- | :--- | :--- |
| Before end point, fraction $f$ titrated | Fe | $E = 0.771 + 0.0591\log\frac{f}{1-f}$ |
| Equivalence | both | $E = \frac{1(0.771) + 5(1.51)}{6} = 1.387$ V |
| After end point, $f > 1$ | Mn | $E = 1.51 + \frac{0.0591}{5}\log(f - 1)$ |

```python
import math

def E(f):
    if f < 1:
        return 0.771 + 0.05916 * math.log10(f / (1 - f))
    return 1.51 + 0.05916 / 5 * math.log10(f - 1)

for f in (0.50, 0.90, 0.99, 1.01, 1.10, 2.00):
    print(f"f = {f:4.2f}   E = {E(f):.3f} V")
print(f"equivalence E = {(0.771 + 5 * 1.51) / 6:.3f} V")
```

```text
f = 0.50   E = 0.771 V
f = 0.90   E = 0.827 V
f = 0.99   E = 0.889 V
f = 1.01   E = 1.486 V
f = 1.10   E = 1.498 V
f = 2.00   E = 1.510 V
equivalence E = 1.387 V
```

The jump from 0.89 V to 1.49 V across the end point is why no indicator is needed.

---

## 4. Worked examples

### Example 1: EMF with concentrations

$\text{Cd}\mid\text{Cd}^{2+}(0.010\ \text{M})\parallel\text{Cu}^{2+}(0.50\ \text{M})\mid\text{Cu}$

- Anode: $\text{Cd} \rightarrow \text{Cd}^{2+} + 2e^-$. Cathode: $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$.
- $E^\circ = 0.34 - (-0.40) = 0.74$ V
- $Q = [\text{Cd}^{2+}]/[\text{Cu}^{2+}] = 0.020$

$$E = 0.74 - \frac{0.0591}{2}\log 0.020 = 0.74 + 0.050 = 0.79\ \text{V}$$

$$\Delta G = -2(96485)(0.790) = -152.5\ \text{kJ mol}^{-1}$$

### Example 2: equilibrium constant of the Daniell reaction

$$\log K = \frac{2 \times 1.10}{0.0591} = 37.2, \qquad K \approx 1.5\times10^{37}$$

$$\Delta G^\circ = -2(96485)(1.10) = -212.3\ \text{kJ mol}^{-1}$$

### Example 3: concentration cell

$\text{Cu}\mid\text{Cu}^{2+}(0.001\ \text{M})\parallel\text{Cu}^{2+}(0.10\ \text{M})\mid\text{Cu}$:

$$E = \frac{0.0591}{2}\log\frac{0.10}{0.001} = 0.059\ \text{V}$$

### Example 4: iron content of steel

0.1020 g of steel is dissolved and made up to 100 mL. A 20.0 mL aliquot needs 17.90 mL of 0.0200 N $\text{KMnO}_4$.

- Fe equivalent mass = 55.845 (1 electron).
- Fe in aliquot $= 17.90 \times 0.0200 \times 10^{-3} \times 55.845 = 0.01999$ g
- In 100 mL: 0.09996 g
- $\%\,\text{Fe} = 0.09996/0.1020 \times 100 = 98.0\%$

---

## Electrodes for pH

### Example 5: hydrogen electrode with a calomel electrode

For $\text{Pt}, \text{H}_2 \mid \text{H}^+ \parallel \text{SCE}$ at 298 K, $E = 0.244 + 0.0591\,\text{pH}$. A reading of 0.472 V gives

$$\text{pH} = \frac{0.472 - 0.244}{0.0591} = 3.85$$

A glass electrode works on the same slope (about 59 mV per pH unit) but must be calibrated with buffers.

### Example 6: a cell with a gas electrode

$\text{Zn}\mid\text{Zn}^{2+}(0.10\ \text{M})\parallel\text{H}^+(0.010\ \text{M})\mid\text{H}_2(1\ \text{bar}), \text{Pt}$

$$E = 0.76 - \frac{0.0591}{2}\log\frac{0.10}{(0.010)^2} = 0.76 - 0.089 = 0.67\ \text{V}$$

---

## 5. Common mistakes

- Writing $E^\circ_{anode} - E^\circ_{cathode}$.
- Inverting $Q$. Check: more product ion must **lower** $E$.
- Using $n = 1$ for a two electron cell.
- Changing the sign of the anode potential and then also subtracting it.
- Using 0.0591 at a temperature other than 298 K.

---

## Exam notes

**Memorise**

- $E^\circ_{cell}$, Nernst equation, $\Delta G = -nFE$, $\log K = nE^\circ/0.0591$.
- Indicator and reference electrodes used for redox potentiometry.

**Likely questions**

1. *Derive the Nernst equation.* Substitute $\Delta G = -nFE$ into $\Delta G = \Delta G^\circ + RT\ln Q$.
2. *Why measure EMF at zero current?* Current causes $IR$ drop and polarisation, so the reading would be below the true EMF.
3. *Can $\text{CuSO}_4$ be stored in a zinc vessel?* No. $E^\circ$ for Zn reducing $\text{Cu}^{2+}$ is $+1.10$ V, so zinc dissolves.
4. *Advantage of potentiometric titration?* Works in coloured or turbid solutions, objective end point.
