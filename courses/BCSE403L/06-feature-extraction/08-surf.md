---
title: "SURF: Speeded Up Robust Features"
summary: "Integral images, box filter Hessian detection, Haar wavelet orientation and descriptor, compared with SIFT."
---

# SURF: Speeded Up Robust Features

## Idea

SURF has the same goal as SIFT but is built for speed. It replaces Gaussians with **box filters** and evaluates them with an **integral image**.

## Integral image

$$I_\Sigma(x,y)=\sum_{i\le x}\sum_{j\le y}f(i,j)$$

The sum of any rectangle needs only four look ups:

$$\text{sum}=I_\Sigma(D)-I_\Sigma(B)-I_\Sigma(C)+I_\Sigma(A)$$

where $D$ is the bottom right corner, $B$ is above the rectangle, $C$ is left of it and $A$ is diagonally above left.

**Worked example.**

$$f=\begin{bmatrix}1&2&3&4\\5&6&7&8\\9&1&2&3\\4&5&6&7\end{bmatrix}, \qquad I_\Sigma=\begin{bmatrix}1&3&6&10\\6&14&24&36\\15&24&36&51\\19&33&51&73\end{bmatrix}$$

Sum of rows 1 to 2, columns 1 to 3: $51-10-15+1=27$. Direct check: $6+7+8+1+2+3=27$. The cost is the same for any filter size.

## Detection: fast Hessian

$$\det(H_{approx})=D_{xx}D_{yy}-(0.9\,D_{xy})^2$$

$D_{xx},D_{yy},D_{xy}$ are box filter approximations of second Gaussian derivatives. The smallest filter is $9\times9$ ($\sigma=1.2$). Instead of shrinking the image, SURF **enlarges the filter** (9, 15, 21, 27, ...). Maxima in $3\times3\times3$ neighbourhoods of position and scale are the keypoints.

**Example.** $D_{xx}=12$, $D_{yy}=8$, $D_{xy}=3$: $96-(2.7)^2=88.71>0$, a blob like point. The sign of the trace $D_{xx}+D_{yy}$ (sign of the Laplacian) tells bright from dark blobs and speeds matching.

## Orientation

Haar wavelet responses in $x$ and $y$ are computed within radius $6s$ ($s$ = scale). A sliding window of $60^\circ$ sums them; the longest summed vector gives the orientation. **U-SURF** skips this step when rotation is not expected.

## Descriptor

A square of side $20s$ is split into $4\times4$ cells. In each cell, from Haar responses $d_x,d_y$:

$$v=\left(\sum d_x,\ \sum d_y,\ \sum\lvert d_x\rvert,\ \sum\lvert d_y\rvert\right)$$

Length $=4\times4\times4=64$, then normalised. (An extended form has 128.)

## SIFT against SURF

| Item | SIFT | SURF |
| --- | --- | --- |
| Detector | DoG extrema | Hessian determinant |
| Scale space | shrink image | grow filter |
| Smoothing | Gaussian | box filters |
| Gradient information | orientation histograms | Haar response sums |
| Descriptor length | 128 | 64 |
| Speed | slower | several times faster |
| Scale and rotation | very good | good |
| Viewpoint and lighting | often better on viewpoint | good on blur and lighting |

> [!NOTE]
> Relative accuracy depends on the data set. Speed and descriptor length are the safe differences to quote.

## When to prefer which

Use SURF when frames must be processed quickly, for example tracking on video, and SIFT when matching quality across strong viewpoint change matters more than time. Binary descriptors such as ORB are faster still and are common on phones. All of them share the same outline: detect stable points, give each a scale and orientation, describe the neighbourhood relative to those, and match descriptors by distance.

## Common mistakes

- Saying SURF blurs and subsamples like SIFT.
- Forgetting the $+A$ term in the integral image sum.

## Exam notes

**Memorise:** integral image formula, Hessian determinant with 0.9, 64.

**Likely questions**

1. *Why is SURF fast?* Integral images make box filtering constant time.
2. *Descriptor length?* 64.
3. *Use of integral images elsewhere?* Face detection, local mean thresholding.
