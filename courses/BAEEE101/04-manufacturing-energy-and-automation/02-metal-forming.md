---
title: "Metal Forming"
summary: "Plastic deformation, hot and cold working, bulk processes such as rolling, forging, extrusion and drawing, and sheet metal work."
---

# Metal Forming

**Forming** changes the shape of a metal by **plastic deformation**, with no melting and almost no loss of material. The stress must exceed the yield strength but stay below fracture.

## 1. Hot, warm and cold working

| Point | Hot working | Cold working |
| :--- | :--- | :--- |
| Temperature | Above recrystallisation | Near room temperature |
| Force | Low | High |
| Strain hardening | Removed by recrystallisation | Present, metal gets stronger |
| Accuracy and finish | Poor, oxide scale | Good |
| Ductility after | Retained | Reduced, may need annealing |

**Warm working** lies between them. Recrystallisation starts at roughly 0.3 to 0.5 of the melting point in kelvin.

## 2. Bulk deformation

```text
 Rolling            Forging             Extrusion               Drawing
   (  )             |die|                 ram                    pull -->
 ====\  ====      --+---+--            ==>[billet]> ===        ===[die]> ===
   (  )             |die|              force pushes            force pulls
```

| Process | Action | Products |
| :--- | :--- | :--- |
| Rolling | Squeeze between rotating rolls | Plates, sheets, rails, beams |
| Forging | Hammer or press between dies | Crankshafts, connecting rods, gears |
| Extrusion | Push billet through a die | Aluminium frames, tubes, seals |
| Drawing | Pull through a die | Wire, rods, tubes |

- **Forging types:** open die (simple shapes), closed die (with flash), press and hammer. Grain flow follows the shape, giving high strength.
- **Extrusion types:** **direct** (ram and product move the same way; billet rubs the container, high friction), **indirect** (die moves into the billet, little wall friction), **hydrostatic** (fluid pressure around the billet).

## 3. Sheet metal operations

| Operation | Result |
| :--- | :--- |
| Blanking | The punched **piece** is the product |
| Punching (piercing) | The sheet with the **hole** is the product |
| Shearing | Straight cut |
| Bending | Angle along a line |
| Deep drawing | Cup shape, such as cans and sinks |
| Spinning | Axisymmetric shape over a rotating form |
| Stretch forming | Stretch over a die (aircraft skins) |

**Springback:** after bending, elastic recovery opens the angle slightly, so parts are over-bent.

## 4. Formulas and worked examples

**Extrusion ratio** $R_e = A_0/A_f$, **true strain** $\varepsilon = \ln(A_0/A_f)$, **reduction** $r = 1 - A_f/A_0$.

### Example 1: extrusion

A 100 mm billet is extruded to a 25 mm rod. $R_e = (100/25)^2 = 16$, $\varepsilon = \ln 16 = 2.77$.

With an assumed average flow stress of 250 MPa, ideal (frictionless) pressure $p = Y\ln R_e = 693$ MPa, and ram force $= 693 \times \pi(50)^2 = 5.44$ MN. Real forces are higher.

### Example 2: wire drawing

5 mm to 4.5 mm wire: $r = 1 - (4.5/5)^2 = 19\%$, $\varepsilon = 0.211$.

### Example 3: maximum draft in rolling

$\Delta h_{max} = \mu^2 R$. For roll radius 250 mm:

| Friction $\mu$ | 0.1 (cold) | 0.3 (hot) |
| :--- | ---: | ---: |
| Maximum draft | 2.5 mm | 22.5 mm |

A plate reduced from 25 to 22 mm needs a draft of 3 mm, which cannot be done in one pass at $\mu = 0.1$ but can at $\mu = 0.3$.

## 5. Defects

| Process | Defects |
| :--- | :--- |
| Rolling | Wavy edges, centre buckling, alligatoring |
| Forging | Cold shut (lap), incomplete filling, cracks |
| Extrusion | Surface cracking, centre burst, pipe |
| Sheet work | Wrinkling, tearing, earing |

**Die design for extrusion:** round the corners, keep wall thickness balanced, avoid long thin tongues in the die.

## 6. Forming against casting

Forming gives better strength and finish and little waste, but needs large forces and costly dies, and cannot make very intricate hollow shapes.

## 7. Rolling and powder routes

**Rolling terms:** slabs are flat, **blooms** are large square sections and **billets** are small square sections. **Ring rolling** enlarges a ring; **thread rolling** forms threads without cutting, giving stronger bolts.

**Worked example 4: constant volume.** Forming does not change volume. A billet 100 mm in diameter and 300 mm long extruded to 25 mm diameter becomes $300 \times 16 = 4800$ mm long.

**Powder metallurgy** presses metal powder and then **sinters** it below the melting point. It suits tungsten, self lubricating porous bearings and small gears in large numbers.

## 8. Common mistakes

- Swapping blanking and punching.
- Defining hot working by a fixed temperature. It depends on the metal (lead is hot worked at room temperature).
- Mixing up extrusion (push) and drawing (pull).

## Exam notes

**Memorise:** hot versus cold, four bulk processes, sheet operations.

**Likely questions**

1. **What separates hot from cold working?** Recrystallisation temperature.
2. **Why are forged parts strong?** Grain flow follows the part and voids close.
3. **Blanking against punching?** Which piece is kept.
4. **Why is force lower in indirect extrusion?** No billet to container friction.
5. **What is springback?** Elastic recovery after forming.
