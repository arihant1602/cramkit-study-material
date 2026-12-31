---
title: "SIFT: Scale Invariant Feature Transform"
summary: "Scale space, difference of Gaussians, keypoint filtering, orientation and the 128 value descriptor."
---

# SIFT: Scale Invariant Feature Transform

## Goal

Find points that can be found again in another image of the same scene after **scaling, rotation** and moderate changes of lighting and viewpoint, and describe each with a vector for matching.

## The four stages

```mermaid
flowchart LR
    A["1. Scale space extrema"] --> B["2. Keypoint localisation"]
    B --> C["3. Orientation assignment"]
    C --> D["4. Descriptor"]
```

### 1. Scale space

$$L(x,y,\sigma)=G(x,y,\sigma)\star f(x,y)$$

Images are blurred with $\sigma, k\sigma, k^2\sigma,\ldots$ within an **octave**; then the image is halved and the process repeats. With $s$ intervals per octave, $k=2^{1/s}$ and $s+3$ blurred images are needed.

**Difference of Gaussians**, a cheap approximation of the scale normalised Laplacian:

$$D(x,y,\sigma)=L(x,y,k\sigma)-L(x,y,\sigma)$$

A candidate is a pixel larger or smaller than all **26** neighbours: 8 in its own level, 9 above, 9 below.

**Example.** For $s=3$: $k=1.26$, 6 blurred images and 5 DoG images per octave, of which 3 can hold extrema.

### 2. Localisation and rejection

- Fit a quadratic (Taylor expansion) to get sub pixel position and scale.
- Reject **low contrast**: $\lvert D(\hat x)\rvert<0.03$ (intensities in $[0,1]$).
- Reject **edge responses** using the Hessian $H=\begin{bmatrix}D_{xx}&D_{xy}\\D_{xy}&D_{yy}\end{bmatrix}$. Keep only if

$$\frac{\text{tr}(H)^2}{\det H}<\frac{(r+1)^2}{r}, \qquad r=10, \text{ and } \det H>0$$

**Example.** $D_{xx}=12$, $D_{yy}=8$, $D_{xy}=3$: trace 20, det $96-9=87$, ratio $400/87=4.60<12.1$, so keep.

### 3. Orientation

Around the keypoint compute

$$m=\sqrt{d_x^2+d_y^2}, \qquad \theta=\text{atan2}(d_y,d_x)$$

with $d_x=L(x+1,y)-L(x-1,y)$ and $d_y$ likewise. Build a **36 bin** histogram weighted by $m$ and a Gaussian. The peak is the orientation; peaks above 80% of it create extra keypoints.

**Example.** $d_x=8$, $d_y=6$: $m=10$, $\theta=36.9^\circ$, which goes in the bin for $30^\circ$ to $40^\circ$.

### 4. Descriptor

Take a $16\times16$ region, rotated to the keypoint orientation. Split into $4\times4$ cells; each gets an **8 bin** histogram. Length $=4\times4\times8=128$. Normalise to unit length, clip values at 0.2, renormalise (reduces lighting effects).

## Matching

Use Euclidean distance. **Ratio test**: accept a match only if nearest distance / second nearest $<0.8$.

## What gives each invariance

| Invariance | From |
| --- | --- |
| Scale | scale space search |
| Rotation | dominant orientation |
| Brightness offset | gradients |
| Contrast | normalisation |

Uses: image stitching, object recognition, 3D reconstruction. Weakness: slower than binary descriptors, limited under large viewpoint change.

## Matching example

A keypoint's best match is at descriptor distance 0.30 and its second best at 0.60: the ratio is 0.5, so accept. Another has 0.45 and 0.50: ratio 0.9, so reject as ambiguous, which is typical of repeated structures such as windows on a building. The surviving matches are then checked for geometric consistency, usually by fitting a transformation with RANSAC, which discards the remaining outliers.

## Common mistakes

- Saying 128 comes from $16\times16$ pixels. It is $4\times4$ cells with 8 bins.
- Confusing the 36 bin and 8 bin histograms.

## Exam notes

**Memorise:** four stages, DoG, 26 neighbours, 128.

**Likely questions**

1. *Why DoG?* Approximates the Laplacian of Gaussian cheaply.
2. *Why reject edge points?* Their position along the edge is unstable.
3. *Descriptor length?* 128.
