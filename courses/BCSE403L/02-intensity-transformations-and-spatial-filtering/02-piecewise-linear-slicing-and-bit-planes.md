---
title: "Contrast Stretching, Intensity Slicing and Bit Plane Slicing"
summary: "Piecewise linear transformations for stretching contrast, highlighting a range and separating bits."
---

# Contrast Stretching, Intensity Slicing and Bit Plane Slicing

Piecewise linear functions can take any shape you want, at the cost of having to choose the breakpoints.

## Contrast stretching

Defined by two points $(r_1,s_1)$ and $(r_2,s_2)$, joined to $(0,0)$ and $(L-1,L-1)$ by straight lines.

| Choice | Result |
| --- | --- |
| $r_1=s_1,\ r_2=s_2$ | identity |
| $r_1=r_2$, $s_1=0$, $s_2=L-1$ | thresholding |
| $(r_{min},0)$, $(r_{max},L-1)$ | full **min-max stretch** |

$$\text{min-max: } s = (L-1)\frac{r - r_{min}}{r_{max}-r_{min}}$$

**Worked example 1.** Points $(70,30)$ and $(140,220)$. The three slopes are $30/70 = 0.43$, $190/70 = 2.71$ and $35/115 = 0.30$.

| $r$ | 50 | 70 | 100 | 140 | 200 |
| --- | --- | --- | --- | --- | --- |
| $s$ | 21 | 30 | 111 | 220 | 238 |

For $r=100$: $s = 30 + (100-70)(190/70) = 111.4$. The middle range gains contrast; the ends lose it.

## Intensity (grey level) slicing

Highlight a range $[A,B]$, for example bone or water.

- **Without background** (binary): $s = 255$ if $A \le r \le B$, else $0$.
- **With background** preserved: $s = 255$ if $A\le r\le B$, else $s = r$.

**Worked example 2.** Slice the range 95 to 150 of

$$f = \begin{bmatrix}34&120&200\\97&145&60\\180&101&15\end{bmatrix}$$

$$\text{binary: }\begin{bmatrix}0&255&0\\255&255&0\\0&255&0\end{bmatrix} \qquad \text{background kept: }\begin{bmatrix}34&255&200\\255&255&60\\180&255&15\end{bmatrix}$$

> [!NOTE]
> Papers word the two variants differently ("with background", "background subtraction"). Write one line saying which matrix keeps the other pixels and which sets them to zero.

## Bit plane slicing

An 8 bit pixel is $r = \sum_{k=0}^{7} b_k 2^k$. **Bit plane $k$** is the binary image of bit $b_k$. Extract it with $b_k = \lfloor r/2^k \rfloor \bmod 2$.

**Worked example 3.** Use the same $f$. In binary:

| | col 0 | col 1 | col 2 |
| --- | --- | --- | --- |
| row 0 | 34 = 00100010 | 120 = 01111000 | 200 = 11001000 |
| row 1 | 97 = 01100001 | 145 = 10010001 | 60 = 00111100 |
| row 2 | 180 = 10110100 | 101 = 01100101 | 15 = 00001111 |

The eight planes, each written row by row:

| Plane | row 0 | row 1 | row 2 |
| --- | --- | --- | --- |
| 7 (MSB) | 0 0 1 | 0 1 0 | 1 0 0 |
| 6 | 0 1 1 | 1 0 0 | 0 1 0 |
| 5 | 1 1 0 | 1 0 1 | 1 1 0 |
| 4 | 0 1 0 | 0 1 1 | 1 0 0 |
| 3 | 0 1 1 | 0 0 1 | 0 0 1 |
| 2 | 0 0 0 | 0 0 1 | 1 1 1 |
| 1 | 1 0 0 | 0 0 0 | 0 0 1 |
| 0 (LSB) | 0 0 0 | 1 1 0 | 0 1 1 |

**Rebuild from planes 7 and 6 only** ($128 b_7 + 64 b_6$):

$$\begin{bmatrix}0&64&192\\64&128&0\\128&64&0\end{bmatrix}$$

This has only 4 levels but keeps the main layout.

## What the planes mean

- High order planes (7, 6, 5) hold most of the **structure**. Plane 7 equals thresholding at 128.
- Low order planes hold fine variation and **noise**, and often look random.
- Uses: compression (drop low planes), hiding a watermark in the LSB, analysing how many bits are useful.

## Choosing stretching points from the image

For min-max stretching, a single very dark or very bright pixel fixes $r_{min}$ or $r_{max}$ and spoils the result. A common remedy is to use percentiles, for example the 1st and 99th, and clip everything outside them.

**Example.** Most pixels lie in 60 to 180 but one dead pixel is 0 and one hot pixel is 255. Plain min-max changes nothing, since the range is already 0 to 255. Stretching from 60 to 180 maps 90 to $255\times30/120=63.75$ and 150 to $255\times90/120=191.25$, doubling the contrast in the useful range.

## Common mistakes

- Numbering planes 1 to 8 in one place and 0 to 7 in another.
- Using weights of 1 for a rebuilt image. Each plane keeps its weight $2^k$.
- Dropping the outer pieces of a stretching function.

## Exam notes

**Memorise:** min-max formula, two slicing variants, bit extraction.

**Likely questions**

1. *Which plane dominates structure and which noise?* MSB structure, LSB noise.
2. *How is thresholding a special case of stretching?* $r_1=r_2$ with $s_1=0$, $s_2=L-1$.
3. *Bit plane 7 of 130 and of 127?* 1 and 0.
