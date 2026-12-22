---
title: "Scalar and Vector Functions and the Gradient"
summary: "Scalar and vector fields, derivatives of vector functions, the gradient, level surfaces, normals and tangent planes."
---

# Scalar and Vector Functions and the Gradient

## 1. Scalar and vector functions

- A **scalar field** $\phi(x,y,z)$ gives one number at each point: temperature, pressure, potential.
- A **vector field** $\mathbf F=F_1\mathbf i+F_2\mathbf j+F_3\mathbf k$ gives an arrow at each point: velocity, electric field.
- A **vector function of one variable** $\mathbf r(t)=x(t)\mathbf i+y(t)\mathbf j+z(t)\mathbf k$ traces a curve.

Derivatives are taken component by component. $\mathbf r'(t)$ is tangent to the curve; if $t$ is time it is the velocity, and $\mathbf r''(t)$ is the acceleration.

| Rule | Formula |
| :--- | :--- |
| Dot product | $(\mathbf a\cdot\mathbf b)'=\mathbf a'\cdot\mathbf b+\mathbf a\cdot\mathbf b'$ |
| Cross product | $(\mathbf a\times\mathbf b)'=\mathbf a'\times\mathbf b+\mathbf a\times\mathbf b'$ (keep order) |
| Constant length | $\vert\mathbf r\vert=c$ implies $\mathbf r\cdot\mathbf r'=0$ |

## 2. The gradient

$$\nabla\phi=\frac{\partial\phi}{\partial x}\mathbf i+\frac{\partial\phi}{\partial y}\mathbf j+\frac{\partial\phi}{\partial z}\mathbf k$$

$\nabla$ turns a **scalar** into a **vector**.

**Properties**

1. $\nabla\phi$ is **normal** to the level surface $\phi=c$.
2. It points in the direction of fastest increase; its length is that rate.
3. $\nabla(\phi\psi)=\phi\nabla\psi+\psi\nabla\phi$.
4. $\nabla f(\phi)=f'(\phi)\nabla\phi$.

**Why normal:** take any curve $\mathbf r(t)$ on $\phi=c$. Differentiating $\phi(\mathbf r(t))=c$ gives $\nabla\phi\cdot\mathbf r'=0$.

### Tangent plane and normal line

At $P=(x_0,y_0,z_0)$ on $\phi=c$, with $\nabla\phi(P)=(a,b,c')$:

- Plane: $a(x-x_0)+b(y-y_0)+c'(z-z_0)=0$.
- Line: $\dfrac{x-x_0}{a}=\dfrac{y-y_0}{b}=\dfrac{z-z_0}{c'}$.

The **angle between two surfaces** is the angle between their gradients: $\cos\theta=\dfrac{\nabla f\cdot\nabla g}{\vert\nabla f\vert\,\vert\nabla g\vert}$.

## 3. Worked examples

### Example 1 (easy): a gradient

$\phi=x^2y+yz^3$. Find $\nabla\phi$ at $(1,2,-1)$.

1. $\nabla\phi=2xy\,\mathbf i+(x^2+z^3)\,\mathbf j+3yz^2\,\mathbf k$.
2. At the point: $4\mathbf i+0\mathbf j+6\mathbf k$.

### Example 2: radial functions

Show $\nabla r^n=n\,r^{n-2}\mathbf r$ where $\mathbf r=x\mathbf i+y\mathbf j+z\mathbf k$.

1. $r^2=x^2+y^2+z^2$, so $\dfrac{\partial r}{\partial x}=\dfrac xr$.
2. $\dfrac{\partial r^n}{\partial x}=nr^{n-1}\dfrac xr=nr^{n-2}x$.
3. The same for $y,z$. Adding, $\nabla r^n=nr^{n-2}\mathbf r$. $\checkmark$

### Example 3: tangent plane and normal line

Surface $x^2+2y^2+3z^2=12$ at $(1,2,-1)$.

1. Check: $1+8+3=12$. The point lies on it.
2. $\nabla\phi=(2x,4y,6z)=(2,8,-6)$.
3. Plane: $2(x-1)+8(y-2)-6(z+1)=0$, that is $x+4y-3z=12$.
4. Normal line: $\dfrac{x-1}{1}=\dfrac{y-2}{4}=\dfrac{z+1}{-3}$.

### Example 4 (exam level): angle between surfaces

$x^2+y^2+z^2=9$ and $z=x^2+y^2-3$ at $(2,-1,2)$.

1. $f=x^2+y^2+z^2$, $\nabla f=(4,-2,4)$, length $6$.
2. $g=x^2+y^2-z$, $\nabla g=(4,-2,-1)$, length $\sqrt{21}$.
3. $\nabla f\cdot\nabla g=16+4-4=16$.
4. $\cos\theta=\dfrac{16}{6\sqrt{21}}=\dfrac{8}{3\sqrt{21}}$, so $\theta\approx54.41^\circ$.

### Example 5: motion on a helix

$\mathbf r=(\cos t,\sin t,t)$.

1. Velocity $(-\sin t,\cos t,1)$, speed $\sqrt2$.
2. Acceleration $(-\cos t,-\sin t,0)$, magnitude $1$.
3. $\mathbf r'\cdot\mathbf r''=\sin t\cos t-\cos t\sin t=0$: acceleration is perpendicular to velocity.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y z
phi = x^2*y + y*z^3;
g = gradient(phi, [x y z])
```

## 5. Common mistakes

- Writing $\nabla\phi$ as a scalar (adding the three partials).
- Forgetting to move all terms of the surface to one side before taking the gradient.
- Using the point before differentiating.
- Using a surface gradient without checking the point lies on the surface.

## Level surfaces and field lines

| Object | Meaning | Example |
| :--- | :--- | :--- |
| Level surface $\phi=c$ | points with equal value | spheres for $\phi=r^2$ |
| Field line of $\mathbf F$ | curve tangent to $\mathbf F$ at every point | radial lines for $\mathbf F=\mathbf r$ |

Field lines of $\nabla\phi$ cross level surfaces at right angles. The rate of change along any path is

$$d\phi=\nabla\phi\cdot d\mathbf r$$

which is the total differential written in vector form.

## More worked problems

### Example 6: combine rules

Find $\nabla(e^x\sin y)$ and $\nabla(xyz)$ at $(1,1,1)$.

1. $\nabla(e^x\sin y)=(e^x\sin y,\;e^x\cos y,\;0)$.
2. $\nabla(xyz)=(yz,xz,xy)$, which is $(1,1,1)$ at the point.

## Practice set with full solutions

**P1.** Unit normal to $z=x^2+y^2$ at $(1,1,2)$.

1. $\phi=x^2+y^2-z$, $\nabla\phi=(2,2,-1)$.
2. Length $3$: $\hat{\mathbf n}=\pm\tfrac13(2,2,-1)$.

**P2.** Find $\phi$ if $\nabla\phi=(2x,\,3y^2,\,1)$ and $\phi(0,0,0)=4$.

1. $\phi=x^2+y^3+z+C$.
2. $C=4$.

**P3.** Do $x^2+y^2+z^2=2$ and $x^2+y^2-z^2=0$ cut at right angles at $(1,0,1)$?

1. Gradients $(2,0,2)$ and $(2,0,-2)$.
2. Dot product $0$: yes.

**P4.** Tangent plane to $xyz=6$ at $(1,2,3)$.

1. $\nabla=(yz,xz,xy)=(6,3,2)$.
2. $6(x-1)+3(y-2)+2(z-3)=0$, that is $6x+3y+2z=18$.

## Understanding the ideas

**Reading a contour map.** Where level curves are crowded, the value changes quickly, so the gradient is long. Where they are far apart, it is short. The gradient always crosses contours at right angles, pointing uphill.

## A longer exam question

Find the point on the surface $z=x^2+y^2$ where the tangent plane is parallel to $2x+4y-z=0$, and write that plane.

1. $\phi=x^2+y^2-z$, $\nabla\phi=(2x,2y,-1)$.
2. Parallel planes have proportional normals: $(2x,2y,-1)=k(2,4,-1)$.
3. The third component gives $k=1$, so $x=1$, $y=2$, $z=5$.
4. Plane: $2(x-1)+4(y-2)-(z-5)=0$, that is $2x+4y-z=5$.

## Exam notes

**Memorise**

- Definition of $\nabla\phi$, normal property, $\nabla r^n=nr^{n-2}\mathbf r$.
- Angle between surfaces formula.

**Likely questions**

1. **Unit normal to $x^2+y^2+z^2=a^2$.** $\mathbf r/a$.
2. **$\nabla(\ln r)$.** $\mathbf r/r^2$.
3. **Do the surfaces cut orthogonally?** Check $\nabla f\cdot\nabla g=0$ at the common point.
