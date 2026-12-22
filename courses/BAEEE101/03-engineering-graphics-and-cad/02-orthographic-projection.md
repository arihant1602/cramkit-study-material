---
title: "Orthographic Projection: First and Third Angle"
summary: "Principles of projection, the principal planes and quadrants, projection of points, and first and third angle layouts."
---

# Orthographic Projection: First and Third Angle

**Projection** means throwing the image of an object onto a plane using lines called **projectors**. In **orthographic** projection the projectors are **parallel to each other and perpendicular to the plane**. So a face parallel to the plane appears in its **true shape and size**.

## 1. Types of projection

```mermaid
flowchart TD
    A["Projection"] --> B["Parallel projectors"]
    A --> C["Converging projectors: perspective"]
    B --> D["Perpendicular to plane"]
    B --> E["Inclined to plane: oblique"]
    D --> F["Orthographic multiview"]
    D --> G["Axonometric: isometric, dimetric, trimetric"]
```

One view shows only two dimensions, so we need two or three views.

| View | Looking | Plane | Shows |
| :--- | :--- | :--- | :--- |
| Front view (elevation) | From the front | VP (vertical) | Length and height |
| Top view (plan) | From above | HP (horizontal) | Length and width |
| Side view (profile) | From left or right | PP (profile) | Width and height |

After projecting, HP and PP are rotated open into the plane of VP. The line where HP meets VP is the **XY line** (reference line).

## 2. Quadrants

HP and VP cross to make four quadrants.

| Quadrant | Position | Front view | Top view |
| :--- | :--- | :--- | :--- |
| First | Above HP, in front of VP | Above XY | Below XY |
| Second | Above HP, behind VP | Above XY | Above XY |
| Third | Below HP, behind VP | Below XY | Above XY |
| Fourth | Below HP, in front of VP | Below XY | Below XY |

HP is always turned **clockwise** (seen from the left end), so in quadrants 2 and 4 the views overlap. That is why only first and third angle are used.

## 3. Projection of points (worked example 1)

Draw point A 30 mm above HP and 20 mm in front of VP (first quadrant).

```text
                 a'   (front view)
                 |    30 mm above XY
      X ---------+---------- Y
                 |    20 mm below XY
                 a    (top view)
```

- $a'$ is 30 above XY; $a$ is 20 below XY; both on one projector perpendicular to XY.
- For point B 30 mm **below** HP and 20 mm **behind** VP (third quadrant): $b'$ is 30 below XY and $b$ is 20 above XY.

Convention: $a$ for top view, $a'$ front view, $a''$ side view.

## 4. First angle and third angle

The sample object is an L block: 60 long, 40 wide, 50 high; the base is 20 high and the upright part is 20 long.

**First angle:** object between observer and plane. Order: observer, object, plane.

![First angle views of the L block](first-angle.svg)

**Third angle:** plane between observer and object (a transparent plane). Order: observer, plane, object.

![Third angle views of the L block](third-angle.svg)

| Point | First angle | Third angle |
| :--- | :--- | :--- |
| Order | Observer, object, plane | Observer, plane, object |
| Top view | **Below** front view | **Above** front view |
| Left side view | Drawn on the **right** | Drawn on the **left** |
| Used in | India (BIS), Europe | USA, Canada |

The views themselves are identical; only their **positions** differ.

In the left view of the L block the top of the lower step is hidden behind the upright, so it is a **dashed** line.

### Symbols

The symbol is two views of a truncated cone, placed in the title block.

![First and third angle symbols](projection-symbols.svg)

## 5. Drawing three views: steps (worked example 2)

For the L block in first angle:

1. Choose the front view that shows the most shape (the L).
2. Draw XY. Above it draw the L: 60 wide, 50 high, step at height 20, upright 20 wide.
3. Drop vertical projectors and draw the top view below: 60 by 40, with one line at 20 from the left (the edge of the upright).
4. Project heights horizontally to the right and draw the side view: 40 wide, 50 high, with a dashed line at height 20.
5. Darken outlines, keep projectors thin, dimension each size once.

### Worked example 3: simple solids

| Object | Front view | Top view | Side view |
| :--- | :--- | :--- | :--- |
| Cube side 30 | Square 30 | Square 30 | Square 30 |
| Cylinder dia 40, height 60, upright | Rectangle 40 x 60 | Circle 40 | Rectangle 40 x 60 |
| Cone dia 50, height 60, upright | Triangle | Circle with apex dot | Triangle |
| Sphere | Circle | Circle | Circle |

## 6. Rules for hidden and coinciding lines

- Every edge must appear in every view, visible or hidden.
- Draw centre lines for every hole and cylinder.
- Views must line up: same length between front and top, same height between front and side, same width between top and side.

## 7. Common mistakes

- Placing the views in first angle order while marking third angle.
- Views not aligned by projectors.
- Missing hidden lines.
- Measuring "in front of VP" above XY in the top view in first angle.

## Exam notes

**Memorise:** VP, HP, PP and which view each gives; first versus third angle table; both symbols.

**Likely questions**

1. **What is orthographic projection?** Parallel projectors perpendicular to the plane.
2. **Where is the top view in first angle?** Below the front view.
3. **Why not second or fourth angle?** The views overlap.
4. **Which method does BIS recommend?** First angle (third angle is also permitted when marked by its symbol).
5. **What is the XY line?** The intersection of HP and VP.
