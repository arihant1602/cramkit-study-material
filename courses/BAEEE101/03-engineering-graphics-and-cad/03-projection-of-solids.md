---
title: "Projection of Solids"
summary: "Types of solids, their positions relative to the planes, and the step by step method for upright and inclined solids."
---

# Projection of Solids

A **solid** has three dimensions, so at least two views are needed to describe it. The skill is choosing which view to draw first.

## 1. Types of solids

| Family | Members | Description |
| :--- | :--- | :--- |
| Polyhedra | Tetrahedron, cube, octahedron | All faces equal regular polygons |
| Prisms | Triangular, square, pentagonal, hexagonal | Two equal parallel bases, rectangular side faces |
| Pyramids | Same base shapes | One base, triangular faces meeting at an apex |
| Solids of revolution | Cylinder, cone, sphere | Made by rotating a plane figure |

The **axis** joins the centres of the bases, or the base centre to the apex. A **right** solid has its axis perpendicular to the base. A **truncated** solid or **frustum** has been cut.

## 2. Positions

| Position of axis | Draw first | Reason |
| :--- | :--- | :--- |
| Perpendicular to HP | Top view | Shows true base shape |
| Perpendicular to VP | Front view | Shows true base shape |
| Parallel to both | Side view | Shows true base shape |
| Inclined to HP, parallel to VP | Two or three stages | Start with the simple position |
| Inclined to both | Three stages | |

**Rule:** always start with the view that shows the **true shape of the base**.

## 3. Worked example 1: hexagonal prism standing on its base

Base side 25, height 60, two base edges parallel to VP.

1. Top view: regular hexagon of side 25. Width across corners is 50; across flats $25\sqrt3 = 43.3$.
2. Front view: project upward. Height 60. Three faces are visible, with edges at $x = -25, -12.5, 12.5, 25$ from the axis.

```text
 front view      +----+----------+----+
                 |    |          |    |   60
                 |    |          |    |
      X ---------+----+----------+----+--------- Y
 top view              __________
                      /          \
                     /            \          hexagon, side 25
                     \            /
                      \__________/
```

## 4. Worked example 2: square pyramid on its base

Base side 30, axis 50, base edges at 45 degrees to VP.

- Top view: square turned 45 degrees (a diamond), diagonals $30\sqrt2 = 42.43$, joined to the centre.
- Front view: triangle of base 42.43 and height 50.
- **True length of a slant edge:** $\sqrt{50^2 + (30/\sqrt2)^2} = 54.31$ mm. In this position the two side edges are parallel to VP, so the front view shows it directly.
- **Slant height of a face:** $\sqrt{50^2 + 15^2} = 52.20$ mm.

## 5. Worked example 3: square prism with inclined axis

Square prism, base side 30, axis 60, resting on a base edge on HP (edge perpendicular to VP), with the axis inclined at 60 degrees to HP.

**Stage 1 (simple position):** standing on its base. Top view is a 30 x 30 square with one edge perpendicular to XY. Front view is a rectangle 30 wide, 60 high.

**Stage 2 (tilt):** redraw the same front view rotated about the resting corner so the base makes $90 - 60 = 30$ degrees with XY.

```python
import numpy as np
a = np.radians(30)
u = np.array([np.cos(a), np.sin(a)])   # along the base
n = np.array([-np.sin(a), np.cos(a)])  # along the axis
p1 = np.array([0.0, 0.0])
for name, p in [("resting edge", p1), ("other base edge", p1 + 30*u),
                ("top above resting", p1 + 60*n), ("top above other", p1 + 30*u + 60*n)]:
    print(f"{name:18s} x={p[0]:7.2f}  height={p[1]:6.2f}")
```

```text
resting edge       x=   0.00  height=  0.00
other base edge    x=  25.98  height= 15.00
top above resting  x= -30.00  height= 51.96
top above other    x=  -4.02  height= 66.96
```

```text
                          o (-4, 67)
                     _.-' \
        (-30, 52)  o'      \
                    \       \
                     \       \
                      \       o (26, 15)
                       \  _.-'
      X -----------------o (0, 0) --------------- Y
```

**Top view:** drop projectors from these four points and use the depths 0 and 30 from stage 1. The overall top view runs from $x = -30$ to $25.98$ (55.98 mm) and is 30 deep. The upper end face appears foreshortened; the edges hidden under the solid are dashed.

## 6. Worked example 4: cone and cylinder sizes

- Cone, base diameter 50, axis 60: generator length $\sqrt{60^2 + 25^2} = 65$ mm.
- Cylinder diameter 40, axis horizontal and perpendicular to VP: front view is a circle of 40, top view a rectangle 40 wide by the axis length.

## 7. Visibility rules

- The outer boundary of any view is always visible.
- In the top view, the parts **higher** (seen in the front view) are visible.
- In the front view, the parts **nearer the observer** (farther from XY in the top view, first angle) are visible.

## 8. Common mistakes

- Drawing the inclined view directly, without the simple position first.
- Taking a foreshortened edge as true length.
- Changing the depth between stages.
- Forgetting the axis (centre) line.

## Exam notes

**Memorise:** solid families, start with true base shape, three stage method, visibility rules.

**Likely questions**

1. **Difference between prism and pyramid?** Prism has two bases; pyramid has one base and an apex.
2. **When does an edge show true length?** When it is parallel to the projection plane.
3. **Which view is drawn first for a solid resting on its base on HP?** Top view.
4. **What is a frustum?** The part left between the base and a cut parallel to it.
5. **Faces of a hexagonal prism?** 8: two hexagons and six rectangles.
