---
title: "Sharpening in the Frequency Domain"
summary: "High pass filters, choosing order and cut off, the Laplacian, high frequency emphasis and homomorphic filtering."
---

# Sharpening in the Frequency Domain

## Idea

Edges live in high frequencies. A high pass filter is the complement of a low pass one:

$$H_{HP}(u,v)=1-H_{LP}(u,v)$$

| Filter | Transfer function |
| --- | --- |
| Ideal | $0$ if $D\le D_0$, else $1$ |
| Butterworth | $H=\dfrac{1}{1+(D_0/D)^{2n}}$ |
| Gaussian | $H=1-e^{-D^2/2D_0^2}$ |

## Worked example 1: Gaussian high pass, 5x5, $D_0=1.5$

$H(u,v)=1-e^{-D^2/4.5}$ with $D$ measured from the centre $(2,2)$:

$$\begin{bmatrix}0.831&0.671&0.589&0.671&0.831\\0.671&0.359&0.199&0.359&0.671\\0.589&0.199&0&0.199&0.589\\0.671&0.359&0.199&0.359&0.671\\0.831&0.671&0.589&0.671&0.831\end{bmatrix}$$

For example $D=1$: $1-e^{-1/4.5}=0.199$.

**Butterworth, $D_0=1.5$, $n=2$** (define $H=0$ at $D=0$): the same positions give corner 0.927, edge middle of the outer ring 0.760, inner side 0.165, inner diagonal 0.441.

## Choosing filter and order

**Which filter for edges with a small $D_0$?** Gaussian or a low order Butterworth. An ideal high pass with small $D_0$ rings badly, thickening and doubling edges.

**Which Butterworth order?** Differentiate at the cut off. Let $H=[1+(D_0/D)^{2n}]^{-1}$. Then

$$\frac{dH}{dD}=\frac{2n\,D_0^{2n}D^{-2n-1}}{[1+(D_0/D)^{2n}]^2} \quad\Rightarrow\quad \left.\frac{dH}{dD}\right\rvert_{D_0}=\frac{n}{2D_0}$$

The slope grows with $n$ and also with $1/D_0$. So with a small $D_0$ the transition is already steep, and a high $n$ makes it nearly ideal, giving ringing. **Choose a low order** ($n=1$ or 2). A higher order is justified only if a sharper separation of frequencies matters more than ripples.

## Laplacian in the frequency domain

$$H(u,v)=-4\pi^2D^2(u,v), \qquad g=f-\mathcal F^{-1}[H F] = \mathcal F^{-1}\{[1+4\pi^2D^2]F\}$$

Scale $f$ to $[0,1]$ first and normalise the Laplacian to $[-1,1]$, or the numbers swamp the image.

## Unsharp masking, high boost and high frequency emphasis

With $g_{mask}=f-f_{LP}$ and $g=f+k\,g_{mask}$:

$$g=\mathcal F^{-1}\{[1+k\,H_{HP}]F\}$$

The general **high frequency emphasis** filter is

$$g=\mathcal F^{-1}\{[k_1+k_2H_{HP}]F\}, \qquad k_1\ge0,\ k_2>0$$

$k_1$ keeps low frequencies (so the image is not black), $k_2$ sets how strongly high frequencies are boosted.

**Worked example 2.** With the Gaussian matrix above, $k_1=0.5$, $k_2=1.5$:

$$\begin{bmatrix}1.747&1.506&1.383&1.506&1.747\\1.506&1.038&0.799&1.038&1.506\\1.383&0.799&0.5&0.799&1.383\\1.506&1.038&0.799&1.038&1.506\\1.747&1.506&1.383&1.506&1.747\end{bmatrix}$$

To apply it, multiply elementwise with the centred spectrum. If the DC entry is $F=40$, the output DC is $0.5\times40=20$. If a corner entry is $2-4j$, the output is $1.747(2-4j)=3.49-6.99j$.

## Homomorphic filtering

For $f=ir$, take logs: $\ln f=\ln i+\ln r$. Illumination is slow (low frequency), reflectance fast (high). Filter the log image with $\gamma_L<1$ at low and $\gamma_H>1$ at high frequencies, then exponentiate. This evens out lighting and boosts contrast together.

## Second worked example: Gaussian high pass with $D_0=2$

$H=1-e^{-D^2/8}$:

| $D$ | 0 | 1 | $\sqrt2$ | 2 | $\sqrt5$ | $\sqrt8$ |
| --- | --- | --- | --- | --- | --- | --- |
| $H$ | 0 | 0.118 | 0.221 | 0.393 | 0.465 | 0.632 |

Fill the $5\times5$ matrix by symmetry: the centre is 0, the corners 0.632, the middle of each side 0.393. A larger $D_0$ removes more: at $D=2$ this filter passes 0.393, against 0.589 for $D_0=1.5$.

## Writing a design answer

State the formula, list the distances, tabulate $H$ for each distinct distance, fill the matrix by symmetry, then say how to apply it: centre the spectrum, multiply element by element, undo the centring after the inverse DFT, and take the real part. Note that multiplication is elementwise, not matrix multiplication. Because $H$ is real and symmetric about the centre, it changes magnitudes only and leaves phase alone (a zero phase filter).

## Common mistakes

- Using $D/D_0$ instead of $D_0/D$ in high pass Butterworth.
- Forgetting that plain high pass removes the DC term, leaving a dark image.

## Exam notes

**Memorise:** three high pass forms, $k_1+k_2H_{HP}$, slope $n/2D_0$.

**Likely questions**

1. *Why does the output of a high pass filter look dark?* The average value is removed.
2. *Purpose of $k_1$?* Retain the low frequency background.
3. *What does homomorphic filtering correct?* Uneven illumination.
