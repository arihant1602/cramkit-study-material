---
title: "Ecological Succession"
summary: "Orderly replacement of communities over time: primary and secondary succession, seral stages, hydrosere and xerosere, climax theories and human influence."
---

# Ecological Succession

**Ecological succession** is the gradual and fairly predictable change in the species of a community over time in an area, leading towards a relatively stable **climax community**.

Each community changes the soil, shade and moisture, and this often makes the place better for the next one.

---

## 1. Key terms

| Term | Meaning |
| :--- | :--- |
| Pioneer community | First species to colonise |
| Sere | The whole sequence of communities |
| Seral stage | One transitional community |
| Climax community | Final, relatively stable community in balance with climate |
| Autogenic succession | Driven by changes the organisms themselves make |
| Allogenic succession | Driven by outside forces, such as floods or silting |

## 2. Process (Clements)

```mermaid
flowchart LR
    N["Nudation: bare area forms"] --> I["Invasion: species arrive"]
    I --> E["Ecesis: they establish"]
    E --> C["Competition"]
    C --> R["Reaction: habitat is changed"]
    R --> S["Stabilisation: climax"]
```

## 3. Primary and secondary succession

| Feature | Primary | Secondary |
| :--- | :--- | :--- |
| Starting place | No soil and no previous life | Soil remains after a community is destroyed |
| Examples | Bare rock, new lava, new sand dune, land exposed by a glacier | Burnt forest, abandoned farm, after a flood |
| Pioneers | Lichens (rock), phytoplankton (water) | Grasses and weeds |
| Speed | Very slow, hundreds to thousands of years | Faster, years to a few centuries |

## 4. Xerosere (dry habitat)

A sere starting on bare rock is a **lithosere**.

| Stage | Community | What it does |
| :--- | :--- | :--- |
| 1 | Crustose lichens | Release acids that weather rock |
| 2 | Foliose lichens | Hold dust and water |
| 3 | Mosses | Build a thin soil |
| 4 | Annual herbs and grasses | Add humus |
| 5 | Shrubs | Give shade, deeper roots |
| 6 | Forest (climax) | Stable, many layers |

## 5. Hydrosere (water habitat)

A pond slowly fills with sediment and dead matter and turns into land.

| Stage | Community | Example |
| :--- | :--- | :--- |
| 1 | Phytoplankton | Diatoms, blue-green algae |
| 2 | Submerged plants | Hydrilla, Vallisneria |
| 3 | Floating plants | Lotus, water lily, Pistia |
| 4 | Reed swamp | Typha, Phragmites |
| 5 | Marsh or sedge meadow | Cyperus, Carex |
| 6 | Woodland (scrub) | Salix, Alnus |
| 7 | Climax forest | Trees suited to the climate |

Both xerosere and hydrosere move towards **mesic** (medium moisture) conditions.

## 6. How the ecosystem changes during succession

| Feature | Early stage | Late stage |
| :--- | :--- | :--- |
| Species diversity | Low | High |
| Biomass | Small | Large |
| GPP / R ratio | Greater than 1 | Near 1 |
| Net community production | High | Low |
| Food chains | Short, mostly grazing | Complex webs, mostly detritus |
| Organisms | Small, fast breeding (r-selected) | Larger, slower breeding (K-selected) |
| Nutrient cycle | Open, leaky | More closed |
| Stability | Low | Higher |

## 7. Climax theories

| Theory | Proposer | Idea |
| :--- | :--- | :--- |
| Monoclimax | Clements | Climate alone decides one climax for a region |
| Polyclimax | Tansley | Several climaxes possible, decided also by soil, fire, grazing |
| Climax pattern | Whittaker | A continuous pattern of climaxes along environmental gradients |

## 8. Disturbance and humans

- Fire, grazing, felling, farming and mining push the sere backwards or hold it at a stage.
- **Deflected succession:** regular grazing or mowing keeps grassland from becoming forest.
- **Restoration ecology** speeds recovery, for example by planting native species on mined land.

---

## 9. Worked examples

### Example 1: Abandoned field (secondary)

| Time (typical, temperate region) | Community |
| :--- | :--- |
| Year 1 | Annual weeds |
| Years 2 to 5 | Perennial grasses and herbs |
| Years 5 to 25 | Shrubs and young pioneer trees |
| Decades later | Mature forest |

It is faster than primary succession because soil, seeds and roots already exist. Times vary with climate.

### Example 2: Classify the case

| Case | Type | Reason |
| :--- | :--- | :--- |
| New volcanic island | Primary | No soil |
| Forest after a fire | Secondary | Soil and seed bank remain |
| Newly exposed glacial rock | Primary | No soil |
| Land after flood | Secondary | Soil mostly remains |
| New artificial pond | Primary (aquatic) | No previous community |

### Example 3: Diversity rising along a sere

The **Shannon index** $H = -\sum p_i \ln p_i$ measures diversity, where $p_i$ is the share of species $i$. The counts below are invented for illustration.

```python
from math import log
stages = {"pioneer (lichen)": [90, 10],
          "herb stage": [40, 30, 20, 10],
          "forest": [20, 18, 17, 15, 12, 10, 8]}
for name, counts in stages.items():
    total = sum(counts)
    H = -sum(c / total * log(c / total) for c in counts)
    print(f"{name:17s} species = {len(counts)}  H = {H:.2f}")
```

```text
pioneer (lichen)  species = 2  H = 0.33
herb stage        species = 4  H = 1.28
forest            species = 7  H = 1.90
```

---

## Common mistakes

- Calling forest-fire recovery primary succession.
- Saying climax means nothing changes. It is a dynamic balance.
- Mixing the order of the hydrosere: submerged plants come **before** floating ones.
- Saying productivity is highest in the climax. **Net** production is highest in young stages.

## Exam notes

**Memorise**

- Definition, pioneer, sere, climax.
- Nudation, invasion, ecesis, competition, reaction, stabilisation.
- Lithosere: lichens, mosses, herbs, shrubs, forest.
- Hydrosere: phytoplankton, submerged, floating, reed swamp, marsh, woodland, forest.

**Likely questions**

1. *Difference between primary and secondary succession?* Primary starts without soil and is slow; secondary starts with soil and is faster.
2. *Why are lichens pioneers?* They tolerate dryness and extreme temperatures and weather rock with acids.
3. *What is a sere?* The complete series of communities from pioneer to climax.
4. *Who proposed monoclimax?* Clements.
5. *What happens to diversity during succession?* It generally increases, sometimes dipping slightly at the climax.
