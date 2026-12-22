---
title: "Air Pollution: Causes, Effects and Control"
summary: "Air pollutants and their sources, smog and acid rain, ozone depletion, air quality standards and AQI, and control equipment and policy."
---

# Air Pollution: Causes, Effects and Control

**Pollution** is an unwanted change in the physical, chemical or biological properties of air, water or soil that harms living things or property. A **pollutant** is the substance or energy that causes it.

**Air pollution** is the presence in the atmosphere of substances in such amounts and for such time that they harm health, ecosystems or materials.

---

## 1. Types of pollutants

| Classification | Meaning | Examples |
| :--- | :--- | :--- |
| Primary | Emitted directly | CO, SO2, NO, ash, soot |
| Secondary | Formed in air by reactions | Ozone (ground level), PAN, sulfuric and nitric acid |
| Biodegradable | Broken down by nature | Sewage, food waste |
| Non-biodegradable | Persists | Plastics, heavy metals, DDT |

## 2. Major pollutants

| Pollutant | Main source | Effect |
| :--- | :--- | :--- |
| PM10, PM2.5 (particles under 10 and 2.5 µm) | Dust, vehicles, industry, crop burning, cooking fires | PM2.5 reaches deep into lungs and blood; heart and lung disease |
| Carbon monoxide | Incomplete combustion | Binds haemoglobin, reduces oxygen supply |
| Sulfur dioxide | Coal and oil burning, smelting | Lung irritation, acid rain |
| Nitrogen oxides | Engines, power plants | Smog, ozone, acid rain |
| Ground-level ozone | Sunlight on NOx and VOCs | Asthma, crop damage |
| VOCs | Fuels, solvents, paints | Ozone formation; some are carcinogens |
| Lead | Smelting, battery recycling | Nervous system damage |
| Ammonia | Fertiliser, livestock | Forms secondary particles |

**WHO** attributes about **7 million premature deaths a year** to outdoor and household air pollution together.

## 3. Important phenomena

### Smog

| Feature | Classical (London) smog | Photochemical (Los Angeles) smog |
| :--- | :--- | :--- |
| Weather | Cool, humid, winter | Warm, sunny |
| Main pollutants | SO2 and smoke | NOx, VOCs, ozone, PAN |
| Nature | Reducing | Oxidising |

The London smog of **December 1952** killed thousands.

**Temperature inversion:** normally air is cooler higher up, so warm polluted air rises. In an inversion, a warm layer sits above cool air and traps pollutants near the ground. This worsens winter smog in north India.

### Acid rain

Rain with pH below about **5.6** (clean rain is slightly acidic from dissolved CO2).

$$SO_2 \rightarrow SO_3 \xrightarrow{H_2O} H_2SO_4 \qquad 2NO_2 + H_2O \rightarrow HNO_2 + HNO_3$$

Effects: acidified lakes, leached soil nutrients, damaged forests, corrosion of marble (a concern for the Taj Mahal).

### Ozone depletion

- The **stratospheric** ozone layer absorbs most UV-B.
- CFCs release chlorine atoms that destroy ozone catalytically:

$$Cl + O_3 \rightarrow ClO + O_2 \qquad ClO + O \rightarrow Cl + O_2$$

- Controlled by the **Montreal Protocol (1987)**. The **Kigali Amendment (2016)** phases down HFCs.

> [!TIP]
> Ozone high up protects us. Ozone at ground level is a pollutant.

## 4. Standards and the Air Quality Index

India's **National Ambient Air Quality Standards (2009)**, for industrial, residential, rural and other areas:

| Pollutant | Annual (µg/m³) | 24 hour (µg/m³) |
| :--- | ---: | ---: |
| PM10 | 60 | 100 |
| PM2.5 | 40 | 60 |
| SO2 | 50 | 80 |
| NO2 | 40 | 80 |

The WHO 2021 guideline for PM2.5 is much stricter: 5 annual and 15 for 24 hours.

The **National AQI** (launched 2014) uses 8 pollutants: PM10, PM2.5, NO2, SO2, CO, O3, NH3 and Pb.

| AQI | Category |
| :--- | :--- |
| 0 to 50 | Good |
| 51 to 100 | Satisfactory |
| 101 to 200 | Moderate |
| 201 to 300 | Poor |
| 301 to 400 | Very poor |
| 401 to 500 | Severe |

The sub-index is found by linear interpolation:

$$I = \frac{I_{hi} - I_{lo}}{C_{hi} - C_{lo}}(C - C_{lo}) + I_{lo}$$

The overall AQI is the **highest** sub-index.

**National Clean Air Programme (2019)** targets particulate reduction in non-attainment cities.

## 5. Control methods

### At source

Cleaner fuels (CNG, BS-VI vehicle norms from April 2020), LPG instead of firewood, efficient engines, electric vehicles, stop crop residue burning, dust suppression.

### Equipment

| Device | Removes | Principle |
| :--- | :--- | :--- |
| Gravity settling chamber | Coarse dust | Slow gas, particles fall |
| Cyclone separator | Medium particles | Centrifugal force |
| Fabric (bag) filter | Fine particles, over 99% | Cloth sieving |
| Electrostatic precipitator | Fine particles, very high efficiency | Charge particles, collect on plates |
| Wet scrubber | Particles and soluble gases | Water or lime slurry contact |
| Catalytic converter | CO, hydrocarbons, NOx | Pt, Pd, Rh catalysts |
| Adsorber (activated carbon) | VOCs | Surface adsorption |

```mermaid
flowchart LR
    G["Dirty flue gas"] --> C["Cyclone: coarse dust"]
    C --> E["ESP or bag filter: fine dust"]
    E --> S["Scrubber: SO2"]
    S --> ST["Tall stack"]
```

Green belts and urban planning also help.

---

## 6. Worked examples

### Example 1: Compute the AQI

A station records PM2.5 = 75 µg/m³ and PM10 = 180 µg/m³ (24 hour). CPCB breakpoints: PM2.5 range 61 to 90 maps to 101 to 200; PM10 range 101 to 250 maps to 101 to 200.

```python
def sub(C, c_lo, c_hi, i_lo, i_hi):
    return (i_hi - i_lo) / (c_hi - c_lo) * (C - c_lo) + i_lo

pm25 = sub(75, 61, 90, 101, 200)
pm10 = sub(180, 101, 250, 101, 200)
print(f"PM2.5 sub-index {pm25:.0f}, PM10 sub-index {pm10:.0f}")
print(f"AQI = {max(pm25, pm10):.0f} (Moderate)")
```

```text
PM2.5 sub-index 149, PM10 sub-index 153
AQI = 153 (Moderate)
```

A real CPCB AQI needs at least three pollutants, one of them PM. This example shows the method.

### Example 2: Devices in series

Dust load 200 mg/m³. An ESP removes 99%.

$$\text{Out} = 200 \times (1 - 0.99) = 2\ \text{mg/m}^3$$

Adding a second stage of 90% on the remainder: $2 \times 0.1 = 0.2$ mg/m³. Overall efficiency $= 1 - 0.01 \times 0.1 = 99.9\%$.

### Example 3: Pick a control

| Problem | Choice |
| :--- | :--- |
| Fly ash from a coal plant | ESP or bag filter |
| SO2 from the same plant | Flue gas desulfurisation with lime scrubber |
| Car exhaust CO and NOx | Three-way catalytic converter |
| Paint booth solvent vapour | Activated carbon adsorber |

---

## Common mistakes

- Calling ozone only beneficial.
- Adding sub-indices to get the AQI. Take the maximum.
- Saying PM2.5 means 2.5% particles. It is the size in micrometres.
- Saying acid rain is any rain with pH below 7.
- Using an ESP to remove gases like SO2.

## Exam notes

**Memorise**

- Primary and secondary pollutants.
- Two smogs; inversion; acid rain pH 5.6.
- AQI categories; PM2.5 and PM10 standards.
- ESP, cyclone, bag filter, scrubber, catalytic converter.
- Montreal Protocol 1987.

**Likely questions**

1. *Secondary pollutant example?* Ozone, PAN.
2. *Why is PM2.5 more harmful than PM10?* It penetrates to the alveoli and can enter blood.
3. *Effect of CO?* Forms carboxyhaemoglobin and cuts oxygen transport.
4. *What causes photochemical smog?* NOx and VOCs in sunlight.
5. *How does an ESP work?* Particles are charged by a high voltage and collected on oppositely charged plates.
