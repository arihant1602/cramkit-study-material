---
title: "Metal Casting"
summary: "Sand casting, pattern and mould elements, solidification time, casting processes and defects."
---

# Metal Casting

**Casting** pours molten metal into a mould cavity of the desired shape and lets it solidify. It makes complex shapes, hollow parts and very large parts in one step.

## 1. Where casting sits in manufacturing

| Family | Idea | Examples |
| :--- | :--- | :--- |
| Casting | Shape from liquid | Sand, die casting |
| Forming | Shape by plastic deformation | Rolling, forging |
| Joining | Combine parts | Welding, brazing |
| Cutting | Remove material | Turning, milling |
| Additive | Add layer by layer | 3D printing |

## 2. Sand casting steps

```mermaid
flowchart LR
    A["Make pattern"] --> B["Make mould in flask with sand"] --> C["Insert cores"] --> D["Close cope and drag"] --> E["Melt and pour"] --> F["Cool and solidify"] --> G["Shake out"] --> H["Fettle and inspect"]
```

```text
            pouring basin                    riser
              \    /                          | |
        +------\  /---------------------------| |-------+
        |       ||   sprue                    | |       |  COPE (top half)
        |       ||          .-----------------' '--.    |
  ------|-------||----------|        cavity        |----|--- parting line
        |       \\__runner__|      [  core  ]      |    |  DRAG (bottom half)
        |                   '----------------------'    |
        +-----------------------------------------------+
```

| Element | Purpose |
| :--- | :--- |
| Pattern | Replica of the part, made slightly larger |
| Flask | Box holding the sand (cope on top, drag below) |
| Parting line | Surface where the halves separate |
| Core | Sand shape that forms internal holes |
| Sprue, runner, gate | Path of the metal into the cavity |
| Riser | Reservoir that feeds shrinkage |
| Vent | Lets gases out |

**Moulding sand** is mainly silica sand, clay binder and water. It needs permeability, strength, refractoriness and collapsibility.

### Pattern allowances

| Allowance | Why |
| :--- | :--- |
| Shrinkage | Metal contracts on cooling |
| Draft (taper) | Lets the pattern come out cleanly |
| Machining | Extra stock for finishing |
| Distortion | Offsets expected warping |
| Rapping | Cavity enlarges when the pattern is shaken (negative) |

## 3. Other casting processes

| Process | Mould | Strength | Limit | Parts |
| :--- | :--- | :--- | :--- | :--- |
| Sand | Expendable sand | Any size, cheap | Rough finish | Engine blocks, beds |
| Die casting | Permanent steel die, pressure | Fast, accurate | Mostly low melting alloys, costly die | Zinc, aluminium housings |
| Investment (lost wax) | Ceramic shell on wax pattern | Very fine detail | Costly | Turbine blades, jewellery |
| Centrifugal | Spinning mould | Dense, sound | Round shapes | Pipes, liners |
| Permanent mould | Metal, gravity fed | Good finish | Simple shapes | Pistons |
| Continuous | Open water cooled mould | High output | Simple sections | Slabs, billets |

## 4. Solidification time (Chvorinov's rule)

$$t = B\left(\frac{V}{A}\right)^2$$

$V/A$ is the **casting modulus** and $B$ the mould constant. Thick, compact shapes freeze last. A riser must freeze **after** the casting, so it needs a larger modulus.

### Worked example 1: same volume, different shapes

Volume $10^6$ mm³ each, $B = 2$ min/cm².

| Shape | $V/A$ (mm) | Time (min) |
| :--- | ---: | ---: |
| Cube, side 100 | 16.67 | 5.56 |
| Sphere | 20.68 | 8.55 |
| Plate 200 x 500 x 10 | 4.67 | 0.44 |

The sphere has the least surface, so it freezes slowest. That is why compact risers are preferred.

### Worked example 2: shrinkage allowance

A 500 mm casting with 1.5% linear shrinkage needs a pattern of about $500 \times 1.015 = 507.5$ mm.

## 5. Defects

| Defect | Cause |
| :--- | :--- |
| Blow holes, porosity | Trapped gas, low permeability |
| Shrinkage cavity | Poor feeding |
| Misrun, cold shut | Metal too cold or thin section |
| Hot tear | Restrained contraction |
| Sand inclusion | Loose sand washed in |
| Mismatch (shift) | Cope and drag misaligned |

## 6. Pros and cons

**Pros:** intricate shapes, any metal that can be melted, low material waste, large parts.
**Cons:** coarser grain and weaker than forgings, porosity, rougher surface in sand casting.

## 7. Gating and riser design ideas

- Fill the mould **smoothly**: turbulence traps air and oxides.
- A **tapered sprue** (narrower at the bottom) stops air being sucked in.
- Aim for **directional solidification**: the part furthest from the riser freezes first, the riser last.
- **Chills** (metal inserts) speed cooling of thick spots.

**Worked example 3: riser check.** A cube casting of side 100 mm has modulus 16.67 mm. A cylindrical side riser with height equal to diameter $D$ has $V/A = D/6$. For its modulus to be at least 1.2 times the casting modulus, $D \ge 6 \times 1.2 \times 16.67 = 120$ mm.

## 8. Common mistakes

- Confusing pattern (positive) with mould (negative cavity).
- Confusing sprue with riser.
- Saying a riser should freeze first.

## Exam notes

**Memorise:** sand casting steps, mould parts, allowances, $t = B(V/A)^2$, four defects.

**Likely questions**

1. **Why is a riser used?** To supply liquid metal as the casting shrinks.
2. **What is a core for?** Internal cavities.
3. **Expendable against permanent mould?** Broken after each casting versus reused.
4. **Why is draft given?** Easy pattern removal.
5. **Which process for turbine blades?** Investment casting.
