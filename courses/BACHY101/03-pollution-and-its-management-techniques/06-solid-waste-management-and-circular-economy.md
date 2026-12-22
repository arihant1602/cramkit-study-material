---
title: "Solid Waste Management and Circular Economy"
summary: "Types of solid waste, the waste hierarchy, collection and treatment methods, India's waste rules and the circular economy."
---

# Solid Waste Management and Circular Economy

**Solid waste** is any discarded solid or semi-solid material. **Solid waste management (SWM)** covers its reduction, segregation, collection, transport, processing and disposal.

---

## 1. Types of waste

| Type | Examples |
| :--- | :--- |
| Municipal solid waste | Food, paper, plastic, glass |
| Industrial | Slag, fly ash, chemical sludge |
| Hazardous | Solvents, pesticides, acids |
| Biomedical | Syringes, dressings |
| E-waste | Phones, computers, batteries |
| Construction and demolition | Concrete, bricks |
| Agricultural | Crop residue, manure |

**Effects of poor handling:** vector breeding, leachate, methane from dumps, fires and smoke, blocked drains, marine plastic.

## 2. Waste hierarchy

```mermaid
flowchart TB
    A["Refuse and reduce (best)"] --> B["Reuse and repair"]
    B --> C["Recycle and compost"]
    C --> D["Recover energy"]
    D --> E["Landfill (last resort)"]
```

The **3R** idea: reduce, reuse, recycle. Extended versions add refuse, repurpose and recover.

## 3. Steps in management

1. **Segregation at source.**
2. Storage.
3. Collection.
4. Transfer and transport.
5. Processing and recovery.
6. Final disposal.

## 4. Treatment and disposal

| Method | How it works | Good for | Limits |
| :--- | :--- | :--- | :--- |
| Composting | Aerobic microbes turn organics to compost | Food and garden waste | Needs segregation; C:N about 25 to 30 to start |
| Vermicomposting | Earthworms | Kitchen and farm waste | Sensitive to heat and toxins |
| Anaerobic digestion | Microbes without oxygen give biogas (mostly CH4 and CO2) and slurry | Wet waste | Needs steady feed |
| Incineration | Burning at high temperature | Reduces volume greatly, recovers heat | Costly, emissions, poor for wet waste |
| Pyrolysis | Heating without oxygen gives oil, gas, char | Plastics, biomass | Feed must be clean |
| Gasification | Partial oxidation gives syngas | Biomass, RDF | Complex |
| Refuse derived fuel | Dried, shredded combustibles | Cement kilns | Quality control |
| Sanitary landfill | Lined, covered cells with leachate and gas collection | Inert residue | Land, long-term care |
| Open dumping | Unlined heaps | Nothing | Should be ended |

## 5. India's rules

| Rules | Point |
| :--- | :--- |
| **Solid Waste Management Rules, 2026** (notified January 2026, in force 1 April 2026) | Replace the 2016 rules; **four-stream segregation**: wet, dry, sanitary and special care waste; duties for bulk generators; polluter pays |
| Plastic Waste Management Rules, 2016 (amended later) | Extended producer responsibility; ban on listed single-use plastic items from 1 July 2022 |
| E-Waste (Management) Rules, 2022 | Producer targets for recycling |
| Bio-Medical Waste Management Rules, 2016 | Colour-coded segregation |
| Construction and Demolition Waste Management Rules | Recycling of debris |
| Hazardous and Other Wastes Rules, 2016 | Controlled handling and movement |

> [!NOTE]
> The 2016 solid waste rules asked for three streams (biodegradable, non-biodegradable, domestic hazardous). Older books describe these.

**Swachh Bharat Mission** began on 2 October 2014.

**EPR (Extended Producer Responsibility):** producers remain responsible for their products after use.

**Biomedical colour codes:** yellow (anatomical, soiled and similar waste for incineration or deep burial), red (contaminated recyclable plastics), white (sharps), blue (glassware and metallic implants).

## 6. Circular economy

The **linear** economy is take, make, dispose. A **circular economy** keeps materials in use as long as possible and regenerates nature.

Three principles (Ellen MacArthur Foundation):

1. Eliminate waste and pollution.
2. Circulate products and materials at their highest value.
3. Regenerate nature.

```mermaid
flowchart LR
    D["Design"] --> M["Make"]
    M --> U["Use, share, repair"]
    U --> C["Collect"]
    C --> R["Remanufacture or recycle"]
    R --> M
```

| Feature | Linear | Circular |
| :--- | :--- | :--- |
| Resources | Virgin, one use | Reused and recycled |
| Product design | For sale | For long life and disassembly |
| Waste | Accepted | Treated as a resource |
| Business | Sell and forget | Repair, take back, rent |

**Examples:** fly ash in cement and bricks, refillable containers, refurbished phones, biogas from food waste.

---

## 7. Worked examples

### Example 1: Waste from a town

Population 2,00,000, generation 0.5 kg per person per day. Composition: 50% wet, 30% dry, 20% other. 90% of wet goes to composting and 60% of dry is recycled.

```python
pop, per_head = 200_000, 0.5
total = pop * per_head / 1000
wet, dry = 0.5 * total, 0.3 * total
diverted = 0.9 * wet + 0.6 * dry
print(f"Waste: {total:.0f} t/day = {total * 365:,.0f} t/yr")
print(f"Diverted: {diverted:.0f} t/day, to disposal: {total - diverted:.0f} t/day")
print(f"Diversion rate: {100 * diverted / total:.0f}%")
```

```text
Waste: 100 t/day = 36,500 t/yr
Diverted: 63 t/day, to disposal: 37 t/day
Diversion rate: 63%
```

### Example 2: Compost mix

Mix 100 kg of food waste (C:N 15) with 50 kg of dry leaves (C:N 80). Assuming equal nitrogen content per kg (a rough classroom shortcut), the mass average is $(100 \times 15 + 50 \times 80)/150 = 36.7$.

A proper calculation uses each material's nitrogen and carbon mass:

```python
# kg, % N of dry mass, C:N, % moisture (illustrative values)
mix = [("food", 100, 2.5, 15, 70), ("leaves", 50, 0.7, 80, 15)]
C = N = 0
for name, kg, n_pct, cn, water in mix:
    dry = kg * (1 - water / 100)
    n = dry * n_pct / 100
    N += n
    C += n * cn
print(f"Carbon {C:.1f} kg, nitrogen {N:.3f} kg, C:N = {C / N:.0f}")
```

```text
Carbon 35.0 kg, nitrogen 1.048 kg, C:N = 33
```

This is just above the desired 25 to 30, so add a little more food waste.

### Example 3: Redesign a product for circularity

A plastic-metal glued torch: use screws instead of glue, one type of plastic, replaceable rechargeable cell, take-back scheme.

---

## Common mistakes

- Treating recycling as the first choice. Reduction comes first.
- Calling a dump a sanitary landfill.
- Composting mixed waste with batteries in it.
- Saying incineration removes waste completely. Ash and gases remain.
- Thinking circular economy means only recycling.

## Exam notes

**Memorise**

- Hierarchy order.
- Composting (aerobic) versus digestion (anaerobic).
- SWM Rules 2026: four streams.
- EPR; three circular principles.

**Likely questions**

1. *What are the 3Rs?* Reduce, reuse, recycle.
2. *Features of a sanitary landfill?* Liner, leachate collection, daily cover, gas venting or capture.
3. *Linear versus circular economy?* Take-make-dispose versus keeping materials in use.
4. *What is EPR?* Producer responsibility for end-of-life products.
5. *Which gas do dumps emit that warms climate strongly?* Methane.
