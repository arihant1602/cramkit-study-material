---
title: "Mathematical Tools for Image Processing"
summary: "Elementwise and matrix operations, linearity, arithmetic, set and logical operations, spatial and geometric operations."
---

# Mathematical Tools for Image Processing

## Elementwise against matrix operations

Image operations are **elementwise** unless stated otherwise. For $A=\begin{bmatrix}1&2\\3&4\end{bmatrix}$ and $B=\begin{bmatrix}5&6\\7&8\end{bmatrix}$:

$$A \odot B = \begin{bmatrix}5&12\\21&32\end{bmatrix}, \qquad AB = \begin{bmatrix}19&22\\43&50\end{bmatrix}$$

## Linear and non linear operators

An operator $H$ is **linear** if

$$H[a f_1 + b f_2] = a H[f_1] + b H[f_2]$$

(additivity and homogeneity). Sum and averaging are linear. Maximum and median are not.

**Test for max.** $f_1 = \{0, 2\}$, $f_2=\{6, 4\}$, $a=1$, $b=-1$. Left side: $\max\{-6,-2\} = -2$. Right side: $\max f_1 - \max f_2 = 2 - 6 = -4$. Not equal, so max is non linear.

## Arithmetic operations

| Operation | Use |
| --- | --- |
| Addition and averaging | noise reduction |
| Subtraction | change detection, background removal (mask mode radiography) |
| Multiplication | region of interest masking, shading correction |
| Division | shading correction |

### Image averaging

Let $g_i = f + \eta_i$ with zero mean, uncorrelated noise of variance $\sigma^2$. The average of $K$ images is $\bar g = \frac1K\sum g_i$, with

$$E[\bar g] = f, \qquad \sigma^2_{\bar g} = \frac{\sigma^2}{K}$$

**Example.** If each frame has noise standard deviation 20, averaging 16 frames gives $20/\sqrt{16} = 5$.

### Keeping results in range

Subtracting two 8 bit images gives values from $-255$ to 255. To display, shift and rescale:

$$g_m = g - \min g, \qquad g_s = K\,\frac{g_m}{\max g_m}, \quad K = 255$$

**Example.** Values $[-100, 0, 100]$ become $g_m=[0,100,200]$, then $[0, 127.5, 255]$.

## Set and logical operations

For binary images treat foreground pixels as a set.

| Set | Logic | Meaning |
| --- | --- | --- |
| $A\cup B$ | A OR B | in either |
| $A\cap B$ | A AND B | in both |
| $A^c$ | NOT A | background |
| $A - B = A\cap B^c$ | A AND NOT B | in A only |
| symmetric difference | A XOR B | in exactly one |

For greyscale images, union is the elementwise maximum, intersection the minimum, and complement is $255 - f$.

**Example.** $A = [1,1,0,0]$, $B=[1,0,1,0]$: AND $=[1,0,0,0]$, OR $=[1,1,1,0]$, XOR $=[0,1,1,0]$, $A-B = [0,1,0,0]$.

## Spatial operations

| Type | Output pixel depends on | Example |
| --- | --- | --- |
| Single pixel | that pixel only | negative |
| Neighbourhood | a window around it | mean filter |
| Geometric | coordinates move | rotation |

## Geometric transformations

A transformation moves coordinates and then **interpolates** intensity. In homogeneous form $[x', y', 1]^T = A\,[x, y, 1]^T$:

| Operation | Matrix $A$ (rows separated by semicolons) |
| --- | --- |
| Scale | $[c_x, 0, 0;\ 0, c_y, 0;\ 0,0,1]$ |
| Translate | $[1,0,t_x;\ 0,1,t_y;\ 0,0,1]$ |
| Rotate by $\theta$ | $[\cos\theta, -\sin\theta, 0;\ \sin\theta, \cos\theta, 0;\ 0,0,1]$ |
| Shear | $[1, s_v, 0;\ 0,1,0;\ 0,0,1]$ |

**Example.** Rotate the point $(2,0)$ by $90^\circ$, then translate by $(1,1)$. Rotation gives $(0,2)$; translation gives $(1,3)$. The order matters: translating first gives $(3,1)$, which rotates to $(-1,3)$.

**Inverse mapping** (scan the output pixels and ask where each came from) is preferred, because forward mapping can leave holes or put two inputs on one output.

**Image registration** finds this transformation from matching **tie points** in two images of the same scene.

## Probability view

With $n_k$ pixels of level $r_k$ in an $M\times N$ image, $p(r_k) = n_k/MN$. Mean $m=\sum r_k p(r_k)$ and variance $\sigma^2 = \sum (r_k-m)^2 p(r_k)$. Mean measures brightness, variance measures contrast. Transforms are covered in the frequency domain module.

## Worked example: nearest neighbour after scaling

Scale a $2\times2$ image $\begin{bmatrix}10&20\\30&40\end{bmatrix}$ by 2. For each output pixel $(x',y')$, the inverse map gives $(x,y)=(x'/2,y'/2)$; taking the integer part of each picks the source pixel. The result is

$$\begin{bmatrix}10&10&20&20\\10&10&20&20\\30&30&40&40\\30&30&40&40\end{bmatrix}$$

Bilinear interpolation would instead put intermediate values between 10 and 20, giving smoother edges at the cost of slight blur.

## Common mistakes

- Using matrix multiplication where elementwise is meant.
- Letting subtraction clip at zero and losing the negative changes.
- Saying averaging removes any noise. It needs zero mean, uncorrelated noise and aligned images.

## Exam notes

**Memorise:** linearity condition; $\sigma^2/K$; rescaling formula; affine matrices.

**Likely questions**

1. *Is the median filter linear?* No, the median of a sum is not the sum of medians.
2. *How many frames to halve noise standard deviation?* Four.
3. *Use of image subtraction?* Highlights differences, for example blood vessels after dye injection.
