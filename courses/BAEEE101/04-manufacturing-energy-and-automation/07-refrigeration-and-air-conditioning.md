---
title: "Refrigeration and Air Conditioning"
summary: "Refrigeration concepts, ton of refrigeration and COP, the vapour compression cycle, refrigerants and air conditioning."
---

# Refrigeration and Air Conditioning

**Refrigeration** is the process of producing and maintaining a temperature below that of the surroundings. Heat does not flow from cold to hot by itself, so **work** must be supplied (second law).

## 1. Key terms

| Term | Meaning |
| :--- | :--- |
| Refrigerant | Working fluid that carries heat; boils at low temperature |
| Capacity | Rate of heat removal |
| Ton of refrigeration (TR) | Rate needed to freeze 1 short ton of water at 0 °C into ice in 24 h: about **3.517 kW** (211 kJ/min) |
| COP | Desired effect divided by work input |

$$COP_R = \frac{Q_L}{W}, \qquad COP_{HP} = \frac{Q_H}{W} = COP_R + 1$$

The best possible (Carnot) value is $COP_R = T_L/(T_H - T_L)$, in kelvin. COP can exceed 1 because the machine **moves** heat rather than creating it.

## 2. Vapour compression cycle

```mermaid
flowchart LR
    E["Evaporator: liquid boils, absorbs heat"] --> C["Compressor: low to high pressure vapour"]
    C --> K["Condenser: rejects heat, vapour to liquid"]
    K --> X["Expansion valve: pressure and temperature drop"]
    X --> E
```

| Step | Refrigerant leaving | Energy |
| :--- | :--- | :--- |
| Compressor | Hot high pressure vapour | Work $W$ in |
| Condenser | High pressure liquid | Heat $Q_H = Q_L + W$ out |
| Expansion (throttle) | Cold low pressure liquid and vapour | Enthalpy unchanged |
| Evaporator | Low pressure vapour | Heat $Q_L$ in |

In a fridge, the evaporator is inside (freezer) and the condenser is the warm coil at the back.

**Vapour absorption** replaces the compressor with an absorber, pump and generator driven by **heat** (for example ammonia-water). Useful where waste heat is available.

## 3. Refrigerants

| Refrigerant | Note |
| :--- | :--- |
| CFC (R-12) | Depletes ozone; phased out |
| HCFC (R-22) | Being phased out |
| HFC (R-134a, R-410A) | No ozone damage, but strong greenhouse gas |
| R-32, R-600a, R-290, CO2, ammonia | Lower global warming potential |

**Desired:** low boiling point, high latent heat, non-toxic, non-flammable, chemically stable, cheap, low ODP and GWP.

## 4. Air conditioning

**Air conditioning** controls **temperature, humidity, purity and motion** of air together. Comfort is roughly 22 to 27 °C with 40 to 60% relative humidity.

| Process | How |
| :--- | :--- |
| Cooling | Pass air over a cold coil |
| Dehumidification | Cool below dew point so water condenses |
| Heating | Hot coil or heat pump |
| Humidification | Add vapour or spray |
| Filtering | Remove dust |

**Types:** window, split (compressor and condenser outdoors, evaporator indoors), packaged, central (chiller plant). An **inverter** AC varies compressor speed instead of switching on and off.

## 5. Worked examples

### Example 1: what 1 TR means

1000 kg of water at 0 °C frozen in 24 h with latent heat 335 kJ/kg needs $1000 \times 335/86400 = 3.88$ kW. A **short** ton (907 kg) gives 3.517 kW.

### Example 2: COP of a 1.5 TR AC

Capacity $1.5 \times 3.517 = 5.28$ kW. If it draws 1.5 kW, COP $= 3.52$. Heat thrown outdoors $= 5.28 + 1.5 = 6.78$ kW.

### Example 3: Carnot limit

$T_L = 253$ K ($-20$ °C), $T_H = 303$ K (30 °C): $COP_{max} = 253/50 = 5.06$; as a heat pump 6.06.

### Example 4: from enthalpies

Compressor inlet 400 kJ/kg, outlet 430, condenser outlet 250, so evaporator inlet 250.

- Refrigerating effect $= 400 - 250 = 150$ kJ/kg
- Work $= 30$ kJ/kg, COP $= 5.0$
- Heat rejected $= 180$ kJ/kg

## 6. Psychrometric terms used in air conditioning

| Term | Meaning |
| :--- | :--- |
| Dry bulb temperature | Ordinary thermometer reading |
| Wet bulb temperature | Reading with a wet wick; lower when air is dry |
| Dew point | Temperature at which moisture starts to condense |
| Relative humidity | Vapour present compared with the maximum at that temperature |

When dry bulb equals wet bulb, the relative humidity is 100%.

**Worked example 5: running cost.** A 1.5 kW AC running 8 h a day for 30 days uses $1.5 \times 8 \times 30 = 360$ kWh. A model with 20% higher COP delivering the same cooling would use $360/1.2 = 300$ kWh.

## 7. Common mistakes

- Thinking TR is a mass. It is a rate of heat removal.
- Saying the expansion valve does work.
- Cooling a room by leaving the fridge door open: the room actually warms.
- Using Celsius in the Carnot COP.

## Exam notes

**Memorise:** 1 TR = 3.517 kW, four components and their order, COP formulas.

**Likely questions**

1. **Name the four parts of a vapour compression system.** Compressor, condenser, expansion valve, evaporator.
2. **Why can COP exceed 1?** Heat is transported, not produced from the work.
3. **Refrigerator against heat pump?** Same cycle; the useful effect is cooling versus heating.
4. **What does AC control besides temperature?** Humidity, purity, air movement.
5. **Why were CFCs banned?** Ozone depletion.
