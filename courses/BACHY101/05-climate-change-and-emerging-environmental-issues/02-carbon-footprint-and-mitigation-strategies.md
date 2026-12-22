---
title: "Carbon Footprint and Mitigation Strategies"
summary: "Definition and calculation of carbon footprints, emission scopes, mitigation and adaptation strategies, carbon markets and net zero."
---

# Carbon Footprint and Mitigation Strategies

A **carbon footprint** is the total greenhouse gas emissions caused directly and indirectly by a person, organisation, event or product, expressed in **CO2 equivalent** (CO2e).

$$\text{Emissions} = \text{Activity data} \times \text{Emission factor}$$

---

## 1. Direct, indirect and scopes

The GHG Protocol splits an organisation's emissions into three scopes.

| Scope | Meaning | College example |
| :--- | :--- | :--- |
| 1 | Direct emissions from owned sources | Diesel generator, college buses, LPG in mess |
| 2 | Indirect from purchased electricity, heat, steam | Grid power for labs and hostels |
| 3 | All other indirect, up and down the value chain | Commuting, flights, purchased goods, waste |

**Primary footprint** (direct fuel use) versus **secondary footprint** (embedded in goods bought).

**Life cycle assessment** counts from raw material to disposal.

## 2. Typical emission factors

| Activity | Factor (approximate) |
| :--- | :--- |
| Grid electricity, India | 0.727 kg CO2 per kWh (CEA, FY 2023-24; newer yearly editions exist) |
| Petrol | 2.31 kg CO2 per litre |
| Diesel | 2.68 kg CO2 per litre |
| LPG | 2.98 kg CO2 per kg |
| Economy air travel | about 0.15 kg CO2 per passenger km |

> [!NOTE]
> Factors vary with year, method and source. In an exam use the factor given in the question.

## 3. Mitigation and adaptation

| | Mitigation | Adaptation |
| :--- | :--- | :--- |
| Aim | Reduce the cause (cut emissions, add sinks) | Cope with effects |
| Examples | Solar power, efficiency, afforestation | Sea walls, drought-tolerant seeds, heat action plans |
| Scale of benefit | Global | Mostly local |

## 4. Mitigation strategies

| Sector | Actions |
| :--- | :--- |
| Energy | Renewables, nuclear, storage, phase down unabated coal |
| Buildings | Insulation, daylight, efficient AC and LED, green rating (GRIHA, LEED) |
| Transport | Public transport, walking and cycling, EVs, rail freight |
| Industry | Efficiency, electrification, green hydrogen, material reuse |
| Agriculture | Precise fertiliser, better rice water management, better cattle feed |
| Waste | Segregation, composting, methane capture |
| Land | Protect forests, afforestation, mangroves, soil carbon |
| Capture | **CCS** (carbon capture and storage), **CCUS**, direct air capture |

**Hierarchy:** avoid, reduce, replace, then offset the remainder.

```mermaid
flowchart TB
    M["Measure footprint"] --> T["Set target"]
    T --> R["Avoid and reduce"]
    R --> S["Switch to clean energy"]
    S --> O["Offset the residual"]
    O --> RE["Report and review"]
    RE --> M
```

## 5. Carbon pricing and markets

| Tool | How it works |
| :--- | :--- |
| Carbon tax | A price per tonne; quantity adjusts |
| Cap and trade | A limit on total emissions; permits are traded and price adjusts |
| Carbon credit | One credit = 1 t CO2e reduced or removed |

India's **Carbon Credit Trading Scheme** was notified in 2023 under the amended Energy Conservation Act. It builds on the earlier **PAT** (Perform, Achieve and Trade) scheme.

**Net zero:** remaining emissions are balanced by removals. **Carbon neutral** is often used more loosely, and may rely heavily on offsets.

**Greenwashing:** misleading claims of being environmentally friendly.

---

## 6. Worked examples

### Example 1: A household's monthly footprint

A household uses 150 kWh of electricity and 20 L of petrol each month, 8 LPG cylinders (14.2 kg each) a year, and flies 2,300 passenger km once a year. Find the yearly total.

```python
items = [("electricity (kWh)", 150 * 12, 0.727),
         ("petrol (L)",        20 * 12,  2.31),
         ("LPG (kg)",          14.2 * 8, 2.98),
         ("air travel (km)",   2300,     0.15)]
total = 0
for name, qty, factor in items:
    kg = qty * factor
    total += kg
    print(f"{name:18s} {qty:7.1f} x {factor:5.3f} = {kg:7.1f} kg")
print(f"Total = {total / 1000:.2f} t CO2 per year")
print(f"Trees needed at 22 kg CO2 per tree per year: {total / 22:.0f}")
```

```text
electricity (kWh)   1800.0 x 0.727 =  1308.6 kg
petrol (L)           240.0 x 2.310 =   554.4 kg
LPG (kg)             113.6 x 2.980 =   338.5 kg
air travel (km)     2300.0 x 0.150 =   345.0 kg
Total = 2.55 t CO2 per year
Trees needed at 22 kg CO2 per tree per year: 116
```

The figure of 22 kg per tree per year is a common rough value; real uptake varies greatly.

### Example 2: LED replacement

Five 60 W bulbs are replaced by 9 W LEDs, used 5 h per day.

```python
saved_kwh = (60 - 9) * 5 * 5 * 365 / 1000
print(f"Energy saved: {saved_kwh:.0f} kWh/yr")
print(f"CO2 avoided : {saved_kwh * 0.727:.0f} kg/yr")
```

```text
Energy saved: 465 kWh/yr
CO2 avoided : 338 kg/yr
```

### Example 3: Commuting choice

A 20 km round trip on 220 days. Assume a petrol scooter does 50 km/L and a bus rider's share is 0.03 kg CO2 per km (assumed).

```python
km = 20 * 220
scooter = km / 50 * 2.31
bus = km * 0.03
print(f"Scooter: {scooter:.0f} kg, bus: {bus:.0f} kg, saving: {scooter - bus:.0f} kg per year")
```

```text
Scooter: 203 kg, bus: 132 kg, saving: 71 kg per year
```

---

## Common mistakes

- Forgetting indirect emissions.
- Mixing CO2 and CO2e.
- Treating offsets as a replacement for reduction.
- Calling a sea wall mitigation. It is adaptation.
- Mixing monthly and yearly quantities.

## Exam notes

**Memorise**

- Definition and the formula activity × factor.
- Scopes 1, 2, 3 with an example each.
- Mitigation versus adaptation.
- Carbon tax versus cap and trade.

**Likely questions**

1. *Define carbon footprint.* Total GHG emissions caused by an entity, in CO2e.
2. *Which scope is purchased electricity?* Scope 2.
3. *Give three ways to cut a personal footprint.* Public transport, efficient appliances, less food waste.
4. *What is a carbon sink?* Something that absorbs more carbon than it releases, such as a forest or ocean.
5. *What is net zero?* Emissions balanced by removals.
