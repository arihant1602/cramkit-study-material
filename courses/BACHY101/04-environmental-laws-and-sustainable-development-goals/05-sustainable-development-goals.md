---
title: "Sustainable Development and the SDGs"
summary: "The meaning and pillars of sustainable development, the 17 Sustainable Development Goals of the 2030 Agenda, how they are measured and India's role."
---

# Sustainable Development and the SDGs

**Sustainable development** is "development that meets the needs of the present without compromising the ability of future generations to meet their own needs." This is the **Brundtland Report**, *Our Common Future* (1987).

---

## 1. Three pillars

```mermaid
flowchart TB
    E["Economy: growth and jobs"] --> S["Sustainable development"]
    SO["Society: equity and health"] --> S
    EN["Environment: protection"] --> S
```

Also called people, planet and profit. The SDGs group into **five Ps**: People, Planet, Prosperity, Peace, Partnership.

| Principle | Meaning |
| :--- | :--- |
| Inter-generational equity | Fairness to future people |
| Intra-generational equity | Fairness among people today |
| Precaution | Act against serious risk even with uncertainty |
| Polluter pays | Costs fall on the polluter |

**Weak** sustainability allows human-made capital to replace natural capital; **strong** sustainability says many natural assets cannot be replaced.

## 2. From MDGs to SDGs

| Feature | MDGs | SDGs |
| :--- | :--- | :--- |
| Period | 2000 to 2015 | 2016 to 2030 |
| Goals | 8 | 17 |
| Targets | 21 | **169** |
| Applies to | Mainly developing countries | All countries |

The **2030 Agenda for Sustainable Development** was adopted by all 193 UN Member States in **September 2015**.

## 3. The 17 goals

| No. | Goal |
| :---: | :--- |
| 1 | No Poverty |
| 2 | Zero Hunger |
| 3 | Good Health and Well-being |
| 4 | Quality Education |
| 5 | Gender Equality |
| 6 | Clean Water and Sanitation |
| 7 | Affordable and Clean Energy |
| 8 | Decent Work and Economic Growth |
| 9 | Industry, Innovation and Infrastructure |
| 10 | Reduced Inequalities |
| 11 | Sustainable Cities and Communities |
| 12 | Responsible Consumption and Production |
| 13 | Climate Action |
| 14 | Life Below Water |
| 15 | Life on Land |
| 16 | Peace, Justice and Strong Institutions |
| 17 | Partnerships for the Goals |

### Layered view ("wedding cake", Stockholm Resilience Centre)

| Layer | Goals |
| :--- | :--- |
| Biosphere (base) | 6, 13, 14, 15 |
| Society | 1, 2, 3, 4, 5, 7, 11, 16 |
| Economy (top) | 8, 9, 10, 12 |
| Linking all | 17 |

## 4. Selected targets

| SDG | Example target |
| :---: | :--- |
| 6 | Safe and affordable drinking water for all |
| 7 | Universal access to modern energy; raise the renewable share |
| 11 | Better air quality and waste management in cities |
| 12 | Halve per capita food waste at retail and consumer level |
| 13 | Build resilience to climate hazards |
| 15 | Halt deforestation and biodiversity loss |

## 5. Measuring progress

- The UN uses a global indicator framework of over 200 indicators.
- Countries give **Voluntary National Reviews** at the High-level Political Forum.
- The **UN SDG Report 2025** found only about **35%** of assessable targets on track or making moderate progress, with about 18% going backwards.
- In India, **NITI Aayog** coordinates and publishes the **SDG India Index** (first in 2018), ranking states and Union Territories. A score of 100 means the target is met.

### Schemes linked to goals

| Scheme | SDG |
| :--- | :---: |
| Swachh Bharat Mission | 6 |
| Jal Jeevan Mission | 6 |
| Ujjwala Yojana (LPG connections) | 7 |
| MGNREGA | 1 and 8 |
| Ayushman Bharat | 3 |
| Poshan Abhiyaan | 2 |

## 6. Engineers and the SDGs

Clean energy systems (7), efficient water treatment (6), safe cities (11), durable and repairable products (12), monitoring software for forests and oceans (13, 14, 15).

---

## 7. Worked examples

### Example 1: Map actions to goals

| Action | Main SDG | Also helps |
| :--- | :---: | :--- |
| Solar rooftop on a school | 7 | 4, 13 |
| Rainwater harvesting | 6 | 11 |
| Composting hostel food waste | 12 | 11, 13 |
| Restoring mangroves | 14 | 13, 15 |

### Example 2: Index score

A simple way to score an indicator is to scale it between the worst value and the target:

$$\text{score} = \frac{x - x_{worst}}{x_{target} - x_{worst}} \times 100$$

```python
def score(x, worst, target):
    return max(0, min(100, 100 * (x - worst) / (target - worst)))

water = score(x=82, worst=40, target=100)          # % with safe water
waste = score(x=55, worst=20, target=100)          # % waste processed
mortality = score(x=45, worst=90, target=25)       # deaths per 1000, lower is better
for name, s in [("water", water), ("waste", waste), ("child mortality", mortality)]:
    print(f"{name:16s} {s:5.1f}")
print(f"Average: {(water + waste + mortality) / 3:.1f}")
```

```text
water             70.0
waste             43.8
child mortality   69.2
Average: 61.0
```

The figures are invented; only the method matters.

### Example 3: A trade-off

A large dam gives clean power (SDG 7) but can harm river life (SDG 15) and displace people (SDG 1, 11). Goals must be assessed together.

---

## Common mistakes

- Mixing up numbers: **13** is climate, **14** water life, **15** land life.
- Calling SDGs legally binding. They are not.
- Saying 17 targets and 169 goals.
- Treating sustainability as environment only.

## Exam notes

**Memorise**

- Brundtland definition, 1987.
- Three pillars, five Ps.
- 2015 adoption, 2030 deadline, 17 goals, 169 targets.
- Goal numbers 6, 7, 11, 12, 13, 14, 15.

**Likely questions**

1. *Define sustainable development.* Meeting present needs without harming future generations' ability to meet theirs.
2. *Which SDG is Climate Action?* 13.
3. *MDG versus SDG?* 8 goals for mainly developing nations versus 17 for all.
4. *Who tracks SDGs in India?* NITI Aayog.
5. *Name the three pillars.* Economic, social, environmental.
