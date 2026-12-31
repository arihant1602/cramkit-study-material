---
title: "Degradation and Restoration Model, Noise Models"
summary: "The restoration model and the PDFs of Gaussian, Rayleigh, gamma, exponential, uniform, impulse and Poisson noise."
---

# Degradation and Restoration Model, Noise Models

## Restoration against enhancement

**Restoration** tries to recover the original using knowledge of how it was damaged. It is objective. Enhancement just makes the picture look better.

## The model

```mermaid
flowchart LR
    F["f(x,y)"] --> H["Degradation H"]
    H --> A(("+"))
    N["Noise n(x,y)"] --> A
    A --> G["g(x,y)"]
    G --> R["Restoration filter"]
    R --> FH["Estimate f hat"]
```

If $H$ is linear and position invariant:

$$g(x,y)=h(x,y)\star f(x,y)+\eta(x,y), \qquad G(u,v)=H(u,v)F(u,v)+N(u,v)$$

## Noise probability density functions

| Noise | PDF $p(z)$ | Mean | Variance | Typical source |
| --- | --- | --- | --- | --- |
| Gaussian | $\frac{1}{\sqrt{2\pi}\sigma}e^{-(z-\bar z)^2/2\sigma^2}$ | $\bar z$ | $\sigma^2$ | sensor electronics, low light, heat |
| Rayleigh | $\frac2b(z-a)e^{-(z-a)^2/b}$, $z\ge a$ | $a+\sqrt{\pi b/4}$ | $\frac{b(4-\pi)}4$ | range imaging |
| Erlang (gamma) | $\frac{a^bz^{b-1}}{(b-1)!}e^{-az}$, $z\ge0$ | $b/a$ | $b/a^2$ | laser imaging |
| Exponential | $ae^{-az}$, $z\ge0$ | $1/a$ | $1/a^2$ | laser imaging (gamma with $b=1$) |
| Uniform | $\frac1{b-a}$, $a\le z\le b$ | $\frac{a+b}2$ | $\frac{(b-a)^2}{12}$ | quantisation, simulation |
| Salt and pepper | $P_p$ at $z=0$, $P_s$ at $z=L-1$, $1-P_s-P_p$ unchanged | | | faulty pixels, transmission errors |
| Poisson | $P(k)=\frac{\lambda^ke^{-\lambda}}{k!}$ | $\lambda$ | $\lambda$ | photon counting |

Sketches of the shapes:

```mermaid
xychart-beta
    title "Gaussian: symmetric bell"
    x-axis [-3, -2, -1, 0, 1, 2, 3]
    y-axis "p(z)" 0 --> 0.42
    line [0.004, 0.054, 0.242, 0.399, 0.242, 0.054, 0.004]
```

```mermaid
xychart-beta
    title "Salt and pepper: two spikes (here 0.1 each)"
    x-axis ["0", "intermediate", "255"]
    y-axis "probability" 0 --> 0.15
    bar [0.1, 0, 0.1]
```

Rayleigh is skewed to the right and starts at $a$; exponential starts at its maximum and decays; uniform is flat between $a$ and $b$.

**Periodic noise** (electrical interference) appears as regular stripes and as bright spike pairs in the spectrum. It is removed with notch or band reject filters.

## Identifying the noise

Crop a patch that should be flat and plot its histogram. Its shape names the model; the patch mean and variance give the parameters:

$$\bar z=\sum z_ip(z_i), \qquad \sigma^2=\sum(z_i-\bar z)^2p(z_i)$$

From appearance: a few pure black and white dots mean salt and pepper; a fine grain everywhere means Gaussian; grain that is stronger in bright areas suggests Poisson.

## Worked example

A $256\times256$ image has 7800 pixels at 0 and 5200 at 255 that did not belong there. Separately, the counts of rare events per pixel follow $P(0..4) = 0.135, 0.270, 0.270, 0.180, 0.090$.

- $P_p = 7800/65536 = 0.119$, $P_s = 5200/65536=0.079$.
- Probability a pixel is corrupted by impulses: $13000/65536 = 0.198$.
- For the counts, $P(1)/P(0)=2$, so $\lambda=2$. Check: $e^{-2}=0.135$, $2e^{-2}=0.271$, $2e^{-2}=0.271$, $\frac43e^{-2}=0.180$, $\frac23e^{-2}=0.090$. They fit **Poisson** with $\lambda=2$.
- Restoration: a **median** (or adaptive median) filter for the impulses first, then mild averaging for the signal dependent part.

## Worked example: mean and variance from a histogram

A flat patch gives the levels and probabilities $98:0.1$, $99:0.2$, $100:0.4$, $101:0.2$, $102:0.1$.

- $\bar z=100$ (the distribution is symmetric).
- $\sigma^2=0.1(4)+0.2(1)+0+0.2(1)+0.1(4)=1.2$, so $\sigma=1.10$.

A symmetric bell shape suggests Gaussian noise with $\bar z=100$ and $\sigma^2=1.2$. This $\sigma^2$ is what an adaptive filter or the Wiener ratio needs.

## Periodic noise removal

A sinusoidal interference $\eta(x,y)=A\sin[2\pi(u_0x/M+v_0y/N)]$ appears in the spectrum as a pair of impulses at $(u_0,v_0)$ and its mirror. Three filters remove it:

| Filter | Removes |
| --- | --- |
| Band reject | a ring of frequencies, when the radius is known but the direction is not |
| Notch reject | small discs around specific spike pairs |
| Optimum notch | estimates the interference and subtracts a weighted version |

Spatial mean or median filters work poorly here, because the noise is structured rather than random.

## Common mistakes

- Adding impulse noise. It **replaces** pixel values.
- Confusing variance $\sigma^2$ with $\sigma$.

## Exam notes

**Memorise:** the model equations; Gaussian and impulse PDFs with sketches; mean and variance table.

**Likely questions**

1. *Which noise has mean equal to variance?* Poisson.
2. *How do you estimate noise parameters?* From the histogram of a flat patch.
3. *Difference between restoration and enhancement?* Model based and objective against subjective.
