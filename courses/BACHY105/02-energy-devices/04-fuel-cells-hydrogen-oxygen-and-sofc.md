---
title: "Fuel Cells: Hydrogen Oxygen and Solid Oxide"
summary: "Working, reactions, materials, efficiency and uses of the hydrogen oxygen fuel cell and the solid oxide fuel cell."
---

# Fuel Cells: Hydrogen Oxygen and Solid Oxide

A **fuel cell** is a galvanic cell in which the fuel and oxidant are **supplied continuously** from outside. It converts chemical energy directly into electricity, without burning. It never "runs flat" while fed.

---

## 1. Parts common to all fuel cells

- **Anode:** fuel is oxidised.
- **Cathode:** oxygen (usually from air) is reduced.
- **Electrolyte:** passes ions, blocks electrons and gas.
- **Catalyst, gas diffusion layers, interconnects** that stack cells in series.

---

## 2. Hydrogen oxygen fuel cell

Overall: $\text{H}_2 + \tfrac12\text{O}_2 \rightarrow \text{H}_2\text{O}$, $E^\circ = 1.23$ V.

| | Alkaline (KOH electrolyte) | Acidic or PEM |
| :--- | :--- | :--- |
| Anode | $2\text{H}_2 + 4\text{OH}^- \rightarrow 4\text{H}_2\text{O} + 4e^-$ | $2\text{H}_2 \rightarrow 4\text{H}^+ + 4e^-$ |
| Cathode | $\text{O}_2 + 2\text{H}_2\text{O} + 4e^- \rightarrow 4\text{OH}^-$ | $\text{O}_2 + 4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2\text{O}$ |
| Ion that moves | $\text{OH}^-$, cathode to anode | $\text{H}^+$, anode to cathode |
| Water forms at | anode | cathode |
| Temperature | about 60 to 90 $^\circ$C | about 60 to 80 $^\circ$C (PEM) |
| Catalyst | Pt or Ni | Pt on carbon |

```text
   H2 in --> | anode |  electrolyte / membrane  | cathode | <-- O2 or air in
             | (Pt)  |   ions cross here        |  (Pt)   |
                 \________ electrons through the load ________/
```

**PEM** = proton exchange membrane (such as Nafion). The alkaline cell was used in Apollo spacecraft, which also drank the water produced. Its weakness: $\text{CO}_2$ turns KOH into carbonate.

---

## 3. Solid oxide fuel cell (SOFC)

Electrolyte: a solid ceramic, usually **yttria stabilised zirconia (YSZ)**. Doping $\text{ZrO}_2$ with $\text{Y}_2\text{O}_3$ creates **oxygen vacancies**, and $\text{O}^{2-}$ ions hop through them when hot (about 600 to 1000 $^\circ$C).

| Part | Typical material |
| :--- | :--- |
| Anode | Ni-YSZ cermet |
| Cathode | strontium doped lanthanum manganite (LSM) |
| Electrolyte | YSZ |
| Interconnect | doped lanthanum chromite, or ferritic steel at lower $T$ |

Reactions:

- Cathode: $\tfrac12\text{O}_2 + 2e^- \rightarrow \text{O}^{2-}$
- Anode: $\text{H}_2 + \text{O}^{2-} \rightarrow \text{H}_2\text{O} + 2e^-$
- With CO: $\text{CO} + \text{O}^{2-} \rightarrow \text{CO}_2 + 2e^-$

$\text{O}^{2-}$ moves from **cathode to anode**, and water forms at the **anode**.

### Why high temperature is useful and harmful

| Advantages | Disadvantages |
| :--- | :--- |
| No precious metal catalyst | Slow start up |
| Fuel flexible: $\text{H}_2$, CO, reformed natural gas | Thermal stress, sealing problems |
| Hot exhaust can run a turbine or heat buildings | Costly materials |
| No liquid electrolyte to leak | Carbon deposition on Ni with hydrocarbons |

---

## 4. Efficiency

$$\eta_{max} = \frac{\Delta G}{\Delta H}$$

For $\text{H}_2$ and $\text{O}_2$ at 298 K (liquid water): $\Delta G = -237.1$ kJ, $\Delta H = -285.8$ kJ, so

$$E^\circ = \frac{237100}{2 \times 96485} = 1.229\ \text{V}, \qquad \eta_{max} = 83\%$$

It is **not** limited by the Carnot factor, because no heat engine is involved. Real voltage is lower (about 0.6 to 0.8 V under load) due to activation, ohmic and mass transport losses.

```mermaid
xychart-beta
    title "Schematic fuel cell voltage against current"
    x-axis "current density" ["0", "low", "mid", "high", "limit"]
    y-axis "cell voltage (V)" 0 --> 1.2
    line [1.0, 0.82, 0.70, 0.58, 0.30]
```

At higher temperature the reversible voltage falls: for steam at 1000 K ($\Delta G = -192.6$ kJ), $E = 0.998$ V. SOFCs make up for it with faster kinetics and usable waste heat.

---

## 5. Uses and limits

- Spacecraft, buses, trucks, forklifts, backup and stationary power.
- Limits: hydrogen production and storage, cost, durability.
- Product is water. The overall environmental benefit depends on how the hydrogen was made.

---

## 6. Worked examples

### Example 1: hydrogen consumption

A cell delivers 100 A.

- $n(\text{H}_2)$ per second $= I/2F = 100/192970 = 5.18\times10^{-4}$ mol
- per hour: 3.76 g of $\text{H}_2$, giving 33.6 g (about 34 mL) of water

### Example 2: power and efficiency at operating voltage

At 0.70 V and 100 A: $P = 70$ W per cell. Based on $\Delta H$ (1.481 V equivalent), efficiency $= 0.70/1.481 = 47\%$. A 100 cell stack in series gives 70 V and 7 kW.

### Example 3: high temperature limit

At 1000 K, $\Delta G = -192.6$ kJ and $\Delta H = -247.9$ kJ, so $\eta_{max} = 192.6/247.9 = 78\%$.

---

## The wider family

| Type | Electrolyte | Moving ion | Temperature ($^\circ$C, about) |
| :--- | :--- | :---: | :---: |
| Alkaline (AFC) | KOH solution | $\text{OH}^-$ | 60 to 90 |
| Proton exchange membrane (PEMFC) | polymer | $\text{H}^+$ | 60 to 80 |
| Phosphoric acid (PAFC) | $\text{H}_3\text{PO}_4$ | $\text{H}^+$ | 150 to 200 |
| Molten carbonate (MCFC) | alkali carbonate melt | $\text{CO}_3^{2-}$ | about 650 |
| Solid oxide (SOFC) | YSZ ceramic | $\text{O}^{2-}$ | 600 to 1000 |

### Example 4: energy from a hydrogen tank

A vehicle carries 5.0 kg of $\text{H}_2$, which is 2480 mol. At 0.70 V per cell:

$$E = 2FnV = 2(96485)(2480)(0.70) = 335\ \text{MJ} = 93\ \text{kWh}$$

The reversible maximum, $n\lvert\Delta G\rvert = 2480 \times 237.1$ kJ, is 588 MJ.

---

## 7. Common mistakes

- Saying a fuel cell stores energy. It converts fuel fed to it.
- In SOFC, saying $\text{H}^+$ crosses the electrolyte. It is $\text{O}^{2-}$.
- Applying $1 - T_c/T_h$ to a fuel cell.
- Using $n = 4$ with a per mole of $\text{H}_2$ value of $\Delta G$. Per $\text{H}_2$, $n = 2$.

---

## Exam notes

**Memorise**

- Both electrode reactions for alkaline, acidic and SOFC cells.
- YSZ electrolyte, Ni-YSZ anode, LSM cathode.
- $E^\circ = 1.23$ V, $\eta_{max} = \Delta G/\Delta H = 83\%$.

**Likely questions**

1. *Fuel cell versus battery?* Reactants are external and continuous versus stored inside.
2. *Why does SOFC run hot?* $\text{O}^{2-}$ conduction in the ceramic is fast enough only at high temperature.
3. *Why can SOFC use CO?* At that temperature CO is oxidised readily and does not poison Ni the way it poisons Pt in cold cells.
4. *Why is the real voltage below 1.23 V?* Activation, resistance and concentration losses, plus gas crossover.
