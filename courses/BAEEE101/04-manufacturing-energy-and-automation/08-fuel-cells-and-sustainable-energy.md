---
title: "Fuel Cells and Sustainable Energy Technologies"
summary: "How a hydrogen fuel cell works, its types and efficiency, and the main sustainable energy technologies and storage."
---

# Fuel Cells and Sustainable Energy Technologies

## 1. Fuel cell

A **fuel cell** converts the chemical energy of a fuel directly into electricity by an electrochemical reaction. It works like a battery that never runs down **as long as fuel is supplied**. There is no combustion, so it is not limited by the Carnot efficiency.

### PEM hydrogen fuel cell

```text
               e- --->   external load   ---> e-
                |                              |
        +-------+------+-----------+-----------+------+
  H2 -->|    ANODE     |    PEM    |     CATHODE      |<-- O2 (air)
        |  H2 splits   | H+ passes |  O2 + H+ + e-    |
        |              |   --->    |                  |--> H2O + heat
        +--------------+-----------+------------------+
```

| Electrode | Reaction |
| :--- | :--- |
| Anode (negative) | $H_2 \to 2H^+ + 2e^-$ |
| Cathode (positive) | $\tfrac12 O_2 + 2H^+ + 2e^- \to H_2O$ |
| Overall | $H_2 + \tfrac12 O_2 \to H_2O$ |

The membrane lets **protons** through but forces **electrons** round the outer circuit. A platinum catalyst speeds the reactions. Cells are stacked in series to raise the voltage.

### Types

| Type | Electrolyte | Temperature (approx.) | Use |
| :--- | :--- | :--- | :--- |
| PEMFC | Polymer membrane | 60 to 80 °C | Vehicles, portable |
| AFC | Potassium hydroxide | 60 to 90 °C | Space craft |
| PAFC | Phosphoric acid | 150 to 200 °C | Buildings |
| MCFC | Molten carbonate | About 650 °C | Large plants |
| SOFC | Solid ceramic oxide | 600 to 1000 °C | Stationary power, CHP |
| DMFC | Polymer, methanol fuel | 60 to 120 °C | Small devices |

### Worked example 1: ideal voltage

For water formed as liquid at 25 °C: $\Delta G = -237.1$ kJ/mol, $\Delta H = -285.8$ kJ/mol, $F = 96\,485$ C/mol, $n = 2$.

$$E = \frac{-\Delta G}{nF} = \frac{237100}{2 \times 96485} = 1.23\ \text{V}$$

Maximum efficiency $= \Delta G/\Delta H = 83\%$.

### Worked example 2: real cell and stack

A working cell at 0.7 V has efficiency $0.7/1.48 = 47\%$ (1.48 V corresponds to $\Delta H$). A 70 V stack needs 100 such cells.

A 50 kW stack at 0.7 V per cell uses hydrogen at $\dfrac{P}{0.7 \times 2F} \times 2.016 = 0.746$ g/s, about 2.7 kg/h.

**Advantages:** efficient, quiet, only water at point of use, modular. **Limits:** cost, hydrogen storage, catalyst, fuel infrastructure. Hydrogen is only as clean as the way it is made: **green** (electrolysis with renewables), **grey** (from natural gas), **blue** (grey with carbon capture).

## 2. Sustainable energy

**Sustainable** energy meets present needs without harming the ability of future generations to meet theirs.

**Criteria:** low greenhouse emissions, little environmental damage, long-term availability, affordability and fair access.

| Technology | Source | Strength | Limit |
| :--- | :--- | :--- | :--- |
| Solar PV | Sunlight | Modular, cheap | Night and clouds |
| Solar thermal | Sunlight heat | Heat storage possible | Needs strong direct sun |
| Wind | Moving air | Low cost per kWh | Intermittent |
| Hydro | Falling water | Dispatchable | Dams affect ecology |
| Biomass, biogas | Organic matter | Uses waste | Land and smoke issues |
| Geothermal | Earth heat | Steady | Site specific |
| Tidal and wave | Ocean | Predictable tides | Costly |

**Enablers:** batteries, pumped hydro, hydrogen storage, smart grids, energy efficiency, electric vehicles.

### Worked example 3: sizing a rooftop solar system

A home uses 3 kWh per day; assume 5 peak sun hours and 75% overall performance.

$$P = \frac{3000}{5 \times 0.75} = 800\ \text{Wp}$$

Three 340 W panels (1020 Wp) cover this with margin; two (680 Wp) fall short.

### Worked example 4: capacity factor

A 2 MW turbine producing 5256 MWh a year: $CF = 5256/(2 \times 8760) = 30\%$.

## 3. Energy storage compared

| Storage | Stores energy as | Best for |
| :--- | :--- | :--- |
| Lithium ion battery | Chemical | Hours, vehicles and grids |
| Pumped hydro | Water at height | Large, long duration |
| Flywheel | Rotation | Seconds to minutes |
| Hydrogen | Chemical fuel | Long term, seasonal |
| Supercapacitor | Electric field | Very fast bursts |

**Worked example 5.** To store 100 kWh by pumping water up 100 m (ignoring losses): $m = E/(gh) = 3.6 \times 10^8/(9.81 \times 100) = 3.67 \times 10^5$ kg, about 367 m³ of water.

## 4. Common mistakes

- Calling a fuel cell a combustion engine.
- Saying electrons cross the membrane.
- Treating hydrogen as a primary source. It is an energy **carrier**.

## Exam notes

**Memorise:** electrode reactions, 1.23 V, PEMFC parts, renewable list.

**Likely questions**

1. **Fuel cell against battery?** A fuel cell is fed continuously; a battery stores its reactants inside.
2. **By-products of a hydrogen cell?** Water and heat.
3. **Why is efficiency high?** Direct conversion without a heat engine.
4. **What is green hydrogen?** Electrolysis powered by renewable electricity.
5. **Why is storage needed with solar and wind?** Their output varies.
