---
title: "Histogram Based Features and Texture Descriptors"
summary: "Statistical moments of the histogram and the statistical, structural and spectral views of texture."
---

# Histogram Based Features and Texture Descriptors

## Texture

**Texture** is the pattern of spatial variation: smooth, coarse, regular. Three approaches:

| Approach | Idea | Tools |
| --- | --- | --- |
| Statistical | numbers from intensity statistics | histogram moments, GLCM, LBP |
| Structural | primitives (texels) arranged by rules | grammar such as $S\to aS$ for a row of $a$ |
| Spectral | periodicity in the spectrum | Fourier in polar form |

## Histogram (first order) features

With $p(z_i)$, $i=0..L-1$:

| Feature | Formula | Meaning |
| --- | --- | --- |
| Mean $m$ | $\sum z_ip(z_i)$ | brightness |
| Variance $\sigma^2=\mu_2$ | $\sum(z_i-m)^2p(z_i)$ | contrast |
| Smoothness $R$ | $1-\dfrac{1}{1+\sigma^2}$ | 0 for constant areas |
| Skewness $\mu_3$ | $\sum(z_i-m)^3p(z_i)$ | asymmetry |
| Kurtosis $\mu_4$ | $\sum(z_i-m)^4p(z_i)$ | peakedness |
| Uniformity $U$ | $\sum p^2(z_i)$ | 1 if only one level |
| Entropy $e$ | $-\sum p(z_i)\log_2p(z_i)$ | randomness, in bits |

When using $R$, first divide $\sigma^2$ by $(L-1)^2$.

## Worked example

Four levels with $p=\{0.4,0.3,0.2,0.1\}$.

- $m=0+0.3+0.4+0.3=1.0$
- $\sigma^2=0.4(1)+0.3(0)+0.2(1)+0.1(4)=1.0$
- $\mu_3=-0.4+0+0.2+0.8=0.6$ (tail toward bright)
- $\mu_4=0.4+0+0.2+1.6=2.2$
- Normalised variance $1/9=0.111$, so $R=1-1/1.111=0.1$
- $U=0.30$
- $e=1.846$ bits

## The limitation

The histogram ignores position. A half black, half white image and a fine checkerboard have **identical** histograms and very different textures. Co-occurrence matrices and LBP add the spatial information.

## Spectral texture

Write the spectrum in polar coordinates $S(r,\theta)$:

$$S(r)=\sum_{\theta=0}^{\pi}S_\theta(r), \qquad S(\theta)=\sum_{r=1}^{R_0}S_r(\theta)$$

A peak in $S(r)$ gives the **period** of a pattern; peaks in $S(\theta)$ give its **direction**.

## Reading the numbers

| Surface | Variance | Uniformity | Entropy |
| --- | --- | --- | --- |
| Smooth (bare soil, sky) | low | high | low |
| Coarse (vegetation) | high | low | high |
| Regular (brick wall) | moderate to high | moderate | moderate, strong spectral peaks |

## Building a feature vector

For classification, collect several numbers per region, such as $[m,\sigma,\mu_3,U,e]$. Their scales differ greatly, so normalise each feature to zero mean and unit variance over the training set before computing distances; otherwise the largest numbers, usually the variance or third moment, decide everything. Compare with a nearest mean or nearest neighbour rule. Drop features that are nearly determined by others, such as $R$ once $\sigma$ is included.

## Common mistakes

- Using the raw variance in $R$ for 8 bit images, making $R\approx1$ always.
- Claiming histogram features capture arrangement.

## Exam notes

**Memorise:** the feature table and the three approaches.

**Likely questions**

1. *Which moment measures contrast?* The second.
2. *Why are histogram features insufficient for texture?* No spatial relation.
3. *Entropy of a constant image?* 0.
