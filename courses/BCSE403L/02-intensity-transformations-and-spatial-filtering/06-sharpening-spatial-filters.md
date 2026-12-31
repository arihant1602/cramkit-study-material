---
title: "Sharpening Spatial Filters"
summary: "Derivatives, the Laplacian, unsharp masking, high boost filtering and the gradient operators."
---

# Sharpening Spatial Filters

## Idea

Smoothing is averaging, like integration. Sharpening is the opposite: **differentiation**, which responds where intensity changes.

## First and second differences

$$f'(x) = f(x+1)-f(x), \qquad f''(x) = f(x+1)+f(x-1)-2f(x)$$

For the row $20, 20, 20, 60, 100, 100, 100$:

- first difference: $0, 0, 40, 40, 0, 0$ (nonzero all along the ramp: **thick** edges)
- second difference (at the inner points): $0, 40, 0, -40, 0$ (only at the ends of the ramp, with a sign change: **thin** edges)

## Laplacian

$$\nabla^2 f = f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)-4f(x,y)$$

$$L_4=\begin{bmatrix}0&1&0\\1&-4&1\\0&1&0\end{bmatrix} \qquad L_8=\begin{bmatrix}1&1&1\\1&-8&1\\1&1&1\end{bmatrix}$$

The coefficients sum to zero, so flat areas give zero. Sharpened image:

$$g = f + c\,\nabla^2 f, \qquad c = -1 \text{ for a negative centre kernel}, \ c=+1 \text{ for a positive centre one}$$

**Worked example 1.** A $5\times5$ image of 50 with a single 80 in the middle. $\nabla^2 f$ with $L_4$ is $-120$ at the centre and $+30$ at its four neighbours. So $g = f - \nabla^2 f$ has **200** at the centre and **20** at the four neighbours, with 50 elsewhere. The bump became far more prominent. With $L_8$ the centre response is $-240$.

## Unsharp masking and high boost

1. Blur: $\bar f$.
2. Mask: $g_{mask} = f - \bar f$.
3. Add back: $g = f + k\,g_{mask}$.

$k=1$ is **unsharp masking**, $k>1$ is **high boost filtering**, $k<1$ reduces the effect.

**Worked example 2.** Signal $20,20,20,60,100,100,100$, blurred with a 3 point mean (replicated ends).

| $f$ | 20 | 20 | 20 | 60 | 100 | 100 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\bar f$ | 20 | 20 | 33.3 | 60 | 86.7 | 100 | 100 |
| mask | 0 | 0 | $-13.3$ | 0 | 13.3 | 0 | 0 |
| $k=1$ | 20 | 20 | 6.7 | 60 | 113.3 | 100 | 100 |
| $k=4.5$ | 20 | 20 | $-40$ | 60 | 160 | 100 | 100 |

The undershoot and overshoot make the edge look crisper. Too large $k$ produces negative values that must be clipped, seen as dark halos.

> [!NOTE]
> Some books define high boost as $g = A f - \bar f = (A-1)f + g_{mask}$. State the definition you use. With $A = 1$ this form gives only the mask; in the $f + k\,g_{mask}$ form $k = 1$ is unsharp masking.

## Gradient (first order)

$$\nabla f = (g_x, g_y), \quad M = \sqrt{g_x^2+g_y^2} \approx \lvert g_x\rvert+\lvert g_y\rvert, \quad \alpha = \tan^{-1}(g_y/g_x)$$

| Operator | $g_x$ (change down the rows) | $g_y$ (change across columns) |
| --- | --- | --- |
| Roberts | $z_9 - z_5$ | $z_8 - z_6$ |
| Prewitt | rows $[-1,-1,-1]$, $[0,0,0]$, $[1,1,1]$ | transpose |
| Sobel | rows $[-1,-2,-1]$, $[0,0,0]$, $[1,2,1]$ | transpose |

Here $z_1..z_9$ number a $3\times3$ window row by row, $z_5$ at the centre.

**Worked example 3.** Window rows $[10,10,60]$, $[10,20,70]$, $[10,60,90]$.

- $g_x = (10+2\cdot60+90) - (10+2\cdot10+60) = 220-90 = 130$
- $g_y = (60+2\cdot70+90) - (10+2\cdot10+10) = 290-40 = 250$
- $M = 281.8$ (approximation 380), $\alpha = 62.5^\circ$
- Roberts for comparison: $g_x = z_9 - z_5 = 90-20 = 70$ and $g_y = z_8 - z_6 = 60-70 = -10$.

## Comparison

| | Laplacian | Gradient |
| --- | --- | --- |
| Order | second | first |
| Noise sensitivity | high | lower |
| Direction information | none | yes |
| Edges | thin, double response | thick |
| Best for | fine detail enhancement | edge strength |

## Single mask forms of high boost

Combining the image and the negated Laplacian into one kernel gives $g = A f - \nabla^2 f$:

$$\begin{bmatrix}0&-1&0\\-1&A+4&-1\\0&-1&0\end{bmatrix} \qquad \begin{bmatrix}-1&-1&-1\\-1&A+8&-1\\-1&-1&-1\end{bmatrix}$$

$A=1$ is ordinary Laplacian sharpening and $A>1$ is high boost, which also keeps the picture brighter.

**Example.** A centre of 60 with all neighbours 50. With the first kernel, $A=1$ gives $5(60)-200=100$ and $A=2$ gives $6(60)-200=160$. In a flat area of value $v$ the output is $Av$, so large $A$ values need clipping at 255.

## Common mistakes

- Adding instead of subtracting with a negative centre Laplacian.
- Clipping the Laplacian before adding it.
- Calling the gradient a linear filter. The magnitude is not linear.

## Exam notes

**Memorise:** both Laplacian kernels, Sobel kernels, $g=f+k(f-\bar f)$.

**Likely questions**

1. *Why do sharpening kernels sum to zero?* Constant areas must give no response.
2. *When is high boost used?* When the image is both blurred and dark or weak in detail.
3. *Why does Sobel weight the centre by 2?* It adds a little smoothing.
