---
title: "Opening and Closing"
summary: "Compound operations that smooth shapes: definitions, properties and worked examples."
---

# Opening and Closing

## Definitions

$$A\circ B=(A\ominus B)\oplus B \qquad \text{(open: erode then dilate)}$$

$$A\bullet B=(A\oplus B)\ominus B \qquad \text{(close: dilate then erode)}$$

| | Opening | Closing |
| --- | --- | --- |
| Removes | thin links, small protrusions, small objects | small holes, narrow gaps |
| Effect on size | never larger: $A\circ B\subseteq A$ | never smaller: $A\subseteq A\bullet B$ |
| Geometric view | union of all placements of $B$ that fit **inside** $A$ | complement of all placements that fit **outside** |

Both are **idempotent** (doing it twice changes nothing) and they are **duals**: $(A\bullet B)^c=A^c\circ\hat B$.

## Worked example 1: opening

$B$ = plus element.

| Row | $A$ | erosion | $A\circ B$ |
| --- | --- | --- | --- |
| 0 | 0000000 | 0000000 | 0000000 |
| 1 | 0111000 | 0000000 | 0011000 |
| 2 | 0111110 | 0011000 | 0111100 |
| 3 | 0111000 | 0000000 | 0011000 |
| 4 | 0100000 | 0000000 | 0000000 |
| 5 | 0000000 | 0000000 | 0000000 |
| 6 | 0000000 | 0000000 | 0000000 |

The tail at row 4, the tip at column 5 and the sharp corners are gone. The closing of this $A$ with the same $B$ returns $A$ unchanged.

## Worked example 2: closing a gap

$B$ = $3\times3$ square. $A$ has two upright bars joined at the middle row:

| Row | $A$ | $A\bullet B$ | $A\circ B$ |
| --- | --- | --- | --- |
| 0 | 0000000 | 0000000 | 0000000 |
| 1 | 0110110 | 0111110 | 0000000 |
| 2 | 0111110 | 0111110 | 0000000 |
| 3 | 0110110 | 0111110 | 0000000 |
| 4 | 0000000 | 0000000 | 0000000 |

Closing fills the gap in column 3. Opening erases everything, because no $3\times3$ square fits inside arms two pixels wide. The SE size must be chosen relative to the structures to keep.

## Using them together

For a noisy fingerprint or scanned shape: **opening** removes specks in the background, then **closing** repairs the breaks it created.

$$\text{filtered}=(A\circ B)\bullet B$$

## Grey scale

- Opening removes small **bright** details, closing small **dark** ones.
- **Top hat** $f-(f\circ b)$: bright objects on uneven background.
- **Bottom hat** $(f\bullet b)-f$: dark objects.
- **Granulometry**: open with growing SE sizes and record the removed area, giving a size distribution of particles.

## Order of opening and closing

$(A\circ B)\bullet B$ and $(A\bullet B)\circ B$ generally differ. Opening first suits images where background specks are the main noise, since it removes them before closing can join them to objects. Closing first suits objects broken into pieces, since it reconnects the pieces before opening could delete them as too small. State which noise dominates and choose accordingly.

## Common mistakes

- Using a different SE for the two halves.
- Swapping the order.
- Expecting opening to restore everything erosion removed.

## Exam notes

**Memorise:** definitions, subset relations, idempotence.

**Likely questions**

1. *Which removes salt noise in a binary image?* Opening.
2. *Which fills pepper holes in objects?* Closing.
3. *How does a disc SE affect corners under opening?* Rounds outward corners.
