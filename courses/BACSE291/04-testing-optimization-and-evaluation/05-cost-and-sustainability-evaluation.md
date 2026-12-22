---
title: "Cost and Sustainability Evaluation"
summary: "Bill of materials, unit and development cost, break-even, life cycle thinking and energy and waste estimates for a design."
---

# Cost and Sustainability Evaluation

## The idea in plain language

A design that works but is too expensive, or wasteful, or impossible to repair, is not a finished design. The syllabus asks you to evaluate performance, safety, **cost-effectiveness** and **sustainability**.

## Cost terms

| Term | Meaning | Example |
| :--- | :--- | :--- |
| Fixed or one-time (NRE) | Does not depend on quantity | Design effort, tooling |
| Variable | Per unit | Parts, assembly |
| Direct | Traceable to the product | Sensor |
| Overhead | Shared | Lab, administration |
| Life cycle cost | Buy, run, maintain, dispose | Recharging labour |

The **bill of materials (BOM)** lists every part with quantity, supplier and price.

## Worked example 1: BOM and unit cost (all prices invented)

| Item | Cost (₹) | Share |
| :--- | :---: | :---: |
| NDIR CO2 sensor module | 1800 | 59.0% |
| Microcontroller board | 350 | 11.5% |
| Li-ion 18650 cell, 2600 mAh | 300 | 9.8% |
| Enclosure (3D printed) | 220 | 7.2% |
| Custom PCB | 150 | 4.9% |
| Charger and protection board | 90 | 3.0% |
| LEDs, resistors, passives | 80 | 2.6% |
| Mounting hardware, wires | 60 | 2.0% |
| **Total parts** | **3050** | 100% |

The specification (at most ₹3500) is met. **Cost reduction should start with the sensor**: a 10% saving there is worth more than removing the mounting hardware entirely.

Unit cost including labour, overhead and one-time cost:

$$c(q) = m_q + L + 0.1\,m_q + \frac{F}{q}$$

with parts $m_q$, labour $L = 1.5$ h at ₹200 $= 300$, overhead 10% of parts, one-time $F = 45000$. Assumed volume discounts on parts: 0%, 5%, 15%, 22%.

| Quantity $q$ | Parts $m_q$ (₹) | Unit cost (₹) |
| :---: | :---: | :---: |
| 1 | 3050 | 48655 |
| 10 | 2898 | 7987 |
| 100 | 2592 | 3602 |
| 500 | 2379 | 3007 |

At one unit, almost everything is development cost. Say clearly which figure you are quoting.

## Break-even

$$q_{BE} = \frac{F}{p - v}$$

With price $p = 5000$ and variable cost at the 100-unit discount $v = 2592.5 + 300 + 259.25 = 3151.75$:

$$q_{BE} = \frac{45000}{5000 - 3151.75} = 24.35 \Rightarrow 25 \text{ units}$$

> [!NOTE]
> This uses 100-unit part prices for a volume near 25, so it is optimistic. Recompute with the discount that applies at the volume you find, and treat the price as an assumption to test with buyers.

## Cost effectiveness

Compare cost with what is delivered: cost per room per year, against the alternative (a commercial meter or doing nothing). Include recharging time:

With a 34.8 day life, a unit needs about $365/34.8 = 10.5$, so **11 charges a year**. At an assumed 5 minutes each that is under an hour of staff time per room per year. A mains version removes it but needs a socket.

## Sustainability

Three pillars: **environmental**, **economic**, **social**.

### Life cycle thinking

```mermaid
flowchart LR
  A["Raw materials"] --> B["Manufacture"]
  B --> C["Transport"]
  C --> D["Use"]
  D --> E["End of life"]
  E -->|"repair, reuse, recycle"| A
```

A formal **life cycle assessment** (ISO 14040 series) sets a goal and scope, builds an inventory, assesses impacts and interprets them. A student project usually does a **qualitative or partial** study, and should say so.

## Worked example 2: use phase energy

Average current: $I = 0.15 + 0.3 + 100/60 = 2.117$ mA at 3.7 V, so $P = 7.83$ mW.

$$E_{battery} = 7.83\times10^{-3} \text{ W} \times 8760 \text{ h} = 68.6 \text{ Wh} = 0.069 \text{ kWh per year}$$

Assuming 70% charging efficiency, wall energy $= 0.098$ kWh per year. With an assumed grid factor of 0.7 kg CO2 per kWh:

$$0.098 \times 0.7 = 0.069 \text{ kg} = 69 \text{ g CO2 per unit per year}$$

For 100 units, about 6.9 kg per year.

**What this tells us:** use-phase energy is very small, so environmental effort belongs in **materials, repair, battery life and disposal**. The manufacturing impact was not estimated, and must not be assumed to be zero.

> [!WARNING]
> Grid emission factors change by year and region. Cite the current official figure if you use one.

Also consider the **benefit side**: opening windows may raise heating or cooling energy. Good ventilation advice can cost energy, and an honest evaluation says so.

## Design for sustainability

| Choice | Effect |
| :--- | :--- |
| Replaceable cell | Longer product life |
| Screws instead of glue | Repair and recycling |
| Single polymer enclosure, marked | Easier recycling |
| Software-updatable thresholds | No hardware replacement |
| Return and recycling instructions | Less e-waste in bins |

**Social:** accessibility matters. Red and green alone fails many colour-blind users, so also vary **position** and **blink pattern**.

## Comparing options: a sustainability score

You may add sustainability criteria to the decision matrix (energy, repairability, material). Decide weights before rating, as for any criterion.

## Common mistakes

- Leaving out labour, overhead, shipping, taxes and spares.
- Quoting prototype prices as production cost, or the reverse.
- "Our product is eco-friendly" with no number or boundary.
- Ignoring disposal of batteries.
- Forgetting the cost of maintenance to the user.

## Exam notes

**Memorise**

- Fixed versus variable; BOM; $q_{BE} = F/(p - v)$.
- Environmental, economic, social pillars. Life cycle stages.
- Energy (kWh) = power (kW) x hours.

**Likely review and viva questions**

1. **What does one unit cost, and at what quantity?**
   - State assumptions and include what is excluded.
2. **Break-even for F=60000, p=900, v=500?**
   - $60000/400 = 150$ units.
3. **How is your design sustainable?**
   - Give measured or estimated evidence for specific choices.
4. **Where would you cut cost?**
   - The largest BOM items first, without breaking specifications.
5. **What happens at end of life?**
   - Battery removal, e-waste channel, reusable parts.
