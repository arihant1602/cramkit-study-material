---
title: "Photoelectrochemical and Dye Sensitized Solar Cells"
summary: "Semiconductor liquid junction cells, water splitting, and the construction, electron flow and testing of dye sensitized solar cells."
---

# Photoelectrochemical and Dye Sensitized Solar Cells

A silicon cell uses a solid-solid junction. Here one side of the junction is a **liquid electrolyte**.

---

## 1. Photoelectrochemical (PEC) cell

A PEC cell has at least one **semiconductor electrode** in an electrolyte, a counter electrode, and light.

At the semiconductor-liquid contact, charge transfers until the Fermi level matches the solution potential. This causes **band bending** and a field in a **space charge region**. Light creates pairs, the field separates them.

For an n-type photoanode:

- holes go to the surface and **oxidise** a species in solution,
- electrons go through the bulk and external wire to the counter electrode and **reduce** a species.

| PEC type | What happens | Output |
| :--- | :--- | :--- |
| Regenerative (photovoltaic) | the same redox couple is oxidised at one electrode and reduced at the other; no net change | electricity |
| Photosynthetic (photoelectrolysis) | net chemical change, for example water splitting | stored fuel |

### Water splitting on $\text{TiO}_2$ (Fujishima and Honda, 1972)

- Photoanode: $2\text{H}_2\text{O} + 4h^+ \rightarrow \text{O}_2 + 4\text{H}^+$
- Pt cathode: $4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2$

Requirements for the semiconductor:

- $E_g$ above 1.23 eV (in practice about 1.6 to 2.4 eV because of losses),
- conduction band edge above (more negative than) the $\text{H}^+/\text{H}_2$ level,
- valence band edge below (more positive than) the $\text{O}_2/\text{H}_2\text{O}$ level,
- stable against **photocorrosion**.

$\text{TiO}_2$ is stable but its gap (3.2 eV) uses only UV, a few percent of sunlight.

---

## 2. Dye sensitized solar cell (DSSC, Gratzel cell, 1991)

Idea: split the two jobs. A **dye** absorbs light, and a wide gap semiconductor **carries** the electrons.

| Component | Material | Job |
| :--- | :--- | :--- |
| Transparent electrodes | FTO (fluorine doped tin oxide) glass | lets light in, conducts |
| Photoanode | nanoporous $\text{TiO}_2$ film | huge area for dye, carries electrons |
| Sensitiser | ruthenium complex (N719, N3) or natural dye (anthocyanin) | absorbs visible light |
| Electrolyte | $\text{I}^-/\text{I}_3^-$ in organic solvent | regenerates the dye |
| Counter electrode | Pt or carbon coated FTO | returns electrons to the electrolyte |

```mermaid
flowchart LR
    L["Light"] --> D["Dye excited: S to S*"]
    D -->|"1 injects electron"| T["TiO2 conduction band"]
    T -->|"2 through film to FTO"| X["External load"]
    X --> C["Counter electrode"]
    C -->|"3 reduces I3- to I-"| E["Electrolyte"]
    E -->|"4 I- gives electron back to dye"| D
```

### Reactions

1. $S + h\nu \rightarrow S^*$
2. $S^* \rightarrow S^+ + e^-(\text{TiO}_2)$
3. $2S^+ + 3\text{I}^- \rightarrow 2S + \text{I}_3^-$
4. $\text{I}_3^- + 2e^-(\text{Pt}) \rightarrow 3\text{I}^-$

No net chemical change: the cell is regenerative.

**Losses:** electrons in $\text{TiO}_2$ recombining with $S^+$ or with $\text{I}_3^-$; the dye falling back without injecting.

$V_{oc}$ is set by the difference between the Fermi level of $\text{TiO}_2$ and the redox potential of the electrolyte (typically about 0.7 V).

### Building one in the lab

1. Coat $\text{TiO}_2$ paste on FTO (doctor blade with tape spacers), sinter at about 450 $^\circ$C.
2. Soak in dye solution; rinse.
3. Coat the second glass with carbon (soot or graphite) or Pt.
4. Clamp the two face to face, add iodide-iodine electrolyte.
5. Illuminate and record $V_{oc}$, $I_{sc}$ and the $I$-$V$ curve with a variable resistor.

---

## 3. Comparison

| Feature | Si photovoltaic | DSSC | PEC water splitting |
| :--- | :--- | :--- | :--- |
| Junction | solid p-n | semiconductor, dye, liquid | semiconductor, liquid |
| Light absorber | Si | dye | semiconductor |
| Charge separation | built-in field | fast injection (kinetic) | space charge field |
| Product | electricity | electricity | hydrogen and oxygen |
| Typical efficiency | about 15 to 23% | about 7 to 12% in the lab, natural dyes far lower | low, research stage |
| Strength | mature, durable | cheap, works in diffuse light, can be coloured | stores energy as fuel |
| Weakness | costly processing | electrolyte leaks, dye degrades | corrosion, efficiency |

---

## 4. Worked examples

### Example 1: DSSC efficiency

$V_{oc} = 0.72$ V, $J_{sc} = 15.0$ mA cm$^{-2}$, $FF = 0.70$, input 100 mW cm$^{-2}$.

$$\eta = \frac{0.72 \times 15.0 \times 0.70}{100} = 7.6\%$$

### Example 2: light limits

- $\text{TiO}_2$ ($E_g = 3.2$ eV) absorbs below $1240/3.2 = 388$ nm only. This is why a dye is needed.
- A dye with a 1.75 eV gap absorbs up to $1240/1.75 = 709$ nm, covering most visible light.

---

## Analysing a measured current voltage curve

### Example 3

A home made cell of 1 cm$^2$ under 100 mW cm$^{-2}$ gives:

| $V$ (V) | 0 | 0.20 | 0.40 | 0.50 | 0.55 | 0.60 | 0.70 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $I$ (mA) | 12.0 | 11.9 | 11.6 | 10.8 | 9.8 | 7.9 | 0 |
| $P = VI$ (mW) | 0 | 2.38 | 4.64 | 5.40 | 5.39 | 4.74 | 0 |

- $I_{sc} = 12.0$ mA, $V_{oc} = 0.70$ V, $P_{max} = 5.40$ mW
- $FF = 5.40/(0.70 \times 12.0) = 0.64$
- $\eta = 5.40/100 = 5.4\%$

To improve: a thicker porous $\text{TiO}_2$ film (more dye), a blocking layer on FTO (less recombination) and a Pt counter electrode (lower resistance).

---

## 5. Common mistakes

- Saying $\text{TiO}_2$ absorbs the visible light in a DSSC. The dye does.
- Reversing $\text{I}^-$ and $\text{I}_3^-$: $\text{I}^-$ reduces the dye; $\text{I}_3^-$ is reduced at the counter electrode.
- Saying a DSSC is a p-n junction cell.
- Confusing a regenerative cell with water splitting.

---

## Exam notes

**Memorise**

- DSSC parts, the four reactions and the electron path.
- Regenerative versus photosynthetic PEC cells.
- Water splitting needs 1.23 eV plus losses.

**Likely questions**

1. *Explain the construction and working of a DSSC.* Table of parts plus the four steps.
2. *Why nanocrystalline $\text{TiO}_2$?* The porous film holds about a thousand times more dye than a flat surface.
3. *Role of the iodide couple?* Returns the dye to its ground state and carries charge from the counter electrode.
4. *Why is $\text{TiO}_2$ alone poor for solar water splitting?* Its wide gap absorbs only UV.
