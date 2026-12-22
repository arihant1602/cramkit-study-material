---
title: "Isometric and Perspective Projection"
summary: "Isometric axes and scale, drawing blocks and circles in isometric view, and one, two and three point perspective."
---

# Isometric and Perspective Projection

Orthographic views are exact but hard to picture. **Pictorial** views show three faces at once.

## 1. Isometric principle

Tilt a cube until its solid diagonal is perpendicular to the plane. Its three edges then look equally shortened and are 120 degrees apart. "Isometric" means **equal measure**.

- One axis is vertical; the other two are at **30 degrees** to the horizontal.
- Lines parallel to the three axes are **isometric lines** and are measured directly.
- Other lines are **non-isometric**: locate their end points first, then join them.

| | Isometric projection | Isometric drawing (view) |
| :--- | :--- | :--- |
| Lengths | Reduced by isometric scale | True lengths |
| Size | Actual appearance | About 22.5% larger |
| Scale | $\cos45^\circ/\cos30^\circ = 0.8165$ | 1 |

**Example 1:** a 100 mm edge is $81.65$ mm in isometric projection and $100$ mm in isometric drawing.

## 2. Worked example 2: the L block

60 x 40 x 50 with a 20 high base and a 20 long upright.

1. Draw the vertical and two 30 degree axes from one bottom corner.
2. Box it: mark 60 right, 40 left, 50 up and complete the enclosing box lightly.
3. Mark the step: 20 along the length, 20 up.
4. Join, erase hidden construction, darken.

![Isometric view of the L block](isometric-block.svg)

Hidden lines are normally **left out** of isometric views.

## 3. Circles in isometric

A circle on any of the three faces appears as an **ellipse**. The **four centre method** approximates it:

1. Draw the isometric square (a rhombus) with side equal to the diameter.
2. From each of the two **obtuse** angle corners, draw lines to the midpoints of the two opposite sides.
3. The two obtuse corners are centres of the two large arcs.
4. The intersections of the lines are centres of the two small arcs.
5. Draw four arcs joining the midpoints.

```text
                 A  (120 deg corner)
               /   \
          m1 /       \ m2
           /           \
         D               B        (60 deg corners)
           \           /
          m4 \       / m3
               \   /
                 C  (120 deg corner)

   large arcs: centre A from m4 to m3, centre C from m1 to m2
   small arcs: centres where A-m4 and A-m3 cross C-m1 and C-m2
```

For an isometric **drawing** of a circle of diameter $D$, the true ellipse has major axis $1.22D$ and minor axis $0.71D$. In isometric **projection** they are $D$ and $0.58D$.

**Example 3:** dia 40 hole in an isometric drawing: major 49.0 mm, minor 28.3 mm.

**Sphere:** its isometric projection is a circle of its true radius (use the isometric scale for the position of the centre).

## 4. Perspective projection

**Perspective** is how the eye sees: projectors **converge** to a point, so far things look smaller.

| Term | Meaning |
| :--- | :--- |
| Station point (SP) | Position of the observer's eye |
| Picture plane (PP) | Transparent plane on which the image is drawn |
| Ground plane (GP) | Plane on which the object and observer stand |
| Ground line (GL) | Where PP meets GP |
| Horizon line (HL) | Line on PP at eye level |
| Vanishing point (VP) | Point where a set of parallel lines appears to meet |

```text
   VP1 o----------------------- HL ------------------------o VP2
         '-._                    |                    _.-'
             '-._            +---+---+            _.-'
                 '-._    .-' |       | '-.    _.-'
                     '-.'    |       |    '.-'
                        '-._ |       | _.-'
                            '+-------+'
   two point perspective of a box
```

| Type | Vanishing points | Object position | Use |
| :--- | :---: | :--- | :--- |
| One point (parallel) | 1 | One face parallel to PP | Corridors, roads, interiors |
| Two point (angular) | 2 | Vertical edges parallel to PP, sides at an angle | Buildings |
| Three point (oblique) | 3 | No edge parallel to PP | Very tall views |

### Worked example 4: size of an image

The eye is a distance $e$ in front of PP and a line of height $H$ stands a distance $z$ behind PP. By similar triangles, its height on PP is:

$$h = H \times \frac{e}{e + z}$$

With $H = 100$ mm and $e = 300$ mm:

| $z$ (mm) | 0 | 100 | 300 | 900 |
| :--- | ---: | ---: | ---: | ---: |
| $h$ (mm) | 100 | 75 | 50 | 25 |

Size on the drawing falls as the object moves away.

## 5. Isometric against perspective

| Point | Isometric | Perspective |
| :--- | :--- | :--- |
| Projectors | Parallel | Converge at the eye |
| Parallel edges | Stay parallel | Can meet at vanishing points |
| Measurable | Yes, along axes | No, size varies with depth |
| Realism | Moderate | High |
| Use | Engineering parts, piping | Architecture, presentation |

## 6. Common mistakes

- Measuring along a sloping (non-isometric) line.
- Drawing circles as true circles on isometric faces.
- Using 45 degrees instead of 30.
- Placing vanishing points off the horizon line for horizontal edges.

## Exam notes

**Memorise:** 30 degree axes, isometric scale 0.816, projection versus drawing, perspective terms.

**Likely questions**

1. **Why is it called isometric?** The three axes are equally foreshortened.
2. **Angle between isometric axes?** 120 degrees.
3. **What is a non-isometric line?** One not parallel to any isometric axis.
4. **What is a vanishing point?** Where images of parallel lines appear to meet.
5. **Which method is used for an isometric circle?** Four centre method.
