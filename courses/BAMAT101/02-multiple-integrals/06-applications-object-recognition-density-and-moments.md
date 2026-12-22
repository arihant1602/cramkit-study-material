---
title: "Applications: Object Recognition, Density and Image Moments"
summary: "Mass, centroid and moments of a lamina, image moments and their behaviour under change of variables."
---

# Applications: Object Recognition, Density and Image Moments

## 1. Density and moments of a lamina

For density $\rho(x,y)$ on a region $R$:

| Quantity | Formula |
| :--- | :--- |
| Mass | $M=\iint\rho\,dA$ |
| First moments | $M_x=\iint y\rho\,dA$, $\;M_y=\iint x\rho\,dA$ |
| Centroid | $(\bar x,\bar y)=(M_y/M,\;M_x/M)$ |
| Moments of inertia | $I_x=\iint y^2\rho\,dA$, $\;I_y=\iint x^2\rho\,dA$, $\;I_0=I_x+I_y$ |

## 2. Image moments

A grayscale image is a density $I(x,y)$ on pixels. Sums replace integrals:

$$m_{pq}=\sum_x\sum_y x^py^qI(x,y)$$

- $m_{00}$: total intensity (area for a binary shape).
- Centroid $\bar x=m_{10}/m_{00}$, $\bar y=m_{01}/m_{00}$.
- **Central moments** $\mu_{pq}=\sum(x-\bar x)^p(y-\bar y)^qI$ do not change when the object shifts.
- Orientation of the main axis: $\theta=\tfrac12\,\mathrm{atan2}(2\mu_{11},\,\mu_{20}-\mu_{02})$.

## 3. Change of variables in recognition

An object may be rotated, scaled or sheared: $\mathbf x'=A\mathbf x+\mathbf b$. Then $dx'\,dy'=\vert\det A\vert\,dx\,dy$.

| Transform | Area factor |
| :--- | :--- |
| Translation | $1$ |
| Rotation | $1$ |
| Uniform scaling by $s$ | $s^2$ |
| Shear | $1$ |

So normalising central moments by a power of $m_{00}$ gives scale invariant features: $\eta_{pq}=\mu_{pq}/\mu_{00}^{1+(p+q)/2}$.

## 4. Worked examples

### Example 1: centroid of a triangular plate

$\rho=x+y$ on $x,y\ge0$, $x+y\le1$.

1. $M=\displaystyle\int_0^1\int_0^{1-x}(x+y)\,dy\,dx=\frac13$.
2. $M_y=\iint x(x+y)\,dA=\dfrac18$, and by symmetry $M_x=\dfrac18$.
3. Centroid $=\left(\dfrac38,\dfrac38\right)$.
4. $I_x=\iint y^2(x+y)\,dA=\dfrac1{15}$.

### Example 2: semicircular plate

Upper half disc of radius 2, density $\rho=\sqrt{x^2+y^2}$.

1. $M=\displaystyle\int_0^\pi\int_0^2r\cdot r\,dr\,d\theta=\frac{8\pi}{3}$.
2. $M_x=\displaystyle\int_0^\pi\sin\theta\,d\theta\int_0^2r^3dr=2\cdot4=8$.
3. $\bar y=\dfrac{3}{\pi}$ and $\bar x=0$ by symmetry.
4. $I_0=\displaystyle\int_0^\pi\int_0^2r^2\cdot r\cdot r\,dr\,d\theta=\frac{32\pi}{5}$.

### Example 3: moments of a small image

Pixel values, rows are $y=0,1,2$ and columns $x=0,1,2$:

| $y$ \ $x$ | 0 | 1 | 2 |
| :-: | :-: | :-: | :-: |
| 0 | 0 | 1 | 2 |
| 1 | 1 | 2 | 1 |
| 2 | 2 | 1 | 0 |

1. $m_{00}=10$, $m_{10}=10$, $m_{01}=10$, so centroid $(1,1)$.
2. $\mu_{20}=6$, $\mu_{02}=6$, $\mu_{11}=-4$.
3. $\theta=\tfrac12\,\mathrm{atan2}(-8,0)=-45^\circ$. The bright line runs from top right to bottom left (with $y$ downward).

```python
import numpy as np

img = np.array([[0, 1, 2], [1, 2, 1], [2, 1, 0]])
Y, X = np.mgrid[0:3, 0:3]
m00 = img.sum()
xc, yc = (X*img).sum()/m00, (Y*img).sum()/m00
mu = lambda p, q: (((X-xc)**p)*((Y-yc)**q)*img).sum()
theta = 0.5*np.degrees(np.arctan2(2*mu(1, 1), mu(2, 0) - mu(0, 2)))
print(int(m00), float(xc), float(yc))
print(float(mu(2, 0)), float(mu(0, 2)), float(mu(1, 1)), float(theta))
```

```text
10 1.0 1.0
6.0 6.0 -4.0 -45.0
```

### Example 4: an elliptical object

Evaluate $\iint(x+y)^2dA$ over $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\le1$.

1. $x=ar\cos\theta$, $y=br\sin\theta$, $J=abr$.
2. Integrand: $r^2(a\cos\theta+b\sin\theta)^2$.
3. $\displaystyle\int_0^{2\pi}(a\cos\theta+b\sin\theta)^2d\theta=\pi(a^2+b^2)$ and $\displaystyle\int_0^1r^3dr=\frac14$.
4. Result $\dfrac{\pi ab}{4}(a^2+b^2)$.

This is $I_y+2I_{xy}+I_x$ with $I_{xy}=0$ by symmetry.

### Example 5: normalising a distorted region

Find the area and $\iint x^2dA$ for $1\le xy\le4$, $1\le y/x\le2$ in the first quadrant.

1. $u=xy$, $v=y/x$. $\dfrac{\partial(u,v)}{\partial(x,y)}=\dfrac{2y}{x}=2v$, so $dA=\dfrac{du\,dv}{2v}$.
2. Area $=\displaystyle\int_1^2\int_1^4\frac{du\,dv}{2v}=\frac32\ln2$.
3. $x^2=u/v$, so $\iint x^2dA=\displaystyle\int_1^2\int_1^4\frac{u}{2v^2}du\,dv=\frac{15}{4}\cdot\frac12=\frac{15}{8}$.

## 5. Common mistakes

- Swapping $M_x$ and $M_y$: $\bar x$ uses the moment with $x$ inside.
- Using $\mathrm{atan}$ instead of $\mathrm{atan2}$, which loses the quadrant.
- Forgetting $\vert\det A\vert$ when comparing moments of a scaled object.

## Why $\mu_{20}+\mu_{02}$ survives rotation

Rotate by angle $\alpha$: $x'=x\cos\alpha-y\sin\alpha$, $y'=x\sin\alpha+y\cos\alpha$, with coordinates measured from the centroid.

1. $x'^2+y'^2=x^2+y^2$.
2. $dx'\,dy'=dx\,dy$ because the Jacobian is $1$.
3. So $\mu'_{20}+\mu'_{02}=\mu_{20}+\mu_{02}$.

Its scale normalised form $\eta_{20}+\eta_{02}$ is the first of Hu's moment invariants. For the image in Example 3, $\eta_{20}=\eta_{02}=6/10^2=0.06$, so the value is $0.12$.

```mermaid
flowchart LR
    A["Image"] --> B["Threshold to a shape"]
    B --> C["Moments and centroid"]
    C --> D["Central and normalised moments"]
    D --> E["Compare with stored features"]
```

## Another worked problem

### Example 6: inertia of a uniform rectangle

Plate $-a/2\le x\le a/2$, $-b/2\le y\le b/2$, density $\rho$.

1. $M=\rho ab$.
2. $I_x=\rho\displaystyle\int_{-a/2}^{a/2}\int_{-b/2}^{b/2}y^2\,dy\,dx=\rho\,a\,\frac{b^3}{12}=\frac{Mb^2}{12}$.
3. $I_y=\dfrac{Ma^2}{12}$, so $I_0=\dfrac{M(a^2+b^2)}{12}$.

## Practice set with full solutions

**P1.** A $2\times2$ binary image has all four pixels equal to $1$, at $x,y\in\{0,1\}$. Find $m_{00}$, the centroid and $\mu_{20}$.

1. $m_{00}=4$, centroid $(0.5,0.5)$.
2. $\mu_{20}=4\times0.25=1$.

**P2.** Mass of the unit disc with $\rho=1-r^2$.

1. $2\pi\displaystyle\int_0^1(1-r^2)\,r\,dr=\frac\pi2$.

**P3.** A shape of area $5$ is mapped by $A=\begin{bmatrix}2&1\\0&3\end{bmatrix}$. New area?

1. $\det A=6$, so the area is $30$.

**P4.** Centroid of the region under $y=1-x^2$, $y\ge0$.

1. Area $\tfrac43$.
2. $\iint y\,dA=\displaystyle\int_{-1}^1\frac{(1-x^2)^2}{2}dx=\frac8{15}$.
3. $\bar y=\tfrac25$ and $\bar x=0$ by symmetry.

## Understanding the ideas

**Why moments describe shape.** Low order moments give size and position. Second order moments give how spread out the object is and along which direction. Higher ones capture asymmetry. A recogniser compares a few such numbers instead of thousands of pixels.

## A longer exam question

Find the principal axis angle of points of equal intensity at $(0,0)$, $(1,1)$, $(2,2)$.

1. Centroid $(1,1)$.
2. $\mu_{20}=1+0+1=2$, $\mu_{02}=2$, $\mu_{11}=2$.
3. $\theta=\tfrac12\,\mathrm{atan2}(4,0)=45^\circ$.
4. That matches the line $y=x$ on which the points lie.

## Exam notes

**Memorise**

- Mass, centroid and inertia formulas.
- $m_{pq}$, $\mu_{pq}$ and the orientation angle.

**Likely questions**

1. **Why use central moments?** They are unchanged by translation.
2. **Effect of doubling an object's size on its area moment $m_{00}$.** It becomes 4 times.
3. **Centroid of a uniform semicircle of radius $a$.** $\bar y=4a/(3\pi)$.
