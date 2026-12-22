---
title: "Water Management and Conservation"
summary: "Water availability and stress, integrated water resources management, rainwater harvesting, watershed management, efficient irrigation and reuse."
---

# Water Management and Conservation

**Water management** is planning, developing and distributing water so that needs of people and nature are met. **Water conservation** means using less and losing less, and protecting sources.

---

## 1. The problem

- Only about **2.5%** of Earth's water is fresh, and most is in ice or groundwater.
- India has about **18%** of the world's people and about **4%** of its freshwater resources.
- India is the largest user of groundwater in the world.
- Agriculture uses the largest share of water in India, around 80 to 90% of withdrawals.

**Falkenmark indicator** (renewable water per person per year):

| m³ per person per year | Condition |
| :--- | :--- |
| Above 1,700 | No stress |
| 1,000 to 1,700 | Water stress |
| 500 to 1,000 | Water scarcity |
| Below 500 | Absolute scarcity |

India's per capita availability was assessed at about **1,486 m³ for 2021**, which counts as stress.

## 2. Causes of water stress

Population growth, water-hungry crops in dry areas, leaks, pollution, over-pumping of aquifers, loss of lakes and wetlands, changing rainfall.

**Effects of over-pumping:** falling water table, dry wells, land subsidence, seawater intrusion on coasts, arsenic and fluoride problems.

## 3. Integrated Water Resources Management (IWRM)

Manage water, land and related resources **together**, at the river basin scale, balancing **economic efficiency, social equity and environmental sustainability**, with users taking part.

## 4. Conservation techniques

### Rainwater harvesting

```mermaid
flowchart LR
    R["Roof catchment"] --> G["Gutter and pipe"]
    G --> F["First-flush and filter"]
    F --> T["Storage tank"]
    F --> RC["Recharge pit or well"]
```

$$V = A \times P \times C$$

$A$ = catchment area (m²), $P$ = rainfall (m), $C$ = run-off coefficient (about 0.8 to 0.9 for hard roofs). 1 m³ = 1,000 L.

Traditional systems: **johads** and **khadins** in Rajasthan, **stepwells** in Gujarat, **ahar-pyne** in Bihar, **zings** in Ladakh.

### Watershed management

A **watershed** is the area draining to one outlet. Methods: contour trenches, check dams, percolation tanks, gully plugs, afforestation. Work proceeds **ridge to valley**.

### Efficient use

| Sector | Measures |
| :--- | :--- |
| Farms | Drip and sprinkler irrigation, mulching, laser levelling, less water-hungry crops, alternate wetting and drying of rice |
| Industry | Recycling, zero liquid discharge, dry processes |
| Homes | Fix leaks, low-flow taps, dual flush, greywater reuse |
| Cities | Metering, leak detection, sewage reuse, wetland protection |

**Greywater** is from basins and bathing; **blackwater** is from toilets.

**Desalination** (reverse osmosis, distillation) turns seawater fresh but uses much energy and produces brine.

## 5. Indian policy

| Item | Year |
| :--- | :---: |
| National Water Policy | 2012 |
| Ministry of Jal Shakti formed | 2019 |
| Jal Jeevan Mission (tap water to rural homes) | 2019 |
| Atal Bhujal Yojana (community groundwater management) | launched December 2019 |
| Jal Shakti Abhiyan, "Catch the Rain" | 2021 |

**Water footprint:** total freshwater used to make a product (green = rain, blue = surface and ground, grey = water needed to dilute pollution).

---

## 6. Worked examples

### Example 1: Harvesting potential

Roof 120 m², annual rainfall 1,000 mm, $C = 0.85$. A family of 4 uses 135 L per person per day.

```python
A, rain_m, C = 120, 1.0, 0.85
litres = A * rain_m * C * 1000
days = litres / (135 * 4)
print(f"Harvest per year: {litres:,.0f} L")
print(f"Covers about {days:.0f} days of household use")
```

```text
Harvest per year: 102,000 L
Covers about 189 days of household use
```

### Example 2: Drip versus flood irrigation

A crop needs 6,000 m³ delivered to the roots. Flood irrigation is about 60% efficient and drip about 90%.

$$\text{Flood: } \frac{6000}{0.60} = 10{,}000\ \text{m}^3, \qquad \text{Drip: } \frac{6000}{0.90} = 6{,}667\ \text{m}^3$$

Saving = 3,333 m³, one third of the flood figure.

### Example 3: Leaking tap

One drop per second, taking 20 drops as 1 mL.

```python
ml_per_day = 86400 / 20
print(f"{ml_per_day / 1000:.2f} L per day, {ml_per_day * 365 / 1000:,.0f} L per year")
```

```text
4.32 L per day, 1,577 L per year
```

---

## Common mistakes

- Using rainfall in mm with area in m² and calling the result m³. Convert mm to m first.
- Ignoring the first flush, which carries roof dirt.
- Recharging groundwater with polluted run-off.
- Assuming drip saves water if the saved water is used to irrigate more land.

## Exam notes

**Memorise**

- $V = APC$.
- Falkenmark thresholds 1,700, 1,000, 500.
- IWRM's three aims.
- Drip irrigation, check dam, recharge pit.

**Likely questions**

1. *What is rainwater harvesting?* Collecting and storing or recharging rain where it falls.
2. *What is a watershed?* Area draining to a common outlet.
3. *Why is drip efficient?* Water goes directly to roots with little evaporation and run-off.
4. *What is greywater?* Waste water from washing and bathing.
5. *Effect of over-extraction near coasts?* Saltwater intrusion.
