---
title: "Introduction to Power Plants"
summary: "Thermal, hydroelectric, nuclear, gas turbine, wind and solar power plants, their energy chains, layouts and comparison."
---

# Introduction to Power Plants

A **power plant** converts a primary energy source into electricity. Most do it by **spinning a generator**; solar photovoltaic is the big exception.

**Law of conservation of energy:** energy is not created or destroyed, only converted.

## 1. Sources

| Non-renewable | Renewable |
| :--- | :--- |
| Coal, oil, natural gas, nuclear fuel | Sun, wind, water, biomass, geothermal, tides |

## 2. Thermal (coal) power plant

Runs on the **Rankine cycle**.

```mermaid
flowchart LR
    C["Coal"] --> B["Boiler"] -->|steam| T["Turbine"] --> G["Generator"]
    T -->|exhaust steam| CD["Condenser"] -->|water| P["Feed pump"] --> B
    CT["Cooling tower"] --- CD
```

Energy chain: chemical, heat, mechanical, electrical.

- **Economiser** preheats feed water using flue gas; **air preheater** warms combustion air; **superheater** dries and heats steam.
- **Electrostatic precipitator** removes ash.

## 3. Hydroelectric plant

```text
   reservoir
  ~~~~~~~~~~~|\
  ~~~~~~~~~~~| \ dam
  ~~~~~~~~~~~|  \          powerhouse
  ~~~~~~~~~~~|=penstock==> [turbine]--[generator]---> grid
  ~~~~~~~~~~~|____\______________|_____ tailrace ~~~~
```

$$P = \rho g Q H \eta$$

Turbines: **Pelton** (high head), **Francis** (medium), **Kaplan** (low head, high flow). **Pumped storage** pumps water back up when demand is low.

## 4. Nuclear power plant

**Fission** of U-235 by neutrons releases heat, which raises steam for a turbine.

| Reactor part | Role |
| :--- | :--- |
| Fuel rods | Uranium |
| Moderator (water, heavy water, graphite) | Slows neutrons |
| Control rods (boron, cadmium) | Absorb neutrons to control the rate |
| Coolant | Carries heat away |
| Shield and containment | Block radiation |

## 5. Gas turbine and combined cycle

Compressor, combustion chamber, turbine (**Brayton cycle**). Starts fast, good for peak load. A **combined cycle** uses the hot exhaust to raise steam for a second turbine, lifting efficiency to around 60%.

## 6. Wind, solar, others

- **Wind:** rotor, gearbox (or direct drive), generator. $P = \tfrac12 \rho A v^3 C_p$, with $C_p$ at most 0.593 (Betz limit).
- **Solar PV:** semiconductor cells give DC directly; an inverter makes AC.
- **Solar thermal:** mirrors heat a fluid that drives a turbine.
- **Geothermal, tidal, biomass:** heat from the earth, tides, or burning or digesting organic matter.
- **Diesel plant:** standby power.

## 7. Comparison

| Plant | Fuel cost | Capital cost | Start up | Emissions in operation | Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Coal | Medium | High | Hours | High | Base load |
| Hydro | None | Very high | Minutes | Very low | Peak and base |
| Nuclear | Low | Very high | Very slow | Very low (waste issue) | Base load |
| Gas turbine | High | Low | Minutes | Medium | Peak load |
| Solar, wind | None | Falling | Depends on weather | None | Variable |

## 8. Worked examples

### Example 1: hydro

Flow 50 m³/s, head 40 m, efficiency 85%:
$P = 1000 \times 9.81 \times 50 \times 40 \times 0.85 = 16.7$ MW.

### Example 2: wind

40 m blade length, air density 1.225, $C_p = 0.4$:

| Wind speed | 5 m/s | 10 m/s |
| :--- | ---: | ---: |
| Power | 0.154 MW | 1.23 MW |

Doubling wind speed gives **eight** times the power.

### Example 3: coal consumption

500 MW output, overall efficiency 38%, coal 20 MJ/kg:

- Fuel rate $= 500/(0.38 \times 20) = 65.8$ kg/s
- About 237 tonnes per hour

### Example 4: solar

A 1.7 m² panel under 1000 W/m² at 20% efficiency gives 340 W.

## 9. Load terms

$$\text{Load factor} = \frac{\text{average load}}{\text{peak load}}, \qquad \text{Capacity factor} = \frac{\text{energy produced}}{\text{rated power} \times \text{time}}$$

**Worked example 5.** A station has 500 MW installed, a peak demand of 400 MW and supplies 6000 MWh in a day.

- Average load $= 6000/24 = 250$ MW
- Load factor $= 250/400 = 62.5\%$
- Capacity factor $= 250/500 = 50\%$

**Transmission:** generated power is stepped up to hundreds of kilovolts to cut line losses, then stepped down near users.

## 10. Common mistakes

- Saying the condenser raises the steam pressure. The pump does; the condenser turns steam back to water.
- Mixing up moderator and control rods.
- Treating MW (power) as MWh (energy).

## Exam notes

**Memorise:** block diagrams of thermal, hydro and nuclear plants; $P = \rho gQH\eta$; wind cube law.

**Likely questions**

1. **Which cycle does a steam plant use?** Rankine.
2. **Role of the moderator?** Slow fast neutrons so fission continues.
3. **Which turbine for high head?** Pelton.
4. **Base load against peak load?** Constant minimum demand versus short high demand.
5. **Why a cooling tower?** To reject heat from the condenser water.
