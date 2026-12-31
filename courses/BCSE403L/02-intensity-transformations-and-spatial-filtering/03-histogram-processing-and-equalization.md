---
title: "Histogram Processing and Histogram Equalisation"
summary: "Histograms, the equalisation transform, its derivation and worked numerical examples."
---

# Histogram Processing and Histogram Equalisation

## Histogram

For levels $r_k$, $k=0..L-1$:

$$h(r_k) = n_k, \qquad p(r_k) = \frac{n_k}{MN}$$

| Image appearance | Histogram shape |
| --- | --- |
| Dark | bunched at the low end |
| Bright | bunched at the high end |
| Low contrast | narrow cluster |
| High contrast | spread over the whole range |

A histogram says how many pixels have each value, not where they are.

## Idea of equalisation

Find a mapping that spreads the levels so the output histogram is as flat as possible. Levels that are crowded get pushed apart.

## Derivation (continuous case)

Let $r$ have density $p_r(r)$ and $s = T(r)$ with $T$ monotonically increasing and mapping into the same range. Probability is conserved: $p_s(s)\,ds = p_r(r)\,dr$. Choose

$$s = T(r) = (L-1)\int_0^r p_r(w)\,dw$$

Then $ds/dr = (L-1)p_r(r)$, so

$$p_s(s) = p_r(r)\left\lvert\frac{dr}{ds}\right\rvert = \frac{p_r(r)}{(L-1)p_r(r)} = \frac{1}{L-1}$$

The output is **uniform**, whatever the input was.

## Discrete form

$$s_k = (L-1)\sum_{j=0}^{k} p(r_j) = \frac{L-1}{MN}\sum_{j=0}^{k} n_j$$

Round each $s_k$ to the nearest integer. Because of rounding, several input levels can merge, so the discrete result is only approximately flat.

## Worked example 1: 3 bit image, 64 pixels

| $r_k$ | $n_k$ | $p$ | CDF | $7 \times$ CDF | $s_k$ |
| --- | --- | --- | --- | --- | --- |
| 0 | 4 | 0.0625 | 0.0625 | 0.44 | 0 |
| 1 | 8 | 0.1250 | 0.1875 | 1.31 | 1 |
| 2 | 20 | 0.3125 | 0.5000 | 3.50 | 4 |
| 3 | 16 | 0.2500 | 0.7500 | 5.25 | 5 |
| 4 | 8 | 0.1250 | 0.8750 | 6.13 | 6 |
| 5 | 4 | 0.0625 | 0.9375 | 6.56 | 7 |
| 6 | 2 | 0.0313 | 0.9688 | 6.78 | 7 |
| 7 | 2 | 0.0313 | 1.0000 | 7.00 | 7 |

New histogram: add the counts that land on the same output level.

| Level | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| count | 4 | 8 | 0 | 0 | 20 | 16 | 8 | 8 |

## Worked example 2: an image matrix, 8 bit

$$f = \begin{bmatrix}52&52&60&60\\60&61&61&61\\61&61&64&64\\60&52&70&52\end{bmatrix}$$

| $r$ | 52 | 60 | 61 | 64 | 70 |
| --- | --- | --- | --- | --- | --- |
| $n$ | 4 | 4 | 5 | 2 | 1 |
| cumulative | 4 | 8 | 13 | 15 | 16 |
| $255 \times$ cum/16 | 63.75 | 127.5 | 207.19 | 239.06 | 255 |
| $s$ | 64 | 128 | 207 | 239 | 255 |

$$g = \begin{bmatrix}64&64&128&128\\128&207&207&207\\207&207&239&239\\128&64&255&64\end{bmatrix}$$

The input spanned 52 to 70 (19 levels); the output spans 64 to 255.

## Properties and limits

- Automatic, no parameters.
- Applying it twice gives the same result as once.
- The number of distinct levels never increases.
- For an image with one large dark background it can wash out the result or amplify noise.
- For a narrow histogram at the **high** end, equalisation spreads it downward over the whole range, increasing contrast.

## Local histogram processing

Slide an $n\times n$ window, equalise using only the window's histogram, and replace the **centre** pixel. This reveals detail inside small areas that the global method misses. **Histogram statistics** (local mean $m_{S}$ and deviation $\sigma_{S}$) can also pick which pixels to brighten: for example, multiply by a constant only where the local mean and deviation are both low.

## Presenting the answer and judging the result

Give the table with $r_k$, $n_k$, $p$, cumulative sum, $(L-1)\times$ cumulative and the rounded value, then the mapped image, then both histograms as bar sketches. Comment on three things: how far the occupied range widened, which levels merged, and whether any large flat area was stretched into visible bands.

Equalisation suits images whose contrast is poor because the levels are crowded together. It suits badly an image that is mostly one background value, such as a moon against black sky or a scanned page: the single tall bin forces a big jump in the output, washing out the dark region. Use histogram matching or a local method there.

## Common mistakes

- Multiplying the CDF by $L$ instead of $L-1$.
- Writing the new histogram with the same counts per input level without merging.
- Expecting a perfectly flat discrete histogram.

## Exam notes

**Memorise:** $s_k$ formula and the derivation that $p_s = 1/(L-1)$.

**Likely questions**

1. *Why is the discrete histogram not flat?* Pixels of one level cannot be split, and rounding merges levels.
2. *Effect on a narrow bright histogram?* Levels are spread over the full range, so contrast rises.
3. *Local against global?* Local uses a window and brings out small area detail at higher cost.
