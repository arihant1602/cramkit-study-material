---
title: "Engineering Drawing and BIS Standards"
summary: "Why engineering graphics matters, instruments, sheets and scales, and BIS rules for lines, lettering and dimensioning."
---

# Engineering Drawing and BIS Standards

An **engineering drawing** is a precise graphical description of an object: its shape, size and how to make it. It is the common language of engineers, and it works only if everyone follows the same rules.

## 1. Importance and scope

- A picture says exactly what words cannot: shape, position, size.
- Used for design, manufacture, assembly, inspection, maintenance and patents.
- Unambiguous: any trained person reads it the same way.
- Scope: mechanical parts, buildings, electrical and electronic layouts, piping, maps.

## 2. Standards

**BIS** (Bureau of Indian Standards) issues Indian standards, largely aligned with ISO.

| Standard | Covers |
| :--- | :--- |
| SP 46 | Engineering drawing practice for schools and colleges |
| IS 10711 | Sizes and layout of drawing sheets |
| IS 10714 | Lines |
| IS 9609 | Lettering |
| IS 11669 | Dimensioning |
| SP 7 | National Building Code of India |

## 3. Sheets, instruments and scales

| Sheet | Trimmed size (mm) |
| :--- | :--- |
| A0 | 841 x 1189 |
| A1 | 594 x 841 |
| A2 | 420 x 594 |
| A3 | 297 x 420 |
| A4 | 210 x 297 |

A0 has an area of 1 m². Each next size is half of the previous; the sides are in the ratio $1:\sqrt2$.

The **title block** sits at the bottom right: title, drawing number, scale, projection symbol, date, name.

**Instruments:** drawing board, mini drafter or T-square, set squares (45 and 30/60), compass, divider, protractor, scale, pencils (H grades for construction, HB for lettering and outlines).

**Scales**

| Type | Examples |
| :--- | :--- |
| Full size | 1:1 |
| Reduction | 1:2, 1:5, 1:10, 1:50, 1:100 |
| Enlargement | 2:1, 5:1, 10:1 |

$$\text{RF} = \frac{\text{length on drawing}}{\text{actual length (same units)}}$$

**Example 1:** 1 cm on a drawing stands for 1 m: RF $= 1/100$. A 4.5 m wall is drawn 4.5 cm long.

**Example 2:** a 12 mm part drawn at 5:1 measures 60 mm on paper, but is still **dimensioned 12**.

## 4. Types of lines

Thick to thin width ratio is 2:1 (for example 0.5 mm and 0.25 mm).

| Line | Looks like | Use |
| :--- | :--- | :--- |
| Continuous thick | `______` (dark) | Visible edges and outlines |
| Continuous thin | `______` (light) | Dimension, extension, leader, hatching, construction |
| Continuous thin freehand or zigzag | `~~~~` | Break or partial view limits |
| Dashed | `- - - - -` | Hidden edges |
| Long dash dot thin | `___ . ___ . ___` | Centre lines, axes, symmetry, pitch circle |
| Long dash dot, thin with thick ends | `_ . _ . _` | Cutting plane |
| Long dash dot thick | `___ . ___` | Surfaces needing special treatment |
| Long dash double dot thin | `___ . . ___` | Adjacent parts, extreme positions |

**Precedence when lines coincide:** visible, then hidden, then cutting plane, then centre line, then extension line.

## 5. Lettering

- Must be legible, uniform and reproducible.
- Vertical, or inclined at 75 degrees to the horizontal.
- Standard capital heights $h$ (mm): 1.8, 2.5, 3.5, 5, 7, 10, 14, 20.

| Feature | Type A | Type B |
| :--- | :--- | :--- |
| Stroke width $d$ | $h/14$ | $h/10$ |
| Lower case height | $\tfrac{10}{14}h$ | $\tfrac{7}{10}h$ |

The heights grow by about $\sqrt2$, matching the sheet series. Use capitals for titles and notes; draw light guide lines.

## 6. Dimensioning

```text
          |<------------- 60 ------------->|      <- dimension line with arrowheads
          |                                |      <- extension lines
          +--------------------------------+
          |                                |
          |          ( + )  dia 20         |      <- leader to a circle
          +--------------------------------+
```

**Elements:** dimension line, extension line, leader, arrowhead (about 3:1 length to width), dimension figure.

**Rules**

1. Give each dimension **once**, in the view that shows the feature most clearly.
2. Use mm and do not repeat the unit on each figure.
3. Keep dimensions **outside** the view where possible.
4. Do not use a centre line or outline as a dimension line.
5. Keep extension lines from crossing dimension lines: smaller dimensions nearer the view.
6. Do not dimension hidden lines.
7. Symbols: $\varnothing$ diameter, $R$ radius, $\square$ square, $S\varnothing$ spherical diameter.

| System | Figures read from |
| :--- | :--- |
| Aligned | Bottom or right side; written along the dimension line |
| Unidirectional | Bottom only; all horizontal |

| Arrangement | Meaning | Note |
| :--- | :--- | :--- |
| Chain | End to end | Errors accumulate |
| Parallel | All from one datum | No accumulation |
| Combined | Mix of both | Common in practice |

### Worked example 3: error accumulation

Three steps of 20 mm, each with tolerance $\pm 0.1$ mm.

- **Chain:** the overall 60 may be off by $\pm 0.3$ mm.
- **Parallel** (20, 40, 60 from one face, each $\pm 0.1$): the overall is $\pm 0.1$ mm.

## 7. Common mistakes

- Thick dimension lines that compete with the outline.
- Giving radius for a full circle. Use diameter for circles, radius for arcs.
- Writing drawing size in place of actual size on a scaled drawing.
- Missing centre lines on circles and cylinders.

## Exam notes

**Memorise:** line types and uses, A series sizes, lettering heights, dimensioning rules.

**Likely questions**

1. **Which line shows a hidden edge?** Dashed line.
2. **Difference between aligned and unidirectional?** Orientation of the figures.
3. **What is RF?** Ratio of drawing length to actual length.
4. **Standard lettering heights?** 2.5, 3.5, 5, 7, 10 mm and so on.
5. **Why use standards?** So a drawing is read the same way everywhere.
