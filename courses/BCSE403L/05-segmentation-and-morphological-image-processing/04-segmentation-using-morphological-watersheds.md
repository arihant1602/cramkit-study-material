---
title: "Segmentation Using Morphological Watersheds"
summary: "Flooding a topographic surface, dam construction, the gradient image and marker control."
---

# Segmentation Using Morphological Watersheds

## Idea

View a grey image as a landscape: intensity is height. Water rises from each valley. Where water from two different valleys would meet, build a **dam**. The dams are the segmentation boundaries.

| Term | Meaning |
| --- | --- |
| Regional minimum | bottom of a valley |
| Catchment basin | points from which a drop of water would run to that minimum |
| Watershed line | ridge where a drop could run either way |

## Algorithm

1. Apply to the **gradient magnitude** image, where object borders are ridges and interiors are valleys.
2. Raise the flood level $n$ from the minimum to the maximum intensity.
3. Let $T[n]$ be the set of pixels with value below $n$.
4. Compare the connected components of $T[n]$ with those of the previous level:
   - a component containing **no** old basin is a **new basin**;
   - containing **one** old basin, that basin grows;
   - containing **two or more**, water would merge: build a dam.
5. Continue to the top. Dams are one pixel thick and form closed boundaries.

**Dam construction** uses conditional dilation: dilate each basin with a $3\times3$ element, restricted to the merged component, and mark as dam any pixel where dilations of different basins would collide.

## Worked example: a 1D profile

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| height | 5 | 2 | 1 | 3 | 6 | 4 | 2 | 3 | 7 |

- Level 1: position 2 floods, basin **A**.
- Level 2: position 1 joins A; position 6 starts basin **B**.
- Level 3: position 3 joins A; position 7 joins B.
- Level 4: position 5 joins B.
- Level 5: position 0 joins A.
- Level 6: position 4 would connect A (up to 3) with B (from 5). Build a **dam at 4**.
- Level 7: position 8 joins B.

Result: A = positions 0 to 3, B = positions 5 to 8, watershed at 4, which is exactly the ridge.

## Over-segmentation and markers

Noise creates many tiny minima, giving hundreds of regions. Fixes:

- smooth before taking the gradient;
- **marker controlled watershed**: decide the allowed minima in advance. **Internal markers** (inside objects, for example connected areas of low smoothed intensity) and **external markers** (background, for example the watershed lines of the internal markers) replace all other minima.

```mermaid
flowchart LR
    A["Image"] --> B["Smooth"]
    B --> C["Gradient"]
    C --> D["Impose markers"]
    D --> E["Watershed"]
```

## Comparison

| | Thresholding | Edge detection | Watershed |
| --- | --- | --- | --- |
| Boundaries | from intensity | may be broken | always closed |
| Touching objects | merged | hard | separated well |
| Weakness | lighting | gaps | over-segmentation |

For touching round objects, run watershed on the **negated distance transform** of the binary mask: each object becomes its own basin.

## Distance transform for touching objects

The distance transform replaces each foreground pixel by its distance to the nearest background pixel. Two overlapping discs give two peaks with a saddle between them. Negating it turns the peaks into two basins, and the watershed dam falls on the saddle, splitting the pair. Small bumps in the outline create extra peaks, so smooth the mask with an opening first or merge peaks that are closer than the expected object radius. This is the standard way to count touching coins, cells or grains.

## Common mistakes

- Running it on the raw image when the objects are not dark basins.
- Saying watershed needs no preprocessing.

## Exam notes

**Memorise:** flooding, dams, gradient input, markers.

**Likely questions**

1. *Main drawback?* Over-segmentation.
2. *Remedy?* Markers and smoothing.
3. *Where are dams built?* Where waters from different minima would merge.
