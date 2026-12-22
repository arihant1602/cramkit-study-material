---
title: "Biodiversity: Levels and Significance"
summary: "Definition of biodiversity, genetic, species and ecosystem levels, ways to measure it, India and hotspots, and why it matters."
---

# Biodiversity: Levels and Significance

**Biodiversity** is the variety of life in all its forms. The Convention on Biological Diversity (1992) defines it as the variability among living organisms from all sources, including terrestrial, marine and other aquatic ecosystems, covering diversity **within species, between species and of ecosystems**.

The short word was popularised by the 1986 National Forum on BioDiversity in the USA; E. O. Wilson edited its proceedings. Walter Rosen coined the contraction.

---

## 1. Three levels

| Level | Meaning | Example | Why it matters |
| :--- | :--- | :--- | :--- |
| Genetic | Variation of genes within a species | Thousands of rice varieties in India | Resistance to disease and climate stress |
| Species | Variety of species in an area | Birds, insects and trees of a forest | Food webs and services |
| Ecosystem | Variety of habitats and communities | Desert, wetland, coral reef, forest | Different functions across landscapes |

```mermaid
flowchart LR
    G["Genetic diversity"] --> S["Species diversity"]
    S --> E["Ecosystem diversity"]
```

## 2. Measuring species diversity

| Idea | Meaning |
| :--- | :--- |
| Species richness | Number of species |
| Species evenness | How equally individuals are shared among species |
| Alpha diversity | Diversity within one habitat |
| Beta diversity | Change in species between habitats |
| Gamma diversity | Total diversity of a large region |

Two common indices, with $p_i$ the proportion of species $i$:

$$H = -\sum_i p_i \ln p_i \qquad \text{(Shannon)}$$

$$D = 1 - \sum_i p_i^2 \qquad \text{(Gini-Simpson)}$$

Higher values mean more diversity. Evenness $J = H / \ln S$, where $S$ is the number of species.

## 3. India and global patterns

- India has about 2.4% of the world's land area but about 7 to 8% of recorded species.
- It is one of the 17 **megadiverse** countries.
- Diversity is generally highest in the tropics and falls towards the poles (**latitudinal gradient**).
- India has 10 biogeographic zones, including the Trans-Himalaya, Himalaya, Desert, Semi-Arid, Western Ghats, Deccan Peninsula, Gangetic Plain, North-East, Coasts and Islands.

### Biodiversity hotspots

The idea is from **Norman Myers (1988)**. A region qualifies if it has:

1. At least **1,500 endemic** vascular plant species, and
2. Has lost at least **70%** of its original natural vegetation.

There are **36** recognised hotspots. Four touch India:

| Hotspot | Indian part |
| :--- | :--- |
| Himalaya | Northern and north-eastern mountains |
| Indo-Burma | North-east India |
| Western Ghats and Sri Lanka | Western Ghats |
| Sundaland | Nicobar Islands |

## 4. Significance (values of biodiversity)

| Value | Meaning | Examples |
| :--- | :--- | :--- |
| Consumptive use | Used directly without a market | Fuelwood, wild fruit |
| Productive use | Sold commercially | Timber, medicines, fibre |
| Social | Tied to culture and livelihood | Sacred groves, tribal practices |
| Ethical | Every species has a right to exist | Protecting species of no known use |
| Aesthetic | Beauty and recreation | Ecotourism, bird watching |
| Option | Possible future use | Unstudied plants as future drugs |
| Ecological | Keeps ecosystems working | Pollination, soil fertility, water purification |

Examples of drugs from nature: quinine (Cinchona bark), artemisinin (*Artemisia annua*), paclitaxel (Pacific yew), vincristine (Madagascar periwinkle).

**Direct values** are consumptive and productive. **Indirect values** include ecological services.

---

## 5. Worked examples

### Example 1: Same richness, different diversity

Two forest plots each have 4 species and 200 individuals.

```python
from math import log
plots = {"A": [50, 50, 50, 50], "B": [170, 10, 10, 10]}
for name, c in plots.items():
    p = [x / sum(c) for x in c]
    H = -sum(x * log(x) for x in p)
    D = 1 - sum(x * x for x in p)
    print(f"Plot {name}: S={len(c)}  H={H:.3f}  D={D:.3f}  J={H / log(len(c)):.3f}")
```

```text
Plot A: S=4  H=1.386  D=0.750  J=1.000
Plot B: S=4  H=0.588  D=0.270  J=0.424
```

Plot A is far more diverse. Plot B is dominated by one species, so richness alone misleads.

### Example 2: Hand calculation of D for plot B

$p = (0.85, 0.05, 0.05, 0.05)$

$$\sum p_i^2 = 0.7225 + 3 \times 0.0025 = 0.73, \qquad D = 1 - 0.73 = 0.27$$

### Example 3: Identify the level

| Case | Level |
| :--- | :--- |
| Different mango varieties | Genetic |
| Number of frog species in a marsh | Species |
| A district with forest, river and grassland | Ecosystem |

---

## Common mistakes

- Equating biodiversity with number of species only. It has three levels.
- Writing that a hotspot is simply a place with many species. It needs **endemism and habitat loss**.
- Confusing alpha and gamma diversity.
- Calling a monoculture diverse because it has many plants. Count species and genes, not individuals.

## Exam notes

**Memorise**

- CBD 1992 definition; three levels.
- Hotspot criteria: 1,500 endemic plants and 70% habitat loss; Myers; 36 worldwide; 4 in India.
- India: 2.4% land, 7 to 8% of recorded species, megadiverse.
- Values: consumptive, productive, social, ethical, aesthetic, option, ecological.

**Likely questions**

1. *Name the levels of biodiversity.* Genetic, species, ecosystem.
2. *What is a hotspot? Name India's.* Region rich in endemics and badly threatened; Himalaya, Indo-Burma, Western Ghats-Sri Lanka, Sundaland.
3. *Richness versus evenness?* Number of species versus how equally individuals are spread.
4. *What is option value?* The value of keeping species for possible future use.
5. *Why is genetic diversity important in crops?* It gives a source of resistance if a new pest or climate stress appears.
