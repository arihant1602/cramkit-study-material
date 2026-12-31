---
title: "Colour Image Smoothing and Sharpening"
summary: "Per channel and intensity only processing of colour images and how the two differ."
---

# Colour Image Smoothing and Sharpening

## Vector view

Each pixel is a vector $\mathbf c(x,y)=[R,G,B]^T$. Two ways to filter:

1. **Per component**: filter each plane separately and recombine.
2. **Intensity only**: convert to HSI, filter $I$, keep $H$ and $S$, convert back.

For linear averaging, processing RGB per component is the same as averaging the vectors.

## Smoothing

$$\bar{\mathbf c}(x,y)=\frac1K\sum_{(s,t)\in S_{xy}}\mathbf c(s,t)=\begin{bmatrix}\frac1K\sum R\\\frac1K\sum G\\\frac1K\sum B\end{bmatrix}$$

**Worked example 1.** Three pixels in a row: pure red $(255,0,0)$, green $(0,255,0)$, blue $(0,0,255)$. The mean at the middle is $(85,85,85)$, a **grey**. Averaging RGB creates colours that were not there.

In HSI, all three pixels have $I=85$, so smoothing only $I$ leaves the image **unchanged**: hues and saturations stay. This is why the two methods give visibly different results, especially at colour edges.

> [!WARNING]
> Never average hue angles directly. The mean of $350^\circ$ and $10^\circ$ computed naively is $180^\circ$ (cyan) although both are red.

## Sharpening

The Laplacian of a vector is the Laplacian of each component:

$$\nabla^2\mathbf c=\begin{bmatrix}\nabla^2R\\\nabla^2G\\\nabla^2B\end{bmatrix}, \qquad \mathbf g=\mathbf c-\nabla^2\mathbf c$$

(with the negative centre kernel).

**Worked example 2.** A pixel $(120,80,60)$ whose four neighbours are all $(100,80,70)$.

| Channel | $\nabla^2 = \sum N - 4c$ | $c-\nabla^2$ |
| --- | --- | --- |
| R | $400-480=-80$ | 200 |
| G | $320-320=0$ | 80 |
| B | $280-240=40$ | 20 |

New pixel $(200,80,20)$: the difference from its surroundings is exaggerated in each channel, so the hue shifts too. Sharpening only $I$ (here from $86.7$, neighbours $83.3$, Laplacian $-13.3$, to $100$) brightens the pixel without changing hue.

## Comparison

| | Per RGB channel | Intensity only |
| --- | --- | --- |
| Cost | three planes | conversion plus one plane |
| Colour shifts | possible at edges | none in $H,S$ |
| Colour noise | reduced | not reduced |
| Use | noise in all channels | keep colours faithful |

## Other colour processing notes

- **Median filtering** per channel can produce a colour triple not present in the window. A **vector median** picks the pixel with the smallest total distance to the others.
- Noise in one RGB channel spreads into $H$, $S$ and $I$ after conversion.
- **Colour edges** can be missed by looking only at intensity: two different hues with equal $I$ have no intensity edge.
- Histogram equalisation should be applied to $I$ only; equalising R, G and B separately shifts colours.

## Segmentation in colour space

Colour segmentation often works better in HSI: keep pixels whose hue falls in a band and whose saturation exceeds a minimum, so that greys are excluded. In RGB, keep pixels within a distance $D_0$ of a sample colour $\mathbf a$: $\lVert\mathbf z-\mathbf a\rVert\le D_0$. For $\mathbf a=(200,40,40)$ and $\mathbf z=(180,60,50)$ the distance is $\sqrt{400+400+100}=30$, so with $D_0=50$ the pixel is selected.

## Common mistakes

- Equalising or sharpening H.
- Forgetting to clip after sharpening.

## Exam notes

**Memorise:** component wise mean and Laplacian; effect of intensity only processing.

**Likely questions**

1. *Why process only I?* To avoid false colours.
2. *When must all channels be processed?* When colour noise itself must be removed.
3. *Can two adjacent colours show no grey edge?* Yes, if their intensities are equal.
