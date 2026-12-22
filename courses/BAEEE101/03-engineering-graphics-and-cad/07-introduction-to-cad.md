---
title: "Introduction to CAD"
summary: "What computer aided design is, 2D and 3D modelling types, sketch constraints, features and drawing generation."
---

# Introduction to CAD

**CAD** (computer aided design) is the use of software to create, modify, analyse and document a design. It replaces the drawing board with an exact, editable digital model.

## 1. Why CAD

| Manual drafting | CAD |
| :--- | :--- |
| Redraw to change | Edit and everything updates |
| Accuracy limited by pencil | Numerical accuracy |
| Copying is slow | Copy, pattern, library parts |
| 2D only | 3D model, renders, analysis |
| Physical storage | Files, sharing, version control |

**Limits:** cost of software and computers, training, and a wrong model looks just as neat as a right one.

**Examples of tools:** AutoCAD (2D drafting), SolidWorks, Fusion, CATIA, Creo, Inventor (parametric 3D), FreeCAD (open source), Revit (buildings).

## 2. Modelling types

| Type | Stores | Good for | Limit |
| :--- | :--- | :--- | :--- |
| Wireframe | Points and edges | Quick, light | Ambiguous, no surfaces |
| Surface | Skins with no thickness | Car bodies, aircraft | No volume or mass |
| Solid | Full volume | Parts, mass, interference checks | Heavier |

Solid models are built as **CSG** (combining primitives by union, subtract, intersect) or **B-rep** (boundary faces, edges, vertices).

**Parametric modelling:** dimensions are parameters; change one and the model rebuilds following the design intent.

## 3. Workflow

```mermaid
flowchart LR
    A["Choose plane"] --> B["2D sketch"] --> C["Constraints and dimensions"] --> D["Features: extrude, revolve, cut"] --> E["Fillet, chamfer, shell"] --> F["Assembly"] --> G["Drawings, analysis, CAM"]
```

## 4. Sketch constraints

| Geometric | Dimensional |
| :--- | :--- |
| Horizontal, vertical | Length, distance |
| Parallel, perpendicular | Angle |
| Tangent, concentric | Radius, diameter |
| Equal, symmetric, coincident | |

A sketch can be **under-defined** (still movable), **fully defined** (fixed) or **over-defined** (conflicting). Aim for fully defined.

## 5. Features

| Feature | Does |
| :--- | :--- |
| Extrude | Pushes a profile straight to make a solid |
| Revolve | Rotates a profile about an axis |
| Cut | Removes material |
| Sweep | Moves a profile along a path |
| Loft | Blends between profiles |
| Fillet | Rounds an edge |
| Chamfer | Bevels an edge |
| Shell | Hollows with a given wall thickness |
| Pattern, mirror | Repeats features |

## 6. Worked example 1: the L block

1. Sketch on the front plane: lines forming the L (60 wide, 50 high, step 20 x 20).
2. Constrain lines horizontal or vertical; dimension 60, 50, 20, 20.
3. Extrude 40.
4. Fillet the outer edges 3 mm if required.
5. Generate a drawing: front, top, side and isometric views; choose first angle.

Volume check: $(60 \times 20 + 20 \times 30) \times 40 = 72\,000$ mm³. In aluminium (2.7 g/cm³) that is 194.4 g.

## 7. Worked example 2: a stepped shaft

- Sketch half the side profile (radii) and a centre line.
- Revolve 360 degrees.
- Cut a keyway; chamfer both ends.

For steps of diameter 30 (length 40) and diameter 20 (length 30): volume $= \pi(15^2 \times 40 + 10^2 \times 30) = 37\,699$ mm³.

## 8. Related terms

| Term | Meaning |
| :--- | :--- |
| CAM | Computer aided manufacturing: toolpaths for CNC |
| CAE | Analysis such as finite element stress or flow |
| STEP, IGES | Neutral exchange formats |
| DXF | 2D exchange format |
| STL | Triangle mesh for 3D printing |

```mermaid
flowchart LR
    A["CAD model"] --> B["CAE analysis"] --> A
    A --> C["CAM toolpath"] --> D["CNC machine"]
    A --> E["STL and slicer"] --> F["3D printer"]
```

## 9. Absolute, relative and polar input (2D CAD)

| Input style | Typed as (AutoCAD style) | Meaning |
| :--- | :--- | :--- |
| Absolute | `40,30` | Point measured from the origin |
| Relative | `@40,0` | Offset from the last point |
| Polar | `@50<30` | 50 units at 30 degrees from the last point |

**Worked example 3.** Draw a 40 x 30 rectangle from (10,10): `LINE 10,10`, `@40,0`, `@0,30`, `@-40,0`, `C` (close). The corners are (10,10), (50,10), (50,40), (10,40).

**Common commands:** line, circle, arc, rectangle, trim, extend, offset, mirror, array, fillet, dimension. **Layers** separate outlines, centre lines, hidden lines and dimensions so each gets its own line type.

## 10. Common mistakes

- Extruding an open or self-crossing profile.
- Leaving sketches under-defined.
- Applying fillets too early, making later edits fail.
- Sending STL when an editable solid is needed.

## Exam notes

**Memorise:** CAD definition, three modelling types, feature list, constraint types.

**Likely questions**

1. **What is parametric modelling?** Geometry driven by editable parameters and relations.
2. **Difference between surface and solid model?** Only the solid has volume and mass.
3. **Extrude against revolve?** Straight push versus rotation about an axis.
4. **What is a fully defined sketch?** No geometry can move.
5. **Expand CAD, CAM, CAE.** Computer aided design, manufacturing, engineering.
