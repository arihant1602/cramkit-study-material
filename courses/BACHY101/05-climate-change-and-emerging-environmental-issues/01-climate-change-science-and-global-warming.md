---
title: "Climate Change Science and Global Warming"
summary: "Weather and climate, the greenhouse effect, greenhouse gases and their warming potential, radiative forcing, evidence, feedbacks, impacts and IPCC findings."
---

# Climate Change Science and Global Warming

- **Weather** is the state of the atmosphere over hours or days.
- **Climate** is the average pattern over a long period, usually **30 years**.
- **Global warming** is the rise in Earth's average surface temperature.
- **Climate change** is the wider long-term change in temperature, rainfall, extremes and more. UNFCCC uses the term for change due to human activity on top of natural variability.

---

## 1. The greenhouse effect

```mermaid
flowchart LR
    S["Sunlight, mostly visible"] --> E["Earth surface warms"]
    E --> IR["Surface emits infrared"]
    IR --> G["Greenhouse gases absorb and re-emit"]
    G --> E
    G --> SP["Some escapes to space"]
```

1. The atmosphere lets most sunlight through.
2. The warm surface emits longwave infrared.
3. Greenhouse gases absorb it and re-emit in all directions, including downwards.
4. The surface ends up warmer.

The **natural** effect keeps Earth about 33 °C warmer. The **enhanced** effect from extra gases causes global warming.

> [!NOTE]
> N2 and O2 are not significant greenhouse gases: molecules made of two identical atoms barely interact with infrared.

## 2. Greenhouse gases

| Gas | Main human sources | GWP over 100 years (about, IPCC AR6) |
| :--- | :--- | ---: |
| CO2 | Fossil fuels, cement, deforestation | 1 |
| CH4 | Cattle, rice fields, landfills, leaks | 28 to 30 |
| N2O | Fertilised soil, industry | 273 |
| HFCs | Refrigerants | hundreds to over 10,000 |
| SF6 | Electrical equipment | about 25,000 |
| Water vapour | Not directly controlled; acts as feedback | not assigned |

**Global Warming Potential (GWP):** warming from 1 kg of a gas compared with 1 kg of CO2 over a set period.

$$CO_2e = \sum_i m_i \times GWP_i$$

## 3. Radiative forcing

The change in Earth's energy balance, in W/m². Positive means warming. For CO2 a standard approximation is

$$\Delta F = 5.35 \ln\frac{C}{C_0}$$

where $C_0$ is the earlier concentration.

**Temperature response** $\Delta T \approx \lambda \Delta F$, with $\lambda$ the climate sensitivity parameter. IPCC AR6 gives a best estimate of **3 °C** warming for doubled CO2 (likely range 2.5 to 4 °C).

## 4. Evidence

| Observation | Value |
| :--- | :--- |
| CO2 concentration | about 278 ppm before industry, **423.9 ppm in 2024** (WMO) |
| Temperature | 2024 warmest year, about **1.55 °C** above 1850 to 1900; 2025 about 1.43 °C |
| IPCC AR6 average | about **1.1 °C** for 2011 to 2020 |
| Ocean | Heat content at record high, acidification |
| Cryosphere | Shrinking Arctic sea ice, retreating glaciers |
| Sea level | Rising, and the rate has increased |

One year above 1.5 °C does **not** mean the Paris limit is breached; the limit refers to long-term warming.

## 5. Causes

- **Natural:** solar variation, volcanoes, orbital cycles, El Niño and La Niña (short-term).
- **Human:** fossil fuels (largest), deforestation, agriculture, industry, waste.

IPCC AR6 states that human influence has **unequivocally** warmed the atmosphere, ocean and land.

## 6. Feedbacks

| Feedback | Chain | Sign |
| :--- | :--- | :--- |
| Water vapour | Warmer air holds more vapour, which warms more | Positive |
| Ice-albedo | Ice melts, darker surface absorbs more | Positive |
| Permafrost | Thaw releases CO2 and CH4 | Positive |
| Planck response | Warmer planet radiates more | Negative (stabilising) |

A **positive** feedback amplifies change. A **tipping point** is a threshold beyond which change continues on its own.

## 7. Impacts

| Sector | Impact |
| :--- | :--- |
| Water | Changed monsoon pattern, glacier-fed river risk, droughts and floods |
| Agriculture | Heat stress, lower yields, new pests |
| Coasts | Sea level rise, saltwater intrusion, stronger storms |
| Health | Heatwaves, spread of vector diseases |
| Ecosystems | Coral bleaching, range shifts |
| Economy and society | Damage, migration |

**Ocean acidification:** the ocean absorbs CO2, forming carbonic acid, which hinders shell and coral building.

### IPCC

The **Intergovernmental Panel on Climate Change** was set up in **1988** by WMO and UNEP. It assesses published science; it does not do its own research. AR6 was completed in 2023. To limit warming to 1.5 °C with little or no overshoot, global GHG emissions need to fall about **43% by 2030** from 2019 levels, with CO2 reaching net zero around **2050**.

**India:** National Action Plan on Climate Change (2008) with **eight missions**: solar, enhanced energy efficiency, sustainable habitat, water, Himalayan ecosystem, Green India, sustainable agriculture, strategic knowledge.

---

## 8. Worked examples

### Example 1: CO2 forcing

```python
from math import log
for label, C in [("2024", 423.9), ("doubled", 556)]:
    print(f"{label:8s} C = {C:5.1f} ppm  forcing = {5.35 * log(C / 278):.2f} W/m2")
```

```text
2024     C = 423.9 ppm  forcing = 2.26 W/m2
doubled  C = 556.0 ppm  forcing = 3.71 W/m2
```

The relation is logarithmic: each doubling adds the same forcing, about 3.7 W/m².

### Example 2: CO2 equivalent

A farm emits 100 t CH4 and 10 t N2O. Use GWP 28 and 273.

$$CO_2e = 100 \times 28 + 10 \times 273 = 2800 + 2730 = 5530\ \text{t}$$

Adding 1,000 t of CO2 gives **6,530 t CO2e**.

### Example 3: Ice-albedo effect

Sunlight of 300 W/m² falls on a surface. Ice with albedo 0.6 changes to water with albedo 0.06 (typical values).

```python
S = 300
ice, water = S * (1 - 0.6), S * (1 - 0.06)
print(f"Ice absorbs {ice:.0f} W/m2, water absorbs {water:.0f} W/m2, extra {water - ice:.0f} W/m2")
```

```text
Ice absorbs 120 W/m2, water absorbs 282 W/m2, extra 162 W/m2
```

---

## Common mistakes

- Using one cold day to deny climate change. That is weather.
- Saying the ozone hole causes global warming.
- Saying CO2 has the highest GWP. It has the lowest of the main gases, but the largest total effect.
- Calling a positive feedback good.

## Exam notes

**Memorise**

- Greenhouse effect steps; main gases.
- GWP: CH4 about 28, N2O 273, CO2 1.
- CO2 278 to about 424 ppm.
- IPCC 1988; AR6; 1.1 °C for 2011 to 2020.
- Two positive feedbacks.

**Likely questions**

1. *Weather versus climate?* Short-term state versus long-term average.
2. *Name four greenhouse gases.* CO2, CH4, N2O, HFCs.
3. *What is GWP?* Relative warming of a gas compared with CO2.
4. *What is ice-albedo feedback?* Melting lowers reflection, causing more warming.
5. *Two impacts on India?* Erratic monsoon and heatwaves.
