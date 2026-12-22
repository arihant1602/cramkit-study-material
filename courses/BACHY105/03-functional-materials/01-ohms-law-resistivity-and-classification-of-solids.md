---
title: "Ohm Law, Resistivity and Classification of Solids"
summary: "Ohm law, resistance, resistivity and conductivity, band theory classification of metals, semiconductors and insulators, and solution conductometry."
---

# Ohm Law, Resistivity and Classification of Solids

## 1. Ohm law

At constant temperature, the current through a conductor is proportional to the potential difference:

$$V = IR$$

$V$ in volts, $I$ in amperes, $R$ in ohms. Materials that obey it are **ohmic**. Diodes and many semiconductor devices are not.

Microscopic form: $J = \sigma E_f$ (current density = conductivity times electric field).

---

## 2. Resistivity and conductivity

$R$ depends on shape as well as material:

$$R = \rho\frac{l}{A} \qquad\Rightarrow\qquad \rho = \frac{RA}{l}, \qquad \sigma = \frac1\rho$$

| Quantity | Depends on | SI unit |
| :--- | :--- | :--- |
| Resistance $R$ | material, shape, temperature | $\Omega$ |
| Resistivity $\rho$ | material, temperature | $\Omega\,\text{m}$ |
| Conductivity $\sigma$ | material, temperature | $\text{S m}^{-1}$ |

In terms of charge carriers:

$$\sigma = nq\mu$$

$n$ = carriers per m$^3$, $q$ = carrier charge, $\mu$ = **mobility** (drift velocity per unit field).

### Factors affecting resistivity of a metal

- **Temperature:** more lattice vibration, more scattering: $R_T = R_0[1 + \alpha(T - T_0)]$.
- **Impurities and alloying:** always raise $\rho$, even if the added metal is a good conductor (Matthiessen rule: $\rho = \rho_{thermal} + \rho_{impurity} + \rho_{defect}$).
- **Cold working and mechanical stress:** add defects, raise $\rho$. Annealing lowers it.

---

## 3. Band theory

In a solid, a huge number of atomic orbitals overlap, so sharp energy levels spread into **bands**.

- **Valence band (VB):** highest band occupied at 0 K.
- **Conduction band (CB):** next band, where electrons move freely.
- **Band gap** $E_g$: forbidden energy range between them.

```text
   Metal              Semiconductor            Insulator
 |  CB     |          |   CB      |          |   CB      |
 |#########| overlap  |           |          |           |
 |#########|          |  Eg ~ 1eV |          |  Eg > 4 eV|
 |  VB     |          |###########|          |           |
                      |   VB      |          |###########|
                                             |    VB     |
```

| Property | Metal (conductor) | Semiconductor | Insulator |
| :--- | :--- | :--- | :--- |
| Band gap | none (bands overlap or partly filled) | small, about 0.1 to 3 eV | large, above about 4 eV |
| Resistivity ($\Omega\,$m), rough range | $10^{-8}$ to $10^{-6}$ | $10^{-5}$ to $10^{5}$ | above $10^{8}$ |
| Effect of heating on $\rho$ | increases | decreases | decreases (slightly) |
| Temperature coefficient of resistance | positive | negative | negative |
| Carriers | electrons | electrons and holes | almost none |
| Examples | Cu, Ag, Al | Si, Ge, GaAs | diamond, glass, alumina |

The boundaries are approximate; there is no sharp line between a wide gap semiconductor and an insulator. **Superconductors** (zero resistance) are a separate class, treated in a later topic.

| Metal | $\rho$ at 20 $^\circ$C ($\mu\Omega$ cm) |
| :--- | :---: |
| Silver | 1.59 |
| Copper | 1.68 |
| Gold | 2.2 to 2.4 |
| Aluminium | 2.65 |

A good conducting material should also be ductile, corrosion resistant, easy to solder and cheap. That is why copper and aluminium are used for wiring rather than silver.

---

## 4. Conductance of solutions and conductometry

In a solution, **ions** carry the current. Define conductance $G = 1/R$ (siemens) and

$$\kappa = G \times \text{cell constant}, \qquad \text{cell constant} = l/A$$

The cell constant is found by calibrating with a standard KCl solution. Molar conductivity: $\Lambda_m = \kappa/c$.

At low concentration (Kohlrausch law): $\Lambda_m^\circ = \sum\nu_i\lambda_i^\circ$.

### Estimating sulfate in water by conductometric titration

Titrate the sample with $\text{BaCl}_2$:

$$\text{SO}_4^{2-} + \text{Ba}^{2+} \rightarrow \text{BaSO}_4\downarrow$$

- Before the end point, each $\text{SO}_4^{2-}$ removed is replaced by $2\text{Cl}^-$. Conductivity changes little (slight fall).
- After the end point, added $\text{Ba}^{2+}$ and $\text{Cl}^-$ stay in solution, so conductivity rises steeply.
- The **intersection** of the two straight lines is the end point.

Model: 20 mL of 0.005 M $\text{Na}_2\text{SO}_4$ plus 10 mL water, titrated with 0.10 M $\text{BaCl}_2$:

```python
lam = {"Na": 50.1, "Cl": 76.3, "halfSO4": 80.0, "halfBa": 63.6}   # S cm2 per mol of charge
n_so4 = 20 * 0.005          # mmol
V0, c_ba = 30.0, 0.10       # mL, mol/L

for v in (0.0, 0.4, 0.8, 1.0, 1.2, 1.6, 2.0):
    ba = c_ba * v                                   # mmol Ba2+ added
    total = (2 * n_so4 * lam["Na"] + 2 * ba * lam["Cl"]
             + 2 * max(n_so4 - ba, 0) * lam["halfSO4"]
             + 2 * max(ba - n_so4, 0) * lam["halfBa"])
    print(f"V = {v:3.1f} mL   kappa = {total / (V0 + v):.3f} mS/cm")
```

```text
V = 0.0 mL   kappa = 0.867 mS/cm
V = 0.4 mL   kappa = 0.846 mS/cm
V = 0.8 mL   kappa = 0.826 mS/cm
V = 1.0 mL   kappa = 0.815 mS/cm
V = 1.2 mL   kappa = 0.990 mS/cm
V = 1.6 mL   kappa = 1.331 mS/cm
V = 2.0 mL   kappa = 1.664 mS/cm
```

The break is at 1.0 mL. So $n(\text{SO}_4^{2-}) = 1.0 \times 0.10 = 0.10$ mmol $= 9.61$ mg in a 20 mL sample, which is 480 mg L$^{-1}$.

---

## 5. Worked examples

### Example 1: resistance of a copper wire

$l = 100$ m, diameter 1.00 mm, $\rho = 1.68\times10^{-8}\ \Omega$ m.

$$A = \pi(0.5\times10^{-3})^2 = 7.85\times10^{-7}\ \text{m}^2, \qquad R = \frac{(1.68\times10^{-8})(100)}{7.85\times10^{-7}} = 2.14\ \Omega$$

At 12 V: $I = 5.61$ A, power $V^2/R = 67.3$ W.

### Example 2: temperature effect

With $\alpha = 0.00386$ K$^{-1}$, at 75 $^\circ$C: $R = 2.14(1 + 0.00386 \times 55) = 2.59\ \Omega$.

### Example 3: electron mobility in copper

Free electron density $n = 8.49\times10^{28}$ m$^{-3}$:

$$\mu = \frac{1}{\rho ne} = 4.4\times10^{-3}\ \text{m}^2\text{V}^{-1}\text{s}^{-1}$$

---

## 6. Common mistakes

- Mixing $\Omega$ cm and $\Omega$ m ($1\ \Omega\,$m $= 100\ \Omega\,$cm).
- Using diameter instead of radius in $A$.
- Saying alloying a metal lowers its resistivity.
- Saying a semiconductor at 0 K conducts. A pure one is an insulator at 0 K.

---

## Exam notes

**Memorise**

- $V = IR$, $R = \rho l/A$, $\sigma = nq\mu$.
- Band diagrams and the three way comparison table.
- Conductometric titration shape for $\text{SO}_4^{2-}$ with $\text{BaCl}_2$.

**Likely questions**

1. *Why does metal resistance rise with temperature but semiconductor resistance fall?* In metals scattering grows while $n$ is fixed; in semiconductors $n$ grows exponentially.
2. *Difference between resistance and resistivity?* Resistance depends on dimensions; resistivity is a material property.
3. *A wire is stretched to twice its length at constant volume. New $R$?* $A$ halves and $l$ doubles, so $4R$.
4. *Why is AC used to measure solution conductivity?* To avoid electrolysis and polarisation at the electrodes.
