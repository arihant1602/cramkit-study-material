---
title: "Hit or Miss Transform"
summary: "Exact shape detection using a foreground and a background structuring element, worked on an 8x8 image."
---

# Hit or Miss Transform

## Idea

Erosion asks only "does the shape fit inside the foreground". A large blob also passes. To detect an **exact** shape, also require the surrounding pixels to be background.

## Definition

With $B_1$ (must be foreground) and $B_2$ (must be background), disjoint:

$$A\circledast B=(A\ominus B_1)\cap(A^c\ominus B_2)$$

A single composite element can be written with 1 (foreground), 0 (background) and x (do not care).

## Worked example: detect a T shape

Find a $3\times3$ "T": three pixels across the top and a two pixel stem below the middle.

$$B_1=\begin{bmatrix}1&1&1\\0&1&0\\0&1&0\end{bmatrix} \qquad B_2=\begin{bmatrix}0&0&0\\1&0&1\\1&0&1\end{bmatrix}$$

Here a 1 marks a position that the element tests. Origin at the centre.

| Row | $A$ | $A^c$ |
| --- | --- | --- |
| 0 | 00000000 | 11111111 |
| 1 | 01110000 | 10001111 |
| 2 | 00100000 | 11011111 |
| 3 | 00100110 | 11011001 |
| 4 | 00000010 | 11111101 |
| 5 | 00111010 | 11000101 |
| 6 | 00010000 | 11101111 |
| 7 | 00010000 | 11101111 |

**Step 1, $A\ominus B_1$.** The only origins where all five $B_1$ pixels are 1 are $(2,2)$ and $(6,3)$.

**Step 2, $A^c\ominus B_2$ at those origins.**

- At $(2,2)$ check $(2,1),(2,3),(3,1),(3,3)$: all 0 in $A$. Passes.
- At $(6,3)$ check $(6,2),(6,4),(7,2),(7,4)$: all 0. Passes.

**Step 3, intersect.** The output has 1s only at $(2,2)$ and $(6,3)$, the centres of the two T shapes.

If $(3,3)$ had been 1, step 1 would still report $(2,2)$ but step 2 would reject it. That rejection is what erosion alone cannot do.

> [!TIP]
> To demand complete isolation, pad the elements to $5\times5$ so a ring of background is also checked.

## Finding isolated points and corners

| Target | Composite element (rows) |
| --- | --- |
| isolated pixel | 000, 010, 000 |
| upper left corner | x0x, 011, x1x |
| right end of a horizontal line | 000, 110, 000 |

## Why not erosion or dilation

| Operation | Accepts |
| --- | --- |
| Erosion | any region that **contains** the shape |
| Dilation | any pixel **near** foreground |
| Hit or miss | the shape **with its required background** |

Limit: it is exact. Rotation, scale or a single noisy pixel stops the match, so use several elements or do not care positions.

## Procedure for a design question

1. Draw the smallest window that contains the target shape.
2. Mark its foreground cells as $B_1$.
3. Mark the cells that must be empty as $B_2$; leave doubtful cells as do not care.
4. Choose the origin and keep it the same for both.
5. Erode $A$ with $B_1$, erode $A^c$ with $B_2$, intersect.

Requiring more background makes the detector stricter: it rejects more false matches but also misses shapes that touch other objects. State this trade off in the answer.

## Common mistakes

- Overlapping $B_1$ and $B_2$.
- Eroding $A$ (not $A^c$) with $B_2$.
- Placing the two elements with different origins.

## Exam notes

**Memorise:** the formula and the 1, 0, x notation.

**Likely questions**

1. *Purpose of $B_2$?* Verify the local background.
2. *What is it used for in thinning?* To locate removable boundary pixels.
3. *Output type?* A binary image marking origins of matches.
