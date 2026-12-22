---
title: "Evaluation of Triple Integrals"
summary: "Iterated triple integrals in Cartesian coordinates, setting limits for solids, and volume by triple integration."
---

# Evaluation of Triple Integrals

## 1. Meaning

$$\iiint_V f(x,y,z)\,dV,\qquad dV=dx\,dy\,dz$$

- $f=1$ gives the **volume** of $V$.
- $f=\rho$ (density) gives the **mass**.

## 2. Setting limits

For a solid between two surfaces:

$$\iiint_V f\,dV=\iint_{D}\left[\int_{z_{low}(x,y)}^{z_{up}(x,y)}f\,dz\right]dx\,dy$$

1. Send a line parallel to the $z$ axis through the solid. It enters on the lower surface and leaves on the upper.
2. Project the solid on the $xy$ plane to get $D$.
3. Set the double integral over $D$ as usual.

Order of limits: **inner** may use two variables, **middle** one, **outer** none.

The order $dz\,dy\,dx$ can be any of six. Choose the one with the simplest projection.

## 3. Worked examples

### Example 1 (easy): a box

$\displaystyle\int_0^1\int_0^2\int_0^3xyz\,dz\,dy\,dx=\int_0^1x\,dx\int_0^2y\,dy\int_0^3z\,dz=\frac12\cdot2\cdot\frac92=\frac92$

### Example 2: over a tetrahedron

Evaluate $\iiint(x+y+z)\,dV$ bounded by $x=0,y=0,z=0$, $x+y+z=1$.

1. $0\le z\le1-x-y$, $0\le y\le1-x$, $0\le x\le1$.
2. Inner: with $s=x+y$, $\displaystyle\int_0^{1-s}(s+z)\,dz=s(1-s)+\frac{(1-s)^2}{2}=\frac{1-s^2}{2}$.
3. Middle: $\displaystyle\int_0^{1-x}\frac{1-(x+y)^2}{2}dy=\frac{(1-x)}{2}-\frac{1-x^3}{6}=\frac{2-3x+x^3}{6}$.
4. Outer: $\dfrac16\left(2-\dfrac32+\dfrac14\right)=\dfrac18$.

### Example 3: volume of a general tetrahedron

Planes $x=0,y=0,z=0$, $\dfrac xa+\dfrac yb+\dfrac zc=1$.

1. $V=\displaystyle\int_0^a\int_0^{b(1-x/a)}\int_0^{c(1-x/a-y/b)}dz\,dy\,dx$.
2. Inner: $c\left(1-\dfrac xa-\dfrac yb\right)$.
3. Middle: with $p=1-x/a$, $c\displaystyle\int_0^{bp}\left(p-\frac yb\right)dy=\frac{bcp^2}{2}$.
4. Outer: $\dfrac{bc}{2}\displaystyle\int_0^a\left(1-\frac xa\right)^2dx=\frac{abc}{6}$.

### Example 4: cylinders intersecting

$\displaystyle\int_0^3\int_0^{\sqrt{9-x^2}}\int_0^{\sqrt{9-x^2}}dz\,dy\,dx$

1. Inner: $\sqrt{9-x^2}$.
2. Middle: $(\sqrt{9-x^2})^2=9-x^2$.
3. Outer: $\displaystyle\int_0^3(9-x^2)\,dx=27-9=18$.

### Example 5: exponential integrand

$I=\displaystyle\int_0^{\ln2}\int_0^x\int_0^{x+y}e^{x+y+z}dz\,dy\,dx$

1. Inner: $e^{x+y}(e^{x+y}-1)=e^{2x+2y}-e^{x+y}$.
2. Middle: $\dfrac{e^{4x}-e^{2x}}{2}-(e^{2x}-e^x)=\dfrac{e^{4x}}{2}-\dfrac{3e^{2x}}{2}+e^x$.
3. Outer: $\left[\dfrac{e^{4x}}{8}-\dfrac{3e^{2x}}{4}+e^x\right]_0^{\ln2}$.
4. Upper: $2-3+2=1$. Lower: $\dfrac18-\dfrac34+1=\dfrac38$. $I=\dfrac58$.

### Example 6 (exam level): a curved solid

Evaluate $\iiint_T y\,dV$ where $T$ is bounded by $x=y^2$, $x=y+2$, $4z=x^2+y^2$ and $z=y+3$.

1. Projection: $y^2=y+2$ gives $y=-1,2$, with $y^2\le x\le y+2$.
2. $z$ from $\dfrac{x^2+y^2}{4}$ to $y+3$.
3. Inner: $y\left(y+3-\dfrac{x^2+y^2}{4}\right)$.
4. Middle, integrate in $x$: $y\left[\left(y+3-\dfrac{y^2}{4}\right)(y+2-y^2)-\dfrac{(y+2)^3-y^6}{12}\right]$.
5. Outer, integrate that polynomial from $-1$ to $2$: $\dfrac{837}{160}$.

### Example 7: octant of a sphere

$\iiint xyz\,dV$ over $x,y,z\ge0$, $x^2+y^2+z^2\le1$.

1. $\displaystyle\int_0^{\sqrt{1-x^2-y^2}}z\,dz=\frac{1-x^2-y^2}{2}$.
2. $\displaystyle\int_0^{\sqrt{1-x^2}}y\,\frac{1-x^2-y^2}{2}dy=\frac{(1-x^2)^2}{8}$.
3. $\displaystyle\int_0^1x\,\frac{(1-x^2)^2}{8}dx=\frac1{48}$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
q = integral3(@(x,y,z) x+y+z, 0, 1, 0, @(x) 1-x, 0, @(x,y) 1-x-y)   % 0.125
```

## 5. Common mistakes

- Using $z$ limits $0$ to $1$ on a tetrahedron. The limits depend on $x,y$.
- Integrating in the wrong order for the limits written.
- Forgetting that the projection $D$ may come from the intersection of the two surfaces.

## Properties and uses

| Quantity | Triple integral |
| :--- | :--- |
| Volume | $\iiint dV$ |
| Mass | $\iiint\rho\,dV$ |
| Centroid | $\bar x=\dfrac1M\iiint x\rho\,dV$ (same for $y,z$) |
| Moment about $z$ axis | $\iiint(x^2+y^2)\rho\,dV$ |
| Average of $f$ | $\dfrac1V\iiint f\,dV$ |

For a box, a product $g(x)h(y)k(z)$ splits into three single integrals.

## Re-describing a solid

For $\displaystyle\int_0^1\int_x^1\int_0^{y-x}f\,dz\,dy\,dx$ the solid is $0\le z\le y-x$, $0\le x\le y\le1$. In the order $dx\,dz\,dy$ it reads $0\le x\le y-z$, $0\le z\le y$, $0\le y\le1$. With $f=1$ the value is $\tfrac16$.

## More worked problems

### Example 8: solid under a slanted roof

Find the volume bounded by $y=x^2$, $z=0$ and $y+z=1$.

1. $0\le z\le1-y$. Projection: $x^2\le y\le1$, $-1\le x\le1$.
2. $V=\displaystyle\int_{-1}^1\int_{x^2}^1(1-y)\,dy\,dx=\int_{-1}^1\frac{(1-x^2)^2}{2}dx$.
3. $=\displaystyle\int_0^1(1-2x^2+x^4)\,dx=1-\frac23+\frac15=\frac{8}{15}$.

### Example 9: mass of a cube with variable density

The unit cube $[0,1]^3$ has density $\rho=x+y+z$.

1. $M=\displaystyle\int_0^1\int_0^1\int_0^1(x+y+z)\,dz\,dy\,dx$.
2. Each of the three terms averages $\tfrac12$ over the cube, so $M=\tfrac32$.
3. $\iiint x\rho\,dV=\displaystyle\iiint(x^2+xy+xz)\,dV=\frac13+\frac14+\frac14=\frac56$.
4. $\bar x=\dfrac{5/6}{3/2}=\dfrac59$, and by symmetry $\bar y=\bar z=\dfrac59$.

The centroid moves from $(0.5,0.5,0.5)$ towards the denser corner.

## Practice set with full solutions

**P1.** $\displaystyle\int_0^1\int_0^{x}\int_0^{y}dz\,dy\,dx$

1. Inner: $y$. Middle: $x^2/2$. Outer: $\tfrac16$.

**P2.** $\displaystyle\int_0^1\int_0^{1}\int_0^{1-x}y\,dz\,dx\,dy$

1. Inner: $y(1-x)$.
2. Then $\displaystyle\int_0^1y\,dy\int_0^1(1-x)\,dx=\tfrac14$.

**P3.** Volume bounded by $z=0$, $z=1-x^2$, $y=0$, $y=2$.

1. $-1\le x\le1$.
2. $V=2\displaystyle\int_{-1}^1(1-x^2)\,dx=\frac83$.

**P4.** $\displaystyle\int_1^e\int_1^{e}\int_1^{e}\frac{dx\,dy\,dz}{xyz}$

1. The integrand separates.
2. Each factor is $\ln e=1$, so the value is $1$.

## Understanding the ideas

**Thinking in slices.** A triple integral can also be read as: take a slice of the solid at height $z$, do a double integral over it, then add the slices. For a solid whose slices are simple shapes this is fastest.

## A longer exam question

Find $\iiint z\,dV$ over the tetrahedron $x,y,z\ge0$, $x+y+z\le1$ by slicing.

1. The slice at height $z$ is a right triangle with legs $1-z$.
2. Its area is $\dfrac{(1-z)^2}{2}$.
3. $\displaystyle\int_0^1z\,\frac{(1-z)^2}{2}dz=\frac12\left(\frac12-\frac23+\frac14\right)=\frac1{24}$.
4. The volume is $\tfrac16$, so the centroid height is $\tfrac14$.

## Exam notes

**Memorise**

- Volume of tetrahedron with intercepts $a,b,c$: $abc/6$.
- Line in $z$, project on $xy$.

**Likely questions**

1. **$\iiint dV$ over the unit cube.** $1$.
2. **$\iiint xy\,dV$ over $x+y+z\le1$ in the first octant.** $\dfrac1{120}$.
3. **How many orders of integration exist?** Six.
