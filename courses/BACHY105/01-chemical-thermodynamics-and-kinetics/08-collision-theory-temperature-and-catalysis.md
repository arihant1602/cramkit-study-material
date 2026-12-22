---
title: "Collision Theory, Temperature Effect and Catalysis"
summary: "Collision theory of reaction rates, activation energy, the Arrhenius equation and how catalysts speed reactions, with numericals."
---

# Collision Theory, Temperature Effect and Catalysis

## 1. Collision theory

For a bimolecular gas reaction $A + B \rightarrow P$:

1. Molecules must **collide**.
2. The collision must have at least the **activation energy** $E_a$ along the line of centres.
3. The molecules must be **oriented** suitably.

A collision meeting all three is an **effective collision**.

$$k = P\,Z_{AB}\,e^{-E_a/RT}$$

For $k$ in L mol$^{-1}$ s$^{-1}$:

$$k = P\,\sigma\sqrt{\frac{8k_BT}{\pi\mu}}\,N_A\,e^{-E_a/RT}\times 1000$$

| Symbol | Meaning |
| :--- | :--- |
| $\sigma = \pi d^2$ | collision cross section (m$^2$), $d = r_A + r_B$ |
| $\mu = \dfrac{m_Am_B}{m_A + m_B}$ | reduced mass (kg) |
| $\sqrt{8k_BT/\pi\mu}$ | mean relative speed (m s$^{-1}$) |
| $e^{-E_a/RT}$ | fraction of collisions with enough energy |
| $P$ | steric (orientation) factor, usually below 1 |

### Limits

Works well for simple gas reactions. It treats molecules as hard spheres, cannot predict $P$ or $E_a$, and fails for complex molecules and solutions. **Transition state theory** improves on it.

```text
Energy
  |              transition state (activated complex)
  |                 _.-^-._
  |               /         \
  |   Ea(fwd)    /           \      Ea(rev)
  |             /             \
  |  reactants_/               \
  |                             \__ products      dH = Ea(fwd) - Ea(rev)
  +------------------------------------------ reaction coordinate
```

---

## 2. Effect of temperature

A common rule of thumb: rate grows 2 to 3 times for a 10 K rise near room temperature. The **temperature coefficient** is $k_{T+10}/k_T$.

The reason is not more collisions (they rise only as $\sqrt T$) but the sharp rise in the **fraction** of molecules with energy above $E_a$ (Maxwell-Boltzmann distribution).

### Arrhenius equation

$$k = A e^{-E_a/RT}$$

$$\ln k = \ln A - \frac{E_a}{RT}$$

A plot of $\ln k$ against $1/T$ is a straight line with slope $-E_a/R$ and intercept $\ln A$.

For two temperatures:

$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac1{T_1} - \frac1{T_2}\right)$$

---

## 3. Effect of catalysts

A **catalyst** changes the rate and is regenerated at the end. It gives a **new path with lower $E_a$**.

- Lowers $E_a$ for forward and reverse equally.
- Does **not** change $\Delta H$, $\Delta G$ or $K$. It only reaches equilibrium sooner.
- Small amounts act many times over. **Promoters** raise activity, **poisons** block it.

$$\frac{k_{cat}}{k_{uncat}} = e^{(E_a - E_a')/RT} \qquad (\text{same } A)$$

| Type | Description | Example |
| :--- | :--- | :--- |
| Homogeneous | same phase | $\text{H}^+$ in ester hydrolysis |
| Heterogeneous | different phase, surface action | Fe in Haber process, $\text{V}_2\text{O}_5$ in contact process |
| Enzyme | protein, very selective | catalase on $\text{H}_2\text{O}_2$ |
| Autocatalysis | a product catalyses | $\text{Mn}^{2+}$ in $\text{KMnO}_4$ and oxalic acid |

Surface catalysis steps: diffusion, adsorption, reaction on the surface, desorption, diffusion away.

```mermaid
flowchart LR
    R["Reactants"] -->|"high barrier"| P["Products"]
    R -->|"low barrier"| I["Catalyst intermediate"]
    I -->|"low barrier"| P
```

---

## 4. Worked examples

### Example 1: what $E_a$ doubles the rate from 298 to 308 K?

$$E_a = \frac{R\ln 2}{1/298 - 1/308} = 52.9\ \text{kJ mol}^{-1}$$

### Example 2: $E_a$ and $A$ from two rate constants

$\text{N}_2\text{O}_5$ decomposition: $k = 3.46\times10^{-5}$ s$^{-1}$ at 298 K and $1.50\times10^{-3}$ s$^{-1}$ at 328 K.

```python
import math

R = 8.314
T1, k1 = 298.0, 3.46e-5
T2, k2 = 328.0, 1.50e-3

Ea = R * math.log(k2 / k1) / (1 / T1 - 1 / T2)
A = k1 * math.exp(Ea / (R * T1))
k3 = A * math.exp(-Ea / (R * 313.0))
print(f"Ea = {Ea/1000:.1f} kJ/mol")
print(f"A  = {A:.2e} s^-1")
print(f"k(313 K) = {k3:.2e} s^-1")
```

```text
Ea = 102.1 kJ/mol
A  = 2.74e+13 s^-1
k(313 K) = 2.49e-04 s^-1
```

### Example 3: collision theory estimate

Molar masses 28 and 54 g mol$^{-1}$, $\sigma = 0.40$ nm$^2$, $T = 600$ K, $E_a = 100$ kJ mol$^{-1}$, $P = 0.10$.

- $\mu = 3.06\times10^{-26}$ kg
- mean relative speed $= 830$ m s$^{-1}$
- $Z = \sigma v N_A \times 1000 = 2.00\times10^{11}$ L mol$^{-1}$ s$^{-1}$
- $e^{-E_a/RT} = 1.97\times10^{-9}$ (about 2 collisions in a billion)
- $k = P Z e^{-E_a/RT} = 39$ L mol$^{-1}$ s$^{-1}$

### Example 4: how much a catalyst helps

For $\text{H}_2\text{O}_2$ decomposition at 298 K, typical textbook activation energies are about 76 kJ mol$^{-1}$ uncatalysed, 57 with iodide and 8 with catalase. With equal $A$:

- iodide: $e^{19000/(8.314\times298)} \approx 2.1\times10^{3}$ times faster
- catalase: $e^{68000/(8.314\times298)} \approx 8\times10^{11}$ times faster

These are estimates, since $A$ also differs in practice.

---

## Activation energy from a graph

### Example 5

$k = 2.5\times10^{-3}$ at 300 K and $2.0\times10^{-2}$ at 330 K. The two points on the $\ln k$ against $1/T$ line give

$$\text{slope} = \frac{\ln(2.0\times10^{-2}) - \ln(2.5\times10^{-3})}{1/330 - 1/300} = -6.86\times10^{3}\ \text{K}$$

$$E_a = -\text{slope}\times R = 57.1\ \text{kJ mol}^{-1}$$

### Reading a graph

- Steeper line: larger $E_a$, rate more sensitive to temperature.
- A catalyst gives a line with a smaller slope.
- The intercept at $1/T = 0$ is $\ln A$. It is a long extrapolation, so it is less accurate than the slope.

---

## 5. Common mistakes

- Using $E_a$ in kJ with $R$ in J.
- Saying a catalyst increases the yield at equilibrium.
- Saying temperature lowers $E_a$. It raises the fraction of molecules that cross it.
- Using $^\circ$C in Arrhenius.
- Writing the two temperature formula with $(1/T_2 - 1/T_1)$ and a positive sign.

---

## Exam notes

**Memorise**

- Three conditions for an effective collision; $k = PZe^{-E_a/RT}$.
- Arrhenius equation, its log form, plot and slope.
- Catalyst: lowers $E_a$, leaves $\Delta G$ and $K$ unchanged.

**Likely questions**

1. *Why does a small temperature rise change the rate so much?* The exponential fraction of molecules above $E_a$ grows sharply.
2. *Slope of $\ln k$ versus $1/T$ is $-6000$ K. $E_a$?* $6000 \times 8.314 = 49.9$ kJ mol$^{-1}$.
3. *What is the steric factor?* The fraction of energetic collisions that also have the right orientation.
4. *Does a catalyst change $\Delta H$?* No. Initial and final states are unchanged.
