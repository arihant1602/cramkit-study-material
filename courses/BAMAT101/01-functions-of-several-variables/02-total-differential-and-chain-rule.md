---
title: "Total Differential, Chain Rule and Implicit Differentiation"
summary: "The total differential for approximations and error estimates, total derivatives of composite functions, and implicit functions."
---

# Total Differential, Chain Rule and Implicit Differentiation

## 1. Total differential

For $z=f(x,y)$ with continuous partial derivatives:

$$dz=\frac{\partial f}{\partial x}\,dx+\frac{\partial f}{\partial y}\,dy$$

- $dx,dy$ are small changes in the inputs.
- $dz$ is the change along the **tangent plane**. It approximates the true change $\Delta z=f(x+dx,y+dy)-f(x,y)$.
- For three variables: $du=u_x\,dx+u_y\,dy+u_z\,dz$.

**Why:** split the change into two steps, first in $x$ then in $y$. Each step is (partial derivative) times (step), plus an error that is much smaller than the step.

**Relative error:** $\dfrac{dz}{z}$. For a product of powers $z=x^py^q$, taking logs gives $\dfrac{dz}{z}=p\dfrac{dx}{x}+q\dfrac{dy}{y}$.

## 2. Chain rules

| Case | Formula |
| :--- | :--- |
| $z=f(x,y)$, $x=x(t)$, $y=y(t)$ | $\dfrac{dz}{dt}=f_x\dfrac{dx}{dt}+f_y\dfrac{dy}{dt}$ |
| $x=x(u,v)$, $y=y(u,v)$ | $z_u=f_x x_u+f_y y_u$, $\;z_v=f_x x_v+f_y y_v$ |
| $z=f(x,y)$, $y=y(x)$ | $\dfrac{dz}{dx}=f_x+f_y\dfrac{dy}{dx}$ |

```mermaid
flowchart LR
    z["z"] --> x["x"]
    z --> y["y"]
    x --> t["t"]
    y --> t
```

Each path from $z$ to $t$ is one term. Multiply along a path, add the paths.

## 3. Implicit functions

If $F(x,y)=c$ defines $y$ as a function of $x$, then $F_x+F_y\,y'=0$, so

$$\frac{dy}{dx}=-\frac{F_x}{F_y}\qquad (F_y\neq0)$$

For $F(x,y,z)=c$: $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}$ and $\dfrac{\partial z}{\partial y}=-\dfrac{F_y}{F_z}$.

## 4. Worked examples

### Example 1 (easy): total differential

Find $dz$ for $z=x^2y+\ln(xy)$ with $x,y>0$.

1. $z_x=2xy+\dfrac1x$.
2. $z_y=x^2+\dfrac1y$.
3. $dz=\left(2xy+\dfrac1x\right)dx+\left(x^2+\dfrac1y\right)dy$.

### Example 2: approximation

Estimate $\sqrt{3.02^2+3.97^2}$.

1. Take $f=\sqrt{x^2+y^2}$ at $(3,4)$: $f=5$.
2. $f_x=x/f=0.6$, $f_y=y/f=0.8$.
3. $dx=0.02$, $dy=-0.03$.
4. $df=0.6(0.02)+0.8(-0.03)=-0.012$.
5. Estimate $=4.988$. The true value is $4.98812$.

### Example 3: error estimate

A cylinder has $V=\pi r^2h$. The radius is measured with 1 percent error and the height with 2 percent error. Find the largest percentage error in $V$.

1. $\ln V=\ln\pi+2\ln r+\ln h$.
2. $\dfrac{dV}{V}=2\dfrac{dr}{r}+\dfrac{dh}{h}$.
3. Worst case (same signs): $2(1)+2=4$ percent.

### Example 4: chain rule with a parameter

$u=\sin^{-1}(x-y)$ with $x=3t$, $y=4t^3$. Show $\dfrac{du}{dt}=\dfrac{3}{\sqrt{1-t^2}}$ for $|t|<\tfrac12$.

1. $u_x=\dfrac{1}{\sqrt{1-(x-y)^2}}$, $u_y=-u_x$.
2. $\dfrac{du}{dt}=\dfrac{3-12t^2}{\sqrt{1-(3t-4t^3)^2}}$.
3. Factorise: $1-(3t-4t^3)^2=(1-t^2)(1-4t^2)^2$.
4. For $|t|<\tfrac12$, $\sqrt{(1-4t^2)^2}=1-4t^2$.
5. $\dfrac{du}{dt}=\dfrac{3(1-4t^2)}{(1-4t^2)\sqrt{1-t^2}}=\dfrac{3}{\sqrt{1-t^2}}$. $\checkmark$

### Example 5 (exam level): implicit constraint

If $u=x\ln(xy)$ and $x^3+y^3+3xy=1$, find $\dfrac{du}{dx}$.

1. Here $y$ depends on $x$, so $\dfrac{du}{dx}=u_x+u_y\,\dfrac{dy}{dx}$.
2. $u_x=\ln(xy)+x\cdot\dfrac1x=1+\ln(xy)$.
3. $u_y=\dfrac{x}{y}$.
4. $F=x^3+y^3+3xy$, so $\dfrac{dy}{dx}=-\dfrac{3x^2+3y}{3y^2+3x}=-\dfrac{x^2+y}{y^2+x}$.
5. Result:
$$\frac{du}{dx}=1+\ln(xy)-\frac{x(x^2+y)}{y(y^2+x)}$$

### Example 6: a function of differences

If $w=f(y-z,\,z-x,\,x-y)$, show $w_x+w_y+w_z=0$.

1. Put $p=y-z$, $q=z-x$, $r=x-y$.
2. $w_x=f_q(-1)+f_r(1)$.
3. $w_y=f_p(1)+f_r(-1)$.
4. $w_z=f_p(-1)+f_q(1)$.
5. Each of $f_p,f_q,f_r$ appears once with $+$ and once with $-$. The sum is $0$. $\checkmark$

## 5. Common mistakes

- Writing $\dfrac{du}{dx}=u_x$ when $y$ also depends on $x$.
- Dropping the minus sign in $-F_x/F_y$.
- Adding percentage errors with their signs cancelling. A **maximum** error uses absolute values.
- Confusing $dz$ (tangent plane estimate) with $\Delta z$ (true change).

## Why the total differential is valid

Write the change as two single variable steps:

$$\Delta z=\left[f(x+dx,y+dy)-f(x,y+dy)\right]+\left[f(x,y+dy)-f(x,y)\right]$$

1. By the mean value theorem the first bracket is $f_x(x+\theta_1dx,\,y+dy)\,dx$ with $0<\theta_1<1$.
2. The second is $f_y(x,\,y+\theta_2dy)\,dy$.
3. If $f_x,f_y$ are continuous, these values tend to $f_x(x,y)$ and $f_y(x,y)$.
4. So $\Delta z=f_x\,dx+f_y\,dy+$ terms that vanish faster than the step. That is the meaning of **differentiable**.

**Exactness.** An expression $M\,dx+N\,dy$ is the total differential of some function only if $M_y=N_x$, because $M=z_x$, $N=z_y$ and $z_{xy}=z_{yx}$.

## More worked problems

### Example 7: estimate a product of powers

Estimate $(1.02)^3(0.97)^2$.

1. $f=x^3y^2$ at $(1,1)$: $f=1$, $f_x=3$, $f_y=2$.
2. $dx=0.02$, $dy=-0.03$.
3. $df=0.06-0.06=0$. Estimate $1.000$; the true value is $0.99849$.

### Example 8: implicit partial derivative

For $xyz+x^3+y^3+z^3=4$, find $\dfrac{\partial z}{\partial x}$ at $(1,1,1)$.

1. $F=xyz+x^3+y^3+z^3-4$, and $F(1,1,1)=0$, so the point lies on the surface.
2. $\dfrac{\partial z}{\partial x}=-\dfrac{F_x}{F_z}=-\dfrac{3x^2+yz}{3z^2+xy}$.
3. At $(1,1,1)$ this is $-\dfrac44=-1$.

### Example 9: change of variables identity

If $w=g(x^2-y^2)$, show $y\,w_x+x\,w_y=0$.

1. Let $p=x^2-y^2$. Then $w_x=2x\,g'(p)$ and $w_y=-2y\,g'(p)$.
2. $y\,w_x+x\,w_y=2xy\,g'(p)-2xy\,g'(p)=0$. $\checkmark$

### Example 10: total derivative along a curve

$w=\ln(x^2+y^2+z^2)$ with $x=e^t\cos t$, $y=e^t\sin t$, $z=e^t$.

1. $x^2+y^2+z^2=2e^{2t}$.
2. So $w=\ln2+2t$ and $\dfrac{dw}{dt}=2$.
3. Simplifying before differentiating saves three chain rule terms.

## Practice set with full solutions

**P1.** $z=x^2+y^2$ with $x=r\cos\theta$, $y=r\sin\theta$. Find $z_r$ and $z_\theta$ by the chain rule.

1. $z_r=2x\cos\theta+2y\sin\theta=2r$.
2. $z_\theta=2x(-r\sin\theta)+2y(r\cos\theta)=0$.

**P2.** Find $dy/dx$ for $x^3+y^3=6xy$ at $(3,3)$.

1. $F_x=3x^2-6y=9$ and $F_y=3y^2-6x=9$.
2. $dy/dx=-1$.

**P3.** The sides of a right triangle are measured as $3$ and $4$, each with a possible error of $0.01$. Bound the error in the hypotenuse.

1. $dh=\dfrac{a\,da+b\,db}{h}$.
2. $|dh|\le\dfrac{3(0.01)+4(0.01)}{5}=0.014$.

**P4.** $u=f(r)$ with $r=\sqrt{x^2+y^2}$. Show $u_{xx}+u_{yy}=f''+\dfrac{f'}{r}$.

1. $u_x=f'\,x/r$.
2. $u_{xx}=f''\,\dfrac{x^2}{r^2}+f'\,\dfrac{y^2}{r^3}$.
3. Similarly by symmetry, swapping $x$ and $y$: $u_{yy}=f''\,\dfrac{y^2}{r^2}+f'\,\dfrac{x^2}{r^3}$.
4. Add, using $x^2+y^2=r^2$.

## Understanding the ideas

**Total against partial.** $\partial z/\partial x$ asks how $z$ changes when only $x$ moves. $dz/dx$ asks how $z$ changes with $x$ when everything that depends on $x$ moves too. The two agree only if nothing else depends on $x$.

**Which variables are held fixed matters.** For $w=x^2+y^2+z^2$ with $z=x+y$: treating $x,y$ as independent gives $\partial w/\partial x=2x+2z$. Treating $x,z$ as independent, $y=z-x$ and $\partial w/\partial x=2x-2y$. Say which variables are independent when a constraint is present.

## A longer exam question

If $z=f(x,y)$ with $x=e^u\cos v$, $y=e^u\sin v$, show that $z_u^2+z_v^2=e^{2u}\left(z_x^2+z_y^2\right)$.

1. $x_u=x$, $y_u=y$, $x_v=-y$, $y_v=x$.
2. $z_u=x\,z_x+y\,z_y$.
3. $z_v=-y\,z_x+x\,z_y$.
4. Square and add: the cross terms $+2xy\,z_xz_y$ and $-2xy\,z_xz_y$ cancel.
5. What is left is $(x^2+y^2)(z_x^2+z_y^2)$.
6. Since $x^2+y^2=e^{2u}$, the result follows.

## Exam notes

**Memorise**

- $dz=z_x\,dx+z_y\,dy$.
- $dy/dx=-F_x/F_y$.
- For $z=x^py^q$: relative error $=p\,dx/x+q\,dy/y$.

**Likely questions**

1. **Find $dy/dx$ if $x^y=y^x$.** Take $F=y\ln x-x\ln y$. Then $\dfrac{dy}{dx}=-\dfrac{y/x-\ln y}{\ln x-x/y}$.
2. **Percentage error in area of a rectangle if each side has 1 percent error.** $2$ percent.
3. **What surface does $dz$ follow?** The tangent plane at the point.
