---
title: "Erosion and Dilation"
summary: "Set definitions, structuring elements, worked matrices, duality and boundary extraction."
---

# Erosion and Dilation

## Idea

Morphology treats foreground pixels as a set $A$ and probes it with a small shape, the **structuring element** (SE) $B$, which has a marked **origin**.

## Definitions

$$\text{Erosion: } A\ominus B=\{z \mid B_z\subseteq A\}$$

$$\text{Dilation: } A\oplus B=\{z \mid (\hat B)_z\cap A\ne\varnothing\}$$

$B_z$ is $B$ moved so its origin is at $z$; $\hat B$ is $B$ reflected through the origin.

- **Erosion**: output 1 only if the SE **fits** entirely inside the foreground. It shrinks, removes small objects and thin links.
- **Dilation**: output 1 if the SE **hits** any foreground. It grows, fills small holes and gaps.

Pixels outside the image are taken as 0.

## Worked example

$B$ is the plus shaped element (centre and its 4 neighbours). Rows of $A$:

| Row | $A$ | $A\ominus B$ | $A\oplus B$ |
| --- | --- | --- | --- |
| 0 | 0000000 | 0000000 | 0111000 |
| 1 | 0111000 | 0000000 | 1111110 |
| 2 | 0111110 | 0011000 | 1111111 |
| 3 | 0111000 | 0000000 | 1111110 |
| 4 | 0100000 | 0000000 | 1111000 |
| 5 | 0000000 | 0000000 | 0100000 |
| 6 | 0000000 | 0000000 | 0000000 |

**Check one pixel.** At $(2,2)$ the plus covers $(1,2),(3,2),(2,1),(2,3),(2,2)$, all 1, so erosion keeps it. At $(1,2)$ the pixel above is 0, so it is removed.

**Method for exams.** Erosion: place the SE origin on each 1 of $A$ and keep it only if every SE 1 lies on a 1. Dilation: stamp a copy of $B$ on every 1 of $A$ (valid as written when $B$ is symmetric) and take the union.

## Properties

| Property | Statement |
| --- | --- |
| Duality | $(A\ominus B)^c=A^c\oplus\hat B$ |
| Dilation | commutative and associative |
| Erosion | neither; $(A\ominus B)\ominus C=A\ominus(B\oplus C)$ |
| Decomposition | a $3\times3$ square is a $1\times3$ dilated by a $3\times1$ |

## Boundary extraction

$$\beta(A)=A-(A\ominus B)$$

For the same $A$ with a $3\times3$ square $B$, $\beta(A)$ has rows 0000000, 0111000, 0101110, 0111000, 0100000, 0000000, 0000000.

## Hole filling

Start with $X_0$ containing one pixel inside the hole and iterate $X_k=(X_{k-1}\oplus B)\cap A^c$ with the plus element until $X_k=X_{k-1}$; then take $X_k\cup A$. **Connected component extraction** is the same with $\cap A$.

## Effect of SE shape

A square keeps corners, a disc rounds them, a horizontal line preserves or joins only horizontal structure. A bigger SE gives a stronger effect.

## Grey scale version

For a flat SE, erosion is the local **minimum** and dilation the local **maximum**. Their difference is the **morphological gradient**.

## Second worked example: asymmetric element with a marked origin

$B$ has 1s at offsets $(0,0),(0,1),(1,1)$, origin at its top left pixel.

| Row | $A$ | $A\ominus B$ | $A\oplus B$ | opening | closing |
| --- | --- | --- | --- | --- | --- |
| 0 | 00000 | 00000 | 00000 | 00000 | 00000 |
| 1 | 01100 | 01000 | 01110 | 01100 | 01100 |
| 2 | 01110 | 01000 | 01111 | 01100 | 01110 |
| 3 | 00100 | 00000 | 00111 | 00100 | 00100 |
| 4 | 00000 | 00000 | 00010 | 00000 | 00000 |

For erosion at $(1,1)$, test $(1,1),(1,2),(2,2)$: all 1. Dilation stamps the three offsets from every 1 of $A$. The opening is a subset of $A$, and here the closing gives $A$ back.

## Common mistakes

- Ignoring the origin position.
- Forgetting the reflection for asymmetric SEs in dilation.
- Overwriting pixels while scanning; read from $A$, write to a new matrix.

## Exam notes

**Memorise:** both definitions, duality, boundary formula.

**Likely questions**

1. *Which operation removes isolated dots?* Erosion (or opening).
2. *Which bridges a one pixel gap?* Dilation.
3. *Are erosion and dilation inverses?* No.
