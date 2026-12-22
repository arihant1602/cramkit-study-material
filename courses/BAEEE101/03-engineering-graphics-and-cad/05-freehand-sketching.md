---
title: "Freehand Sketching of Machine Components"
summary: "Sketching technique for lines, circles and proportions, and how to sketch common machine components."
---

# Freehand Sketching of Machine Components

A **freehand sketch** is drawn without instruments, but still follows drawing rules. Engineers use it to record ideas, explain a design and take measurements at site.

**A sketch is not a careless drawing.** Proportion matters more than straightness.

## 1. Tools and technique

- Soft pencil (HB or 2B), plain or squared paper, eraser.
- Hold the pencil a little farther from the tip than for writing.

| Element | Technique |
| :--- | :--- |
| Horizontal line | Mark end points, move the arm left to right, eyes on the end point |
| Vertical line | Draw top to bottom |
| Inclined line | Turn the paper so it becomes comfortable |
| Circle | Draw two centre lines and two diagonals, mark radius on each (8 points), join with arcs |
| Arc | Box the corner, mark tangent points, curve towards the corner |
| Ellipse | Box it, mark midpoints, draw four smooth arcs |

```text
   sketching a circle
            \    |    /
             \ . * . /
              *  |  *
          ----*--+--*----
              *  |  *
             / ' * ' \
            /    |    \
```

## 2. Proportion

1. Pick one size as the **unit** (for example, the shaft diameter).
2. Express other sizes as multiples of it.
3. Box the whole object first, then add details.

**Pencil method:** hold the pencil at arm's length, mark the apparent size with your thumb, and compare.

## 3. Procedure

```mermaid
flowchart LR
    A["Study the object"] --> B["Choose views"] --> C["Block in outline boxes"] --> D["Add centre lines"] --> E["Draw circles and arcs"] --> F["Draw straight lines"] --> G["Darken, hidden lines, dimensions"]
```

## 4. Common components

### Hexagonal bolt and nut

```text
            chamfer
          __________
         |   |  |   |             ___________________________
         |   |  |   |============|:::::::::::::::::::::::::::|
         |   |  |   |   shank    |:: threads :::::::::::::::|
         |___|__|___|============|:::::::::::::::::::::::::::|
          head
```

Usual proportions for a bolt of nominal diameter $d$ (approximate drawing convention):

| Feature | Proportion |
| :--- | :--- |
| Nut height | $d$ |
| Head height | $0.8d$ |
| Width across flats | $1.5d + 3$ mm |
| Width across corners | about $2d$ |
| Thread length (short bolts) | about $2d + 6$ mm |

**Worked example 1 (M20 bolt):** nut height 20, head height 16, across flats 33 mm, across corners about 40, thread length about 46.

### Other components

| Component | What to show | Main shapes |
| :--- | :--- | :--- |
| Washer | Two concentric circles and thin rectangle | Outer about $2d$, hole just over $d$ |
| Stud | Plain middle, threads both ends | Cylinder |
| Rivet (snap head) | Semicircular head on shank | Head dia about $1.6d$ |
| Key (sunk) | Rectangular bar in shaft and hub slot | Width about $d/4$ |
| Spur gear | Outer, pitch (chain line) and root circles; few teeth | Circles |
| Pulley | Rim, arms or web, hub, keyway | Circles and ribs |
| Flange coupling | Two flanges, bolts on a pitch circle | Circles, rectangles |
| Bearing block | Base with two holes, bore, cap | Boxes and circles |

**Worked example 2: sketching a flanged plate** (100 x 60 plate, central hole 30, four holes 8 dia).

1. Sketch a box with sides in the ratio 5:3.
2. Draw two centre lines through the middle.
3. Sketch the central circle: diameter half the plate height.
4. Mark hole centres equally inset from the corners and draw small circles with their own centre marks.
5. Add the thickness view beside it with dashed lines for the holes.

### Thread representation (conventional)

- External thread: thick line for the major diameter, thin line for the minor diameter.
- In the end view, a thin three quarter circle shows the thread.

## 5. Sketching a block in pictorial form

Freehand isometric sketches use the same three axes as the drawn ones.

1. Draw a short vertical line, then two lines at about 30 degrees. To judge 30 degrees, go about 4 units up for every 7 across.
2. Sketch the enclosing box in faint lines using proportions.
3. Cut away steps and slots.
4. Draw holes as ellipses inside small rhombuses.

**Worked example 3.** For a block 80 x 40 x 20, take 20 mm as one unit: the box is 4 units long, 2 units wide and 1 unit high.

| Check before finishing | |
| :--- | :--- |
| Do parallel edges stay parallel? | Yes, in isometric |
| Are verticals vertical? | Always |
| Are proportions right? | Compare against the unit |

## 6. Common mistakes

- Starting with details before blocking proportions.
- Short, hairy strokes instead of one smooth line.
- Omitting centre lines.
- All lines the same weight.
- Using a scale or compass when a freehand sketch is asked.

## Exam notes

**Memorise:** circle and ellipse sketching steps, bolt proportions, block first then detail.

**Likely questions**

1. **Why sketch freehand?** Quick communication of ideas and recording of parts at site.
2. **What matters most in a sketch?** Proportion and clarity.
3. **How do you sketch a large circle?** Box or centre lines, mark radius points, join arcs, turning the paper.
4. **Head height of an M16 bolt by proportion?** About 12.8 mm.
5. **Which line shows a gear's pitch circle?** Thin long dash dot line.
