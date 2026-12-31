---
title: "Gray Level Co-occurrence Matrix (GLCM)"
summary: "Building GLCMs for the four directions and computing contrast, correlation, energy, homogeneity and entropy."
---

# Gray Level Co-occurrence Matrix (GLCM)

## Idea

Count how often a pixel of level $i$ has a neighbour of level $j$ at a fixed offset. Entry $G(i,j)$ is that count. With $L$ levels, $G$ is $L\times L$.

| Angle (distance 1) | Neighbour of (row, col) |
| --- | --- |
| $0^\circ$ | (row, col+1) |
| $45^\circ$ | (row-1, col+1) |
| $90^\circ$ | (row-1, col) |
| $135^\circ$ | (row-1, col-1) |

A **symmetric** GLCM counts each pair both ways ($G+G^T$). Use the plain one unless asked.

## Worked example

$$f=\begin{bmatrix}0&0&1&1\\0&0&1&1\\0&2&2&2\\2&2&3&3\end{bmatrix}$$

**$0^\circ$:** each row has 3 horizontal pairs, 12 in all. Rows and columns are levels 0 to 3.

$$G_0=\begin{bmatrix}2&2&1&0\\0&2&0&0\\0&0&3&1\\0&0&0&1\end{bmatrix}$$

**$45^\circ$** (9 pairs), **$90^\circ$** (12), **$135^\circ$** (9):

$$G_{45}=\begin{bmatrix}2&1&0&0\\0&1&0&0\\0&2&2&0\\0&0&1&0\end{bmatrix} \quad G_{90}=\begin{bmatrix}3&0&0&0\\0&2&0&0\\2&2&1&0\\0&0&2&0\end{bmatrix} \quad G_{135}=\begin{bmatrix}1&0&0&0\\1&1&0&0\\3&1&0&0\\0&0&2&0\end{bmatrix}$$

**Normalise:** $p(i,j)=G(i,j)/\sum G$. For $0^\circ$ divide by 12.

## Descriptors

| Name | Formula | High when |
| --- | --- | --- |
| Maximum probability | $\max p_{ij}$ | one pair dominates |
| Contrast | $\sum(i-j)^2p_{ij}$ | sharp local changes |
| Correlation | $\sum\frac{(i-m_r)(j-m_c)p_{ij}}{\sigma_r\sigma_c}$ | neighbours are linearly related |
| Energy (ASM, uniformity) | $\sum p_{ij}^2$ | few pair types |
| Homogeneity | $\sum\frac{p_{ij}}{1+\lvert i-j\rvert}$ | mass near the diagonal |
| Entropy | $-\sum p_{ij}\log_2p_{ij}$ | pairs spread out |

$m_r,\sigma_r$ use row sums of $p$; $m_c,\sigma_c$ use column sums.

**For $G_0$:** nonzero $p$ values are $\frac2{12},\frac2{12},\frac1{12},\frac2{12},\frac3{12},\frac1{12},\frac1{12}$.

- Energy $=(4+4+1+4+9+1+1)/144=24/144=0.167$
- Contrast: only off diagonal entries count: $(0,1)$: $2\cdot1$; $(0,2)$: $1\cdot4$; $(2,3)$: $1\cdot1$; total $7/12=0.583$
- Homogeneity $=0.819$, entropy $=2.689$ bits
- $m_r=1.083$, $m_c=1.5$, $\sigma_r=1.037$, $\sigma_c=0.957$, correlation $=0.797$

| Angle | contrast | energy | entropy |
| --- | --- | --- | --- |
| $0^\circ$ | 0.583 | 0.167 | 2.689 |
| $45^\circ$ | 0.444 | 0.185 | 2.503 |
| $90^\circ$ | 1.000 | 0.181 | 2.522 |
| $135^\circ$ | 1.778 | 0.210 | 2.419 |

Intensity changes least along $45^\circ$ and most along $135^\circ$: the texture is **directional**.

## Practical notes

- Quantise 256 levels to 8 or 16 first, or the matrix is huge and mostly zero.
- Average over the four angles for rotation tolerance.
- Smooth surfaces: high energy, low entropy. Vegetation and rough surfaces: high entropy and contrast.

## Interpreting against the raw histogram

The histogram of the example image says only how many 0s, 1s, 2s and 3s there are. The GLCM adds that 0 is often followed horizontally by 1, that 2s cluster along rows, and that change is strongest along $135^\circ$. For crop monitoring, bare soil gives a GLCM concentrated in a few diagonal cells (high energy, low entropy), while a leafy canopy spreads counts over many cells (low energy, high entropy), even when both have a similar mean brightness.

## Common mistakes

- Using the image size as the number of levels.
- Forgetting to normalise before descriptors.
- Using natural log when the question expects bits. State the base.

## Exam notes

**Memorise:** offsets for the four angles, ASM, contrast, homogeneity, entropy.

**Likely questions**

1. *GLCM against histogram?* GLCM keeps spatial relationships.
2. *Entropy when all pairs are identical?* 0.
3. *Effect of larger distance?* Captures coarser texture.
