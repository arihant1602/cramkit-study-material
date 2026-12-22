---
title: "Energy Flow in an Ecosystem"
summary: "How energy enters, moves through trophic levels and leaves as heat, with the laws of thermodynamics, Lindeman's ten percent rule, energy flow models and numericals."
---

# Energy Flow in an Ecosystem

Energy flow is the movement of energy from the Sun to producers, then to consumers and decomposers, until it all leaves as heat.

It is **one way**. Energy is not recycled.

---

## 1. The laws behind it

- **First law of thermodynamics:** energy is neither created nor destroyed, only changed in form. Sunlight becomes chemical energy in food.
- **Second law:** every conversion loses some useful energy as heat, so no transfer is 100% efficient.

So an ecosystem needs a constant supply of sunlight.

## 2. Entry of energy

- Only part of sunlight is **photosynthetically active radiation (PAR)**, roughly 400 to 700 nm, about 45 to 50% of incoming solar energy.
- Plants capture only a small fraction, commonly about 1 to 5% of the light they receive, as chemical energy.
- A minority of ecosystems, such as deep-sea hydrothermal vents, run on **chemosynthesis**.

## 3. Trophic levels

| Level | Who | Example |
| :--- | :--- | :--- |
| T1 | Producers | Grass |
| T2 | Primary consumers | Grasshopper |
| T3 | Secondary consumers | Frog |
| T4 | Tertiary consumers | Snake |
| T5 | Top carnivores | Hawk |

## 4. The ten percent law

**Lindeman (1942)** showed that only a small part of the energy at one level reaches the next. The textbook rule is **about 10%**.

$$E_n = E_1 \times (0.1)^{n-1}$$

The other 90% goes to:

1. Respiration and body heat.
2. Parts not eaten (roots, bones).
3. Parts eaten but not digested (faeces).
4. Death without being eaten, which goes to decomposers.

> [!NOTE]
> 10% is an average used for calculation. Measured transfer efficiencies vary roughly from about 5% to 20%.

**Consequences**

- Food chains are short, usually 4 or 5 levels.
- Top predators are few and need large areas.
- Eating lower on the food chain feeds more people from the same land.

## 5. Efficiency terms

| Efficiency | Formula |
| :--- | :--- |
| Ecological (Lindeman) efficiency | Energy assimilated at level $n$ divided by energy assimilated at level $n-1$ |
| Assimilation efficiency | Assimilated divided by ingested |
| Net production efficiency | New biomass divided by assimilated |
| Consumption efficiency | Ingested divided by production of the level below |

Lindeman efficiency = consumption × assimilation × net production efficiency.

## 6. Energy flow models

### Single channel model

```mermaid
flowchart LR
    S["Sunlight"] --> P["Producers"]
    P --> H["Herbivores"]
    H --> C["Carnivores"]
    P --> R1["Heat and decomposers"]
    H --> R2["Heat and decomposers"]
    C --> R3["Heat and decomposers"]
```

The flow shrinks at each step.

### Y-shaped (two channel) model

E. P. Odum's model shows the **grazing** chain and the **detritus** chain side by side.

```text
                         +--> Grazing chain: herbivores --> carnivores
   Sunlight --> Producers
                         +--> Detritus chain: detritivores --> their predators
```

In a forest most energy goes through the detritus chain. In the open ocean a large share goes through grazing.

---

## 7. Worked examples

### Example 1: Energy at each level

Producers have 20,000 kJ. Apply the 10% law.

```python
E1 = 20000
names = ["producers", "herbivores", "primary carnivores",
         "secondary carnivores", "top carnivores"]
for n, name in enumerate(names, start=1):
    print(f"T{n} {name:22s} {E1 * 0.1 ** (n - 1):>8.0f} kJ")
```

```text
T1 producers                 20000 kJ
T2 herbivores                 2000 kJ
T3 primary carnivores          200 kJ
T4 secondary carnivores         20 kJ
T5 top carnivores                2 kJ
```

Lost between T1 and T2: $20000 - 2000 = 18000$ kJ.

### Example 2: Work backwards

A hawk (T5) needs 2 kJ. How much must the producers hold?

$$E_1 = \frac{2}{0.1^{4}} = \frac{2}{0.0001} = 20000\ \text{kJ}$$

### Example 3: Biomass needed by a person

If 10% transfer applies to biomass too, to add 1 kg of human body mass:

| Diet | Chain | Plant or plankton mass needed |
| :--- | :--- | :--- |
| Eats grain | grain, human | $1 / 0.1 = 10$ kg |
| Eats chicken | grain, chicken, human | $10 / 0.1 = 100$ kg |
| Eats large fish | phytoplankton, zooplankton, small fish, large fish, human | $1 / 0.1^4 = 10{,}000$ kg |

This is a model, not a diet law, but it shows why long chains are costly.

### Example 4: Different efficiencies

Sunlight received: 1,000,000 kJ. Plants fix 1%. Herbivores get 15% of that and carnivores get 8% of the herbivore energy.

```python
light = 1_000_000
plants = light * 0.01
herb = plants * 0.15
carn = herb * 0.08
print(f"Plants     {plants:.0f} kJ")
print(f"Herbivores {herb:.0f} kJ")
print(f"Carnivores {carn:.0f} kJ")
print(f"Carnivores get {100 * carn / light:.3f}% of the sunlight")
```

```text
Plants     10000 kJ
Herbivores 1500 kJ
Carnivores 120 kJ
Carnivores get 0.012% of the sunlight
```

---

## 8. Energy flow versus nutrient cycling

| Feature | Energy | Nutrients |
| :--- | :--- | :--- |
| Path | One way | Cyclic |
| Source | Sun | Earth's reservoirs |
| Reused? | No | Yes |
| Lost as heat? | Yes | No |

## Common mistakes

- Saying 90% of energy is destroyed. It is converted to heat or passes to decomposers.
- Applying 10% from sunlight to producers. The 10% rule is for transfers **between trophic levels**.
- Using $(0.1)^n$ instead of $(0.1)^{n-1}$ when T1 is the producer.
- Saying energy returns to producers from decomposers. Only nutrients return.

## Exam notes

**Memorise**

- Energy flow is unidirectional.
- Lindeman, 1942, about 10%.
- $E_n = E_1 (0.1)^{n-1}$.
- Two thermodynamic laws and their link.
- Y-shaped model: grazing and detritus channels.

**Likely questions**

1. *Why are food chains short?* About 90% is lost each step, so little energy remains after 4 or 5 levels.
2. *If producers have 50,000 J, how much reaches secondary consumers?* Secondary consumers are T3, so $50000 \times 0.01 = 500$ J.
3. *Why is energy flow not a cycle?* Heat cannot be captured again by producers.
4. *Which level has maximum energy?* Producers.
5. *Why is vegetarian food more energy efficient?* It removes a trophic transfer.
