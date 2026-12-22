---
title: "Sustainability, Societal Impact and Ethics"
summary: "Life-cycle thinking, measuring benefit, who is affected, safety and privacy, and ethical conduct in a student project."
---

# Sustainability, Societal Impact and Ethics

The course asks for a **sustainable** model and for its **societal impact** and **ethics**. Treat these as design inputs with evidence, not a closing paragraph of good words.

---

## 1. Sustainability

**Sustainable development** meets present needs without reducing the ability of future generations to meet theirs (the Brundtland report, 1987). It has three parts.

| Pillar | Ask | DripMate answer |
| :--- | :--- | :--- |
| Environmental | What is used and thrown away? | Saves water, uses solar, but adds electronics and a battery |
| Social | Who gains or loses? | Household gains time; needs skill to repair |
| Economic | Can people afford to keep using it? | Weak for one garden, better when shared |

### Life-cycle view

```mermaid
flowchart LR
    M["Materials"] --> P["Making and transport"]
    P --> U["Use"]
    U --> R["Repair and reuse"]
    R --> U
    U --> E["Disposal or recycling"]
```

| Stage | Concern | Design response |
| :--- | :--- | :--- |
| Materials | Plastic, copper, lithium cell | Fewer parts, standard parts |
| Use | Probe corrodes, filter clogs | Replaceable probe on a connector |
| Repair | Glued box cannot be opened | Screws, labelled wires |
| End of life | Electronic and battery waste | Give to an authorised recycler |

In India, e-waste and battery waste have their own rules (the E-Waste (Management) Rules, 2022 and the Battery Waste Management Rules, 2022). Do not put cells in household bins.

### Worked example 1: a simple yearly balance

```python
# Rough yearly resource balance for one DripMate unit (example figures).
saved_per_day, days = 14.0, 200       # litres, irrigation days
load_wh_day = 6.84                    # battery-side energy from the power budget
water = saved_per_day * days
energy = load_wh_day * 365 / 1000
print(f"water saved      : {water:.0f} L/year")
print(f"solar energy used: {energy:.2f} kWh/year (runs all year)")
for units in (1, 100):
    print(f"{units:3} unit(s): {units*water/1000:.1f} cubic metres of water a year")
```

Output:

```text
water saved      : 2800 L/year
solar energy used: 2.50 kWh/year (runs all year)
  1 unit(s): 2.8 cubic metres of water a year
100 unit(s): 280.0 cubic metres of water a year
```

The "100 units" line is plain multiplication, **not** a prediction: other gardens have other soils, weather and habits. Do not claim a carbon saving unless you have accounted for manufacturing, which can easily outweigh a tiny energy saving, and can cite your emission factors.

### Linking to the UN Sustainable Development Goals

Relevant here: SDG 6 (clean water and sanitation, including water-use efficiency) and SDG 12 (responsible consumption and production). Link only goals your measurements actually touch.

---

## 2. Societal impact

List the people affected, then the good and harm for each.

| Stakeholder | Possible benefit | Possible harm | Response |
| :--- | :--- | :--- | :--- |
| Gardener | Less daily work | Plants die if it fails silently | Fault light, manual valve bypass |
| Neighbours | Less water drawn | Leak onto the floor below | Drip tray, maximum open time |
| Maintenance worker | None | Trips on tubing | Fix tubes along walls |
| Paid gardener | Less routine work | Less paid work at large scale | State it honestly |

**Measure or label.** "Saved 25.3% water in our trial" is measured. "Will help farmers" is a hope until you test on a farm.

---

## 3. Ethics

**Engineering ethics** is acting so that safety, honesty and fairness come before convenience. Professional codes such as those of IEEE and ACM put public safety and welfare first and ask for honesty about data and credit for others' work.

| Duty | In a student project |
| :--- | :--- |
| Safety | Fuse, low voltage, water kept away from electronics |
| Honesty | Report real data, including failures |
| Credit | Cite code, designs, libraries and help received |
| Licences | Follow open-source licence terms |
| Privacy | Collect only needed data, take consent |
| Fair teamwork | Claim only your own work |
| Disclosure | Say where AI tools or outside services were used, as your guide's rules require |

### Worked example 2: working through dilemmas

Method: state the facts, who is affected, the options, then pick the one you would be willing to publish with its reasons.

| Situation | Poor choice | Better choice |
| :--- | :--- | :--- |
| One of 14 trial days was not logged because the battery was unplugged | Invent a plausible number | Report 13 days, or run an extra day, and explain |
| A forum code library drives the sensor | Present it as your own | Cite it, keep its licence, say what you changed |
| Review is tomorrow and the valve fails | Show a video as if live | Say it failed, show the recorded run labelled as recorded |
| A member did little | Silently remove their name | Record facts, talk early, inform the guide |

> [!CAUTION]
> Fabricating (inventing data), falsifying (altering data) and plagiarism (using others' work without credit) are serious academic misconduct.

---

## 4. Safety and risk

Risk level is often judged as likelihood times severity. Rate both from 1 to 5: a leak rated likelihood 3 and severity 3 scores 9, a battery fire rated 1 and 5 scores 5. Severe hazards need controls even when the score is low.

---

## 5. Common mistakes

- Calling anything solar "eco-friendly" without looking at its battery and waste.
- Listing benefits only.
- Impact claims much larger than the evidence.
- Photographs of people used without permission.

---

## Exam notes

**Memorise**

- Three pillars: environmental, social, economic.
- Life cycle: materials, making, use, repair, end of life.
- Fabrication, falsification, plagiarism.

**Likely review and viva questions**

1. *How is your project sustainable?* Give the measured saving, then the costs: battery, electronics, repairability.
2. *Who could be harmed?* Name a stakeholder, the harm and your control.
3. *What ethical issue did you face?* Give a real situation and what you did.
4. *How will it be disposed of?* Separate the battery and electronics for authorised recycling; reuse tubing.
5. *Which SDG does it relate to, and how strongly?* SDG 6, at the scale of one garden.
