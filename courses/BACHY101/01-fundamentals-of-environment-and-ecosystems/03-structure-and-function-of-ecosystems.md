---
title: "Structure and Function of Ecosystems"
summary: "Species composition, stratification and trophic structure, food chains and webs, ecological pyramids, productivity, decomposition and nutrient cycles."
---

# Structure and Function of Ecosystems

- **Structure** = what is there and how it is arranged (species, numbers, layers, abiotic factors).
- **Function** = what happens (energy flow, food transfer, nutrient cycling, decomposition, self-regulation).

---

## 1. Structure

| Structural feature | Meaning | Forest example |
| :--- | :--- | :--- |
| Species composition | Which species are present | Sal, teak, deer, tiger |
| Stratification | Vertical layering | Emergent, canopy, understorey, shrub, herb, litter |
| Trophic structure | Feeding levels | Producers to top carnivores |
| Standing crop | Living biomass present at a given time | Tonnes of wood and leaves per hectare |
| Standing state | Inorganic nutrients present at a given time | Nitrogen in soil |

**Zonation** is horizontal arrangement, for example bands of plants from a lake edge to deep water.

## 2. Function: food chains

A **food chain** is a single path of food energy from one organism to the next.

| Type | Starts with | Example |
| :--- | :--- | :--- |
| Grazing food chain | Living producers | Grass, grasshopper, frog, snake, hawk |
| Detritus food chain | Dead organic matter | Leaf litter, earthworm, bird |
| Parasitic chain | A host | Tree, aphid, protozoa |

A **food web** is many interlinked chains.

```mermaid
flowchart LR
    Grass --> Grasshopper
    Grass --> Rabbit
    Grass --> Mouse
    Grasshopper --> Frog
    Mouse --> Snake
    Mouse --> Hawk
    Frog --> Snake
    Rabbit --> Hawk
    Snake --> Hawk
```

A web is more stable than a chain: if one food source fails, predators can switch.

**Keystone species** have an effect far larger than their numbers suggest, for example fig trees that fruit when other food is scarce, or a top predator that controls herbivores.

## 3. Ecological pyramids

Charles Elton described them in 1927. Producers form the base.

| Pyramid | Measures | Shape | Exceptions |
| :--- | :--- | :--- | :--- |
| Numbers | Count of individuals | Upright in grassland | Inverted when one tree feeds thousands of insects |
| Biomass | Dry mass | Upright on land | Often **inverted** in the sea: small, fast-breeding phytoplankton weigh less than the zooplankton eating them |
| Energy | Energy per area per time | **Always upright** | None |

The energy pyramid can never be inverted because some energy is lost as heat at every transfer.

```text
        Pyramid of energy (kJ per m^2 per year)
                     [ 20 ]              tertiary consumers
                 [   200    ]            secondary consumers
            [      2000        ]         primary consumers
      [           20000            ]     producers
```

## 4. Productivity

| Term | Meaning |
| :--- | :--- |
| Gross primary productivity (GPP) | Total rate of photosynthesis |
| Respiration (R) | Energy producers use themselves |
| Net primary productivity (NPP) | What is left for consumers: $NPP = GPP - R$ |
| Secondary productivity | Rate at which consumers build new biomass |
| Net ecosystem productivity | $NEP = GPP - R_{total}$, with respiration of all organisms |

Units are energy or dry mass per unit area per unit time.

Among ecosystems, tropical rainforests, estuaries, swamps and coral reefs have high NPP per square metre. Deserts and open ocean are low per square metre, though the ocean's huge area makes its total large.

## 5. Decomposition

1. **Fragmentation:** detritivores break litter into pieces.
2. **Leaching:** water carries soluble substances down.
3. **Catabolism:** bacterial and fungal enzymes break molecules.
4. **Humification:** dark, slowly decaying humus forms.
5. **Mineralisation:** microbes release inorganic ions.

Warm, moist, oxygen-rich conditions speed it up. Lignin-rich litter decays slowly; nitrogen-rich litter decays fast.

## 6. Nutrient (biogeochemical) cycles

| Cycle | Main reservoir | Key steps | Human disturbance |
| :--- | :--- | :--- | :--- |
| Water | Oceans | Evaporation, condensation, precipitation, run-off, infiltration | Groundwater overuse, paving |
| Carbon | Rocks and oceans; active exchange with air | Photosynthesis, respiration, decomposition, ocean uptake | Burning fossil fuels, deforestation |
| Nitrogen | Atmosphere | Fixation, nitrification, assimilation, ammonification, denitrification | Fertiliser, NOx from engines |
| Phosphorus | Rocks (no major gas phase) | Weathering, uptake, decomposition, sedimentation | Mining, detergent and fertiliser run-off |

Nitrogen cycle in order:

```mermaid
flowchart LR
    N2["N2 in air"] -->|fixation| NH4["Ammonium"]
    NH4 -->|"nitrification: Nitrosomonas"| NO2["Nitrite"]
    NO2 -->|"nitrification: Nitrobacter"| NO3["Nitrate"]
    NO3 -->|assimilation| PL["Plants and animals"]
    PL -->|ammonification| NH4
    NO3 -->|denitrification| N2
```

**Homeostasis:** an ecosystem resists change through feedback. More prey leads to more predators, which then reduce the prey. Beyond a limit, the system cannot recover.

---

## 7. Worked examples

### Example 1: GPP and NPP

A grassland fixes 20,000 kJ/m²/year by photosynthesis. The plants respire 8,000. A field crop has GPP 12,000 and respiration 1,200.

```python
for name, gpp, r in [("grassland", 20000, 8000), ("crop", 12000, 1200)]:
    npp = gpp - r
    print(f"{name:9s} NPP = {npp} kJ/m2/yr, {100 * npp / gpp:.0f}% of GPP")
```

```text
grassland NPP = 12000 kJ/m2/yr, 60% of GPP
crop      NPP = 10800 kJ/m2/yr, 90% of GPP
```

The crop keeps a larger share of its GPP, although the grassland has the larger NPP in this case.

### Example 2: Why is a pyramid inverted in the sea?

- At one instant, phytoplankton biomass might be small and zooplankton biomass larger.
- Phytoplankton reproduce in days, so over a **year** they produce far more than the zooplankton eat.
- Biomass is a snapshot (standing crop). Energy is a rate. So the energy pyramid stays upright.

### Example 3: Removing a species

In the web above, suppose frogs die from pesticide.

- Grasshoppers lose a predator and increase, so grass is grazed harder.
- Snakes lose a food source and depend more on mice.
- Hawks may get fewer snakes.

One removal changes several levels. This is a **trophic cascade** when effects pass down levels.

---

## Common mistakes

- Drawing food chain arrows from predator to prey. The arrow points **to the eater**, following energy.
- Saying the pyramid of energy can be inverted.
- Putting decomposers as the top trophic level. They act on all levels.
- Confusing standing crop (biomass now) with productivity (a rate).
- Including a gas phase as the main store in the phosphorus cycle.

## Exam notes

**Memorise**

- Structure versus function.
- $NPP = GPP - R$.
- Pyramids: numbers and biomass may invert, energy never.
- Nitrogen cycle steps and the bacteria: Rhizobium (fixation), Nitrosomonas, Nitrobacter, Pseudomonas (denitrification).
- Five steps of decomposition.

**Likely questions**

1. *Difference between food chain and food web?* A chain is one linear path; a web is many connected chains and gives stability.
2. *Which pyramid is always upright and why?* Energy, because heat is lost at every transfer.
3. *Define standing crop.* Mass of living material present at a given time.
4. *Why is the phosphorus cycle called sedimentary?* Its reservoir is rock and it has no significant gaseous phase.
5. *What is a keystone species?* One whose loss changes the ecosystem far more than its abundance suggests.
