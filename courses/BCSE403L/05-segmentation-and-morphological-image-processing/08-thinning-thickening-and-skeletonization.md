---
title: "Thinning, Thickening and Skeletonisation"
summary: "Peeling shapes to lines with hit or miss, the dual thickening and the morphological skeleton formula."
---

# Thinning, Thickening and Skeletonisation

## Thinning

$$A\otimes B=A-(A\circledast B)=A\cap(A\circledast B)^c$$

A sequence of eight elements $\{B^1,\ldots,B^8\}$, each a $45^\circ$ rotation of the one before, is applied **one after another**, each to the result of the previous. Repeat the whole cycle until nothing changes.

| Element | Rows (x = do not care) |
| --- | --- |
| $B^1$ | 000, x1x, 111 |
| $B^2$ | x00, 110, 11x |
| $B^3$ | 1x0, 110, 1x0 |
| $B^4$ | 11x, 110, x00 |
| $B^5$ | 111, x1x, 000 |
| $B^6$ | x11, 011, 00x |
| $B^7$ | 0x1, 011, 0x1 |
| $B^8$ | 00x, 011, x11 |

### Worked example

$A$ is a $3\times5$ block in a $5\times7$ image: rows 0000000, 0111110, 0111110, 0111110, 0000000.

- $B^1$ (flat top edge) removes $(1,2),(1,3),(1,4)$.
- $B^4$ removes $(3,5)$.
- $B^5$ (flat bottom edge) removes $(3,2),(3,3),(3,4)$.
- The other elements match nothing, and a second cycle changes nothing.

Result: 0000000, 0100010, 0111110, 0100000, 0000000. A one pixel wide, connected centre line with short end spurs.

## Thickening

$$A\odot B=A\cup(A\circledast B)$$

It is the morphological dual of thinning. In practice: **thin the background** $A^c$, complement the result, then remove any disconnected specks.

## Skeletonisation

The skeleton is the set of centres of maximal discs that fit in $A$.

$$S(A)=\bigcup_{k=0}^{K}S_k(A), \qquad S_k(A)=(A\ominus kB)-[(A\ominus kB)\circ B]$$

$A\ominus kB$ means eroding $k$ times; $K$ is the last step before the set becomes empty. Reconstruction:

$$A=\bigcup_{k=0}^{K}(S_k(A)\oplus kB)$$

### Worked example

$A$ is a $5\times7$ rectangle and $B$ a $3\times3$ square.

| $k$ | $A\ominus kB$ | its opening | $S_k$ |
| --- | --- | --- | --- |
| 0 | $5\times7$ block | same | empty |
| 1 | $3\times5$ block | same | empty |
| 2 | $1\times3$ line | empty | the 3 pixel line |

So $S(A)$ is the 3 pixel horizontal line through the middle, $K=2$. Dilating it twice by $B$ gives back the $5\times7$ rectangle.

## Thinning against skeleton

| | Thinning | Morphological skeleton |
| --- | --- | --- |
| Method | iterative hit or miss | erosions and openings |
| Connectivity | preserved | not guaranteed |
| Width | one pixel | may be thicker |
| Reconstruction | no | yes |

**Pruning** removes unwanted spurs by thinning with end point detectors a few times and then growing the remaining ends back. Uses: character recognition, fingerprint ridges, vessel and road centre lines.

## Common mistakes

- Applying all eight elements to the same input in parallel, which can break the shape.
- Forgetting to stop only when a full cycle makes no change.

## Exam notes

**Memorise:** thinning, thickening and $S_k$ formulas.

**Likely questions**

1. *Relation of thickening to thinning?* Dual: thin the complement.
2. *Why rotate the element?* To peel evenly from all sides.
3. *What is $K$?* The number of erosions before $A$ vanishes.
