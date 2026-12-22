---
title: "Functions of Two Variables and Partial Derivatives"
summary: "Domains, level curves, limits, first and higher partial derivatives, and the equality of mixed partials."
---

# Functions of Two Variables and Partial Derivatives

## 1. The idea

A function of two variables takes a **point** $(x,y)$ and returns one number $z=f(x,y)$. Its graph is a **surface**.

- **Domain:** the set of $(x,y)$ for which the formula makes sense.
- **Range:** the set of values produced.
- **Level curve:** all points where $f(x,y)=c$. It is a contour line on a map.

| Function | Domain | Level curves |
| :--- | :--- | :--- |
| $\sqrt{9-x^2-y^2}$ | disc $x^2+y^2\le 9$ | circles |
| $\ln(x+y)$ | half plane $x+y>0$ | parallel lines |
| $x^2-y^2$ | whole plane | hyperbolas |

## 2. Limits and continuity

$\lim_{(x,y)\to(a,b)} f = L$ means $f$ gets close to $L$ along **every** path into $(a,b)$.

- If two paths give different values, the limit does not exist.
- Example: $f=\dfrac{xy}{x^2+y^2}$ along $y=mx$ gives $\dfrac{m}{1+m^2}$. It depends on $m$, so there is no limit at the origin.
- $f$ is continuous at $(a,b)$ if the limit exists and equals $f(a,b)$.

## 3. Partial derivatives

Differentiate with respect to one variable and **freeze the others**:

$$f_x=\frac{\partial f}{\partial x}=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}{h},\qquad f_y=\frac{\partial f}{\partial y}=\lim_{k\to0}\frac{f(x,y+k)-f(x,y)}{k}$$

- Geometrically, $f_x$ is the slope of the surface in the $x$ direction.
- Second derivatives: $f_{xx}, f_{yy}, f_{xy}, f_{yx}$. Here $f_{xy}=\dfrac{\partial}{\partial y}\left(f_x\right)$ (differentiate by $x$ first).

**Clairaut (Schwarz) theorem:** if $f_{xy}$ and $f_{yx}$ are continuous near a point, then $f_{xy}=f_{yx}$ there.

## 4. Worked examples

### Example 1 (easy): all first and second partials

Let $f=x^3y^2+2xy+y^3$.

1. $f_x = 3x^2y^2+2y$ (treat $y$ as constant).
2. $f_y = 2x^3y+2x+3y^2$.
3. $f_{xx}=6xy^2$.
4. $f_{yy}=2x^3+6y$.
5. $f_{xy}=\partial(3x^2y^2+2y)/\partial y=6x^2y+2$.
6. $f_{yx}=\partial(2x^3y+2x+3y^2)/\partial x=6x^2y+2$. The mixed partials agree.

### Example 2: verify Laplace's equation

Show $z=\ln\sqrt{x^2+y^2}$ satisfies $z_{xx}+z_{yy}=0$ for $(x,y)\neq(0,0)$.

1. $z=\tfrac12\ln(x^2+y^2)$.
2. $z_x=\dfrac{x}{x^2+y^2}$.
3. Quotient rule: $z_{xx}=\dfrac{(x^2+y^2)-2x^2}{(x^2+y^2)^2}=\dfrac{y^2-x^2}{(x^2+y^2)^2}$.
4. By swapping $x$ and $y$: $z_{yy}=\dfrac{x^2-y^2}{(x^2+y^2)^2}$.
5. Adding: $z_{xx}+z_{yy}=0$. $\checkmark$

### Example 3: identity with an arbitrary function

If $z=e^{ax+by}\,F(ax-by)$, prove $b\,z_x+a\,z_y=2abz$.

1. Let $E=e^{ax+by}$ and $F'$ the derivative of $F$ with respect to its argument.
2. $z_x = aE\,F + E\,F'\cdot a$.
3. $z_y = bE\,F + E\,F'\cdot(-b)$.
4. $b z_x = abEF+abEF'$ and $a z_y = abEF-abEF'$.
5. Adding: $b z_x+a z_y=2abEF=2abz$. $\checkmark$

### Example 4 (exam level): heat conduction along a bar

$u=Ae^{-gx}\sin(nt-gx)$ with $A,g,n>0$ satisfies $u_t=\mu\,u_{xx}$. Find $g$.

1. $u_t=Ane^{-gx}\cos(nt-gx)$.
2. $u_x=-Age^{-gx}\left[\sin(nt-gx)+\cos(nt-gx)\right]$.
3. Differentiate again. The bracket derivative with respect to $x$ is $-g\cos(nt-gx)+g\sin(nt-gx)$.
4. So $u_{xx}=Ag^2e^{-gx}[\sin+\cos]-Ag\,e^{-gx}[-g\cos+g\sin]=2Ag^2e^{-gx}\cos(nt-gx)$.
5. Set $u_t=\mu u_{xx}$: $n=2\mu g^2$, so
$$g=\sqrt{\frac{n}{2\mu}}$$

### Example 5: mixed partials that are not equal

Let $f=\dfrac{xy(x^2-y^2)}{x^2+y^2}$ for $(x,y)\ne(0,0)$ and $f(0,0)=0$.

1. $f_x(0,y)=\lim_{h\to0}\dfrac{f(h,y)-f(0,y)}{h}=\lim_{h\to0}\dfrac{y(h^2-y^2)}{h^2+y^2}=-y$.
2. $f_y(x,0)=\lim_{k\to0}\dfrac{x(x^2-k^2)}{x^2+k^2}=x$.
3. $f_{xy}(0,0)=\dfrac{d}{dy}f_x(0,y)=-1$.
4. $f_{yx}(0,0)=\dfrac{d}{dx}f_y(x,0)=+1$.

They differ because the second partials are **not continuous** at the origin.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y
f = x^3*y^2 + 2*x*y + y^3;
fx = diff(f, x)
fxy = diff(diff(f, x), y)
fsurf(f, [-2 2 -2 2])      % surface plot
fcontour(f, [-2 2 -2 2])   % level curves
```

## 6. Common mistakes

- Differentiating the frozen variable as well. In $f_x$ of $y^3$ the answer is $0$.
- Forgetting the chain rule on the inner function: $\partial_x \sin(xy)=y\cos(xy)$, not $\cos(xy)$.
- Proving a limit exists by testing a few paths. Paths can only **disprove** it.
- Using the product rule on $x\ln y$ when differentiating by $x$: $y$ is constant, so the answer is just $\ln y$.

## Higher order and three variable derivatives

- A third order derivative such as $f_{xxy}$ means: differentiate by $x$, by $x$, then by $y$.
- When all derivatives involved are continuous, only **how many** times you differentiate by each variable matters: $f_{xxy}=f_{xyx}=f_{yxx}$.
- For $f(x,y,z)$, freeze the two other variables.

**Homogeneous functions (useful check).** $f$ is homogeneous of degree $n$ if $f(tx,ty)=t^nf(x,y)$. Differentiating in $t$ and putting $t=1$ gives Euler's theorem:

$$x f_x+y f_y=n f$$

For example $f=x^3+x^2y$ has $n=3$, and $x(3x^2+2xy)+y(x^2)=3f$.

## Tangent plane

At $(a,b)$ the surface $z=f(x,y)$ has tangent plane

$$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$$

For $z=x^2+y^2$ at $(1,2)$: $f=5$, $f_x=2$, $f_y=4$. The plane is $z=5+2(x-1)+4(y-2)$, that is $z=2x+4y-5$.

## Practice set with full solutions

**P1.** Find the domain of $f=\sqrt{y-x^2}+\ln(4-y)$.

1. The root needs $y\ge x^2$.
2. The logarithm needs $y<4$.
3. Domain: the region on or above the parabola and strictly below the line $y=4$.

**P2.** For $f=\tan^{-1}(y/x)$, show $f_{xx}+f_{yy}=0$.

1. $f_x=\dfrac{-y}{x^2+y^2}$ and $f_y=\dfrac{x}{x^2+y^2}$.
2. $f_{xx}=\dfrac{2xy}{(x^2+y^2)^2}$.
3. $f_{yy}=\dfrac{-2xy}{(x^2+y^2)^2}$.
4. The sum is $0$.

**P3.** Find $f_{xy}$ for $f=e^{xy}$.

1. $f_x=ye^{xy}$.
2. Differentiate by $y$ with the product rule: $f_{xy}=e^{xy}+xy\,e^{xy}=(1+xy)e^{xy}$.

**P4.** If $z=\ln(x^2+xy+y^2)$, show $xz_x+yz_y=2$.

1. $z_x=\dfrac{2x+y}{x^2+xy+y^2}$ and $z_y=\dfrac{x+2y}{x^2+xy+y^2}$.
2. $xz_x+yz_y=\dfrac{2x^2+2xy+2y^2}{x^2+xy+y^2}=2$.

**P5.** Is $f=\dfrac{x^2y}{x^4+y^2}$ (with $f(0,0)=0$) continuous at the origin?

1. On $y=mx$ the limit is $0$.
2. On $y=x^2$: $f=\dfrac{x^4}{2x^4}=\tfrac12$.
3. Two paths disagree, so there is no limit and $f$ is not continuous.

## Understanding the ideas

**One variable against two.** With one variable you can approach a point from only two sides, left and right. In the plane you can approach along any line, parabola or spiral. That is why limits and continuity are stricter here, and why the existence of $f_x$ and $f_y$ does **not** guarantee continuity: those two derivatives only look along two directions.

For example, $f=\dfrac{xy}{x^2+y^2}$ with $f(0,0)=0$ is zero on both axes, so $f_x(0,0)=f_y(0,0)=0$. Yet on the line $y=x$ it equals $\tfrac12$, so it is not continuous at the origin.

**Differentiability** is the stronger property: near $(a,b)$ the surface is close to a plane, with an error small compared with the distance. Continuous partial derivatives are enough to guarantee it.

## A longer exam question

For $u=\ln(x^3+y^3+z^3-3xyz)$, show that $u_x+u_y+u_z=\dfrac{3}{x+y+z}$.

1. Let $g=x^3+y^3+z^3-3xyz$.
2. $u_x=\dfrac{3x^2-3yz}{g}$, $u_y=\dfrac{3y^2-3zx}{g}$, $u_z=\dfrac{3z^2-3xy}{g}$.
3. Adding: $\dfrac{3(x^2+y^2+z^2-xy-yz-zx)}{g}$.
4. Use the factorisation $g=(x+y+z)(x^2+y^2+z^2-xy-yz-zx)$.
5. The common factor cancels, leaving $\dfrac{3}{x+y+z}$.

**Lesson:** look for a factorisation before differentiating a second time.

## Exam notes

**Memorise**

- Definition of $f_x$ and $f_y$ as limits.
- $f_{xy}=f_{yx}$ when both are continuous.
- Two-path test for a limit that does not exist.

**Likely questions**

1. **Find $u_x,u_y$ for $u=x^y$.** $u_x=yx^{y-1}$, $u_y=x^y\ln x$ (for $x>0$).
2. **What does $f_y(a,b)$ mean?** Slope of the curve cut from the surface by the plane $x=a$, at $y=b$.
3. **Does $\lim xy/(x^2+y^2)$ exist at the origin?** No, the value on $y=mx$ is $m/(1+m^2)$.
