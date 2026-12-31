---
title: "Point, Line and Edge Detection"
summary: "Segmentation by discontinuity: point and line masks, gradient and Laplacian of Gaussian edges, Canny and edge linking."
---

# Point, Line and Edge Detection

## Segmentation in one line

Split the image $R$ into regions $R_i$ that together cover $R$, do not overlap, are each connected, satisfy a predicate $Q(R_i)=\text{TRUE}$, while $Q(R_i\cup R_j)=\text{FALSE}$ for neighbours. Two approaches: **discontinuity** (edges) and **similarity** (thresholding, regions).

## Point detection

Use the Laplacian and threshold the absolute response $\lvert R\rvert > T$:

$$w=\begin{bmatrix}1&1&1\\1&-8&1\\1&1&1\end{bmatrix}$$

**Example.** A $3\times3$ window of 10s with 100 in the centre: $R = 8(10) - 8(100) = -720$, so $\lvert R\rvert=720$. A flat window gives 0.

## Line detection

| Direction | Mask rows |
| --- | --- |
| Horizontal | $[-1,-1,-1]$, $[2,2,2]$, $[-1,-1,-1]$ |
| Vertical | $[-1,2,-1]$ on every row |
| $+45^\circ$ | $[2,-1,-1]$, $[-1,2,-1]$, $[-1,-1,2]$ |
| $-45^\circ$ | $[-1,-1,2]$, $[-1,2,-1]$, $[2,-1,-1]$ |

Sign convention: here $+45^\circ$ follows image coordinates with $x$ downward, so it runs from top left to bottom right. State the direction your mask responds to.

**Example.** Window rows $[1,1,1],[5,5,5],[1,1,1]$. Horizontal response $=30-6=24$; vertical and both diagonals give 0.

## Edge models

| Model | Profile | First derivative | Second derivative |
| --- | --- | --- | --- |
| Step | sudden jump | one spike | plus then minus |
| Ramp | gradual | flat plateau | spike at each end |
| Roof | peak (thin line) | sign change | strong negative in the middle |

The **zero crossing** of the second derivative marks the edge centre.

## Gradient edge detection

Compute $g_x,g_y$ with Sobel or Prewitt, then $M=\sqrt{g_x^2+g_y^2}$ and direction $\alpha=\tan^{-1}(g_y/g_x)$. The edge runs **perpendicular** to the gradient. Threshold $M$. Noise breaks derivatives, so **smooth first**.

## Laplacian of Gaussian (Marr and Hildreth)

$$\nabla^2G(x,y)=\frac{x^2+y^2-2\sigma^2}{\sigma^4}e^{-(x^2+y^2)/2\sigma^2}$$

1. Gaussian smoothing, 2. Laplacian, 3. find **zero crossings**. A common $5\times5$ approximation (negated, "Mexican hat" shape) has rows $[0,0,-1,0,0]$, $[0,-1,-2,-1,0]$, $[-1,-2,16,-2,-1]$, $[0,-1,-2,-1,0]$, $[0,0,-1,0,0]$.

## Canny detector

Goals: low error rate, well localised, single response.

```mermaid
flowchart LR
    A["Gaussian smoothing"] --> B["Gradient magnitude and angle"]
    B --> C["Non-maximum suppression"]
    C --> D["Double threshold TH and TL"]
    D --> E["Hysteresis: keep weak pixels joined to strong ones"]
```

**Non-maximum suppression example.** Along the gradient direction the magnitudes are 40, **70**, 55: keep 70, set the others to 0.

**Hysteresis example.** $T_H=60$, $T_L=30$. A chain 80, 45, 35, 20, 40: keep 80, 45, 35 (connected to a strong pixel). 20 breaks the chain, so 40 is discarded unless it touches another strong pixel.

## Edge linking

Join edge pixels with similar gradient magnitude and direction (local), or use the **Hough transform** (global): each point $(x,y)$ votes for all lines $x\cos\theta+y\sin\theta=\rho$ through it; peaks in the $(\rho,\theta)$ accumulator are lines.

## Removing false boundaries

Smooth with median or Gaussian, use two thresholds, discard short edges, and use morphology (closing to bridge gaps).

## Worked example: Sobel on a vertical step

Window rows $[10,10,90]$, $[10,10,90]$, $[10,10,90]$.

- $g_x$ (bottom row minus top row, weighted) $=0$
- $g_y=(90+180+90)-(10+20+10)=320$
- $M=320$, angle $90^\circ$: the gradient points across the columns, so the edge itself is **vertical**.

With threshold $T=100$ this pixel is marked as an edge.

## Common mistakes

- Saying the gradient direction is along the edge.
- Differentiating a noisy image without smoothing.

## Exam notes

**Memorise:** line masks, LoG formula, Canny steps.

**Likely questions**

1. *First against second derivative for edges?* Thick response against thin double response with zero crossing.
2. *Why two thresholds?* Keep faint parts of real edges without accepting isolated noise.
3. *Best detector of the usual ones?* Canny, at higher cost.
