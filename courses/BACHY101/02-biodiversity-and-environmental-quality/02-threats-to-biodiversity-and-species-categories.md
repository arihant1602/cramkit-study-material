---
title: "Threats to Biodiversity and Categories of Species"
summary: "The main drivers of biodiversity loss and the meaning of extinct, endangered, endemic and rare species, with the IUCN Red List categories."
---

# Threats to Biodiversity and Categories of Species

Species are disappearing far faster than the natural **background extinction rate**. Many scientists describe this as a possible sixth mass extinction, caused mainly by humans.

---

## 1. Major threats: HIPPO

| Letter | Threat | How it harms | Example |
| :--- | :--- | :--- | :--- |
| H | **Habitat loss and fragmentation** (the biggest) | No food, shelter or breeding sites; small isolated groups | Forest cleared for farms, roads splitting elephant corridors |
| I | **Invasive alien species** | Compete with or eat natives | *Lantana camara*, water hyacinth, African catfish |
| P | **Pollution** | Poisons, eutrophication, plastics | Vulture collapse from the drug diclofenac |
| P | **Population growth** of humans | Raises demand for land and resources | Urban sprawl |
| O | **Over-exploitation** | Harvest faster than recovery | Poaching for tiger parts, overfishing |

Other threats:

- **Climate change:** shifting ranges, coral bleaching.
- **Disease:** chytrid fungus in amphibians.
- **Man-wildlife conflict:** crop raiding and retaliatory killing.
- **Co-extinction:** a host dies and its dependants go too.
- Small populations: inbreeding and chance events.

### Facts with dates

- IPBES Global Assessment (**2019**): around **1 million** species are threatened with extinction.
- WWF Living Planet Report (**2024**): monitored vertebrate populations fell on average by **73% between 1970 and 2020**. This is a change in population sizes, not the share of species lost.

### Case study: Indian vultures

1. Cattle were treated with the painkiller **diclofenac**.
2. Vultures ate carcasses and died of kidney failure.
3. Populations of some *Gyps* species fell by over 90%.
4. Carcasses rotted, feral dogs increased, and rabies risk rose.
5. India banned veterinary diclofenac in **2006**.

## 2. IUCN Red List

The International Union for Conservation of Nature (founded 1948) ranks extinction risk. The Red List began in **1964**.

```mermaid
flowchart LR
    EX["Extinct EX"] --- EW["Extinct in the Wild EW"]
    EW --- CR["Critically Endangered CR"]
    CR --- EN["Endangered EN"]
    EN --- VU["Vulnerable VU"]
    VU --- NT["Near Threatened NT"]
    NT --- LC["Least Concern LC"]
```

Also: **Data Deficient (DD)** and **Not Evaluated (NE)**.

**Threatened** means CR, EN or VU.

The December 2026 update lists **180,090** assessed species, of which **50,633** are threatened.

### Simplified criteria (population decline over 10 years or 3 generations)

| Category | Decline when causes are reversible and understood and have ceased | Decline when causes continue |
| :--- | :---: | :---: |
| CR | at least 90% | at least 80% |
| EN | at least 70% | at least 50% |
| VU | at least 50% | at least 30% |

IUCN also uses range size, small population and probability of extinction.

## 3. Species types asked in the syllabus

| Type | Meaning | Indian examples |
| :--- | :--- | :--- |
| **Extinct** | No living individual anywhere | Dodo (not Indian). The cheetah was only **extirpated** (locally extinct) in India, declared in 1952 |
| **Endemic** | Found naturally only in one region | Lion-tailed macaque, Nilgiri tahr (Western Ghats), purple frog |
| **Endangered** | Very high risk of extinction in the wild | Red panda, tiger, dhole |
| **Critically endangered** | Extremely high risk | Great Indian bustard, gharial |
| **Vulnerable** | High risk | Snow leopard, one-horned rhinoceros |
| **Rare** | Small population or restricted range, not necessarily at immediate risk | Many localised Himalayan orchids |

Globally extinct examples: dodo (about 1662), passenger pigeon (1914), golden toad.

> [!NOTE]
> "Rare" was a separate category in older IUCN lists. It is not a category in the current system, but textbooks and syllabi still use it.

Categories are revised over time, so check the current Red List for any species.

**Endemic is about place; endangered is about risk.** A species can be both.

---

## 4. Worked examples

### Example 1: Apply the decline criterion

A frog fell from 5,000 to 900 adults in 10 years and the cause continues.

```python
before, now = 5000, 900
decline = 100 * (before - now) / before
if decline >= 80:
    cat = "Critically Endangered"
elif decline >= 50:
    cat = "Endangered"
elif decline >= 30:
    cat = "Vulnerable"
else:
    cat = "below the threshold for this criterion"
print(f"Decline {decline:.0f}% -> {cat}")
```

```text
Decline 82% -> Critically Endangered
```

### Example 2: Classify

| Description | Term |
| :--- | :--- |
| Lives only on one mountain range | Endemic |
| Last individual survives only in zoos | Extinct in the Wild |
| Gone from one country, alive elsewhere | Extirpated (locally extinct) |
| Few individuals in a tiny area, stable | Rare |

### Example 3: Effect of fragmentation

A road splits a population of 400 deer into groups of 40, 60 and 300. The small groups risk inbreeding and local loss from one fire or disease. **Wildlife corridors** and underpasses reconnect them.

### Why endemic species are fragile

- Their whole world population sits in one area.
- Island species often have no defence against new predators.
- One dam, mine or disease can remove all of them.

---

## Common mistakes

- Using endemic to mean endangered.
- Reading "73% decline" as "73% of species extinct".
- Placing Vulnerable above Endangered. The order of risk is CR, EN, VU.
- Calling a locally extinct species globally extinct.

## Exam notes

**Memorise**

- HIPPO.
- IUCN categories in order; threatened = CR + EN + VU.
- IPBES 2019: about 1 million species threatened.
- Definitions of extinct, endemic, endangered, rare.

**Likely questions**

1. *Which is the greatest threat?* Habitat loss and fragmentation.
2. *What is an invasive species? Example.* A non-native that spreads and harms natives; *Lantana*.
3. *Distinguish endemic and endangered.* Restricted geographic area versus high extinction risk.
4. *What caused the vulture decline?* Diclofenac in cattle carcasses.
5. *What is the Red List?* IUCN's inventory of species extinction risk.
