---
title: "Silicon Photovoltaic Solar Cells"
summary: "The photovoltaic effect, the p-n junction silicon cell, its construction, characteristics, efficiency calculation and losses."
---

# Silicon Photovoltaic Solar Cells

A **solar cell** converts light directly into electricity through the **photovoltaic effect**: absorbed photons create electron-hole pairs, and a built-in electric field separates them.

---

## 1. The p-n junction

- **n-type Si:** doped with a group 15 element (P, As). Extra electrons.
- **p-type Si:** doped with a group 13 element (B, Ga). Extra holes.

When joined, electrons diffuse into the p side and holes into the n side. They leave behind fixed charged ions: a **depletion region** with an **electric field pointing from n to p**. Diffusion stops when the field balances it.

```text
        sunlight
   |  |  |  |  |
   v  v  v  v  v
  ===== metal grid (front contact, -) =====
  [ antireflection coating                 ]
  [ n-type Si (thin)                       ]
  [ depletion region:  field n --> p       ]
  [ p-type Si (thick)                      ]
  ===== metal back contact (+) ============
```

---

## 2. Working, step by step

1. A photon with $h\nu \ge E_g$ is absorbed and lifts an electron to the conduction band, leaving a hole.
2. Pairs made in or near the depletion region are separated: electrons go to the n side, holes to the p side.
3. Charge builds up, giving a voltage.
4. With a load connected, electrons flow externally from n to p and recombine with holes.

### Photon energy condition

$$E = \frac{hc}{\lambda} \approx \frac{1240}{\lambda\,(\text{nm})}\ \text{eV}$$

For Si, $E_g = 1.12$ eV, so only $\lambda \le 1107$ nm is absorbed.

---

## 3. Current voltage behaviour

$$I = I_L - I_0\left(e^{qV/kT} - 1\right)$$

($I_L$: light generated current, $I_0$: dark saturation current.)

| Quantity | Meaning |
| :--- | :--- |
| $I_{sc}$ | current at $V = 0$ (short circuit) |
| $V_{oc}$ | voltage at $I = 0$ (open circuit) |
| $P_{max} = V_{mp}I_{mp}$ | best operating point |
| Fill factor | $FF = \dfrac{V_{mp}I_{mp}}{V_{oc}I_{sc}}$ |
| Efficiency | $\eta = \dfrac{V_{oc}I_{sc}FF}{P_{in}}$, $P_{in} = G \times \text{area}$ |

Standard test condition: irradiance $G = 1000$ W m$^{-2}$ (100 mW cm$^{-2}$), AM1.5 spectrum, 25 $^\circ$C.

```python
import numpy as np

q, k, T = 1.602e-19, 1.381e-23, 298.0
Vt = k * T / q                       # thermal voltage
IL, I0 = 0.036, 1.0e-12              # A, for a 1 cm2 cell (assumed)

V = np.linspace(0, 0.65, 6501)
I = IL - I0 * (np.exp(V / Vt) - 1)   # ideal diode, no resistances
P = V * I
Voc = Vt * np.log(IL / I0 + 1)
m = P.argmax()
FF = P[m] / (Voc * IL)
print(f"Voc = {Voc:.3f} V   Isc = {IL*1000:.1f} mA")
print(f"Vmp = {V[m]:.3f} V   Imp = {I[m]*1000:.1f} mA")
print(f"FF  = {FF:.3f}       efficiency at 100 mW/cm2 = {P[m]/0.100*100:.1f} %")
```

```text
Voc = 0.624 V   Isc = 36.0 mA
Vmp = 0.545 V   Imp = 34.4 mA
FF  = 0.833       efficiency at 100 mW/cm2 = 18.7 %
```

---

## 4. Types of silicon cells

| Type | Structure | Typical commercial module efficiency | Cost |
| :--- | :--- | :--- | :--- |
| Monocrystalline | one crystal | about 18 to 23% | highest |
| Polycrystalline | many grains | about 15 to 18% | medium |
| Amorphous thin film | no long range order, hydrogenated | about 6 to 9% | low material use |

Silicon has an **indirect** band gap, so it absorbs weakly and needs a thick wafer (about 150 to 200 micrometres). Amorphous Si absorbs strongly and can be very thin.

### Losses

- Photons below $E_g$ pass through.
- Excess energy above $E_g$ is lost as heat.
- Recombination, reflection, series resistance.
- The single junction theoretical ceiling (**Shockley-Queisser**) is about 33%; for silicon about 29% to 30%.
- Efficiency **falls** as temperature rises, mainly because $V_{oc}$ drops.

Cells are wired into **modules** and arrays; series raises voltage, parallel raises current.

---

## 5. Worked examples

### Example 1: cut-off wavelength

| Material | $E_g$ (eV) | $\lambda_{max}$ (nm) |
| :--- | :---: | :---: |
| Si | 1.12 | 1107 |
| GaAs | 1.4 | 886 |
| $\text{TiO}_2$ | 3.2 | 387 |

### Example 2: fill factor and efficiency

A 1 cm$^2$ cell: $V_{oc} = 0.62$ V, $I_{sc} = 36.0$ mA, $V_{mp} = 0.52$ V, $I_{mp} = 33.5$ mA, input 100 mW.

$$FF = \frac{0.52 \times 33.5}{0.62 \times 36.0} = 0.780, \qquad \eta = \frac{0.52\times 33.5}{100} = 17.4\%$$

---

## From sand to panel

1. Reduce silica with carbon to metallurgical grade silicon (about 98 to 99% pure).
2. Purify through trichlorosilane (Siemens process) to solar grade.
3. Grow a single crystal (Czochralski) or cast a polycrystalline ingot.
4. Saw into thin wafers and texture the surface to trap light.
5. Diffuse phosphorus into a boron doped wafer to form the junction.
6. Add the antireflection layer (silicon nitride) and screen print the contacts.

### Example 3: sizing a module

60 cells in series, each with $V_{oc} = 0.62$ V, give $V_{oc} = 37.2$ V. A 1.7 m$^2$ module of 19% efficiency at 1000 W m$^{-2}$ gives

$$P = 1000 \times 1.7 \times 0.19 = 323\ \text{W}$$

With 5 peak sun hours a day it delivers about 1.6 kWh, before wiring and inverter losses.

---

## 6. Common mistakes

- Saying light heats the cell to make current. It excites electrons.
- Saying the built-in field points from p to n. It points from n to p.
- Using $I_{sc}V_{oc}$ as the output power without the fill factor.
- Thinking a smaller band gap is always better. Voltage then drops.

---

## Exam notes

**Memorise**

- Construction diagram and four working steps.
- $FF$ and $\eta$ formulas; $E(\text{eV}) = 1240/\lambda(\text{nm})$.
- Mono, poly, amorphous comparison.

**Likely questions**

1. *Explain the photovoltaic effect in a silicon cell.* Absorption, pair generation, separation by junction field, collection.
2. *Why is silicon used?* Abundant, suitable gap, stable, mature processing.
3. *Why an antireflection coating?* Bare Si reflects about 30% or more of light.
4. *Why does efficiency have a limit?* Sub-gap photons are not absorbed and excess energy becomes heat.
