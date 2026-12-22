---
title: "Species Interactions"
summary: "Mutualism, commensalism, predation, parasitism, competition and amensalism, with a predator-prey model and the competitive exclusion principle."
---

# Species Interactions

Organisms never live alone. A **species interaction** is the effect one species has on another. We mark each effect as **+** (benefit), **−** (harm) or **0** (no effect).

---

## 1. Summary table

| Interaction | Species A | Species B | Example |
| :--- | :---: | :---: | :--- |
| Mutualism | + | + | Lichen (fungus and alga), Rhizobium in legume roots, bee and flower |
| Commensalism | + | 0 | Orchid on a tree, cattle egret near grazing cattle |
| Predation | + | − | Tiger and deer |
| Parasitism | + | − | Tapeworm in humans, Cuscuta on plants, *Plasmodium* in humans |
| Competition | − | − | Two plant species fighting for light |
| Amensalism | − | 0 | *Penicillium* releasing penicillin that kills bacteria |
| Neutralism | 0 | 0 | Rare in practice |

**Symbiosis** means living closely together. It includes mutualism, commensalism and parasitism.

## 2. Mutualism

- **Obligate:** neither survives well alone (termite and its gut microbes).
- **Facultative:** helpful but not essential (many birds and fruit trees).
- **Mycorrhiza:** fungi give roots water and phosphorus; the plant gives sugar.
- Coral polyps and zooxanthellae algae. Losing the algae under heat stress is **coral bleaching**.

## 3. Predation and parasitism

| Feature | Predator | Parasite |
| :--- | :--- | :--- |
| Size | Usually larger than prey | Usually much smaller than host |
| Kills | Yes, quickly | Usually not quickly |
| Number of victims | Many in a lifetime | Often one or a few hosts |

- **Ectoparasite** lives outside (tick, louse); **endoparasite** inside (roundworm).
- **Brood parasitism:** a cuckoo lays eggs in a crow's nest.
- Prey defences: camouflage, mimicry, toxins, spines.
- Predators control prey numbers and help keep diversity.

## 4. Competition

- **Intraspecific:** within a species. Usually most intense because needs are identical.
- **Interspecific:** between species.
- **Gause's competitive exclusion principle:** two species competing for exactly the same limiting resource cannot coexist indefinitely.
- **Resource partitioning:** species coexist by using different food, place or time.
- **Niche** is the role and requirements of a species; **habitat** is where it lives.

## 5. Predator-prey model (Lotka-Volterra)

$$\frac{dN}{dt} = rN - aNP \qquad \frac{dP}{dt} = baNP - mP$$

| Symbol | Meaning |
| :--- | :--- |
| $N$, $P$ | Prey and predator numbers |
| $r$ | Prey growth rate |
| $a$ | Attack rate |
| $b$ | Conversion of eaten prey into predators |
| $m$ | Predator death rate |

Equilibrium (both rates zero): $N^* = m/(ab)$ and $P^* = r/a$.

```mermaid
flowchart LR
    A["Prey increase"] --> B["Predators increase"]
    B --> C["Prey decrease"]
    C --> D["Predators decrease"]
    D --> A
```

---

## 6. Worked examples

### Example 1: Simulate the cycle

Take $r = 1$, $a = 0.1$, $b = 0.5$, $m = 0.5$. Equilibrium is $N^* = 10$, $P^* = 10$. Start at 20 prey and 5 predators.

```python
r, a, b, m = 1.0, 0.1, 0.5, 0.5

def f(N, P):
    return r * N - a * N * P, b * a * N * P - m * P

N, P, dt = 20.0, 5.0, 0.001
for step in range(12001):
    if step % 2000 == 0:
        print(f"t={step * dt:4.1f}  prey={N:6.2f}  predators={P:6.2f}")
    k1 = f(N, P)
    k2 = f(N + dt * k1[0] / 2, P + dt * k1[1] / 2)
    k3 = f(N + dt * k2[0] / 2, P + dt * k2[1] / 2)
    k4 = f(N + dt * k3[0], P + dt * k3[1])
    N += dt * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6
    P += dt * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6
print(f"Equilibrium: prey={m / (a * b):.0f}, predators={r / a:.0f}")
```

```text
t= 0.0  prey= 20.00  predators=  5.00
t= 2.0  prey= 16.27  predators= 19.38
t= 4.0  prey=  2.86  predators= 14.46
t= 6.0  prey=  2.76  predators=  6.81
t= 8.0  prey=  7.43  predators=  3.93
t=10.0  prey= 23.20  predators=  6.05
t=12.0  prey= 11.65  predators= 20.66
Equilibrium: prey=10, predators=10
```

The numbers rise and fall in cycles, with predators lagging behind prey.

### Example 2: Name the interaction

| Case | Interaction |
| :--- | :--- |
| Sea anemone and clownfish | Mutualism (both gain protection or food) |
| Barnacle on a whale | Commensalism |
| Malaria parasite in blood | Parasitism |
| A tree's shade stops grass below, with no effect on the tree | Amensalism |
| Lions and hyenas over the same prey | Interspecific competition |

### Example 3: Resource partitioning

Robert MacArthur found that several warbler species in the same spruce trees fed in different parts of the tree. By splitting space, they avoided competitive exclusion.

---

## Common mistakes

- Treating symbiosis and mutualism as the same word.
- Writing commensalism as (+, +).
- Saying parasites always kill the host.
- Claiming competition benefits the winner overall. Both pay a cost.

## Exam notes

**Memorise**

- The sign table with one example each.
- Gause's principle.
- Niche versus habitat.
- Predator numbers peak after prey numbers.

**Likely questions**

1. *Give an example of mutualism.* Rhizobium and legumes: fixed nitrogen for sugar.
2. *Commensalism versus amensalism?* (+, 0) versus (−, 0).
3. *State competitive exclusion.* Complete competitors cannot coexist.
4. *How do species avoid exclusion?* Resource partitioning.
5. *Why does predation help diversity?* It stops one prey species from dominating.
