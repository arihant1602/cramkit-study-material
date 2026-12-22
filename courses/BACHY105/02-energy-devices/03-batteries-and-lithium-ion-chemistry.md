---
title: "Batteries and the Chemistry of Lithium Ion Cells"
summary: "Primary, secondary, flow and reserve batteries, lithium ion electrode reactions and materials, capacity calculations and state of charge."
---

# Batteries and the Chemistry of Lithium Ion Cells

A **battery** is one or more galvanic cells used as a portable energy source. Cells in **series** add voltage. Cells in **parallel** add capacity.

---

## 1. Classification

| Class | Meaning | Examples |
| :--- | :--- | :--- |
| Primary | not rechargeable, reaction used once | Zn-C dry cell, alkaline $\text{Zn-MnO}_2$, Li-$\text{MnO}_2$ coin cell |
| Secondary | rechargeable (reversible reaction) | lead acid, Ni-Cd, Ni-MH, Li ion |
| Flow | reactants stored in external tanks and pumped | vanadium redox flow |
| Reserve | electrolyte kept apart until use | water activated, thermal batteries |

Fuel cells (next topic) are sometimes grouped with flow cells because reactants are fed continuously.

| Secondary system | Nominal voltage (V) | Note |
| :--- | :---: | :--- |
| Lead acid | 2.0 | heavy, cheap, high current |
| Ni-Cd | 1.2 | Cd is toxic, memory effect |
| Ni-MH | 1.2 | better capacity than Ni-Cd |
| Li ion | 3.6 to 3.7 (LFP about 3.2) | high energy density, needs protection circuit |

### Terms

- **Capacity:** charge delivered, in Ah or mAh. **Specific capacity:** per gram.
- **Energy:** capacity times voltage (Wh). **Energy density:** Wh per kg or per L.
- **C rate:** 1C discharges the rated capacity in 1 h.
- **Cycle life:** cycles until capacity falls to about 80%.
- **Coulombic efficiency:** charge out divided by charge in.

---

## 2. Lithium ion cell

Lithium is light and has the most negative $E^\circ$ ($-3.04$ V), so it gives high voltage. Li ion cells do **not** use lithium metal: Li$^+$ ions shuttle between two **intercalation** hosts (**rocking chair** battery). Intercalation is reversible insertion of ions between layers without destroying the structure.

```mermaid
flowchart LR
    A["Anode: graphite (LiC6) on Cu foil"] -->|"discharge: Li+ through electrolyte"| C["Cathode: LiCoO2 on Al foil"]
    C -->|"charge: Li+ back"| A
    A -->|"discharge: electrons through the load"| C
```

| Part | Material | Job |
| :--- | :--- | :--- |
| Anode | graphite on copper | stores Li when charged |
| Cathode | $\text{LiCoO}_2$ on aluminium | Li source |
| Electrolyte | $\text{LiPF}_6$ in organic carbonates (ethylene, dimethyl carbonate) | carries Li$^+$ |
| Separator | porous polyethylene or polypropylene | stops short circuit, passes ions |

Water cannot be used: it would be electrolysed at these voltages.

### Reactions (discharge, left to right)

Anode (oxidation):

$$\text{Li}_x\text{C}_6 \rightarrow \text{C}_6 + x\text{Li}^+ + xe^-$$

Cathode (reduction):

$$\text{Li}_{1-x}\text{CoO}_2 + x\text{Li}^+ + xe^- \rightarrow \text{LiCoO}_2$$

Overall:

$$\text{Li}_x\text{C}_6 + \text{Li}_{1-x}\text{CoO}_2 \underset{\text{charge}}{\overset{\text{discharge}}{\rightleftharpoons}} \text{C}_6 + \text{LiCoO}_2$$

Cobalt goes $+4 \rightarrow +3$ on discharge.

### Solid electrolyte interphase (SEI)

In the first charge, some electrolyte is reduced on graphite and forms a thin film. It passes Li$^+$ but not electrons, protecting the anode. It consumes some lithium for good.

### Cathode and anode choices

| Material | Theoretical capacity (mAh g$^{-1}$) | Remarks |
| :--- | :---: | :--- |
| $\text{LiCoO}_2$ | 274 (about 140 to 200 usable) | costly Co, unstable if over-charged |
| $\text{LiMn}_2\text{O}_4$ (spinel) | 148 | cheap, safer, fades |
| $\text{LiFePO}_4$ (olivine) | 170 | very safe, long life, lower voltage |
| Graphite ($\text{LiC}_6$) | 372 | standard anode |
| Silicon ($\text{Li}_{15}\text{Si}_4$) | 3578 | about 300% volume swelling |

### Why it can fail

Over-charge or damage leads to lithium plating, dendrites, short circuit and **thermal runaway**.

---

## 3. State of charge (SOC)

**SOC** is the remaining charge as a percentage of full capacity. Depth of discharge DOD = 100 - SOC.

| Method | How | Limitation |
| :--- | :--- | :--- |
| Open circuit voltage | rest the cell, read $V$, look up a curve | needs rest; flat curve for LFP |
| Coulomb counting | integrate current over time | errors accumulate |
| Impedance | AC response of the cell | needs equipment |
| Model or filter based | combine voltage and current (Kalman filter) | needs a good model |

$$\text{SOC}(t) = \text{SOC}(0) - \frac{100}{C_{rated}}\int_0^t I\,dt \quad (I > 0 \text{ on discharge})$$

For lead acid, electrolyte density also indicates SOC because $\text{H}_2\text{SO}_4$ is consumed on discharge.

---

## 4. Worked examples

### Example 1: theoretical capacity

$$q = \frac{nF}{3.6\,M}\ \text{mAh g}^{-1}$$

For $\text{LiCoO}_2$, $M = 97.87$, $n = 1$: $q = 96485/(3.6 \times 97.87) = 274$ mAh g$^{-1}$.

For graphite, one Li per $\text{C}_6$ ($M = 72.07$): $q = 372$ mAh g$^{-1}$.

### Example 2: balancing the two electrodes

Using practical values 140 (cathode) and 360 (anode) mAh g$^{-1}$, per gram of total active material:

$$\frac{1}{q} = \frac1{140} + \frac1{360} \Rightarrow q = 100.8\ \text{mAh g}^{-1}$$

At 3.7 V this is 373 Wh per kg of **active material**. A real cell with casing, foils and electrolyte gets much less.

### Example 3: energy of a cell

A 3000 mAh, 3.6 V cell of mass 45 g: energy $= 3.0 \times 3.6 = 10.8$ Wh, so $10.8/0.045 = 240$ Wh kg$^{-1}$.

### Example 4: coulomb counting

A 3.0 Ah cell at 80% SOC supplies 1.5 A for 40 min.

$$\text{charge} = 1.5 \times \tfrac{40}{60} = 1.0\ \text{Ah} = 33.3\% \Rightarrow \text{SOC} = 80 - 33.3 = 46.7\%$$

---

## Other common batteries

| Battery | Discharge reaction |
| :--- | :--- |
| Lead acid | $\text{Pb} + \text{PbO}_2 + 2\text{H}_2\text{SO}_4 \rightarrow 2\text{PbSO}_4 + 2\text{H}_2\text{O}$ |
| Ni-Cd | $\text{Cd} + 2\text{NiO(OH)} + 2\text{H}_2\text{O} \rightarrow \text{Cd(OH)}_2 + 2\text{Ni(OH)}_2$ |
| Ni-MH | $\text{MH} + \text{NiO(OH)} \rightarrow \text{M} + \text{Ni(OH)}_2$ |
| Alkaline cell | $\text{Zn} + 2\text{MnO}_2 \rightarrow \text{ZnO} + \text{Mn}_2\text{O}_3$ |

### Example 5: a vehicle pack

96 series groups of 3.65 V, each group made of three 40 Ah cells in parallel:

- pack voltage $= 96 \times 3.65 = 350$ V
- capacity $= 3 \times 40 = 120$ Ah
- energy $= 350.4 \times 120 = 42.0$ kWh

A **battery management system** watches each group's voltage and temperature, estimates SOC and balances the cells.

---

## 5. Common mistakes

- Saying Li ion cells contain lithium metal.
- Swapping the electrode reactions. On discharge Li leaves graphite.
- Calling the Cu foil the cathode collector. Cu is on the anode, Al on the cathode.
- Confusing mAh (charge) with Wh (energy).

---

## Exam notes

**Memorise**

- Classification with examples.
- Li ion anode, cathode and overall reactions; electrolyte $\text{LiPF}_6$ in carbonates.
- Capacity formula and definitions of SOC, C rate, energy density.

**Likely questions**

1. *Explain the working of a Li ion battery.* Charging pushes Li$^+$ from the oxide into graphite; discharge reverses it while electrons drive the load.
2. *Why an organic electrolyte?* Water decomposes above about 1.23 V and reacts with lithiated graphite.
3. *Primary versus secondary?* Secondary reactions are reversible by charging.
4. *Why is SEI needed and harmful?* It protects the electrolyte from further reduction, but uses up lithium in forming.
