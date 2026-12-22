---
title: "Environmental Science and Earth as a Life-Support System"
summary: "Definition and scope of environmental science, the four spheres of Earth, and the energy flow and nutrient cycling that keep life going."
---

# Environmental Science and Earth as a Life-Support System

**Environment** means everything that surrounds an organism and affects it: air, water, soil, sunlight and other living things. The word comes from the French *environner*, "to surround".

**Environmental science** is the interdisciplinary study of how the natural world works, how humans affect it, how it affects humans, and how to solve the problems that result.

---

## 1. Definition and nature

| Term | Focus | Example question |
| :--- | :--- | :--- |
| Ecology | Organisms and their relationships with each other and surroundings | Why do tigers need a large territory? |
| Environmental science | Natural science plus human impact and solutions | How do we cut river pollution? |
| Environmental studies | Adds society, law, economics and ethics more strongly | Who should pay for the clean-up? |
| Environmentalism | A social movement for protecting nature | Campaign to save a forest |

Environmental science is **multidisciplinary**:

- Biology and ecology: living things and ecosystems.
- Chemistry: pollutants and reactions.
- Physics: energy, radiation, climate.
- Geology and geography: rocks, water, land use.
- Engineering: treatment plants, clean energy.
- Economics, law, sociology, ethics: why people act as they do and how to change it.

## 2. Scope

| Area | What it covers | Career or application |
| :--- | :--- | :--- |
| Natural resources | Forests, water, minerals, energy, food | Resource planning, water management |
| Ecology and biodiversity | Ecosystems, species, conservation | Wildlife and forest management |
| Pollution control | Air, water, soil, noise, thermal, waste | Treatment plant design, monitoring |
| Social issues and policy | Laws, EIA, sustainable development | Compliance, consulting |
| Human population and health | Disease, sanitation, food | Public health |
| Global change | Climate change, ozone depletion | Climate modelling, carbon accounting |
| Technology | Remote sensing, IoT, AI, green energy | Environmental data engineering |

**Why it matters (importance):** natural resources are limited, pollution has health costs, and local damage can become global. An engineer's design choices decide how much material, water and energy a product uses for its whole life.

## 3. Earth as a life-support system

A **life-support system** is whatever keeps organisms alive by supplying energy, matter and suitable conditions. Earth does this with four interacting spheres.

| Sphere | What it is | What it provides |
| :--- | :--- | :--- |
| Atmosphere | Layer of gases: about 78% nitrogen, 21% oxygen, 0.93% argon, about 0.04% carbon dioxide (dry air) | O2 for respiration, CO2 for photosynthesis, greenhouse warming, ozone shield |
| Hydrosphere | All water: oceans, ice, groundwater, rivers, vapour | Drinking water, climate regulation, habitat |
| Lithosphere (geosphere) | Rocks and soil of the crust and upper mantle | Minerals, nutrients, land, soil |
| Biosphere | All living things and the zones where they live | Food, oxygen, decomposition, soil formation |

About 97.5% of Earth's water is salty. Only about 2.5% is fresh, and most of that is locked in ice or deep underground.

### Atmosphere layers

```text
  Thermosphere   about 85 km and above     very hot, auroras
  ----------------------------------------
  Mesosphere     about 50 to 85 km         coldest, meteors burn
  ----------------------------------------
  Stratosphere   about 12 to 50 km         ozone layer, temperature rises upward
  ----------------------------------------
  Troposphere    0 to about 12 km          weather, air we breathe
  ========================================  Earth surface
```

Heights vary with latitude and season.

## 4. What keeps life going

Three things sustain life on Earth.

1. **One-way flow of energy** from the Sun, through living things, out to space as heat.
2. **Cycling of nutrients** (carbon, nitrogen, phosphorus, water and others). Earth is nearly closed to matter, so atoms must be reused.
3. **Gravity**, which holds the atmosphere and allows matter to settle and cycle.

```mermaid
flowchart LR
    SUN["Solar energy"] --> P["Producers"]
    P --> C["Consumers"]
    P --> D["Decomposers"]
    C --> D
    D -->|"nutrients return"| P
    P --> H["Heat lost to space"]
    C --> H
    D --> H
```

**Other favourable conditions:** liquid water, a distance from the Sun that gives a moderate temperature, a natural greenhouse effect, an ozone layer that absorbs most harmful ultraviolet, and a magnetic field that deflects charged particles.

### Natural capital and ecosystem services

**Natural capital** is the stock of natural resources and services that supports life and economies.

| Service type | Meaning | Examples |
| :--- | :--- | :--- |
| Provisioning | Goods we take | Food, timber, water, medicine |
| Regulating | Control of processes | Climate regulation, flood control, pollination |
| Supporting | Basis for other services | Soil formation, nutrient cycling, photosynthesis |
| Cultural | Non-material benefits | Recreation, spiritual value, education |

This four-way split comes from the Millennium Ecosystem Assessment (2005).

A **sustainable** society lives on the natural income (renewable yield) without using up the natural capital.

---

## 5. Worked examples

### Example 1: Why is Earth warm enough? (energy balance)

The solar constant is $S \approx 1361\ \text{W/m}^2$ and Earth reflects about 30% (albedo $\alpha = 0.3$). Without greenhouse gases, absorbed power equals emitted power:

$$\frac{S(1-\alpha)}{4} = \sigma T^4$$

The factor 4 appears because sunlight is caught on a disc of area $\pi R^2$ but emitted by a sphere of area $4\pi R^2$.

```python
S, albedo, sigma = 1361, 0.3, 5.67e-8
absorbed = S * (1 - albedo) / 4
T = (absorbed / sigma) ** 0.25
print(f"Absorbed flux    : {absorbed:.1f} W/m^2")
print(f"Temperature      : {T:.1f} K = {T - 273.15:.1f} C")
print(f"Greenhouse effect: {288 - T:.1f} K (observed mean about 288 K)")
```

```text
Absorbed flux    : 238.2 W/m^2
Temperature      : 254.6 K = -18.6 C
Greenhouse effect: 33.4 K (observed mean about 288 K)
```

So the natural greenhouse effect adds about 33 °C. Without it, Earth's average surface would be well below freezing.

### Example 2: Identify the spheres in one event

**Event:** heavy monsoon rain causes a landslide in the hills.

| Sphere | Role |
| :--- | :--- |
| Atmosphere | Brings the rain |
| Hydrosphere | Water soaks into the slope and raises pore pressure |
| Lithosphere | Weak soil and rock slide down |
| Biosphere | Removal of tree roots lowered slope strength; habitats are buried |

The point: a problem in one sphere usually involves the others, so solutions must look at all of them.

### Example 3: Ecosystem services of a mangrove

- Provisioning: fish, honey, fuelwood.
- Regulating: breaks storm surges, stores carbon.
- Supporting: nursery for young fish, traps sediment.
- Cultural: tourism, local traditions (the Sundarbans).

---

## Common mistakes

- Treating ecology and environmental science as the same thing.
- Saying energy is recycled. Matter cycles, energy flows one way.
- Calling the greenhouse effect itself harmful. The natural effect is essential; the **enhanced** effect is the problem.
- Mixing up ozone depletion with global warming. They are different problems with some overlap.
- Saying the atmosphere is mostly oxygen. It is mostly nitrogen.

## Exam notes

**Memorise**

- Definition of environmental science; "interdisciplinary".
- Four spheres and one service each gives.
- Three factors sustaining life: energy flow, nutrient cycling, gravity.
- Four ecosystem service types.
- Dry air: N2 78%, O2 21%, Ar 0.93%, CO2 about 0.04%.

**Likely questions**

1. *Define environmental science and state its scope.* Interdisciplinary study of natural systems, human impact and solutions; scope includes resources, biodiversity, pollution, policy, health and global change.
2. *Why is it called multidisciplinary?* A problem such as river pollution needs chemistry to measure, biology to see effects, engineering to treat and law to enforce.
3. *Which layer holds the ozone shield?* The stratosphere.
4. *What is natural capital?* Natural resources plus ecosystem services that support life and the economy.
5. *Why is Earth called a closed system for matter?* It exchanges energy freely with space but very little matter, so nutrients must be recycled.
