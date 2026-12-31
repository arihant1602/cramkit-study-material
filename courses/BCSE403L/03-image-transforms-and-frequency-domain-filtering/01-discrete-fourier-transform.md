---
title: "Discrete Fourier Transform"
summary: "1D and 2D DFT, spectrum and phase, key properties and a 4x4 computation by separability."
---

# Discrete Fourier Transform

## Idea

Any image can be written as a sum of sinusoidal patterns of different frequencies and directions. The DFT finds how much of each pattern is present. **Low frequencies** are slow changes (background, smooth regions); **high frequencies** are rapid changes (edges, fine texture, noise).

## Definitions

**1D**, for $M$ samples:

$$F(u)=\sum_{x=0}^{M-1} f(x)\,e^{-j2\pi ux/M}, \qquad f(x)=\frac1M\sum_{u=0}^{M-1}F(u)\,e^{j2\pi ux/M}$$

**2D**, for an $M\times N$ image:

$$F(u,v)=\sum_{x=0}^{M-1}\sum_{y=0}^{N-1} f(x,y)\,e^{-j2\pi(ux/M+vy/N)}$$

$$f(x,y)=\frac1{MN}\sum_{u}\sum_{v}F(u,v)\,e^{j2\pi(ux/M+vy/N)}$$

With $F = R + jI$:

| Quantity | Formula |
| --- | --- |
| Spectrum (magnitude) | $\lvert F\rvert=\sqrt{R^2+I^2}$ |
| Phase | $\phi=\operatorname{atan2}(I,R)$ |
| Power spectrum | $P = R^2+I^2$ |
| DC term | $F(0,0)=\sum\sum f$, so mean $=F(0,0)/MN$ |

## Worked example 1: 1D

$f = \{1,2,4,4\}$, $M=4$. The factor $e^{-j2\pi ux/4} = (-j)^{ux}$.

- $F(0)=1+2+4+4=11$
- $F(1)=1-2j-4+4j=-3+2j$
- $F(2)=1-2+4-4=-1$
- $F(3)=1+2j-4-4j=-3-2j$

| $u$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $\lvert F\rvert$ | 11 | 3.61 | 1 | 3.61 |
| phase | $0^\circ$ | $146.3^\circ$ | $180^\circ$ | $-146.3^\circ$ |

## Matrix form and separability

For $N=4$:

$$W=\begin{bmatrix}1&1&1&1\\1&-j&-1&j\\1&-1&1&-1\\1&j&-1&-j\end{bmatrix}, \qquad F = W f W$$

The 2D DFT is **separable**: transform each row, then each column.

## Worked example 2: 4x4 image

$$f=\begin{bmatrix}1&2&1&0\\2&3&2&1\\1&2&1&0\\0&1&0&1\end{bmatrix}$$

**Rows first** ($fW$):

$$\begin{bmatrix}4&-2j&0&2j\\8&-2j&0&2j\\4&-2j&0&2j\\2&0&-2&0\end{bmatrix}$$

**Then columns** (multiply by $W$ on the left):

$$F=\begin{bmatrix}18&-6j&-2&6j\\-6j&-2&-2j&2\\-2&-2j&2&2j\\6j&2&2j&-2\end{bmatrix}$$

Check: $F(0,0)=18$ equals the sum of all pixels.

## Properties worth knowing

| Property | Statement |
| --- | --- |
| Periodicity | $F(u,v)=F(u+M,v)=F(u,v+N)$ |
| Conjugate symmetry (real $f$) | $F(u,v)=F^*(-u,-v)$, so $\lvert F\rvert$ is even |
| Translation | a shift in $f$ changes only the phase |
| Centring | multiplying $f$ by $(-1)^{x+y}$ moves $F(0,0)$ to $(M/2,N/2)$ |
| Rotation | rotating $f$ rotates $F$ by the same angle |
| Convolution | $f \star h \leftrightarrow F H$ (circular convolution) |
| Correlation | $f \circledast h \leftrightarrow F^* H$ |

**Phase carries the structure.** Rebuilding from phase alone shows the outlines; from magnitude alone the picture is unrecognisable.

## Cost

Direct 2D DFT costs order $(MN)^2$. The **FFT** costs order $MN\log_2 MN$. For $1024\times1024$ that is about $10^{12}$ against $2\times10^7$.

## Reading the result

For the $4\times4$ example, $\lvert F\rvert$ has 18 at the origin, 6 at $(0,1),(1,0),(0,3),(3,0)$ and smaller values elsewhere: most of the energy is at low frequency. To centre it for display, swap diagonally opposite quadrants, which moves the 18 to position $(2,2)$. The power spectrum at the origin is $18^2=324$ and at $(0,1)$ it is 36.

## Frequencies in physical terms

With sample spacing $\Delta x$ and $M$ samples, adjacent DFT indices are $\Delta u = 1/(M\Delta x)$ cycles per unit length apart. Index $M/2$ is the highest frequency representable, one cycle every two samples. For example, 256 samples spaced 0.5 mm apart give $\Delta u = 1/128$ cycles per mm, and the maximum is 1 cycle per mm.

## Common mistakes

- Dropping the $1/MN$ in the inverse.
- Using $+j$ in the forward transform.
- Reading the corner of an uncentred spectrum as high frequency. Corners are **low** frequency before centring.

## Exam notes

**Memorise:** both formulas, $W$ for $N=4$, separability, convolution theorem.

**Likely questions**

1. *What is $F(0,0)$?* The sum of intensities, $MN$ times the mean.
2. *Why show $\log(1+\lvert F\rvert)$?* The DC term is so large it would hide everything else.
3. *Where do edges show in the spectrum?* As energy perpendicular to the edge direction.
