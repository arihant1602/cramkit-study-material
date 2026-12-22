---
title: "International Environmental Law: Kyoto and Paris"
summary: "Key international environmental agreements, the UNFCCC, the Kyoto Protocol and its mechanisms, the Paris Agreement, and India's climate commitments."
---

# International Environmental Law: Kyoto and Paris

Climate change crosses borders, so it needs international agreements.

---

## 1. Key agreements

| Year | Agreement | Subject |
| :---: | :--- | :--- |
| 1972 | Stockholm Conference | First UN conference on the human environment; led to UNEP |
| 1987 | Montreal Protocol | Ozone-depleting substances |
| 1989 | Basel Convention | Transboundary hazardous waste |
| 1992 | Rio Earth Summit: UNFCCC, CBD, Agenda 21 | Climate, biodiversity, development |
| 1997 | Kyoto Protocol | Binding emission targets |
| 2001 | Stockholm Convention | Persistent organic pollutants |
| 2013 | Minamata Convention | Mercury |
| 2015 | Paris Agreement | Climate action by all |

A **convention** sets the framework; a **protocol** adds specific obligations. Each needs **ratification** by countries.

## 2. UNFCCC

The **United Nations Framework Convention on Climate Change** (adopted 1992, in force 1994) aims to stabilise greenhouse gas concentrations at a level that prevents dangerous interference with the climate.

- Principle of **common but differentiated responsibilities and respective capabilities (CBDR-RC)**.
- The **COP** (Conference of the Parties) is its supreme body.

## 3. Kyoto Protocol

| Item | Detail |
| :--- | :--- |
| Adopted | 11 December 1997, Kyoto, Japan (COP3) |
| In force | **16 February 2005** |
| Who had targets | Developed countries and economies in transition (**Annex B**) |
| First commitment period | 2008 to 2012: about **5% below 1990** levels on average |
| Second period (Doha Amendment) | 2013 to 2020: at least **18% below 1990**; in force 31 December 2020 |
| Gases | CO2, CH4, N2O, HFCs, PFCs, SF6 (NF3 added later) |

First period targets: EU −8%, Japan −6%, USA −7% (never ratified), Canada −6% (later withdrew), Russia 0%, Australia +8%. **India** and China had no binding targets.

### Three flexibility mechanisms

| Mechanism | Idea |
| :--- | :--- |
| Emissions trading | Countries trade unused emission units |
| Joint Implementation (JI) | Developed country funds a project in another Annex B country |
| Clean Development Mechanism (CDM) | Developed country funds a project in a developing country and earns **CERs** |

One CER = 1 tonne of CO2 equivalent.

**Weaknesses:** major emitters outside the targets, US stayed out, Canada left, global emissions kept rising.

## 4. Paris Agreement

| Item | Detail |
| :--- | :--- |
| Adopted | 12 December 2015 (COP21) |
| In force | **4 November 2016** |
| Temperature goal | Hold warming **well below 2 °C** above pre-industrial, pursue efforts to limit it to **1.5 °C** |
| Who acts | **All** Parties |
| Targets | Each sets its own **NDC** (Nationally Determined Contribution), renewed every 5 years and more ambitious |
| Legal nature | Treaty with binding procedures; the NDC **targets themselves are not legally binding** |
| Review | **Global stocktake** every 5 years; first concluded in 2023 |
| Finance | Developed countries support developing ones; COP29 (2024) set a goal of at least \$300 billion a year by 2035 |

The first global stocktake called for **transitioning away from fossil fuels** and tripling renewable capacity by 2030.

**Article 6** allows carbon market cooperation.

**United States:** withdrew in 2020, rejoined in 2021, and withdrew again with effect from **27 January 2026**.

```mermaid
flowchart LR
    N["Country submits NDC"] --> I["Implement"]
    I --> T["Transparency reporting"]
    T --> G["Global stocktake"]
    G --> N
```

## 5. Kyoto versus Paris

| Feature | Kyoto | Paris |
| :--- | :--- | :--- |
| Approach | Top-down targets | Bottom-up pledges |
| Countries with targets | Developed only | All |
| Goal expressed as | % emission cut | Temperature limit |
| Compliance | Binding targets with compliance committee | Facilitative, non-punitive |
| Period | Fixed commitment periods | 5-year cycles, open ended |

## 6. India

- Ratified Kyoto in 2002 and Paris on **2 October 2016**.
- **COP26 (2021)** announcements, the "Panchamrit", included **net zero by 2070** and 500 GW non-fossil capacity by 2030.
- **Updated NDC (2022):** cut emissions intensity of GDP by **45% by 2030** from 2005; about **50%** of installed power capacity from non-fossil sources by 2030.
- **NDC for 2031 to 2035** (approved March 2026): intensity **47%** below 2005 by 2035; **60%** non-fossil installed capacity; carbon sink of 3.5 to 4.0 billion tonnes CO2e.
- **Mission LiFE** promotes sustainable lifestyles.

**Emissions intensity** = emissions per unit of GDP. It can fall while total emissions rise.

---

## 7. Worked examples

### Example 1: A Kyoto style target

A country emitted 600 Mt CO2e in 1990 and has an 8% cut. What is its yearly average limit and its 5-year budget?

```python
base, cut, years = 600, 0.08, 5
limit = base * (1 - cut)
print(f"Average limit: {limit:.0f} Mt/yr, budget 2008-2012: {limit * years:.0f} Mt")
```

```text
Average limit: 552 Mt/yr, budget 2008-2012: 2760 Mt
```

### Example 2: Intensity target with growing GDP

Intensity in 2005 is 100 (index). A 47% cut gives 53. If GDP by 2035 is 6 times the 2005 value (assumed):

```python
e2005, intensity_cut, gdp_growth = 100, 0.47, 6
e2035 = e2005 * (1 - intensity_cut) * gdp_growth
print(f"Intensity index: {100 * (1 - intensity_cut):.0f}")
print(f"Total emissions index: {e2035:.0f} (2005 = 100)")
```

```text
Intensity index: 53
Total emissions index: 318 (2005 = 100)
```

Intensity falls by nearly half, yet total emissions are over three times higher.

### Example 3: CDM project

A wind farm in a developing country avoids 50,000 t CO2 a year. It can earn 50,000 CERs a year, which a developed country buys and counts towards its target.

---

## Common mistakes

- Mixing adoption and entry into force (Kyoto 1997 and 2005; Paris 2015 and 2016).
- Saying India had a Kyoto reduction target.
- Saying the Paris Agreement fixes country targets.
- Writing "below 1.5 °C" as the only Paris goal.
- Treating intensity cuts as absolute cuts.

## Exam notes

**Memorise**

- Kyoto: 1997, 2005, 5% below 1990, CDM, JI, trading.
- Paris: 2015, 2016, 2 °C and 1.5 °C, NDC.
- CBDR.
- India: net zero 2070.

**Likely questions**

1. *Name Kyoto's mechanisms.* Emissions trading, JI, CDM.
2. *What is an NDC?* A country's own climate action plan under Paris.
3. *Goal of Paris?* Well below 2 °C, pursuing 1.5 °C.
4. *Why is Paris different from Kyoto?* All countries set their own pledges.
5. *What is CBDR?* All share responsibility, but developed countries carry more.
