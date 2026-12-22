---
title: "Divergence, Curl and Vector Identities"
summary: "Divergence and curl of vector fields, their physical meaning, solenoidal and irrotational fields, and identities."
---

# Divergence, Curl and Vector Identities

## 1. Definitions

For $\mathbf F=(F_1,F_2,F_3)$:

$$\operatorname{div}\mathbf F=\nabla\cdot\mathbf F=\frac{\partial F_1}{\partial x}+\frac{\partial F_2}{\partial y}+\frac{\partial F_3}{\partial z}$$

$$\operatorname{curl}\mathbf F=\nabla\times\mathbf F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\F_1&F_2&F_3\end{vmatrix}$$

| Operator | Input | Output | Meaning |
| :--- | :--- | :--- | :--- |
| grad | scalar | vector | steepest increase |
| div | vector | scalar | net outflow per unit volume |
| curl | vector | vector | twice the local angular velocity (rigid rotation) |

- **Solenoidal:** $\nabla\cdot\mathbf F=0$ (no sources or sinks).
- **Irrotational:** $\nabla\times\mathbf F=\mathbf 0$.
- **Laplacian:** $\nabla^2\phi=\nabla\cdot\nabla\phi=\phi_{xx}+\phi_{yy}+\phi_{zz}$.

## 2. Identities

| Identity | Reason |
| :--- | :--- |
| $\nabla\times(\nabla\phi)=\mathbf0$ | mixed partials cancel |
| $\nabla\cdot(\nabla\times\mathbf F)=0$ | mixed partials cancel |
| $\nabla\cdot(\phi\mathbf F)=\phi\,\nabla\cdot\mathbf F+\nabla\phi\cdot\mathbf F$ | product rule |
| $\nabla\times(\phi\mathbf F)=\phi\,\nabla\times\mathbf F+\nabla\phi\times\mathbf F$ | product rule |
| $\nabla\times(\nabla\times\mathbf F)=\nabla(\nabla\cdot\mathbf F)-\nabla^2\mathbf F$ | expansion |

**Proof of the first:** the $\mathbf i$ component of $\nabla\times\nabla\phi$ is $\phi_{zy}-\phi_{yz}=0$, and the others are the same.

## 3. Worked examples

### Example 1 (easy): divergence

$\mathbf F=2x^2z\,\mathbf i-10xyz\,\mathbf j+3xz^2\,\mathbf k$.

1. $\nabla\cdot\mathbf F=4xz-10xz+6xz=0$. So $\mathbf F$ is solenoidal.

### Example 2: find a constant

Find $a$ so that $(x+3y)\mathbf i+(y-2z)\mathbf j+(x+az)\mathbf k$ is solenoidal.

1. Divergence $=1+1+a$.
2. Set it to zero: $a=-2$.

### Example 3: full set at a point

$\mathbf F=(x^2-y^2+2xz)\mathbf i+(xz-xy+yz)\mathbf j+(z^2+x^2)\mathbf k$ at $(1,1,1)$.

1. $\nabla\cdot\mathbf F=(2x+2z)+(-x+z)+2z=x+5z$. At the point: $6$.
2. $\nabla(\nabla\cdot\mathbf F)=(1,0,5)$.
3. Curl components:
   - $\mathbf i$: $\partial_y(z^2+x^2)-\partial_z(xz-xy+yz)=-(x+y)$.
   - $\mathbf j$: $\partial_z(x^2-y^2+2xz)-\partial_x(z^2+x^2)=2x-2x=0$.
   - $\mathbf k$: $\partial_x(xz-xy+yz)-\partial_y(x^2-y^2+2xz)=z-y+2y=y+z$.
4. $\nabla\times\mathbf F=(-(x+y),0,y+z)=(-2,0,2)$ at the point.
5. $\nabla\cdot(\nabla\times\mathbf F)=-1+0+1=0$.
6. $\nabla\times(\nabla\times\mathbf F)$: $\mathbf i=\partial_y(y+z)=1$, $\mathbf j=\partial_z(-x-y)-\partial_x(y+z)=0$, $\mathbf k=-\partial_y(-x-y)=1$. So $(1,0,1)$.

### Example 4: double curl

$\mathbf F=(3x^2y-z)\mathbf i+(xz^3+y)\mathbf j-2x^3z^2\,\mathbf k$. Find $\nabla\times(\nabla\times\mathbf F)$.

1. $\nabla\times\mathbf F=(-3xz^2,\;6x^2z^2-1,\;z^3-3x^2)$.
2. Curl again:
   - $\mathbf i$: $\partial_y(z^3-3x^2)-\partial_z(6x^2z^2-1)=-12x^2z$.
   - $\mathbf j$: $\partial_z(-3xz^2)-\partial_x(z^3-3x^2)=-6xz+6x$.
   - $\mathbf k$: $\partial_x(6x^2z^2-1)-\partial_y(-3xz^2)=12xz^2$.

### Example 5 (exam level): radial fields

Show $\nabla\cdot(r^n\mathbf r)=(n+3)r^n$ and find $\nabla^2(1/r)$.

1. Use $\nabla\cdot(\phi\mathbf F)=\phi\nabla\cdot\mathbf F+\nabla\phi\cdot\mathbf F$ with $\nabla\cdot\mathbf r=3$.
2. $\nabla\cdot(r^n\mathbf r)=3r^n+nr^{n-2}\,\mathbf r\cdot\mathbf r=(n+3)r^n$.
3. $\nabla(1/r)=-r^{-3}\mathbf r$. Apply step 2 with $n=-3$: the divergence is $0$.
4. So $\nabla^2(1/r)=0$ for $r\neq0$.
5. Also $\nabla\times(r^n\mathbf r)=\nabla(r^n)\times\mathbf r+r^n\,\nabla\times\mathbf r=\mathbf0$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y z
F = [2*x^2*z, -10*x*y*z, 3*x*z^2];
divergence(F, [x y z])   % 0
curl(F, [x y z])
```

## 5. Common mistakes

- Sign error in the $\mathbf j$ component of the determinant.
- Writing $\nabla\cdot\mathbf F$ as a vector.
- Differentiating $F_1$ by $y$ in the divergence.
- Saying "irrotational" means no motion. It means no local rotation.

## Physical picture

- **Divergence:** put a tiny box in a fluid. $\nabla\cdot\mathbf F$ is (outflow minus inflow) divided by the volume. Positive means a source, negative a sink.
- **Curl:** put a tiny paddle wheel in the flow. It spins about the direction of $\nabla\times\mathbf F$.

| Field | Div | Curl |
| :--- | :-: | :-: |
| $(x,y,z)$, spreading out | $3$ | $\mathbf0$ |
| $(-y,x,0)$, rigid rotation | $0$ | $2\mathbf k$ |
| $(y,0,0)$, shear | $0$ | $-\mathbf k$ |

The shear flow has straight streamlines but still has curl: the wheel turns because the speed differs on its two sides.

## Practice set with full solutions

**P1.** Div and curl of $\mathbf F=(xy,\,yz,\,zx)$.

1. $\nabla\cdot\mathbf F=y+z+x$.
2. $\nabla\times\mathbf F=(-y,\,-z,\,-x)$.

**P2.** $\nabla^2(x^2y+z^3)$.

1. $2y+0+6z=2y+6z$.

**P3.** For which $a$ is $\mathbf F=(axy,\;x^2+z,\;y)$ irrotational?

1. $\mathbf i$: $1-1=0$. $\mathbf j$: $0-0=0$.
2. $\mathbf k$: $2x-ax=0$, so $a=2$.

**P4.** Show $\nabla\cdot(\mathbf a\times\mathbf r)=0$ for constant $\mathbf a$.

1. $\mathbf a\times\mathbf r=(a_2z-a_3y,\;a_3x-a_1z,\;a_1y-a_2x)$.
2. Each component is free of its own variable, so the divergence is $0$.
3. Its curl is $2\mathbf a$.

## A longer exam question

Find $f(r)$ so that $f(r)\,\mathbf r$ is solenoidal.

1. $\nabla\cdot(f\mathbf r)=3f+\nabla f\cdot\mathbf r$.
2. $\nabla f=f'(r)\,\mathbf r/r$, so $\nabla f\cdot\mathbf r=rf'$.
3. Set $rf'+3f=0$.
4. $\dfrac{df}{f}=-3\dfrac{dr}{r}$, so $f=\dfrac{C}{r^3}$.

This is the inverse square field of a point charge or a point mass. It is also irrotational, like every $f(r)\,\mathbf r$.

## Exam notes

**Memorise**

- Definitions, solenoidal and irrotational tests, $\nabla\times\nabla\phi=0$, $\nabla\cdot\nabla\times\mathbf F=0$.

**Likely questions**

1. **$\nabla\cdot\mathbf r$ and $\nabla\times\mathbf r$.** $3$ and $\mathbf0$.
2. **Is $\mathbf F=(y,z,x)$ solenoidal?** Yes; its curl is $(-1,-1,-1)$.
3. **If $\phi=xyz-2x^2z$, find $\nabla\times\nabla\phi$.** $\mathbf0$.
