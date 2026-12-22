---
title: "Change of Variables and Polar Coordinates"
summary: "The Jacobian change of variables formula and the switch between Cartesian and polar coordinates in double integrals."
---

# Change of Variables and Polar Coordinates

## 1. General change of variables

Put $x=x(u,v)$, $y=y(u,v)$, mapping region $R'$ one to one onto $R$. Then

$$\iint_R f(x,y)\,dx\,dy=\iint_{R'}f\big(x(u,v),y(u,v)\big)\,\left\vert\frac{\partial(x,y)}{\partial(u,v)}\right\vert du\,dv$$

The Jacobian is the area stretch factor. Change **three** things: integrand, limits and area element.

## 2. Polar coordinates

$$x=r\cos\theta,\quad y=r\sin\theta,\quad x^2+y^2=r^2,\quad dx\,dy=r\,dr\,d\theta$$

**Why $r$:** a small polar cell has sides $dr$ and $r\,d\theta$.

| Cartesian boundary | Polar form |
| :--- | :--- |
| $x^2+y^2=a^2$ | $r=a$ |
| $x^2+y^2=2ax$ | $r=2a\cos\theta$ |
| $x^2+y^2=2ay$ | $r=2a\sin\theta$ |
| $x=a$ | $r=a\sec\theta$ |
| $y=x$ | $\theta=\pi/4$ |

Use polar when the region is circular or the integrand contains $x^2+y^2$.

## 3. Worked examples

### Example 1 (easy): the Gaussian

Evaluate $\iint e^{-(x^2+y^2)}dx\,dy$ over the first quadrant.

1. $0\le r<\infty$, $0\le\theta\le\pi/2$.
2. $\displaystyle\int_0^{\pi/2}\int_0^\infty e^{-r^2}r\,dr\,d\theta=\frac\pi2\cdot\frac12=\frac\pi4$.
3. The integral is also $\left(\int_0^\infty e^{-x^2}dx\right)^2$, so $\displaystyle\int_0^\infty e^{-x^2}dx=\frac{\sqrt\pi}{2}$.

### Example 2: a sector between a line and a circle

$I=\displaystyle\int_0^1\int_x^{\sqrt{2-x^2}}(x+2y)\,dy\,dx$

1. Region: $0\le r\le\sqrt2$, $\pi/4\le\theta\le\pi/2$.
2. $I=\displaystyle\int_{\pi/4}^{\pi/2}(\cos\theta+2\sin\theta)\,d\theta\int_0^{\sqrt2}r^2dr$.
3. Angle part: $\left(1-\dfrac{\sqrt2}{2}\right)+2\cdot\dfrac{\sqrt2}{2}=1+\dfrac{\sqrt2}{2}$.
4. Radial part: $\dfrac{2\sqrt2}{3}$.
5. $I=\dfrac{2(1+\sqrt2)}{3}$.

### Example 3: between two circles

Evaluate $\iint r^3\,dr\,d\theta$ between $r=2b\cos\theta$ and $r=2a\cos\theta$, $b<a$.

1. $-\pi/2\le\theta\le\pi/2$, $2b\cos\theta\le r\le2a\cos\theta$.
2. Inner: $4(a^4-b^4)\cos^4\theta$.
3. $\displaystyle\int_{-\pi/2}^{\pi/2}\cos^4\theta\,d\theta=\frac{3\pi}{8}$.
4. Result $\dfrac{3\pi}{2}(a^4-b^4)$.

Note: the integrand given is already in polar form, so no extra $r$ is added.

### Example 4: quarter annulus

Evaluate $\iint 2xy\,dA$ in the first quadrant between circles of radius 2 and 5.

1. $2xy\,dA=2r^2\sin\theta\cos\theta\cdot r\,dr\,d\theta$.
2. $\displaystyle\int_0^{\pi/2}\sin2\theta\,d\theta=1$.
3. $\displaystyle\int_2^5r^3dr=\frac{625-16}{4}=\frac{609}{4}$.
4. Result $\dfrac{609}{4}$.

### Example 5: area of a cardioid

$r=a(1+\cos\theta)$.

1. $A=\displaystyle\int_0^{2\pi}\int_0^{a(1+\cos\theta)}r\,dr\,d\theta=\frac{a^2}{2}\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,d\theta$.
2. The integrals are $2\pi,0,\pi$.
3. $A=\dfrac{3\pi a^2}{2}$.

### Example 6 (exam level): an ellipse

Evaluate $\iint_R\sqrt{1-\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}}\,dx\,dy$ inside $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.

1. Put $x=ar\cos\theta$, $y=br\sin\theta$. Then $J=abr$.
2. Region becomes $0\le r\le1$, $0\le\theta\le2\pi$.
3. $I=ab\displaystyle\int_0^{2\pi}\int_0^1\sqrt{1-r^2}\,r\,dr\,d\theta=ab\cdot2\pi\cdot\frac13=\frac{2\pi ab}{3}$.

### Example 7: a linear substitution

Evaluate $\iint(x+y)^2dA$ over the parallelogram $1\le x+y\le3$, $-1\le x-y\le1$.

1. $u=x+y$, $v=x-y$. Then $\dfrac{\partial(u,v)}{\partial(x,y)}=-2$, so $dx\,dy=\tfrac12du\,dv$.
2. $I=\displaystyle\int_{-1}^1\int_1^3\frac{u^2}{2}du\,dv=\frac{26}{3}$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
f = @(th, r) (r.*cos(th) + 2*r.*sin(th)).*r;
q = integral2(f, pi/4, pi/2, 0, sqrt(2))   % 1.6095
```

## 5. Common mistakes

- Forgetting the extra $r$.
- Using $0\le\theta\le2\pi$ for $r=2a\cos\theta$. It traces once for $-\pi/2\le\theta\le\pi/2$.
- Dropping the absolute value of the Jacobian.
- Inverting the Jacobian: if $u,v$ are given in terms of $x,y$, use $1/\left\vert\partial(u,v)/\partial(x,y)\right\vert$.

## Why the Jacobian appears

A tiny rectangle $du\times dv$ maps to a tiny parallelogram with edges $\mathbf r_u\,du$ and $\mathbf r_v\,dv$, where $\mathbf r=(x,y)$. Its area is $\vert\mathbf r_u\times\mathbf r_v\vert\,du\,dv=\vert x_uy_v-x_vy_u\vert\,du\,dv$, which is $\vert J\vert\,du\,dv$.

## Finding polar limits

1. Draw the region.
2. Send a ray from the origin at angle $\theta$.
3. $r$ goes from where the ray enters to where it leaves.
4. $\theta$ goes from the first ray that touches the region to the last.

## More worked problems

### Example 8: logarithmic integrand

$I=\displaystyle\int_0^{a/\sqrt2}\int_y^{\sqrt{a^2-y^2}}\ln(x^2+y^2)\,dx\,dy$, with $a>0$.

1. Region: the sector $0\le\theta\le\pi/4$, $0\le r\le a$.
2. $I=\dfrac\pi4\displaystyle\int_0^a2r\ln r\,dr$.
3. $\displaystyle\int_0^a2r\ln r\,dr=a^2\ln a-\frac{a^2}{2}$ (by parts; $r^2\ln r\to0$ at $0$).
4. $I=\dfrac{\pi a^2}{4}\left(\ln a-\dfrac12\right)$.

### Example 9: inside one circle, outside another

Area inside $r=2a\cos\theta$ and outside $r=a$.

1. Intersection: $\cos\theta=\tfrac12$, $\theta=\pm\pi/3$.
2. $A=\displaystyle\int_{-\pi/3}^{\pi/3}\int_a^{2a\cos\theta}r\,dr\,d\theta=\frac{a^2}{2}\int_{-\pi/3}^{\pi/3}(4\cos^2\theta-1)\,d\theta$.
3. $4\cos^2\theta-1=1+2\cos2\theta$.
4. $A=a^2\left(\dfrac\pi3+\dfrac{\sqrt3}{2}\right)$.

## Quick reference for the angle integrals

| Integral | from $0$ to $\pi/2$ | from $0$ to $2\pi$ |
| :--- | :-: | :-: |
| $\int\cos^2\theta\,d\theta$ | $\pi/4$ | $\pi$ |
| $\int\cos^3\theta\,d\theta$ | $2/3$ | $0$ |
| $\int\cos^4\theta\,d\theta$ | $3\pi/16$ | $3\pi/4$ |
| $\int\sin\theta\cos\theta\,d\theta$ | $1/2$ | $0$ |

The first quarter values come from **Wallis' formula**. For even $n$, $\int_0^{\pi/2}\cos^n\theta\,d\theta=\dfrac{(n-1)(n-3)\cdots1}{n(n-2)\cdots2}\cdot\dfrac\pi2$. For odd $n$ the last factor $\pi/2$ is dropped.

## Practice set with full solutions

**P1.** $\iint(x^2+y^2)\,dA$ over $x^2+y^2\le4$.

1. $\displaystyle\int_0^{2\pi}\int_0^2r^3dr\,d\theta=8\pi$.

**P2.** $\displaystyle\int_0^1\int_0^{\sqrt{1-x^2}}\frac{dy\,dx}{1+x^2+y^2}$

1. Quarter disc: $\displaystyle\int_0^{\pi/2}\int_0^1\frac{r}{1+r^2}dr\,d\theta$.
2. $=\dfrac\pi2\cdot\dfrac{\ln2}{2}=\dfrac{\pi\ln2}{4}$.

**P3.** Area of one petal of $r=\sin2\theta$.

1. $0\le\theta\le\pi/2$.
2. $\displaystyle\frac12\int_0^{\pi/2}\sin^22\theta\,d\theta=\frac\pi8$.

**P4.** Volume under $z=4-x^2-y^2$ above $z=0$.

1. $\displaystyle\int_0^{2\pi}\int_0^2(4-r^2)\,r\,dr\,d\theta=2\pi(8-4)=8\pi$.

## A longer exam question

Evaluate $\iint\dfrac{x^2y^2}{x^2+y^2}\,dA$ over the annulus $a^2\le x^2+y^2\le b^2$.

1. Integrand: $\dfrac{r^4\cos^2\theta\sin^2\theta}{r^2}=r^2\cos^2\theta\sin^2\theta$.
2. Area element $r\,dr\,d\theta$.
3. $\displaystyle\int_0^{2\pi}\cos^2\theta\sin^2\theta\,d\theta=\frac\pi4$.
4. $\displaystyle\int_a^br^3dr=\frac{b^4-a^4}{4}$.
5. Result $\dfrac{\pi(b^4-a^4)}{16}$.

## Exam notes

**Memorise**

- $dA=r\,dr\,d\theta$. Ellipse: $J=abr$.
- $\int_0^{\pi/2}\cos^4\theta\,d\theta=3\pi/16$.

**Likely questions**

1. **Area of the disc via polar.** $\int_0^{2\pi}\int_0^a r\,dr\,d\theta=\pi a^2$.
2. **$\iint\dfrac{x}{y}$ type over $x^2+y^2\le4$, $x\ge0$: what is $\iint xy\,dA$?** $0$ by symmetry in $y$.
3. **Evaluate $\int_{-\infty}^{\infty}e^{-x^2}dx$.** $\sqrt\pi$.
