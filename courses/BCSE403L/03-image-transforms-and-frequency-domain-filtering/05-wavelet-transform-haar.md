---
title: "Wavelet Transformation: the Haar Transform"
summary: "Haar averaging and differencing, level 1 subbands, reconstruction, denoising and the Haar matrix."
---

# Wavelet Transformation: the Haar Transform

## Why wavelets

The Fourier transform says which frequencies exist but not **where**. A wavelet transform uses short, localised waves, so it gives **both frequency and position**, at several resolutions.

## The Haar step

For each pair $(a,b)$:

$$\text{average } s=\frac{a+b}{2}, \qquad \text{detail } d=\frac{a-b}{2}, \qquad a=s+d,\ \ b=s-d$$

> [!NOTE]
> The orthonormal form uses $(a\pm b)/\sqrt2$. Over two dimensions that gives $(a\pm b\pm c\pm d)/2$, twice the averaging version used here. State which you use.

## 2D level 1 decomposition

1. Apply the step to every **row**: averages on the left, details on the right.
2. Apply it to every **column** of that result: averages on top, details at the bottom.

| Block | Meaning | Shows |
| --- | --- | --- |
| top left **LL** | low pass both ways | a half size copy |
| top right | high pass along rows, low along columns | **vertical** edges |
| bottom left | low along rows, high along columns | **horizontal** edges |
| bottom right **HH** | high pass both ways | diagonal detail and much of the noise |

> [!NOTE]
> Books disagree on whether the top right block is called LH or HL. In the answer, say which direction was high pass filtered.

## Worked example

$$X=\begin{bmatrix}20&16&8&4\\18&18&6&6\\30&34&40&44\\32&32&42&42\end{bmatrix}$$

**Rows.** For row 0: pairs $(20,16),(8,4)$ give averages 18, 6 and details 2, 2.

$$\begin{bmatrix}18&6&2&2\\18&6&0&0\\32&42&-2&-2\\32&42&0&0\end{bmatrix}$$

**Columns.** Column 0: pairs $(18,18),(32,32)$ give averages 18, 32 and details 0, 0. Column 2: pairs $(2,0),(-2,0)$ give averages $1,-1$ and details $1,-1$.

$$T=\begin{bmatrix}18&6&1&1\\32&42&-1&-1\\0&0&1&1\\0&0&-1&-1\end{bmatrix}$$

$$LL=\begin{bmatrix}18&6\\32&42\end{bmatrix},\ \text{top right}=\begin{bmatrix}1&1\\-1&-1\end{bmatrix},\ \text{bottom left}=\begin{bmatrix}0&0\\0&0\end{bmatrix},\ HH=\begin{bmatrix}1&1\\-1&-1\end{bmatrix}$$

**Level 2** would repeat the steps on LL only.

## What happens if HH is set to zero

Invert: columns first ($a=s+d$, $b=s-d$), then rows.

$$\hat X=\begin{bmatrix}19&17&7&5\\19&17&7&5\\31&33&41&43\\31&33&41&43\end{bmatrix}$$

**Why.** Within each $2\times2$ block, HH equals $(a-b-c+d)/4$, the diagonal variation. Removing it keeps the block mean and the row and column differences. Here rows 0 and 1 become identical. The picture looks almost the same, slightly smoother, with diagonal detail lost.

If **all** detail coefficients are zero, each block becomes its mean: a blocky half resolution image.

## Haar denoising

1. Decompose.
2. Keep LL; **threshold** the details (hard: zero if $\lvert d\rvert\le\tau$; soft: also shrink the rest by $\tau$).
3. Reconstruct.

Noise spreads into many small detail coefficients, while real edges give a few large ones. So edges survive, unlike with a frequency domain low pass filter, which cuts all high frequencies everywhere.

| | Fourier low pass | Haar thresholding |
| --- | --- | --- |
| Acts on | frequency, globally | frequency and position |
| Edges | blurred | large ones kept |
| Artefacts | ringing (ideal) | blockiness |

## Haar matrix

For $N=4$:

$$H_4=\frac12\begin{bmatrix}1&1&1&1\\1&1&-1&-1\\\sqrt2&-\sqrt2&0&0\\0&0&\sqrt2&-\sqrt2\end{bmatrix}, \qquad T=H F H^T$$

It is orthogonal, so $F=H^TTH$.

## Multiresolution and compression

After one level, three quarters of the coefficients are details, and in natural images most of them are near zero. Repeating on LL builds a pyramid: level 2 splits the $\frac M2\times\frac N2$ approximation into four bands of size $\frac M4\times\frac N4$. Compression quantises or discards the small details; progressive transmission sends LL first, so a rough picture appears early and sharpens as detail bands arrive. A lossless transmission of all coefficients reconstructs the original exactly, because each step $s,d$ can be undone by $a=s+d$, $b=s-d$.

## Common mistakes

- Doing columns on the original instead of on the row result.
- Inverting in the wrong order with mismatched scaling.

## Exam notes

**Memorise:** $s,d$ formulas, subband layout, $H_4$.

**Likely questions**

1. *Advantage over DFT?* Localisation in space and frequency, multiresolution.
2. *Which subband has most energy?* LL.
3. *Haar step of $(9,3)$?* Average 6, detail 3.
