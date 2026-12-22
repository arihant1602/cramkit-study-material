---
title: "Water Pollution: Causes, Effects and Control"
summary: "Sources and types of water pollutants, eutrophication, water quality measures such as DO, BOD and COD, and the stages of wastewater treatment."
---

# Water Pollution: Causes, Effects and Control

**Water pollution** is the contamination of water bodies so that the water becomes unfit for its intended use or harms aquatic life.

| Source type | Meaning | Examples |
| :--- | :--- | :--- |
| Point source | Single identifiable outlet | Factory pipe, sewage drain |
| Non-point source | Spread over an area | Farm run-off, urban storm water |

Point sources are easier to control.

---

## 1. Pollutants, causes and effects

| Pollutant | Cause | Effect |
| :--- | :--- | :--- |
| Pathogens | Untreated sewage | Cholera, typhoid, hepatitis A, diarrhoea |
| Oxygen-demanding organic waste | Sewage, food industry | Low dissolved oxygen, fish deaths |
| Nutrients (N, P) | Fertiliser, detergents | Eutrophication |
| Heavy metals | Industry, mining | Toxicity, biomagnification |
| Pesticides and organic chemicals | Farms, industry | Cancer, hormone disruption |
| Oil | Spills | Coats birds, blocks oxygen and light |
| Sediment | Erosion | Turbidity, silting |
| Nitrate (groundwater) | Fertiliser, sewage | Blue baby syndrome (methaemoglobinaemia) |
| Fluoride | Natural rocks | Dental and skeletal fluorosis |
| Heat | Power plants | Thermal pollution |
| Microplastics | Broken plastic, fibres | Enter food chains |

## 2. Eutrophication

```mermaid
flowchart LR
    N["Extra N and P"] --> A["Algal bloom"]
    A --> S["Light blocked, plants die"]
    S --> D["Bacteria decompose dead matter"]
    D --> O["Dissolved oxygen falls"]
    O --> F["Fish die"]
```

## 3. Water quality indicators

| Parameter | Meaning |
| :--- | :--- |
| **DO** | Dissolved oxygen. Healthy water is roughly above 5 to 6 mg/L |
| **BOD** | Oxygen used by microbes to decompose organic matter, usually over 5 days at 20 °C |
| **COD** | Oxygen equivalent to oxidise organic matter chemically (dichromate). COD is usually higher than BOD |
| TDS | Total dissolved solids |
| Turbidity | Cloudiness |
| Coliform count | Sign of faecal contamination |
| pH | Acidity |

$$BOD_5 = \frac{DO_i - DO_f}{P}$$

$P$ is the fraction of sample in the bottle (sample volume divided by 300 mL).

With seeded dilution water:

$$BOD_5 = \frac{(D_1 - D_2) - (B_1 - B_2)f}{P}$$

$B_1, B_2$ are the DO of the seed blank before and after, and $f$ the ratio of seed in sample to seed in blank.

BOD exertion over time follows first order kinetics:

$$BOD_t = L_0 (1 - e^{-kt})$$

$L_0$ is the ultimate BOD and $k$ the rate constant.

## 4. Sewage treatment

```mermaid
flowchart LR
    I["Sewage"] --> P["Preliminary: screens, grit chamber"]
    P --> P1["Primary: settling tank"]
    P1 --> S["Secondary: aeration or trickling filter"]
    S --> C["Secondary clarifier"]
    C --> T["Tertiary: N and P removal, filtration"]
    T --> D["Disinfection: chlorine, UV or ozone"]
```

| Stage | Type | Removes |
| :--- | :--- | :--- |
| Preliminary | Physical | Rags, sand |
| Primary | Physical | Settleable solids, part of BOD |
| Secondary | Biological | Most dissolved and fine organic matter |
| Tertiary | Physical, chemical, biological | Nutrients, pathogens, toxics |

- **Activated sludge:** air is bubbled through sewage with microbes; flocs settle and part is recycled.
- **UASB:** anaerobic reactor that yields biogas.
- **Constructed wetlands:** plants and microbes clean water cheaply.
- **STP** treats domestic sewage, **ETP** industrial effluent, **CETP** is a common plant for many units.
- **Zero liquid discharge:** all water is recovered and only solids leave.

## 5. Prevention

- Treat before discharge and reuse treated water.
- Use less fertiliser, keep vegetated buffer strips along streams.
- Stop solid waste dumping in water.
- Enforce the Water Act 1974.
- Programmes: **Ganga Action Plan (1986)** and **Namami Gange (2014)**.

---

## 6. Worked examples

### Example 1: BOD5

A 15 mL sample is diluted to 300 mL. DO falls from 8.5 to 4.5 mg/L in 5 days.

$$P = 15/300 = 0.05, \qquad BOD_5 = \frac{8.5 - 4.5}{0.05} = 80\ \text{mg/L}$$

### Example 2: Seeded BOD

$D_1 = 8.6$, $D_2 = 3.6$, $B_1 = 8.4$, $B_2 = 7.9$, $f = 0.95$, $P = 0.05$.

$$BOD_5 = \frac{(5.0) - (0.5)(0.95)}{0.05} = \frac{4.525}{0.05} = 90.5\ \text{mg/L}$$

### Example 3: Ultimate BOD

$BOD_5 = 200$ mg/L and $k = 0.23$ per day.

```python
from math import exp
k, B5 = 0.23, 200
L0 = B5 / (1 - exp(-k * 5))
print(f"Ultimate BOD L0 = {L0:.1f} mg/L")
for t in (1, 3, 5, 10, 20):
    print(f"BOD after {t:2d} days = {L0 * (1 - exp(-k * t)):6.1f} mg/L")
```

```text
Ultimate BOD L0 = 292.7 mg/L
BOD after  1 days =   60.1 mg/L
BOD after  3 days =  145.9 mg/L
BOD after  5 days =  200.0 mg/L
BOD after 10 days =  263.3 mg/L
BOD after 20 days =  289.7 mg/L
```

### Example 4: Effluent meets a river

A drain (2 m³/s, BOD 200 mg/L) joins a river (20 m³/s, BOD 4 mg/L). Assume complete mixing.

$$BOD_{mix} = \frac{2(200) + 20(4)}{2 + 20} = \frac{480}{22} = 21.8\ \text{mg/L}$$

The river is now badly loaded, although it is 10 times larger.

---

## Common mistakes

- Saying high BOD means clean water. High BOD means **more** pollution.
- Saying COD is lower than BOD.
- Forgetting to divide by the dilution fraction.
- Averaging concentrations without weighting by flow.
- Thinking chlorination removes dissolved salts or metals.

## Exam notes

**Memorise**

- Point and non-point sources.
- Eutrophication chain.
- BOD and COD definitions, BOD formula.
- Primary physical, secondary biological, tertiary advanced.
- Nitrate and blue baby syndrome; fluoride and fluorosis.

**Likely questions**

1. *What is BOD?* Oxygen used by microorganisms to decompose organic matter in water.
2. *Why is COD greater than BOD?* Chemical oxidation also attacks matter microbes cannot use quickly.
3. *What is eutrophication?* Nutrient enrichment leading to algal blooms and oxygen depletion.
4. *Which stage is biological?* Secondary.
5. *Name two disinfectants.* Chlorine and UV light.
