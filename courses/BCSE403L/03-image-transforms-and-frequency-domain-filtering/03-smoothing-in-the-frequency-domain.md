---
title: "Frequency Domain Filtering and Smoothing Filters"
summary: "The filtering procedure and ideal, Butterworth and Gaussian low pass filters with worked matrices."
---

# Frequency Domain Filtering and Smoothing Filters

## Basic procedure

$$g(x,y)=\Re\{\mathcal F^{-1}[H(u,v)F(u,v)]\}$$

```mermaid
flowchart TB
    A["Pad f (M x N) to P = 2M, Q = 2N"] --> B["Multiply by (-1) to the power x+y to centre"]
    B --> C["DFT"]
    C --> D["Multiply by H(u,v), elementwise"]
    D --> E["Inverse DFT, take real part"]
    E --> F["Multiply by (-1) to the power x+y again"]
    F --> G["Crop to M x N"]
```

Padding prevents **wraparound error**: the DFT implements circular convolution.

## Distance from the centre

$$D(u,v)=\sqrt{(u-P/2)^2+(v-Q/2)^2}$$

$D_0$ is the **cut off frequency**.

## Three low pass filters

| Filter | Transfer function | Behaviour |
| --- | --- | --- |
| Ideal (ILPF) | $H=1$ if $D\le D_0$, else 0 | sharp cut, strong ringing |
| Butterworth (BLPF), order $n$ | $H=\dfrac{1}{1+(D/D_0)^{2n}}$ | smooth; little ringing for small $n$ |
| Gaussian (GLPF) | $H=e^{-D^2/2D_0^2}$ | smooth; no ringing |

At $D=D_0$: BLPF gives 0.5, GLPF gives 0.607.

**Why ringing?** The inverse transform of a sharp disc is a sinc like function with side lobes. Convolving with it copies faint ripples around every edge. The inverse of a Gaussian is a Gaussian, which has no side lobes.

## Worked example: 5x5 filters

The centre is at $(2,2)$. Distances:

$$D=\begin{bmatrix}2.828&2.236&2&2.236&2.828\\2.236&1.414&1&1.414&2.236\\2&1&0&1&2\\2.236&1.414&1&1.414&2.236\\2.828&2.236&2&2.236&2.828\end{bmatrix}$$

**ILPF, $D_0=1.5$:** ones in the central $3\times3$ block, zeros on the outer ring.

**BLPF, $D_0=1.5$, $n=2$:**

$$\begin{bmatrix}0.073&0.168&0.240&0.168&0.073\\0.168&0.559&0.835&0.559&0.168\\0.240&0.835&1&0.835&0.240\\0.168&0.559&0.835&0.559&0.168\\0.073&0.168&0.240&0.168&0.073\end{bmatrix}$$

**GLPF, $D_0=1.5$:**

$$\begin{bmatrix}0.169&0.329&0.411&0.329&0.169\\0.329&0.641&0.801&0.641&0.329\\0.411&0.801&1&0.801&0.411\\0.329&0.641&0.801&0.641&0.329\\0.169&0.329&0.411&0.329&0.169\end{bmatrix}$$

## Worked example: filtering a short signal

$f=\{1,2,4,4\}$ has $F=\{11,\,-3+2j,\,-1,\,-3-2j\}$. Remove the highest frequency, $F(2)$. Its contribution to the signal was $\frac{-1}{4}(-1)^x = \{-0.25, 0.25, -0.25, 0.25\}$, so

$$g = f - \text{that} = \{1.25,\ 1.75,\ 4.25,\ 3.75\}$$

The total (DC) is unchanged and the step is preserved while sample to sample changes are reduced.

## Effect of $D_0$

A small $D_0$ keeps only very low frequencies: heavy blur. A large $D_0$ removes little. Uses: joining broken characters before recognition, softening skin blemishes, removing sensor scan lines.

## Second worked example: Butterworth order 1 with $D_0=2$

For $n=1$, $H=1/(1+(D/2)^2)$ over the same $5\times5$ distances:

$$\begin{bmatrix}0.333&0.444&0.5&0.444&0.333\\0.444&0.667&0.8&0.667&0.444\\0.5&0.8&1&0.8&0.5\\0.444&0.667&0.8&0.667&0.444\\0.333&0.444&0.5&0.444&0.333\end{bmatrix}$$

Check: at $D=1$, $1/(1+0.25)=0.8$; at $D=2=D_0$, exactly 0.5; at the corner $D^2=8$, $1/3$. Exam shortcut: compute only the six distinct distances $0, 1, \sqrt2, 2, \sqrt5, \sqrt8$ and fill the matrix by symmetry.

## Spatial and frequency filtering are linked

By the convolution theorem, multiplying by $H(u,v)$ equals circular convolution with $h(x,y)$, the inverse transform of $H$. A narrow $H$ (small $D_0$) corresponds to a wide $h$ (heavy blur). Small kernels are cheaper to apply in space; large ones are cheaper through the FFT. The frequency view is also the natural way to design filters: choose which frequencies to keep, then invert if a spatial kernel is wanted.

To quantify what a low pass filter keeps, use the fraction of the total power $\sum\lvert F\rvert^2$ lying inside radius $D_0$. Because energy is concentrated near the centre, a small radius already holds most of the power, while the discarded remainder contains the edges, which is why blur is visible even when the retained power is high.

## Common mistakes

- Using the distance from the corner when the spectrum is centred.
- Writing $2n$ as $n$ in Butterworth.
- Skipping padding.

## Exam notes

**Memorise:** the three $H$ formulas and the procedure.

**Likely questions**

1. *Compare the three.* Ideal rings, Gaussian never rings, Butterworth is in between, set by $n$.
2. *Why pad?* To avoid wraparound.
3. *$H$ of a BLPF at $D=2D_0$, $n=1$?* $1/(1+4)=0.2$.
