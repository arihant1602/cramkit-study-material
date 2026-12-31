---
title: "Local Binary Patterns (LBP)"
summary: "The 3x3 LBP code, histograms, uniform and rotation invariant variants."
---

# Local Binary Patterns (LBP)

## Idea

Compare each neighbour with the centre, write 1 or 0, and read the bits as a number. The histogram of these numbers over a region describes its texture.

$$LBP=\sum_{p=0}^{P-1}s(g_p-g_c)\,2^p, \qquad s(x)=\begin{cases}1&x\ge0\\0&x<0\end{cases}$$

> [!IMPORTANT]
> The bit order is a convention. Here: start at the **top left**, go **clockwise**, first bit is the **most significant**. State your order in the answer.

## Worked example 1

$$\begin{bmatrix}70&80&30\\90&\mathbf{60}&20\\65&40&10\end{bmatrix}$$

| Neighbour | 70 | 80 | 30 | 20 | 10 | 40 | 65 | 90 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\ge60$? | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 |

Code $11000011_2=195$.

## Worked example 2: histogram of a 4x4 image

$$f=\begin{bmatrix}5&9&1&3\\4&6&7&2\\8&3&5&9\\2&7&4&1\end{bmatrix}$$

Only the four interior pixels have full neighbourhoods.

| Centre | value | bits | code |
| --- | --- | --- | --- |
| (1,1) | 6 | 01010010 | 82 |
| (1,2) | 7 | 10001000 | 136 |
| (2,1) | 3 | 11111101 | 253 |
| (2,2) | 5 | 11010010 | 210 |

The LBP histogram has 256 bins with a count of 1 at 82, 136, 210 and 253, and 0 elsewhere.

## Uniform patterns

$U$ = number of $0\leftrightarrow1$ changes around the circle. A pattern is **uniform** if $U\le2$. For 8 neighbours there are 58 uniform patterns; all others share one bin, giving 59 bins.

In example 1, $U=2$ (uniform). Code 82 has $U=6$ (not uniform).

| Pattern | Meaning |
| --- | --- |
| 11111111 | flat area or dark spot |
| 00000000 | bright spot |
| long run of 1s | edge |
| short run | corner or line end |

## Rotation invariance

Rotate the bit string circularly and take the smallest value. $11000011 \to 00001111 = 15$. Simplest form **riu2**: for uniform patterns, use the count of 1s (0 to 8), else 9.

## Larger scales

$LBP_{P,R}$: $P$ points on a circle of radius $R$, with bilinear interpolation between pixels.

## Why it works

- Invariant to any **monotonic** grey scale change (brighter lighting keeps the comparisons).
- Very cheap.
- Weakness: sensitive to noise in flat areas, and it discards contrast magnitude.

For classification, split the image into cells, build one histogram per cell, concatenate, and compare with the chi square distance $\sum\frac{(h_1-h_2)^2}{h_1+h_2}$.

| | GLCM | LBP |
| --- | --- | --- |
| Measures | pairs of levels | local sign pattern |
| Lighting | sensitive | robust |
| Output | matrix, then statistics | histogram |

## Comparing textures with LBP histograms

A smooth soil patch gives mostly flat or random codes from small noise, while vegetation gives many edge and corner patterns. Compare two regions bin by bin. For histograms $h_1=(6,2,2)$ and $h_2=(2,2,6)$ over three bins:

$$\chi^2=\frac{(6-2)^2}{8}+0+\frac{(2-6)^2}{8}=4$$

Zero means identical; larger values mean more different. Note that the intensity histogram would change with sunlight, but the LBP histogram largely would not.

## Common mistakes

- Using $>$ instead of $\ge$.
- Changing bit order between pixels.

## Exam notes

**Memorise:** formula, uniform definition, 59 bins.

**Likely questions**

1. *How is LBP illumination invariant?* Only signs of differences are used.
2. *Maximum 8 bit code?* 255.
3. *Is 00111000 uniform?* Yes, two transitions.
