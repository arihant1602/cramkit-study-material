---
title: "Discrete Cosine Transform"
summary: "DCT definition, the 4x4 kernel matrix, computing a transform and why DCT compacts energy."
---

# Discrete Cosine Transform

## Idea

The DCT also splits a signal into frequencies, but uses only **cosines**, so the result is **real**. It packs most of the energy into a few low frequency numbers, which is why JPEG uses it.

## Definition (DCT-II, orthonormal)

$$C(u)=\alpha(u)\sum_{x=0}^{N-1}f(x)\cos\frac{(2x+1)u\pi}{2N}, \quad \alpha(0)=\sqrt{\tfrac1N},\ \alpha(u>0)=\sqrt{\tfrac2N}$$

2D:

$$C(u,v)=\alpha(u)\alpha(v)\sum_x\sum_y f(x,y)\cos\frac{(2x+1)u\pi}{2N}\cos\frac{(2y+1)v\pi}{2N}$$

In matrix form with kernel matrix $A(u,x)=\alpha(u)\cos\frac{(2x+1)u\pi}{2N}$:

$$T = A f A^T, \qquad f = A^T T A \quad (A \text{ is orthogonal})$$

## Deriving the 4x4 kernel

$N=4$: $\alpha(0)=0.5$, $\alpha(u>0)=\sqrt{0.5}=0.7071$, angles $(2x+1)u\pi/8$.

- Row 0: $0.5\cos 0 = 0.5$ for all $x$.
- Row 1: $0.7071\cos(22.5^\circ, 67.5^\circ, 112.5^\circ, 157.5^\circ)$.
- Row 2: $0.7071\cos(45^\circ,135^\circ,225^\circ,315^\circ)$.
- Row 3: $0.7071\cos(67.5^\circ,202.5^\circ,337.5^\circ,472.5^\circ)$.

$$A=\begin{bmatrix}0.5&0.5&0.5&0.5\\0.6533&0.2706&-0.2706&-0.6533\\0.5&-0.5&-0.5&0.5\\0.2706&-0.6533&0.6533&-0.2706\end{bmatrix}$$

## Worked example 1: 1D

$f=\{8,6,4,2\}$ gives $C = A f = \{10,\ 4.461,\ 0,\ 0.317\}$. A smooth ramp needs essentially two numbers.

## Worked example 2: 2D

$$f=\begin{bmatrix}5&5&3&3\\5&5&3&3\\2&2&4&4\\2&2&4&4\end{bmatrix}$$

**Step 1, rows** ($fA^T$):

$$\begin{bmatrix}8&1.848&0&-0.765\\8&1.848&0&-0.765\\6&-1.848&0&0.765\\6&-1.848&0&0.765\end{bmatrix}$$

**Step 2, columns** ($A$ times the above):

$$T=\begin{bmatrix}14&0&0&0\\1.848&3.414&0&-1.414\\0&0&0&0\\-0.765&-1.414&0&0.586\end{bmatrix}$$

Check: $T(0,0) = (\text{sum of pixels})/N = 56/4 = 14$. Only 7 of the 16 coefficients are nonzero.

## DCT against DFT

| | DFT | DCT |
| --- | --- | --- |
| Basis | complex exponentials | real cosines |
| Output | complex | real |
| Implied extension | periodic | even mirrored, then periodic |
| Boundary jumps | cause high frequencies | reduced |
| Energy compaction | good | better |
| Used in | frequency domain filtering | JPEG, MPEG |

The DCT's mirrored extension avoids an artificial step at block edges, so fewer large high frequency coefficients appear and **blocking** is reduced.

## Worked example 3: reconstruction from few coefficients

Take the 1D result $C=\{10,4.461,0,0.317\}$ for $f=\{8,6,4,2\}$. Keep only $C(0)$ and $C(1)$:

$$\hat f(x)=0.5(10)+4.461\times\{0.6533,0.2706,-0.2706,-0.6533\}=\{7.91,6.21,3.79,2.09\}$$

The largest error is 0.21, using half the numbers. This is the principle behind discarding high frequency coefficients.

## Basis images

The inverse transform writes a block as a weighted sum of fixed patterns, $f=\sum_{u,v}T(u,v)\,S_{uv}$, where $S_{uv}$ is the outer product of rows $u$ and $v$ of $A$. $S_{00}$ is flat; $S_{01}$ changes once from left to right; $S_{10}$ changes once from top to bottom; $S_{33}$ is the finest checkerboard. Each coefficient says how much of that pattern the block contains. In the 2D example above, the large entry at $(1,1)$ reflects the diagonal arrangement of the two bright quadrants.

## Common mistakes

- Using $\alpha(0)$ for every row.
- Computing $A^T f A$ (that is the inverse).
- Working in radians with degree values.

## Exam notes

**Memorise:** formula, $\alpha(u)$, the $4\times4$ matrix (or how to build it), $T=AfA^T$.

**Likely questions**

1. *Why is DCT preferred for compression?* Real output and strong energy compaction with fewer block edge artefacts.
2. *Is DCT separable?* Yes, rows then columns.
3. *DC coefficient of a $4\times4$ block of all 10s?* $40$, and all others 0.
