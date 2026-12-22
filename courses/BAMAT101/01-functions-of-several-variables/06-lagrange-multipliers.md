---
title: "Constrained Extrema and Lagrange Multipliers"
summary: "Optimisation subject to one or two constraints using Lagrange multipliers, with the geometric reason and exam problems."
---

# Constrained Extrema and Lagrange Multipliers

## 1. The problem

Maximise or minimise $f(x,y,z)$ **subject to** $\phi(x,y,z)=0$.

Two ways:

- **Substitution:** solve the constraint for one variable and reduce. Easy only when the constraint is simple.
- **Lagrange multipliers:** keep all variables and add one unknown $\lambda$.

## 2. Why it works

At a constrained extremum, moving along the constraint surface cannot change $f$ to first order. So $\nabla f$ is perpendicular to the surface. $\nabla\phi$ is also perpendicular to it. Hence they are parallel:

$$\nabla f=\lambda\,\nabla\phi,\qquad \phi=0$$

(valid when $\nabla\phi\ne0$). Equivalently, set all partial derivatives of $F=f-\lambda\phi$ to zero. Writing $F=f+\lambda\phi$ only changes the sign of $\lambda$.

**Two constraints** $\phi=0,\psi=0$: $\nabla f=\lambda\nabla\phi+\mu\nabla\psi$.

## 3. Steps

1. Write the constraint as $\phi=0$.
2. Write $F_x=0$, $F_y=0$, $F_z=0$ and $\phi=0$.
3. Solve. Comparing expressions for $\lambda$ is often quickest.
4. Evaluate $f$ at every solution. The largest is the maximum, the smallest the minimum (on a closed bounded constraint set).

> [!NOTE]
> The method finds candidates only. Say why a candidate is a maximum or minimum: compare values, or argue from the geometry.

## 4. Worked examples

### Example 1 (easy): product on a circle

Extremise $f=xy$ on $x^2+y^2=1$.

1. $y=2\lambda x$ and $x=2\lambda y$.
2. So $y=4\lambda^2y$. If $y=0$ then $x=0$, which is off the circle. Hence $\lambda=\pm\tfrac12$.
3. $y=\pm x$ and $2x^2=1$.
4. Maximum $\tfrac12$ at $\pm(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2})$. Minimum $-\tfrac12$ at $\pm(\tfrac{1}{\sqrt2},-\tfrac{1}{\sqrt2})$.

### Example 2: distance from origin to a curve

Find the greatest and least distance from the origin to $5x^2+6xy+5y^2=8$.

1. Use $f=x^2+y^2$ (distance squared).
2. $2x=\lambda(10x+6y)$, $2y=\lambda(6x+10y)$.
3. Multiply the first by $x$, the second by $y$, add: $2f=2\lambda(5x^2+6xy+5y^2)=16\lambda$, so $f=8\lambda$.
4. Non-zero solutions need $\begin{vmatrix}1-5\lambda&-3\lambda\\-3\lambda&1-5\lambda\end{vmatrix}=0$, so $1-5\lambda=\pm3\lambda$.
5. $\lambda=\tfrac18$ or $\tfrac12$, so $f=1$ or $4$.
6. Least distance $1$, greatest distance $2$.

### Example 3: hottest point on a sphere

$T=400xyz^2$ on $x^2+y^2+z^2=1$.

1. $400yz^2=2\lambda x$, $400xz^2=2\lambda y$, $800xyz=2\lambda z$.
2. Multiply by $x,y,z$: $400xyz^2=2\lambda x^2=2\lambda y^2=\lambda z^2$.
3. For $\lambda\ne0$: $x^2=y^2$ and $z^2=2x^2$.
4. Constraint: $4x^2=1$, so $x^2=y^2=\tfrac14$, $z^2=\tfrac12$.
5. $T=400\,xy\,(\tfrac12)$. With $xy=+\tfrac14$, $T=50$. With $xy=-\tfrac14$, $T=-50$.
6. **Highest temperature $=50$.**

### Example 4: splitting a number

Split $24$ into positive parts $x,y,z$ so that $xy^2z^3$ is greatest.

1. Maximise $\ln f=\ln x+2\ln y+3\ln z$ with $x+y+z=24$.
2. $\dfrac1x=\dfrac2y=\dfrac3z=\lambda$, so $x=1/\lambda$, $y=2/\lambda$, $z=3/\lambda$.
3. $6/\lambda=24$, so $x=4$, $y=8$, $z=12$.
4. Maximum product $=4\cdot8^2\cdot12^3=442368$.

### Example 5 (exam level): two constraints

Extremise $f=x+2y+3z$ with $x-y+z=1$ and $x^2+y^2=1$.

1. $1=\lambda+2\mu x$, $2=-\lambda+2\mu y$, $3=\lambda$.
2. So $\lambda=3$, $x=-\dfrac{1}{\mu}$, $y=\dfrac{5}{2\mu}$.
3. $x^2+y^2=1$: $\dfrac{29}{4\mu^2}=1$, so $\mu=\pm\dfrac{\sqrt{29}}{2}$.
4. $x=\mp\dfrac{2}{\sqrt{29}}$, $y=\pm\dfrac{5}{\sqrt{29}}$, $z=1-x+y=1\pm\dfrac{7}{\sqrt{29}}$.
5. $f=3\pm\sqrt{29}$. Maximum $3+\sqrt{29}$, minimum $3-\sqrt{29}$.

### Example 6: a geometry proof

Among triangles of fixed perimeter $2s$, which has the largest area?

1. By Heron, maximise $g=\ln[(s-a)(s-b)(s-c)]$ with $a+b+c=2s$.
2. $-\dfrac{1}{s-a}=-\dfrac{1}{s-b}=-\dfrac{1}{s-c}=\lambda$.
3. So $a=b=c=\dfrac{2s}{3}$. The triangle is **equilateral**.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y lam real
F = x*y - lam*(x^2 + y^2 - 1);
S = solve(gradient(F, [x y lam]) == 0, [x y lam])
```

## 6. Common mistakes

- Forgetting the constraint as the last equation.
- Dividing by a variable that may be zero.
- Maximising distance with square roots. Use distance squared.
- Calling every solution a maximum without evaluating $f$.

## More worked problems

### Example 7: nearest point on a plane

Find the point on $x+2y+2z=12$ closest to $(1,2,-1)$.

1. Minimise $(x-1)^2+(y-2)^2+(z+1)^2$.
2. $2(x-1)=\lambda$, $2(y-2)=2\lambda$, $2(z+1)=2\lambda$.
3. So $x=1+\lambda/2$, $y=2+\lambda$, $z=-1+\lambda$.
4. Constraint: $3+\tfrac92\lambda=12$, so $\lambda=2$.
5. Point $(2,4,1)$, distance $\sqrt{1+4+4}=3$.

### Example 8: largest box in an ellipsoid

Maximise $V=8xyz$ for $\dfrac{x^2}{4}+\dfrac{y^2}{9}+z^2=1$ with $x,y,z>0$.

1. $8yz=\lambda x/2$, $8xz=2\lambda y/9$, $8xy=2\lambda z$.
2. Multiply by $x,y,z$: $\dfrac{x^2}{4}=\dfrac{y^2}{9}=z^2$.
3. Constraint: each equals $\tfrac13$. So $x=\dfrac{2}{\sqrt3}$, $y=\sqrt3$, $z=\dfrac{1}{\sqrt3}$.
4. $V_{max}=\dfrac{16}{\sqrt3}=\dfrac{16\sqrt3}{3}$.

### Example 9: extremes over a disc

Find the largest and smallest values of $f=x^2+2y^2-x$ on $x^2+y^2\le1$.

1. Inside: $2x-1=0$, $4y=0$ gives $(\tfrac12,0)$ with $f=-\tfrac14$.
2. Boundary: Lagrange gives $(1,0)$ with $f=0$, $(-1,0)$ with $f=2$, and $(-\tfrac12,\pm\tfrac{\sqrt3}{2})$ with $f=\tfrac94$.
3. Maximum $\tfrac94$, minimum $-\tfrac14$.

For a closed region, always check the **inside** and the **boundary** separately.

## Practice set with full solutions

**P1.** Minimise $x^2+y^2+z^2$ on $x+y+z=9$.

1. $2x=2y=2z=\lambda$.
2. $x=y=z=3$, minimum $27$.

**P2.** Extremise $2x+3y$ on $x^2+y^2=13$.

1. $2=2\lambda x$, $3=2\lambda y$, so $y=\tfrac32x$.
2. $x=\pm2$, $y=\pm3$. Maximum $13$, minimum $-13$.

**P3.** Largest rectangle with perimeter $20$.

1. Maximise $xy$ with $x+y=10$.
2. $y=\lambda=x$, so $x=y=5$, area $25$.

**P4.** Minimise $x^2+y^2$ on $xy=8$, $x>0$.

1. $2x=\lambda y$ and $2y=\lambda x$ give $x^2=y^2$.
2. $x=y=2\sqrt2$, minimum $16$.
3. There is no maximum, as $x$ can grow without bound.

## Understanding the ideas

**Contour picture.** Draw the level curves of $f$ over the constraint curve. Where the constraint **crosses** a level curve, you can move along it to a higher or lower value. At an extremum it only **touches** the level curve, so the two normals are parallel.

**Meaning of the multiplier.** If the constraint is $g=c$ and $f^*(c)$ is the best value, then $\dfrac{df^*}{dc}=\lambda$ (with $F=f-\lambda(g-c)$). Economists call it the shadow price.

## A longer exam question

Find the extreme values of $f=x^2+y^2+z^2$ on the ellipse cut from $x^2+y^2=1$ by the plane $z=x+y$.

1. On the plane, $f=x^2+y^2+(x+y)^2=2+2xy$, using $x^2+y^2=1$.
2. Lagrange on $xy$ with $x^2+y^2=1$: $y=2\mu x$, $x=2\mu y$, so $y=\pm x$.
3. $y=x$: $xy=\tfrac12$, $f=3$.
4. $y=-x$: $xy=-\tfrac12$, $f=1$.
5. Maximum $3$, minimum $1$.

Using the constraints to simplify $f$ first saved two multipliers.

## Exam notes

**Memorise**

- $\nabla f=\lambda\nabla\phi$, $\phi=0$.
- For $x^py^qz^r$ with $x+y+z=S$, the parts are proportional to $p,q,r$.

**Likely questions**

1. **What does $\lambda$ measure?** The rate of change of the optimal value per unit change in the constraint constant.
2. **Maximum of $49-x^2-y^2$ on $x+3y=10$.** $x=1$, $y=3$, value $39$.
3. **Points on $x^2+2y^2=1$ where $xy$ is extreme.** $(\pm\tfrac{1}{\sqrt2},\pm\tfrac12)$.
