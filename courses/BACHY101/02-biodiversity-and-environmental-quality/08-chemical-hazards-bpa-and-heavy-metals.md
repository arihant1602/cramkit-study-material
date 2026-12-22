---
title: "Chemical Hazards: BPA and Heavy Metals"
summary: "Sources, health effects, standards and solutions for bisphenol A and toxic heavy metals, with bioaccumulation, biomagnification and dose calculations."
---

# Chemical Hazards: BPA and Heavy Metals

A **chemical hazard** is a substance that can harm living things through its toxic, corrosive, flammable or other chemical properties.

**Dose matters.** Toxicity depends on the amount, the length of exposure, the route (mouth, lungs, skin) and the person (children are more sensitive).

| Term | Meaning |
| :--- | :--- |
| Acute toxicity | Effect soon after a large single exposure |
| Chronic toxicity | Effect from long, low exposure |
| Carcinogen, mutagen, teratogen | Causes cancer, gene damage, birth defects |
| LD50 | Dose that kills half the test animals; lower means more toxic |
| TDI | Tolerable daily intake per kg body weight over a lifetime |

---

## 1. Bisphenol A (BPA)

- A synthetic compound, $C_{15}H_{16}O_2$, used to make **polycarbonate plastic** and **epoxy resins**.
- Found in some reusable bottles, the lining of food and drink cans, thermal receipt paper, and some water pipes.
- It moves into food, especially with heat, long storage or scratched containers.

**Health concern:** BPA is an **endocrine disruptor**. It mimics the hormone oestrogen. It has been linked with effects on reproduction, development, metabolism and the immune system.

### Regulation

| Where | Action |
| :--- | :--- |
| European Food Safety Authority, 2023 | Cut the tolerable daily intake to **0.2 ng per kg body weight**, 20,000 times lower than the previous temporary value of 4 µg/kg |
| EU Regulation 2024/3190 | Bans BPA in food contact materials, applying from January 2025 with transition periods |
| India | BIS standard for infant feeding bottles (IS 14625, revised 2015) bars BPA |

Other regulators set different limits, so BPA safety is still debated.

**Solutions:** glass or stainless steel for hot food, do not heat food in unsuitable plastic, BPA-free linings (check substitutes, since BPS and BPF may act similarly), paperless receipts.

## 2. Heavy metals

**Heavy metals** are dense metals and metalloids that are toxic at low concentration. They do **not** break down, so they persist.

| Metal | Main sources | Effects | Known case |
| :--- | :--- | :--- | :--- |
| Lead (Pb) | Old paint, battery recycling, some spices and cosmetics, old pipes | Brain development in children, anaemia, kidneys | Leaded petrol phased out in India by 2000 |
| Mercury (Hg) | Coal burning, gold mining, broken lamps | Nervous system (methylmercury) | **Minamata disease**, Japan, identified 1956 |
| Cadmium (Cd) | Batteries, zinc smelting, phosphate fertiliser | Kidneys, bones | **Itai-itai** disease, Japan |
| Arsenic (As) | Groundwater from natural deposits, pesticides, mining | Skin lesions, cancer | West Bengal and Bangladesh groundwater; blackfoot disease in Taiwan |
| Chromium (Cr VI) | Tanneries, electroplating | Cancer, skin ulcers | Tannery clusters |

### Drinking water limits (BIS IS 10500:2012, acceptable limits)

| Substance | Limit (mg/L) |
| :--- | ---: |
| Arsenic | 0.01 |
| Lead | 0.01 |
| Cadmium | 0.003 |
| Mercury | 0.001 |
| Total chromium | 0.05 |

WHO guideline values match for arsenic, lead and cadmium; WHO's inorganic mercury value is 0.006 mg/L.

## 3. Bioaccumulation and biomagnification

- **Bioaccumulation:** build-up in **one organism** over its life because intake is faster than removal.
- **Biomagnification:** rise in concentration **at each higher trophic level**.

```mermaid
flowchart LR
    W["Water"] --> PL["Plankton"]
    PL --> SF["Small fish"]
    SF --> LF["Large fish"]
    LF --> H["Humans and fish-eating birds"]
```

Fat-soluble, persistent substances (methylmercury, DDT, PCBs) magnify most.

## 4. Controlling heavy metals

| Stage | Methods |
| :--- | :--- |
| Prevention | Substitute safer materials, ban uses, collect batteries and e-waste |
| Water treatment | Chemical precipitation, adsorption, ion exchange, reverse osmosis; for arsenic, oxidation then coagulation |
| Soil clean-up | Excavation, stabilisation, **phytoremediation** (plants take up metals) |
| Law | Hazardous Waste Rules, Battery Waste Management Rules 2022, E-Waste Rules 2022, effluent standards |
| Health | Blood testing, remove source, chelation therapy under medical care |

---

## 5. Worked examples

### Example 1: Biomagnification factor

Illustrative mercury levels in parts per million along a chain.

```python
chain = [("water", 0.000003), ("plankton", 0.04), ("small fish", 0.5),
         ("large fish", 2.0), ("bird", 25.0)]
for (a, x), (b, y) in zip(chain, chain[1:]):
    print(f"{a:10s} -> {b:10s}: x{y / x:,.1f}")
print(f"water -> bird: {chain[-1][1] / chain[0][1]:,.0f} times")
```

```text
water      -> plankton  : x13,333.3
plankton   -> small fish: x12.5
small fish -> large fish: x4.0
large fish -> bird      : x12.5
water -> bird: 8,333,333 times
```

### Example 2: Is this well water safe for lead?

A 60 kg adult drinks 2 L per day with lead at 0.05 mg/L.

$$\text{Daily dose} = \frac{C \times \text{intake}}{\text{body weight}} = \frac{0.05 \times 2}{60} = 0.00167\ \text{mg/kg/day}$$

The concentration is **5 times** the BIS limit of 0.01 mg/L, so the water is not acceptable. Lead has no known safe level for children.

### Example 3: Hazard quotient for arsenic

$HQ = \text{dose} / \text{reference dose}$. A reference dose of 0.0003 mg/kg/day is the long-standing US EPA value for non-cancer effects.

```python
for C in (0.01, 0.05):
    dose = C * 2 / 60
    print(f"As = {C} mg/L: dose = {dose:.6f}, HQ = {dose / 0.0003:.1f}")
```

```text
As = 0.01 mg/L: dose = 0.000333, HQ = 1.1
As = 0.05 mg/L: dose = 0.001667, HQ = 5.6
```

$HQ > 1$ signals possible risk. Cancer risk is assessed separately and can matter even near the limit.

### Example 4: BPA intake limit

At the EFSA value, a 60 kg adult: $0.2 \times 60 = 12$ ng per day.

---

## Common mistakes

- Confusing bioaccumulation with biomagnification.
- Saying boiling removes arsenic or lead. Boiling concentrates them.
- Calling BPA a heavy metal.
- Saying "BPA-free" means risk-free.
- Mixing up Minamata (mercury) and itai-itai (cadmium).

## Exam notes

**Memorise**

- BPA: polycarbonate and epoxy, endocrine disruptor.
- Minamata = Hg, itai-itai = Cd, blackfoot = As.
- BIS limits: As and Pb 0.01 mg/L.
- Definitions of bioaccumulation and biomagnification.

**Likely questions**

1. *What is an endocrine disruptor?* A chemical that interferes with hormone action.
2. *Why are heavy metals persistent?* They are elements and cannot be broken down.
3. *Which form of mercury biomagnifies?* Methylmercury.
4. *Two methods to remove arsenic?* Oxidation with coagulation and adsorption, or reverse osmosis.
5. *How can you reduce BPA exposure?* Avoid heating food in polycarbonate, use glass or steel.
