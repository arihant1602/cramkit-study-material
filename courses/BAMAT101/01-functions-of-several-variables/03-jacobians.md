---
title: "Jacobians and Their Properties"
summary: "The Jacobian determinant, its chain and inverse properties, area scaling, and the test for functional dependence."
---

# Jacobians and Their Properties

## 1. Definition

For $u=u(x,y)$, $v=v(x,y)$:

$$J=\frac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}u_x & u_y\\ v_x & v_y\end{vmatrix}$$

For three functions of three variables it is the $3\times3$ determinant with one row per function.

**Meaning:** $\vert J\vert$ is the local **area (or volume) scale factor** of the map $(x,y)\to(u,v)$.

$$du\,dv=\left\vert\frac{\partial(u,v)}{\partial(x,y)}\right\vert dx\,dy$$

A negative sign means the map flips orientation.

## 2. Properties

| Property | Statement |
| :--- | :--- |
| Inverse | $\dfrac{\partial(u,v)}{\partial(x,y)}\cdot\dfrac{\partial(x,y)}{\partial(u,v)}=1$ |
| Chain | $\dfrac{\partial(u,v)}{\partial(r,s)}=\dfrac{\partial(u,v)}{\partial(x,y)}\cdot\dfrac{\partial(x,y)}{\partial(r,s)}$ |
| Dependence | $u,v$ are functionally dependent if and only if $J\equiv0$ on a region |
| Implicit | for $F_1=0,F_2=0$: $\dfrac{\partial(u,v)}{\partial(x,y)}=(-1)^2\dfrac{\partial(F_1,F_2)/\partial(x,y)}{\partial(F_1,F_2)/\partial(u,v)}$ |

**Why the chain property holds:** by the chain rule, the Jacobian **matrix** of a composition is the product of the matrices. The determinant of a product is the product of determinants. The inverse property is the special case $(r,s)=(u,v)$.

For $n$ implicit equations the sign factor is $(-1)^n$.

> [!NOTE]
> The dependence test assumes the functions have continuous partial derivatives, and the relation is guaranteed locally, near points where the matrix has constant rank.

## 3. Worked examples

### Example 1 (easy): polar coordinates

$x=r\cos\theta$, $y=r\sin\theta$.

$$\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{vmatrix}=r\cos^2\theta+r\sin^2\theta=r$$

So $dx\,dy=r\,dr\,d\theta$.

### Example 2: spherical coordinates

$x=\rho\sin\phi\cos\theta$, $y=\rho\sin\phi\sin\theta$, $z=\rho\cos\phi$, with variables in the order $(\rho,\phi,\theta)$.

$$J=\begin{vmatrix}\sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta\\ \sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta\\ \cos\phi & -\rho\sin\phi & 0\end{vmatrix}$$

1. Expand along the third row.
2. Minor of $\cos\phi$: $\rho^2\sin\phi\cos\phi(\cos^2\theta+\sin^2\theta)=\rho^2\sin\phi\cos\phi$.
3. Minor of $-\rho\sin\phi$: $\rho\sin^2\phi(\cos^2\theta+\sin^2\theta)=\rho\sin^2\phi$, and its cofactor sign is $-1$.
4. $J=\cos\phi\,(\rho^2\sin\phi\cos\phi)+\rho\sin\phi\,(\rho\sin^2\phi)=\rho^2\sin\phi$.

### Example 3: inverse property

$x=e^u\cos v$, $y=e^u\sin v$. Find $J'=\dfrac{\partial(x,y)}{\partial(u,v)}$ and $J=\dfrac{\partial(u,v)}{\partial(x,y)}$.

1. $J'=\begin{vmatrix}e^u\cos v & -e^u\sin v\\ e^u\sin v & e^u\cos v\end{vmatrix}=e^{2u}$.
2. Invert: $u=\tfrac12\ln(x^2+y^2)$, $v=\tan^{-1}(y/x)$.
3. $u_x=\dfrac{x}{x^2+y^2}$, $u_y=\dfrac{y}{x^2+y^2}$, $v_x=\dfrac{-y}{x^2+y^2}$, $v_y=\dfrac{x}{x^2+y^2}$.
4. $J=\dfrac{x^2+y^2}{(x^2+y^2)^2}=\dfrac{1}{x^2+y^2}=e^{-2u}$.
5. $JJ'=1$. $\checkmark$

### Example 4: chain property

$u=x^2-y^2$, $v=2xy$, $x=r\cos\theta$, $y=r\sin\theta$. Find $\dfrac{\partial(u,v)}{\partial(r,\theta)}$.

1. $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}2x&-2y\\2y&2x\end{vmatrix}=4(x^2+y^2)=4r^2$.
2. $\dfrac{\partial(x,y)}{\partial(r,\theta)}=r$.
3. Product: $4r^3$.

### Example 5 (exam level): functional dependence

$u=\dfrac{x+y}{1-xy}$, $v=\tan^{-1}x+\tan^{-1}y$.

1. $u_x=\dfrac{(1-xy)+y(x+y)}{(1-xy)^2}=\dfrac{1+y^2}{(1-xy)^2}$. By symmetry $u_y=\dfrac{1+x^2}{(1-xy)^2}$.
2. $v_x=\dfrac{1}{1+x^2}$, $v_y=\dfrac{1}{1+y^2}$.
3. $J=u_xv_y-u_yv_x=\dfrac{1}{(1-xy)^2}-\dfrac{1}{(1-xy)^2}=0$.
4. So they are dependent. Since $\tan(a+b)=\dfrac{\tan a+\tan b}{1-\tan a\tan b}$, the relation is $u=\tan v$.

### Example 6: three variables

$u=x+y+z$, $v=xy+yz+zx$, $w=x^2+y^2+z^2$.

1. The rows are $(1,1,1)$, $(y+z,\;x+z,\;x+y)$, $(2x,2y,2z)$.
2. Add half of row 3 to row 2: it becomes $(x+y+z)(1,1,1)$, a multiple of row 1.
3. So $J=0$.
4. The relation is $u^2=w+2v$, that is $w=u^2-2v$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms r t
M = jacobian([r*cos(t); r*sin(t)], [r t]);
simplify(det(M))     % r
```

## 5. Common mistakes

- Computing $\partial(x,y)/\partial(u,v)$ when the question asks for $\partial(u,v)/\partial(x,y)$. They are reciprocals.
- Forgetting the absolute value when using $J$ to change variables in an integral.
- Saying $u_x\cdot x_u=1$. The reciprocal rule holds for the whole Jacobian, not for single partials.
- Concluding dependence from $J=0$ at one point only.

## Jacobians of implicit functions

When $u,v$ are given only through $F_1(x,y,u,v)=0$ and $F_2=0$:

1. Differentiate both equations with respect to $x$ and $y$. In matrix form $F_{xy}+F_{uv}\,\dfrac{\partial(u,v)}{\partial(x,y)}=0$.
2. So the derivative matrix is $-F_{uv}^{-1}F_{xy}$.
3. Take determinants. For a $2\times2$ matrix $\det(-M)=\det M$.

### Example 7: implicit system

$u^3+v^3=x+y$ and $u^2+v^2=x^3+y^3$. Find $\dfrac{\partial(u,v)}{\partial(x,y)}$.

1. $\dfrac{\partial(F_1,F_2)}{\partial(x,y)}=\begin{vmatrix}-1&-1\\-3x^2&-3y^2\end{vmatrix}=3(y^2-x^2)$.
2. $\dfrac{\partial(F_1,F_2)}{\partial(u,v)}=\begin{vmatrix}3u^2&3v^2\\2u&2v\end{vmatrix}=6uv(u-v)$.
3. Divide:
$$\frac{\partial(u,v)}{\partial(x,y)}=\frac{y^2-x^2}{2uv(u-v)}$$

### Example 8: a substitution used in integrals

$x=u(1-v)$, $y=uv$.

1. $J=\begin{vmatrix}1-v&-u\\v&u\end{vmatrix}=u(1-v)+uv=u$.
2. So $dx\,dy=\vert u\vert\,du\,dv$.
3. Note $u=x+y$ and $v=\dfrac{y}{x+y}$. The first quadrant maps to $u>0$, $0<v<1$.

### Example 9: find the relation

$u=\ln x-\ln y$, $v=\dfrac{x^2+3y^2}{2xy}$.

1. $u_x=\dfrac1x$, $u_y=-\dfrac1y$.
2. $v=\dfrac{x}{2y}+\dfrac{3y}{2x}$, so $v_x=\dfrac{1}{2y}-\dfrac{3y}{2x^2}$ and $v_y=-\dfrac{x}{2y^2}+\dfrac{3}{2x}$.
3. $u_xv_y=-\dfrac{1}{2y^2}+\dfrac{3}{2x^2}$ and $u_yv_x=-\dfrac{1}{2y^2}+\dfrac{3}{2x^2}$. So $J=0$.
4. Put $t=x/y=e^u$. Then $v=\dfrac t2+\dfrac{3}{2t}=\dfrac{e^{2u}+3}{2e^u}$.

## Practice set with full solutions

**P1.** $u=x\cos y$, $v=x\sin y$. Find $\partial(x,y)/\partial(u,v)$.

1. $\partial(u,v)/\partial(x,y)=\cos y\cdot x\cos y-(-x\sin y)\sin y=x$.
2. The inverse Jacobian is $1/x$.

**P2.** $x=a\cosh\xi\cos\eta$, $y=a\sinh\xi\sin\eta$. Show $J=\tfrac{a^2}{2}(\cosh2\xi-\cos2\eta)$.

1. $J=a^2\left(\sinh^2\xi\cos^2\eta+\cosh^2\xi\sin^2\eta\right)$.
2. Use $\cosh^2\xi=1+\sinh^2\xi$: $J=a^2(\sinh^2\xi+\sin^2\eta)$.
3. $\sinh^2\xi=\dfrac{\cosh2\xi-1}{2}$ and $\sin^2\eta=\dfrac{1-\cos2\eta}{2}$.
4. Adding gives the result.

**P3.** $u=x+y+z$, $uv=y+z$, $uvw=z$. Find $\partial(x,y,z)/\partial(u,v,w)$.

1. $z=uvw$, $y=uv-uvw$, $x=u-uv$.
2. Add rows to simplify: replacing row $x$ by $x+y+z=u$ and row $y$ by $y+z=uv$ leaves a triangular matrix.
3. The diagonal is $1$, $u$, $uv$.
4. $J=u^2v$.

**P4.** Are $u=x+y$ and $v=x^2+2xy+y^2+1$ dependent?

1. $J=1\cdot(2x+2y)-1\cdot(2x+2y)=0$.
2. Yes: $v=u^2+1$.

## Understanding the ideas

**A picture.** A linear map $u=2x$, $v=3y$ stretches a unit square into a $2\times3$ rectangle, and the Jacobian is $6$. A curved map does the same thing, but the factor changes from point to point.

**What $J=0$ means.** The map squashes area into a line or a point. If that happens everywhere, the outputs are tied by a relation. If it happens only on a curve, the map folds or pinches there, as polar coordinates do at $r=0$.

## A longer exam question

If $u=xyz$, $v=xy+yz+zx$, $w=x+y+z$, find $\dfrac{\partial(u,v,w)}{\partial(x,y,z)}$.

1. Rows: $(yz,\,zx,\,xy)$, $(y+z,\,z+x,\,x+y)$, $(1,1,1)$.
2. The determinant vanishes if $x=y$, since two columns become equal. So $(x-y)$ is a factor.
3. By symmetry $(y-z)$ and $(z-x)$ are factors too.
4. The determinant has degree $3$ in $x,y,z$, so it equals $k(x-y)(y-z)(z-x)$.
5. Test at $(x,y,z)=(0,1,2)$: rows $(2,0,0)$, $(3,2,1)$, $(1,1,1)$ give $2(2-1)=2$.
6. The product at that point is $(-1)(-1)(2)=2$, so $k=1$.
7. $J=(x-y)(y-z)(z-x)$.

## Exam notes

**Memorise**

- $J_{\text{polar}}=r$, $J_{\text{cylindrical}}=r$, $J_{\text{spherical}}=\rho^2\sin\phi$.
- $JJ'=1$ and the chain property.
- $J\equiv0$ means functionally dependent.

**Likely questions**

1. **Jacobian of $u=x+y$, $v=x-y$.** $-2$.
2. **Jacobian of $u=x^2+y^2$, $v=x-y$.** $-2x-2y$.
3. **Are $u=x/y$ and $v=(x+y)/(x-y)$ dependent?** Yes: $v=(u+1)/(u-1)$, so $J=0$.
