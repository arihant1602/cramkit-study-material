---
title: "Boundary Feature Descriptors"
summary: "Length, diameter, curvature, shape numbers, Fourier descriptors and boundary moments."
---

# Boundary Feature Descriptors

## Simple descriptors

| Descriptor | Definition |
| --- | --- |
| Length | number of steps; for 8-code, $N_{even}+\sqrt2\,N_{odd}$ |
| Diameter | $\max D(p_i,p_j)$ over boundary points |
| Major axis | the line through the diameter's end points |
| Minor axis | perpendicular to it, bounding the shape |
| Eccentricity | major/minor length (or $c/a$ for a fitted ellipse) |
| Basic rectangle | box with sides parallel to these axes |
| Curvature | rate of change of slope; sign shows convex or concave |

**Example.** 8-code $0\,0\,1\,2\,4\,4\,5\,6$: even codes 6, odd codes 2, length $6+2\sqrt2=8.83$.

## Shape numbers

The **shape number** is the first difference of smallest magnitude. Its **order** is the number of digits (even for closed 4-code shapes). For the $3\times2$ rectangle, the shape number is $0030030303$, order 10.

To compare shapes, compute shape numbers at orders 4, 6, 8, ...; the **degree of similarity** is the largest order at which they still agree.

## Fourier descriptors

Treat each boundary point as a complex number $s(k)=x(k)+jy(k)$, $k=0..K-1$:

$$a(u)=\sum_{k=0}^{K-1}s(k)e^{-j2\pi uk/K}, \qquad s(k)=\frac1K\sum_{u=0}^{K-1}a(u)e^{j2\pi uk/K}$$

The $a(u)$ are the descriptors. Keeping only the few lowest frequency ones gives a smooth approximation; higher ones add corners.

**Worked example.** Square corners $(0,0),(2,0),(2,2),(0,2)$: $s=\{0,\,2,\,2+2j,\,2j\}$.

- $a(0)=4+4j$ (four times the centroid $1+j$)
- $a(1)=-4-4j$
- $a(2)=0$, $a(3)=0$

Keeping just $a(0),a(1)$ rebuilds all four points exactly, so two numbers describe this shape.

| Change to the shape | Effect on $a(u)$ |
| --- | --- |
| Translation | only $a(0)$ |
| Rotation by $\theta$ | all multiplied by $e^{j\theta}$ |
| Scaling by $\alpha$ | all multiplied by $\alpha$ |
| New start point | phase factor growing with $u$ |

So $\lvert a(u)\rvert/\lvert a(1)\rvert$ for $u\ge1$ is invariant to all four.

## Statistical moments of a boundary

Turn a boundary segment into a 1D function $g(r)$ (distance from the chord), treat its normalised values as a histogram or density, and compute

$$m=\sum_i v_ip(v_i), \qquad \mu_n=\sum_i (v_i-m)^n p(v_i)$$

$\mu_2$ measures spread, $\mu_3$ asymmetry. A few moments describe the shape and are independent of orientation.

## Choosing

| Need | Descriptor |
| --- | --- |
| Quick size check | length, diameter |
| Elongation | eccentricity |
| Match shapes | shape numbers, Fourier descriptors |
| Noisy boundary | low order Fourier descriptors |

## Matching two shapes

Suppose two objects have normalised Fourier magnitudes $(0.40, 0.10)$ and $(0.38, 0.12)$ for two chosen coefficients. The Euclidean distance is $\sqrt{0.02^2+0.02^2}=0.028$, so they are close. An object with $(0.10,0.30)$ is at distance 0.36 from the first and belongs to a different class. A nearest prototype classifier built on a few such numbers is often enough for recognising machine parts or leaf species.

## Common mistakes

- Using pixel count as the length of a diagonal boundary.
- Expecting $a(0)$ to be translation invariant.

## Exam notes

**Memorise:** shape number definition, Fourier descriptor equations and invariances.

**Likely questions**

1. *Order of a shape number?* Number of digits.
2. *Why complex numbers?* The 2D boundary becomes a 1D sequence.
3. *Effect of dropping high frequency descriptors?* Fine detail is smoothed away.
