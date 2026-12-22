---
title: "Case Studies: Velcro and Self Healing Materials"
summary: "How burrs led to hook and loop fasteners, and how skin regeneration inspires capsule, vascular and intrinsic self healing materials."
---

# Case Studies: Velcro and Self Healing Materials

## Part A: Velcro, inspired by burrs

### 1. The observation

Swiss engineer **George de Mestral**, in the 1940s, noticed **burdock burrs** clinging to clothes and to a dog after a walk. Under magnification the burr showed many tiny **hooks** that caught on loops of fabric and fur.

The name joins the French *velours* (velvet) and *crochet* (hook). The idea took years to turn into a manufacturable product and was patented in the 1950s.

### 2. Principle

```text
  hook side        J   J   J   J   J
                  _|___|___|___|___|_

  loop side      _Q___Q___Q___Q___Q__
                  (many soft random loops)

  pressed together: many hooks catch loops; peeling releases a few at a time
```

| Feature of burr | Abstracted principle | Velcro |
| :--- | :--- | :--- |
| Many small hooks | Many weak links add up | Dense hook tape |
| Fur has loops | Mating surface need not be aligned | Random loop pile |
| Hooks bend and spring back | Reversible attachment | Reusable nylon hooks |

- **Strong in shear:** many hooks share the load at once.
- **Easy in peel:** only the hooks along the peel line resist.

### Worked example 1: shear against peel

This is an illustration with assumed numbers. A patch has 30 engaged hooks per cm², each holding 0.05 N. The patch is 5 cm x 5 cm.

- Engaged hooks $= 25 \times 30 = 750$
- Ideal shear hold $= 750 \times 0.05 = 37.5$ N
- Peeling a 1 mm wide line across 5 cm involves $0.1 \times 5 = 0.5$ cm², so 15 hooks and only 0.75 N.

Shear is 50 times harder than peel in this model.

**Uses:** shoes, clothing, blood pressure cuffs, space craft (to hold objects in microgravity), cable ties.
**Limits:** noisy, collects lint, wears out, loses grip when clogged.

## Part B: Self healing materials, inspired by skin

### 1. How skin heals

| Stage | In skin | Material analogue |
| :--- | :--- | :--- |
| Haemostasis | Clot plugs the wound | Healing agent fills the crack |
| Inflammation | Cleaning, signals sent | Damage triggers release |
| Proliferation | New tissue grows | Agent reacts and hardens |
| Remodelling | Tissue strengthens | Cure completes, strength returns |

The key ideas: damage is **detected locally**, material is **delivered** to it, and the repair **restores function** without outside help.

### 2. Three engineering strategies

| Type | How it works | Repeat healing | Example |
| :--- | :--- | :--- | :--- |
| Capsule based (extrinsic) | Microcapsules of liquid monomer break when a crack passes; the liquid meets a catalyst and polymerises | Usually once per spot | Epoxy with microcapsules |
| Vascular (extrinsic) | Network of channels, like blood vessels, refills the site | Many times | Channelled composites |
| Intrinsic | Reversible bonds in the material re-form, often with heat or light | Many times | Diels-Alder polymers, hydrogen bonded rubbers, ionomers |

A well known demonstration (White and co-workers, *Nature*, 2001) used epoxy containing capsules of dicyclopentadiene and a Grubbs catalyst.

```mermaid
flowchart LR
    A["Crack forms"] --> B["Crack breaks capsules"] --> C["Liquid flows into crack"] --> D["Meets catalyst"] --> E["Polymerises and bonds faces"]
```

**Related:** self healing concrete uses dormant **bacteria** that precipitate calcium carbonate, or capsules of sealant, when water enters a crack. Unreacted cement also seals very fine cracks by itself.

### 3. Healing efficiency

$$\eta = \frac{\text{property after healing}}{\text{property of virgin material}} \times 100\%$$

### Worked example 2

A virgin specimen has fracture toughness 1.0 MPa√m (assumed). After cracking and healing it reaches 0.75.

- $\eta = 75\%$
- If a second healing of the same crack reaches 0.45, the efficiency has fallen to 45%, as happens when capsules near the crack are used up.

**Uses:** coatings and paints, phone screen films, aircraft composites, bridges and tunnels, electronics.
**Limits:** cost, slow healing, temperature needs, capsules may weaken the material, large damage cannot be repaired.

### 4. The two cases compared

| | Velcro | Self healing material |
| :--- | :--- | :--- |
| Model | Burdock burr | Skin |
| Level of imitation | Form | Process |
| Function | Attach and detach | Repair damage |
| Maturity | Everyday product | Partly commercial, much research |

## Common mistakes

- Saying Velcro uses glue or suction. It is purely mechanical interlocking.
- Saying self healing materials heal any damage any number of times.
- Calling capsule systems intrinsic.

## Exam notes

**Memorise:** de Mestral, burdock, hook and loop, three healing strategies, efficiency formula.

**Likely questions**

1. **Which natural feature inspired Velcro?** Hooked spines of burdock burrs.
2. **Why is Velcro strong in shear but easy to peel?** Load is shared by all hooks in shear, but only by a thin line in peel.
3. **Intrinsic against extrinsic healing?** Reversible bonds of the material versus a separately stored agent.
4. **What plays the role of blood vessels?** Channel networks in vascular systems.
5. **One civil engineering example?** Bacterial self healing concrete.
