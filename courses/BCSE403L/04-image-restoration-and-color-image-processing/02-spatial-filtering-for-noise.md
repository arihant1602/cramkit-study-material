---
title: "Restoration in the Presence of Noise Only: Spatial Filtering"
summary: "Mean, order statistic and adaptive filters with numerical comparisons."
---

# Restoration in the Presence of Noise Only: Spatial Filtering

When there is no blur, $g=f+\eta$, and the noise is random, filter a window $S_{xy}$ of $mn$ pixels.

## Mean filters

| Filter | Output | Good for | Fails on |
| --- | --- | --- | --- |
| Arithmetic | $\frac1{mn}\sum g$ | Gaussian, uniform | blurs edges |
| Geometric | $\left[\prod g\right]^{1/mn}$ | Gaussian, keeps more detail | any 0 makes output 0 |
| Harmonic | $\dfrac{mn}{\sum 1/g}$ | salt, Gaussian | pepper |
| Contraharmonic, order $Q$ | $\dfrac{\sum g^{Q+1}}{\sum g^Q}$ | $Q>0$ pepper, $Q<0$ salt | wrong sign of $Q$ |

$Q=0$ gives the arithmetic mean and $Q=-1$ the harmonic mean.

## Order statistic filters

| Filter | Output | Good for |
| --- | --- | --- |
| Median | middle value | salt and pepper |
| Max | largest | pepper |
| Min | smallest | salt |
| Midpoint | $(\max+\min)/2$ | Gaussian, uniform |
| Alpha trimmed mean | drop $d/2$ lowest and $d/2$ highest, average the other $mn-d$ | mixed noise |

$d=0$ gives the arithmetic mean; $d=mn-1$ gives the median.

## Worked example

Window: $40,42,45,41,90,43,44,39,46$ (one bright outlier). Sorted: $39,40,41,42,43,44,45,46,90$. Sum $=430$.

| Filter | Result |
| --- | --- |
| Arithmetic mean | 47.78 |
| Geometric mean | 46.14 |
| Harmonic mean | 45.02 |
| Contraharmonic $Q=+1.5$ | 55.83 |
| Contraharmonic $Q=-1.5$ | 44.16 |
| Median | 43 |
| Midpoint | 64.5 |
| Alpha trimmed, $d=2$ | $301/7 = 43$ |

The outlier is **salt**. Negative $Q$ handles it; positive $Q$ and midpoint are pulled toward it.

## Adaptive local noise reduction

Uses the known noise variance $\sigma^2_\eta$ and the local mean $\bar z$ and variance $\sigma^2_S$:

$$\hat f = g-\frac{\sigma^2_\eta}{\sigma^2_S}(g-\bar z)$$

If the ratio exceeds 1, set it to 1. So flat areas are averaged, and edges (large local variance) are left nearly alone.

**Example.** Window $60,62,61,63,90,59,60,61,58$, centre 90. $\bar z=63.78$, $\sigma^2_S=87.95$. With $\sigma^2_\eta=50$: $\hat f = 90-(50/87.95)(90-63.78)=75.09$. With $\sigma^2_\eta=200$ the ratio is capped at 1 and $\hat f=63.78$.

## Adaptive median filter

Let $z_{min},z_{med},z_{max}$ be from the current window, $z_{xy}$ the centre pixel.

```mermaid
flowchart TB
    A{"zmin < zmed < zmax ?"} -->|"yes"| B{"zmin < zxy < zmax ?"}
    A -->|"no"| C["increase window size"]
    C --> D{"size within Smax ?"}
    D -->|"yes"| A
    D -->|"no"| E["output zmed"]
    B -->|"yes"| F["output zxy"]
    B -->|"no"| G["output zmed"]
```

It handles dense impulse noise (probabilities above about 0.2) and keeps detail, because uncorrupted pixels pass unchanged.

## Mixed Gaussian and impulse noise

For a window $50,52,48,200,51,49,250,47,49$: the median is **50**. An alpha trimmed mean with $d=4$ drops $47,48$ and $200,250$, giving $(49+49+50+51+52)/5=50.2$. Both work; the trimmed mean also averages the Gaussian part, which is why it is the better justification.

## Choosing from the symptom

State the noise, the filter and the reason together. Gaussian: arithmetic or geometric mean, because averaging independent zero mean errors cancels them. Salt only: harmonic, min or contraharmonic with negative $Q$, because small values dominate those formulas. Pepper only: max or contraharmonic with positive $Q$. Both: median or adaptive median. A larger window removes more noise but destroys lines thinner than about half its width, so start with $3\times3$ and justify any increase.

## Common mistakes

- Using harmonic mean against pepper.
- Using the geometric mean on a window containing 0 without noticing the result is 0.
- Forgetting to sort before trimming.

## Exam notes

**Memorise:** the formulas, sign of $Q$, $d$ limits.

**Likely questions**

1. *Best filter for Gaussian plus impulse?* Alpha trimmed mean.
2. *Which $Q$ removes pepper?* Positive.
3. *Advantage of adaptive median?* Removes dense impulses without blurring.
