---
title: "Digital Watermarking Based on DWT"
summary: "Embedding and extracting a watermark in Haar wavelet subbands, with a full numerical example."
---

# Digital Watermarking Based on DWT

## Idea

Decompose the image with the discrete wavelet transform (DWT), change coefficients in chosen **subbands**, and transform back.

| Subband | Invisibility | Robustness |
| --- | --- | --- |
| LL | poor (changes are seen) | highest |
| the two edge bands | fair | fair |
| HH | best | weakest (compression removes it) |

The middle bands are the usual compromise. Deeper decomposition levels allow stronger embedding.

## Algorithm

```mermaid
flowchart LR
    A["Image"] --> B["DWT"]
    B --> C["Modify chosen subband"]
    W["Watermark"] --> C
    C --> D["Inverse DWT"]
    D --> E["Watermarked image"]
```

**Embed:** $c'(i,j)=c(i,j)+\alpha\,w(i,j)$
**Extract (non blind):** $\hat w(i,j)=[c'(i,j)-c(i,j)]/\alpha$

## Worked example (averaging Haar, $\alpha=4$, HH band)

$$X=\begin{bmatrix}52&54&60&62\\50&56&58&64\\70&72&80&82\\68&74&78&84\end{bmatrix}, \qquad w=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$

**Forward DWT** (rows then columns, average $(a+b)/2$, detail $(a-b)/2$):

$$T=\begin{bmatrix}53&61&-2&-2\\71&81&-2&-2\\0&0&1&1\\0&0&1&1\end{bmatrix}$$

**Embed** in HH: $\begin{bmatrix}1&1\\1&1\end{bmatrix}+4w=\begin{bmatrix}5&-3\\-3&5\end{bmatrix}$.

**Inverse DWT:**

$$Y=\begin{bmatrix}56&50&56&66\\46&60&62&60\\66&76&84&78\\72&70&74&88\end{bmatrix}$$

**Extract:** transform $Y$, take HH, subtract the original HH and divide by 4: $\begin{bmatrix}1&-1\\-1&1\end{bmatrix}=w$.

**Quality:** MSE $=16$, PSNR $=36.1$ dB. A smaller $\alpha$ raises PSNR and lowers robustness.

## Blind variants

Without the original, correlate the subband with the known pseudo random sequence $w$: $z=\frac1N\sum c'_iw_i$ and decide "present" if $z>\tau$. It works because the host coefficients are nearly uncorrelated with $w$. A key generates $w$.

## Why DWT rather than DCT or spatial

- Matches multiresolution viewing and JPEG 2000.
- Localised in space, so strength can follow texture (stronger in busy areas).
- No $8\times8$ blocking.

Combined schemes (DWT with singular value decomposition) add robustness.

## Common mistakes

- Embedding in LL with a large $\alpha$ and calling it invisible.
- Extracting from $Y$ directly without the forward DWT.
- Ignoring rounding and clipping to 0..255, which adds extraction error.

## Exam notes

**Memorise:** embed and extract equations, subband trade off.

**Likely questions**

1. *Which subband is safest visually?* HH.
2. *Role of $\alpha$?* Balances invisibility and robustness.
3. *Non blind against blind?* With or without the original image.
