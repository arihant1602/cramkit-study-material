---
title: "Inverse Filtering and Wiener Filtering"
summary: "Restoring blurred noisy images, estimating the degradation and why the Wiener filter is stable."
---

# Inverse Filtering and Wiener Filtering

## Estimating $H$

| Method | Idea |
| --- | --- |
| Observation | find a sharp part, guess what it should be, take the ratio |
| Experimentation | image a point of light with the same equipment |
| Modelling | use physics, e.g. atmospheric turbulence $H=e^{-k(u^2+v^2)^{5/6}}$, or motion blur |

Uniform linear motion for time $T$ with total shifts $a$, $b$:

$$H(u,v)=\frac{T}{\pi(ua+vb)}\sin[\pi(ua+vb)]\,e^{-j\pi(ua+vb)}$$

## Inverse filter

$$\hat F=\frac GH = F+\frac NH$$

The problem: wherever $H$ is near 0, $N/H$ is huge and noise swamps the image. A partial cure is to apply it only within a radius $D_0$ of the centre, where $H$ is large (**pseudo inverse**).

## Wiener (minimum mean square error) filter

It minimises $e^2=E\{(f-\hat f)^2\}$, assuming noise and image are uncorrelated and one of them has zero mean:

$$\hat F(u,v)=\left[\frac{1}{H(u,v)}\,\frac{\lvert H(u,v)\rvert^2}{\lvert H(u,v)\rvert^2+S_\eta(u,v)/S_f(u,v)}\right]G(u,v)$$

Equivalently $\hat F = \dfrac{H^*}{\lvert H\rvert^2+S_\eta/S_f}G$. Here $S_\eta$ and $S_f$ are the power spectra of noise and original. Since they are usually unknown, replace the ratio with a constant $K$:

$$\hat F\approx\frac{H^*}{\lvert H\rvert^2+K}\,G$$

- $K=0$ (no noise): becomes the inverse filter.
- Large $K$: more noise suppression, less deblurring.
- Where $H=0$ the gain is 0, not infinite.

## Worked example

Four frequencies with real $H=\{1,\,0.5,\,0.1,\,0.01\}$ and observed $G=\{100,\,20,\,4,\,2\}$, $K=0.01$.

| $H$ | 1 | 0.5 | 0.1 | 0.01 |
| --- | --- | --- | --- | --- |
| inverse $G/H$ | 100 | 40 | 40 | 200 |
| Wiener weight $\frac{H^2}{H^2+K}$ | 0.990 | 0.962 | 0.5 | 0.0099 |
| Wiener $\frac{H}{H^2+K}G$ | 99.01 | 38.46 | 20 | 1.98 |

At $H=0.01$ the inverse filter turns a small value (mostly noise) into 200, while Wiener nearly removes it.

## Constrained least squares (for reference)

$\hat F=\dfrac{H^*}{\lvert H\rvert^2+\gamma\lvert P\rvert^2}G$, where $P$ is the transform of the Laplacian kernel. It needs only the noise mean and variance.

## Comparison

| | Inverse | Wiener |
| --- | --- | --- |
| Needs | $H$ | $H$ and noise to signal ratio |
| Noise | ignored, amplified | handled |
| Zeros of $H$ | unstable | safe |
| Optimal in | noiseless case | mean square error |

## Measuring quality

$$\text{MSE}=\frac1{MN}\sum(f-\hat f)^2, \qquad \text{PSNR}=10\log_{10}\frac{255^2}{\text{MSE}} \text{ dB}$$

## Procedure for restoring a blurred image

1. Estimate $H$ from the blur type (motion direction and length, or defocus radius).
2. Estimate noise power from a flat patch.
3. Transform $g$ with padding.
4. Apply the Wiener expression, trying several values of $K$ and keeping the one that looks sharp without grain.
5. Inverse transform and crop.

If $K$ is too small the result is covered in noise patterns; if too large it stays blurred. Restoration cannot recover frequencies where $H$ is exactly zero, since that information was destroyed by the blur.

## Common mistakes

- Writing $H$ for $H^*$ when $H$ is complex.
- Saying Wiener gives the exact original. It only minimises average squared error.

## Exam notes

**Memorise:** $G=HF+N$, inverse result $F+N/H$, Wiener formula with $K$.

**Likely questions**

1. *Why does inverse filtering fail with noise?* Division by small $H$.
2. *What does $K$ control?* Trade off between deblurring and noise.
3. *Wiener when $S_\eta=0$?* The inverse filter.
