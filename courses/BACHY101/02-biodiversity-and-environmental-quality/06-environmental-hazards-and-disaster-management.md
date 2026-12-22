---
title: "Environmental Hazards and Disaster Management"
summary: "Definition, types, causes and solutions of environmental hazards, risk analysis, the disaster management cycle and the Indian and global frameworks."
---

# Environmental Hazards and Disaster Management

A **hazard** is a process, substance or condition that **can** cause harm to people, property or the environment.

A **disaster** is a serious disruption of a community that exceeds its ability to cope using its own resources.

A hazard in an empty desert may harm nobody. The same hazard in a crowded, unprepared town is a disaster.

---

## 1. Types, causes and solutions

| Type | Examples | Main causes | Solutions |
| :--- | :--- | :--- | :--- |
| Biological | Malaria, COVID-19, dengue, toxins | Pathogens, vectors, poor sanitation, travel | Surveillance, vaccines, sanitation, vector control |
| Chemical | BPA, heavy metals, pesticides, gas leaks | Industry, mining, waste dumping | Standards, treatment, substitution, safe storage |
| Physical | Noise, radiation, extreme heat | Machines, sources of radiation, weather | Shielding, limits, warnings |
| Cultural or lifestyle | Smoking, poor diet, unsafe work | Habits and poverty | Awareness, regulation |
| Natural (geophysical and climatic) | Earthquake, cyclone, flood, drought | Earth and weather processes | Early warning, safe building, land-use planning |
| Human-made (technological) | Industrial accident, dam failure, nuclear accident | Design and management failures | Safety audits, emergency plans |

Malaria, COVID-19, BPA and heavy metals have their own topic files.

## 2. Risk

$$\text{Risk} \propto \frac{\text{Hazard} \times \text{Exposure} \times \text{Vulnerability}}{\text{Capacity to cope}}$$

| Term | Meaning |
| :--- | :--- |
| Hazard | The threatening event and its likelihood |
| Exposure | People and assets in its path |
| Vulnerability | How easily they are damaged |
| Capacity | Skills and resources to resist and recover |

This is a conceptual relation, not a physical law.

**Risk assessment** has four steps: hazard identification, dose-response assessment, exposure assessment, risk characterisation. **Risk management** then decides what to do.

## 3. Disaster management cycle

```mermaid
flowchart LR
    M["Mitigation"] --> P["Preparedness"]
    P --> D["Disaster strikes"]
    D --> R["Response"]
    R --> RC["Recovery"]
    RC --> M
```

| Phase | When | Actions |
| :--- | :--- | :--- |
| Mitigation | Before | Embankments, building codes, mangrove planting, zoning |
| Preparedness | Before | Early warnings, drills, stockpiles, evacuation routes |
| Response | During and just after | Search and rescue, medical aid, shelter |
| Recovery | After | Rebuild, restore livelihoods, **build back better** |

## 4. Indian framework

- **Disaster Management Act, 2005.**
- **NDMA:** National Disaster Management Authority, chaired by the Prime Minister.
- **SDMA:** State authority, chaired by the Chief Minister.
- **DDMA:** District authority, headed by the District Collector or Magistrate.
- **NDRF:** National Disaster Response Force.
- **NIDM:** National Institute of Disaster Management (training and research).
- **Disaster Management (Amendment) Act, 2025:** provides for Urban Disaster Management Authorities in state capitals and municipal corporation cities, and national and state disaster databases.

## 5. Global framework

**Sendai Framework for Disaster Risk Reduction, 2015 to 2030**, with four priorities:

1. Understand disaster risk.
2. Strengthen disaster risk governance.
3. Invest in risk reduction for resilience.
4. Improve preparedness and "build back better".

It succeeded the **Hyogo Framework (2005 to 2015)**.

## 6. Case studies

| Event | What happened | Lesson |
| :--- | :--- | :--- |
| Bhopal gas tragedy, December 1984 | Methyl isocyanate leaked from a Union Carbide plant; thousands died | Led to the Environment (Protection) Act, 1986 |
| Chernobyl, 1986 | Nuclear reactor explosion | Safety culture and design |
| Indian Ocean tsunami, 2004 | Huge loss of life across many countries | Tsunami warning system; DM Act 2005 followed |
| Fukushima, 2011 | Tsunami disabled reactor cooling | Plan for combined hazards |
| Cyclone Phailin, Odisha, 2013 | Mass evacuation kept deaths low compared with the 1999 super cyclone | Early warning and shelters save lives |

---

## 7. Worked examples

### Example 1: Compare risk of two villages

Score each factor from 1 to 5 (illustrative).

```python
villages = {"coastal A": (4, 5, 4, 2), "coastal B": (4, 5, 2, 4)}
for name, (hazard, exposure, vulnerability, capacity) in villages.items():
    risk = hazard * exposure * vulnerability / capacity
    print(f"{name}: risk score = {risk:.0f}")
```

```text
coastal A: risk score = 40
coastal B: risk score = 10
```

Both face the same cyclone. B has stronger houses and better warnings, so its risk score is a quarter of A's.

### Example 2: Plan for urban flooding

| Phase | Actions |
| :--- | :--- |
| Mitigation | Desilt drains, protect lakes and wetlands, stop building on flood plains |
| Preparedness | Rain forecasts by SMS, identify shelters, stock pumps |
| Response | Evacuate, cut power in flooded areas, supply clean water |
| Recovery | Disinfect wells, watch for leptospirosis and dengue, repair and redesign |

### Example 3: Classify

| Event | Type |
| :--- | :--- |
| Chlorine leak | Chemical, human-made |
| Dengue outbreak after monsoon | Biological |
| Landslide triggered by road cutting | Natural process made worse by humans |
| Heatwave | Physical, climatic |

---

## Common mistakes

- Using hazard and disaster as synonyms.
- Putting mitigation after response only. It is planned before the next event.
- Saying natural disasters are entirely natural. Vulnerability is often human-made.
- Confusing Sendai (disaster risk) with Kyoto (climate).

## Exam notes

**Memorise**

- Hazard versus disaster.
- Cycle: mitigation, preparedness, response, recovery.
- DM Act 2005, NDMA headed by PM.
- Sendai 2015 to 2030, four priorities.

**Likely questions**

1. *Types of environmental hazards?* Biological, chemical, physical, cultural, natural, technological.
2. *What is mitigation? Example.* Reducing impact in advance, such as earthquake-resistant building.
3. *Who chairs the NDMA?* The Prime Minister.
4. *Which disaster led to the EPA 1986?* Bhopal.
5. *Write the risk relation.* Hazard times exposure times vulnerability, divided by capacity.
