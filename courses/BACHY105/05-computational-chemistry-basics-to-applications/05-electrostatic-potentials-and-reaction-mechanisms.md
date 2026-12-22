---
title: "Electrostatic Potential Maps and Reaction Mechanisms"
summary: "Molecular electrostatic potential and how to read its map, transition states, reaction coordinates, activation energies and computing mechanisms."
---

# Electrostatic Potential Maps and Reaction Mechanisms

## 1. Molecular electrostatic potential (MEP)

The **electrostatic potential** at a point is the energy a tiny positive test charge would have there:

$$V(\mathbf r) = \frac{1}{4\pi\varepsilon_0}\left[\sum_A\frac{Z_Ae}{\mid\mathbf R_A - \mathbf r\mid} - e\int\frac{\rho(\mathbf r')}{\mid\mathbf r' - \mathbf r\mid}d\mathbf r'\right]$$

The first term is from nuclei (positive), the second from electrons (negative), with $\rho$ the number density of electrons.

It is usually painted on a constant electron density surface.

| Colour (usual) | Potential | Electrons | Attacked by |
| :--- | :--- | :--- | :--- |
| Red | most negative | rich | electrophiles |
| Yellow, green | near neutral | | |
| Blue | most positive | poor | nucleophiles |

Examples:

- **Water:** red over O, blue over the H atoms.
- **Formaldehyde:** red at O, blue at C and H: nucleophiles attack the carbonyl carbon.
- **Benzene:** negative above and below the ring face (the $\pi$ cloud).

Uses: predicting reactive sites, hydrogen bonding, drug-receptor recognition. It is related to, but not the same as, **atomic partial charges** (which depend on the scheme used).

---

## 2. Reaction mechanism on the PES

A mechanism is the path from reactants to products through **transition states** and **intermediates**.

```text
 E
 |            TS1
 |           /  \              TS2
 |          /    \            /  \
 |         /      \__INT_____/    \
 | R______/                        \
 |                                  \______ P
 +------------------------------------------- reaction coordinate
```

| | Transition state | Intermediate |
| :--- | :--- | :--- |
| Position | energy maximum along the path | minimum between two TS |
| Imaginary frequencies | 1 | 0 |
| Can be detected or isolated | only fleeting | in principle yes |

The step with the highest point relative to what came before controls the rate.

### Computing a mechanism

1. Optimise reactants and products.
2. Guess and locate the transition state (saddle point search, or nudged elastic band).
3. Frequency check: exactly one imaginary mode, moving along the bond being made or broken.
4. Follow the **intrinsic reaction coordinate (IRC)** downhill both ways to confirm which minima it joins.
5. Compare barriers and overall $\Delta G$.

### Rate from the barrier (transition state theory)

$$k = \frac{k_BT}{h}e^{-\Delta G^\ddagger/RT}$$

(for a unimolecular step, transmission coefficient 1).

```python
import math

kB, h, R, T = 1.380649e-23, 6.626e-34, 8.314, 298.0
for dG in (60e3, 80e3, 100e3):
    k = kB * T / h * math.exp(-dG / (R * T))
    print(f"dG‡ = {dG/1000:3.0f} kJ/mol   k = {k:.2e} s^-1   t1/2 = {math.log(2)/k:.2e} s")
```

```text
dG‡ =  60 kJ/mol   k = 1.89e+02 s^-1   t1/2 = 3.67e-03 s
dG‡ =  80 kJ/mol   k = 5.89e-02 s^-1   t1/2 = 1.18e+01 s
dG‡ = 100 kJ/mol   k = 1.84e-05 s^-1   t1/2 = 3.77e+04 s
```

A 20 kJ mol$^{-1}$ change in barrier alters the rate about 3000 times. This is why small errors in computed energies matter.

---

## 3. Example mechanism: $\text{S}_\text{N}2$

$$\text{OH}^- + \text{CH}_3\text{Br} \rightarrow \text{CH}_3\text{OH} + \text{Br}^-$$

- MEP: $\text{OH}^-$ is strongly negative; C of $\text{CH}_3\text{Br}$ is attacked from the side opposite Br.
- One transition state, five coordinate carbon, $[\text{HO}\cdots\text{CH}_3\cdots\text{Br}]^-$.
- Configuration inverts; rate $= k[\text{OH}^-][\text{CH}_3\text{Br}]$.
- The imaginary mode is the O-C forming and C-Br breaking motion.

Compare $\text{S}_\text{N}1$: two steps with a carbocation intermediate.

### Catalysis in computation

Compare the profile with and without the catalyst: the catalysed path has a lower highest barrier and the same end points.

---

## 4. Worked examples

### Example 1: barriers from a profile

Relative energies: R 0, TS1 85, INT 30, TS2 70, P $-40$ kJ mol$^{-1}$.

- Step 1 barrier: 85. Step 2 barrier: $70 - 30 = 40$.
- Rate determining: step 1.
- Overall $\Delta E = -40$ (exothermic).
- Reverse barrier of the whole reaction: $85 - (-40) = 125$.

### Example 2: Hammond postulate

An exothermic step has an early transition state that resembles the reactants; an endothermic step has a late one resembling the products.

---

## Charges, dipoles and barriers from data

### Example 3: ionic character of HCl

If HCl (bond length 127.5 pm) were fully ionic its dipole moment would be $er = 6.12$ D. The measured value is about 1.08 D, so the ionic character is about $1.08/6.12 = 18\%$. On the MEP map, Cl is the negative end and H the positive end.

### Example 4: barrier from a rate constant

A unimolecular step has $k = 1.0\times10^{-3}$ s$^{-1}$ at 298 K:

$$\Delta G^\ddagger = -RT\ln\frac{kh}{k_BT} = 90.1\ \text{kJ mol}^{-1}$$

---

## 5. Common mistakes

- Reading red as positive.
- Confusing intermediate with transition state.
- Using electronic energy differences as free energy barriers without thermal and entropy corrections.
- Ignoring the solvent for ionic reactions.

---

## Exam notes

**Memorise**

- MEP definition and colour code.
- TS versus intermediate; IRC; $k = (k_BT/h)e^{-\Delta G^\ddagger/RT}$.

**Likely questions**

1. *What does an MEP map show?* Regions of electron richness and poverty, hence sites of attack.
2. *How is a computed TS verified?* One imaginary frequency plus an IRC to the right reactant and product.
3. *Rate determining step?* The one with the highest energy transition state along the path.
4. *Does a catalyst alter the MEP of products or $\Delta G$?* It lowers the barrier, not $\Delta G$.
