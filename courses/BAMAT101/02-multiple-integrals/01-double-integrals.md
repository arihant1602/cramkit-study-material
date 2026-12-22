---
title: "Evaluation of Double Integrals"
summary: "Meaning of a double integral, Fubini theorem, iterated integration over rectangles and general regions, area and volume."
---

# Evaluation of Double Integrals

## 1. The idea

Cut a region $R$ into tiny rectangles of area $\Delta A$. Multiply each area by the value of $f$ there and add:

$$\iint_R f(x,y)\,dA=\lim_{\Delta A\to0}\sum f(x_i,y_i)\,\Delta A_i$$

| Choice of $f$ | Meaning |
| :--- | :--- |
| $1$ | area of $R$ |
| height $z\ge0$ | volume under the surface |
| density $\rho$ | mass of the plate |

## 2. Iterated integrals (Fubini)

If $f$ is continuous on $R$, integrate one variable at a time.

**Type I (vertical strip):** $a\le x\le b$, $g_1(x)\le y\le g_2(x)$.

$$\iint_R f\,dA=\int_a^b\int_{g_1(x)}^{g_2(x)}f\,dy\,dx$$

**Type II (horizontal strip):** $c\le y\le d$, $h_1(y)\le x\le h_2(y)$.

$$\iint_R f\,dA=\int_c^d\int_{h_1(y)}^{h_2(y)}f\,dx\,dy$$

- **Outer limits are always constants.**
- Inner limits may depend on the outer variable only.
- For a rectangle with $f=g(x)h(y)$, the integral splits into $\int g\,dx\cdot\int h\,dy$.

## 3. How to set the limits

1. Draw the curves and find their intersection points.
2. Choose a strip direction.
3. Inner limits: where the strip **enters** and **leaves** the region.
4. Outer limits: the smallest and largest value the strip can take.

## 4. Worked examples

### Example 1 (easy): a rectangle

$\displaystyle\int_0^2\int_0^1(x^2+2y)\,dy\,dx$

1. Inner: $\left[x^2y+y^2\right]_0^1=x^2+1$.
2. Outer: $\left[\dfrac{x^3}{3}+x\right]_0^2=\dfrac83+2=\dfrac{14}{3}$.

### Example 2: region between two curves

Evaluate $\iint_R x^2\,dA$ where $R$ lies between $y=x$ and $y=x^2$.

1. Intersections: $x^2=x$ gives $x=0,1$. On $(0,1)$ the line is above the parabola.
2. $\displaystyle\int_0^1\int_{x^2}^{x}x^2\,dy\,dx=\int_0^1x^2(x-x^2)\,dx$.
3. $=\dfrac14-\dfrac15=\dfrac1{20}$.

### Example 3: choosing the strip

Evaluate $\iint_R e^{x^2}dA$ for $R:\;2y\le x\le2,\;0\le y\le1$.

1. $e^{x^2}$ has no elementary antiderivative in $x$, so integrate $y$ first.
2. The triangle is $0\le x\le2$, $0\le y\le x/2$.
3. $\displaystyle\int_0^2\int_0^{x/2}e^{x^2}dy\,dx=\int_0^2\frac x2e^{x^2}dx$.
4. $=\left[\dfrac14e^{x^2}\right]_0^2=\dfrac{e^4-1}{4}$.

### Example 4: volume on a parabolic base

Find the volume of the column on the region common to $y^2=x$ and $x^2=y$, cut off by $z=12+y-x^2$.

1. Region: $0\le x\le1$, $x^2\le y\le\sqrt x$.
2. Inner: $\displaystyle\int_{x^2}^{\sqrt x}(12+y-x^2)\,dy=(12-x^2)(\sqrt x-x^2)+\frac{x-x^4}{2}$.
3. Expand: $12x^{1/2}-12x^2-x^{5/2}+x^4+\dfrac x2-\dfrac{x^4}{2}$.
4. Integrate from 0 to 1: $8-4-\dfrac27+\dfrac15+\dfrac14-\dfrac1{10}$.
5. $V=\dfrac{569}{140}$.

### Example 5 (exam level): area and centroid

Find the area and centroid of the region between $y=x^2$ and $y=x+2$.

1. $x^2=x+2$ gives $x=-1,2$.
2. $A=\displaystyle\int_{-1}^{2}(x+2-x^2)\,dx=\frac92$.
3. $\iint x\,dA=\displaystyle\int_{-1}^2x(x+2-x^2)\,dx=\frac94$.
4. $\iint y\,dA=\displaystyle\int_{-1}^2\frac{(x+2)^2-x^4}{2}\,dx=\frac{36}{5}$.
5. Centroid $=\left(\dfrac{9/4}{9/2},\,\dfrac{36/5}{9/2}\right)=\left(\dfrac12,\dfrac85\right)$.

### Example 6: volume under a plane

Volume in the first octant under $2x+3y+z=6$.

1. Base: triangle $x,y\ge0$, $2x+3y\le6$.
2. $V=\displaystyle\int_0^3\int_0^{(6-2x)/3}(6-2x-3y)\,dy\,dx$.
3. Inner: $\dfrac{(6-2x)^2}{6}$.
4. Outer: $\displaystyle\int_0^3\frac{(6-2x)^2}{6}dx=6$.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
syms x y
V = int(int(6-2*x-3*y, y, 0, (6-2*x)/3), x, 0, 3)      % 6
q = integral2(@(x,y) x.^2, 0, 1, @(x) x.^2, @(x) x)    % 0.05
```

A numerical check in Python:

```python
from scipy.integrate import dblquad

value, err = dblquad(lambda y, x: x**2, 0, 1, lambda x: x**2, lambda x: x)
print(round(value, 6))
```

```text
0.05
```

## 6. Common mistakes

- Putting a variable in an **outer** limit.
- Swapping which curve is lower. Test one point.
- Using $\int\int f\,dy\,dx$ over a region that needs two pieces, as one piece.
- Forgetting that the inner integral treats the outer variable as a constant.

## Properties used in problems

| Property | Statement |
| :--- | :--- |
| Linearity | $\iint(af+bg)\,dA=a\iint f\,dA+b\iint g\,dA$ |
| Additivity | $\iint_{R_1\cup R_2}=\iint_{R_1}+\iint_{R_2}$ for non-overlapping pieces |
| Order | $f\le g$ on $R$ gives $\iint f\,dA\le\iint g\,dA$ |
| Average value | $\bar f=\dfrac{1}{\text{Area}(R)}\iint_R f\,dA$ |

**Symmetry shortcut:** if $R$ is symmetric about the $y$ axis and $f$ is odd in $x$, the integral is $0$. If $f$ is even in $x$, it is twice the integral over the right half.

**Why iteration works:** fix $x$ and integrate in $y$. That gives the area $A(x)$ of the vertical slice of the solid. Adding slices, $\int A(x)\,dx$, gives the volume.

## More worked problems

### Example 7: average value

Average of $f=xy$ over the square $[0,2]\times[0,2]$.

1. $\displaystyle\int_0^2x\,dx\int_0^2y\,dy=2\cdot2=4$.
2. Area $=4$, so $\bar f=1$.

### Example 8: variable limit in the integrand

$\displaystyle\int_0^\pi\int_0^x\sin y\,dy\,dx$

1. Inner: $[-\cos y]_0^x=1-\cos x$.
2. Outer: $[x-\sin x]_0^\pi=\pi$.

## Practice set with full solutions

**P1.** $\displaystyle\int_1^2\int_0^3x^2y\,dx\,dy$

1. Inner: $\left[\tfrac{x^3}{3}y\right]_0^3=9y$.
2. Outer: $\tfrac92(4-1)=\tfrac{27}{2}$.

**P2.** $\iint_R xy\,dA$, $R$ bounded by $x=0$, $y=0$, $x+y=1$.

1. $\displaystyle\int_0^1x\,\frac{(1-x)^2}{2}dx$.
2. $=\tfrac12\left(\tfrac12-\tfrac23+\tfrac14\right)=\tfrac1{24}$.

**P3.** Area between $y^2=4x$ and $x^2=4y$.

1. They meet at $(0,0)$ and $(4,4)$.
2. $A=\displaystyle\int_0^4\left(2\sqrt x-\frac{x^2}{4}\right)dx=\frac{32}{3}-\frac{16}{3}=\frac{16}{3}$.

**P4.** $\displaystyle\int_0^1\int_0^{x^2}e^{y/x}\,dy\,dx$

1. Inner: $\left[x\,e^{y/x}\right]_0^{x^2}=x(e^x-1)$.
2. $\displaystyle\int_0^1(xe^x-x)\,dx=1-\tfrac12=\tfrac12$.

## Understanding the ideas

**The order of work.** The inner integral answers "how much is in this one strip?". The outer integral adds up all the strips. That is why the outer limits cannot contain variables: there is nothing left for them to depend on.

## A longer exam question

Evaluate $\iint_R xy\,dA$ where $R$ is the first quadrant part of the disc $x^2+y^2\le a^2$, using strips.

1. $0\le y\le\sqrt{a^2-x^2}$, $0\le x\le a$.
2. Inner: $\dfrac{x(a^2-x^2)}{2}$.
3. Outer: $\dfrac12\left(\dfrac{a^4}{2}-\dfrac{a^4}{4}\right)=\dfrac{a^4}{8}$.

## Exam notes

**Memorise**

- Area $=\iint dA$, volume $=\iint z\,dA$.
- Outer limits constant, inner limits from the strip.
- Splitting rule for $g(x)h(y)$ on rectangles.

**Likely questions**

1. **Evaluate $\int_0^1\int_0^x xy\,dy\,dx$.** $\int_0^1 x^3/2\,dx=1/8$.
2. **$\iint xy\,dA$ between $y=x$ and $y=x^2$.** $\dfrac1{24}$.
3. **What does a negative double integral mean?** Signed volume: more of the surface lies below the plane.
