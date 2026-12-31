---
title: "Basic Intensity Transformations: Negative, Log and Power Law"
summary: "Point operations s = T(r): negative, logarithmic, gamma correction and when to use each."
---

# Basic Intensity Transformations: Negative, Log and Power Law

## Idea

The simplest enhancement changes each pixel on its own, using a rule or lookup table:

$$s = T(r)$$

where $r$ is the input intensity and $s$ the output, both in $[0, L-1]$. Because only one pixel is used, it is a **point operation**. In general spatial processing is $g(x,y) = T[f(x,y)]$ over a neighbourhood; here the neighbourhood is $1\times1$.

The slope of $T$ tells you what happens to contrast: slope above 1 spreads nearby levels apart, slope below 1 squeezes them together.

```plot
y = x
y = 1 - x
y = log(1 + 255*x)/log(256)
y = x^0.4
y = x^2.5
x: 0, 1
y: 0, 1
```

## 1. Negative

$$s = L - 1 - r$$

Use it to view faint white or grey detail inside large dark areas, as in mammograms.

## 2. Logarithmic transformation

$$s = c \log(1 + r), \qquad c = \frac{L-1}{\log L}$$

The choice of $c$ maps $L-1$ to $L-1$. The $1+$ avoids $\log 0$. It **expands dark values and compresses high values**. Its main use is displaying data with a huge dynamic range, especially Fourier spectra. The **inverse log** (exponential) does the opposite.

## 3. Power law (gamma)

$$s = c\,r^{\gamma}$$

With normalised input this is usually written $s = 255\,(r/255)^\gamma$.

| $\gamma$ | Effect |
| --- | --- |
| $< 1$ | brightens; expands dark levels (shadows) |
| $= 1$ | no change |
| $> 1$ | darkens; expands bright levels |

**Gamma correction.** A display has intensity proportional to $V^{2.5}$ (roughly, gamma between 1.8 and 2.5). To cancel this, the image is first raised to $1/2.5 = 0.4$. The two powers then multiply to 1.

## Worked example

Apply four transforms to the levels below, $L = 256$, rounding to the nearest integer. For the log, $c = 255/\ln 256 = 45.986$.

| $r$ | 0 | 31 | 63 | 127 | 191 | 255 |
| --- | --- | --- | --- | --- | --- | --- |
| negative | 255 | 224 | 192 | 128 | 64 | 0 |
| log | 0 | 159 | 191 | 223 | 242 | 255 |
| $\gamma = 0.4$ | 0 | 110 | 146 | 193 | 227 | 255 |
| $\gamma = 2.5$ | 0 | 1 | 8 | 45 | 124 | 255 |

Read the log row: inputs 0 to 31 now occupy 0 to 159 (dark detail stretched), while inputs 127 to 255 are squeezed into 223 to 255.

### When $c$ and $\gamma$ are given directly

With $s = c r^\gamma$, $c=1$, $\gamma = 1.2$ and no normalisation: $r = 10, 50, 100$ give $s = 15.85, 109.34, 251.19$. Larger $r$ would exceed 255 and must be **clipped** or the result rescaled. State in your answer which you did.

## Choosing

| Problem | Transform |
| --- | --- |
| Dark, shadow detail hidden | $\gamma<1$ or log |
| Washed out, too bright | $\gamma>1$ |
| Spectrum with one huge peak | log |
| Light detail on dark, or film negative | negative |

Gamma is preferred over log when you need control, because one parameter gives a whole family of curves.

## Second worked example: log against gamma on the same pixels

Input levels $0, 51, 160, 255$.

| Transform | 0 | 51 | 160 | 255 |
| --- | --- | --- | --- | --- |
| log, $c=45.99$ | 0 | 182 | 234 | 255 |
| $\gamma=0.5$ | 0 | 114 | 202 | 255 |
| $\gamma=2$ | 0 | 10 | 100 | 255 |

The log curve lifts the dark level 51 far more (to 182) than $\gamma=0.5$ (to 114), and leaves only 73 grey levels between inputs 51 and 255. So bright regions lose most of their contrast under the log, while the gamma curve gives a gentler compromise. With $\gamma=2$ the dark level almost vanishes and the upper range is stretched: from 160 to 255 the output spans 100 to 255.

## How to write the analysis

For any "analyse the effect" question, give three statements: which input range is stretched, which is compressed, and what that does to visibility in dark and bright areas of the picture.

## Implementing with a lookup table

Because $s$ depends only on $r$, compute $T(r)$ once for the 256 possible inputs and then replace each pixel by table lookup. The cost per pixel is a single read, whatever the formula. A transform is reversible only if it is one to one after rounding: the negative is exactly reversible, while the log and gamma curves merge several input levels into one output level in their compressed range, so information is lost there.

## Common mistakes

- Using $c = 1$ in the log transform and getting values near 5 that look black.
- Saying $\gamma<1$ darkens. It brightens.
- Forgetting that the $\gamma$ curve on normalised data keeps 0 and 255 fixed.
- Mixing $\log_{10}$ and $\ln$ between $c$ and $s$. Use the same base for both.

## Exam notes

**Memorise:** three formulas, $c = 255/\log 256$, effect of gamma.

**Likely questions**

1. *Which function compresses high values and expands shadows with a constant scale factor?* The log transform.
2. *Why is gamma correction needed?* Display devices have a power law response.
3. *Negative of level 100 in an 8 bit image?* 155.
