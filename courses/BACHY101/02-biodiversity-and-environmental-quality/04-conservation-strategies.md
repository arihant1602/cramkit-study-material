---
title: "Biodiversity Conservation Strategies"
summary: "In-situ and ex-situ conservation, protected areas, India's species projects, community action and international agreements."
---

# Biodiversity Conservation Strategies

**Conservation** is the protection, management and sustainable use of living resources so that they remain available for present and future generations.

---

## 1. In-situ and ex-situ

| Feature | In-situ (on site) | Ex-situ (off site) |
| :--- | :--- | :--- |
| Place | Natural habitat | Away from habitat |
| What is protected | Whole ecosystem and evolution continues | Selected species or genes |
| Examples | National parks, sanctuaries, biosphere reserves, sacred groves | Zoos, botanical gardens, seed banks, gene banks, cryopreservation |
| Cost per species | Lower | Higher |
| Limitation | Needs large land, hard to police | Small gene pool, adaptation to captivity |

## 2. Protected areas

| Type | Rules | Example |
| :--- | :--- | :--- |
| National park | Strictest; no grazing or private rights | Jim Corbett (1936, India's first, then named Hailey) |
| Wildlife sanctuary | Some activities may be permitted | Periyar |
| Biosphere reserve | Large area, zoned, includes people | Nilgiri (1986, India's first) |
| Conservation and community reserves | Added by the 2002 amendment of the Wildlife Act | Buffer lands and community land |
| Tiger reserve | Core and buffer for tigers | Bandipur |

### Biosphere reserve zones

```mermaid
flowchart LR
    T["Transition zone: villages, farming"] --> B["Buffer zone: research, limited use"]
    B --> C["Core zone: strictly protected"]
```

This follows UNESCO's **Man and the Biosphere (MAB)** programme, started in 1971. India has 18 notified biosphere reserves.

## 3. Species-focused projects in India

| Project | Started |
| :--- | :--- |
| Project Tiger | 1973 |
| Crocodile Conservation Project | 1975 |
| Project Elephant | 1992 |
| Project Snow Leopard | 2009 |
| Project Dolphin and Project Lion | announced 2020 |
| Cheetah reintroduction (Kuno) | 2022 |

The All India Tiger Estimation of **2022** estimated about **3,682** tigers.

## 4. Ex-situ tools

- **Captive breeding and reintroduction:** pygmy hog, vultures, gharial.
- **Seed banks:** India's National Gene Bank at NBPGR, New Delhi; the Svalbard Global Seed Vault (2008).
- **Tissue culture and cryopreservation** in liquid nitrogen at −196 °C.
- **DNA banks.**

## 5. People and policy

- **Joint Forest Management** (from 1990): villagers protect forests and share benefits.
- **Chipko movement** (1970s, Uttarakhand): villagers, many of them women, embraced trees.
- **Sacred groves** protected by belief.
- **People's Biodiversity Registers** record local knowledge.
- **Biological Diversity Act 2002:** National Biodiversity Authority, State Boards and local Biodiversity Management Committees; access and benefit sharing.

## 6. International agreements

| Agreement | Year | Aim |
| :--- | :---: | :--- |
| Ramsar Convention | 1971 | Wise use of wetlands |
| CITES | 1973 | Control trade in endangered species |
| Bonn Convention (CMS) | 1979 | Migratory species |
| Convention on Biological Diversity | 1992 | Conservation, sustainable use, fair benefit sharing |
| Cartagena Protocol | 2000 | Safe transfer of living modified organisms |
| Nagoya Protocol | 2010 | Access and benefit sharing |
| Kunming-Montreal Global Biodiversity Framework | 2022 | 4 goals, 23 targets, including **30×30**: conserve at least 30% of land and sea by 2030 |
| High Seas (BBNJ) Agreement | adopted 2023, in force 2026 | Marine life beyond national waters |

---

## 7. Worked examples

### Example 1: Choose a strategy

| Problem | Strategy | Reason |
| :--- | :--- | :--- |
| 30 individuals left, habitat destroyed | Ex-situ breeding, then restore habitat | Wild survival is unlikely now |
| Healthy forest with tigers and many species | In-situ reserve with corridors | Saves whole ecosystem |
| Traditional crop variety going out of use | Seed bank and on-farm cultivation | Keeps genes |
| Migratory birds crossing countries | CMS and wetland protection | Needs cooperation |

### Example 2: The 30×30 gap

A state of 1,00,000 km² has 17,000 km² protected. How much more is needed for 30%? (The target is global; applying it to one state is only for practice.)

```python
area, protected, target = 100_000, 17_000, 0.30
need = area * target - protected
print(f"Now protected: {100 * protected / area:.0f}%")
print(f"Extra needed : {need:.0f} km2")
```

```text
Now protected: 17%
Extra needed : 13000 km2
```

### Example 3: Design a plan for a threatened turtle

1. Survey nesting beaches and count nests.
2. Protect the beaches in breeding season (in-situ).
3. Move threatened eggs to hatcheries (ex-situ support).
4. Require turtle excluder devices on trawlers.
5. Involve fishing villages as paid guards.
6. Monitor nest numbers every year.

---

## Common mistakes

- Listing a zoo as in-situ.
- Calling a biosphere reserve the same as a national park. It has zones and people in it.
- Placing CITES as a habitat treaty. It controls **trade**.
- Believing captive breeding alone is enough. Without habitat, animals cannot return.

## Exam notes

**Memorise**

- In-situ and ex-situ with three examples each.
- Core, buffer, transition.
- Project Tiger 1973; CBD 1992; CITES 1973; Ramsar 1971.
- Biological Diversity Act 2002.

**Likely questions**

1. *Differentiate in-situ and ex-situ conservation.* Protection in natural habitat versus outside it.
2. *What are the three objectives of the CBD?* Conservation, sustainable use, fair and equitable benefit sharing.
3. *What is cryopreservation?* Storing cells, seeds or embryos at very low temperature.
4. *Role of local communities?* Protection, knowledge and benefit sharing, for example Joint Forest Management.
5. *What is 30×30?* A 2022 target to conserve 30% of land and sea by 2030.
