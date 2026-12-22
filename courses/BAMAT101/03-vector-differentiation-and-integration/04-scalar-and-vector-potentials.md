---
title: "Scalar and Vector Potentials"
summary: "Conservative and solenoidal fields, constructing a scalar potential and a vector potential, with verification."
---

# Scalar and Vector Potentials

## 1. Scalar potential

If $\mathbf F=\nabla\phi$, then $\phi$ is a **scalar potential** and $\mathbf F$ is **conservative**.

On a **simply connected** region (no holes), for smooth $\mathbf F$, these are equivalent:

1. $\nabla\times\mathbf F=\mathbf0$.
2. $\mathbf F=\nabla\phi$ for some $\phi$.
3. $\int_C\mathbf F\cdot d\mathbf r$ depends only on the end points.
4. $\oint\mathbf F\cdot d\mathbf r=0$ on every closed curve.

> [!NOTE]
> Physics often writes $\mathbf E=-\nabla V$. The mathematics convention here is $\mathbf F=+\nabla\phi$.

### How to find $\phi$

1. Check $\nabla\times\mathbf F=\mathbf0$.
2. Integrate $F_1$ with respect to $x$: $\phi=\int F_1\,dx+g(y,z)$.
3. Differentiate by $y$, match $F_2$, find $g$.
4. Differentiate by $z$, match $F_3$.

## 2. Vector potential

If $\mathbf F=\nabla\times\mathbf A$, then $\mathbf A$ is a **vector potential**. This needs $\nabla\cdot\mathbf F=0$ (on a region such as all space). $\mathbf A$ is not unique: $\mathbf A+\nabla\chi$ has the same curl.

**Construction** with $A_3=0$:

$$A_1=\int_0^zF_2\,dz-\int_0^yF_3(x,y,0)\,dy,\qquad A_2=-\int_0^zF_1\,dz,\qquad A_3=0$$

## 3. Worked examples

### Example 1 (easy)

Find $\phi$ for $\mathbf F=(x^2-yz)\mathbf i+(y^2-zx)\mathbf j+(z^2-xy)\mathbf k$.

1. Curl $\mathbf i$: $\partial_y(z^2-xy)-\partial_z(y^2-zx)=-x+x=0$. The others are zero likewise.
2. $\phi=\dfrac{x^3}{3}-xyz+g(y,z)$.
3. $\phi_y=-xz+g_y=y^2-zx$, so $g=\dfrac{y^3}{3}+h(z)$.
4. $\phi_z=-xy+h'=z^2-xy$, so $h=\dfrac{z^3}{3}$.
5. $\phi=\dfrac{x^3+y^3+z^3}{3}-xyz+C$.

### Example 2: constants for irrotationality

$\mathbf F=(x+2y+az)\mathbf i+(bx-3y-z)\mathbf j+(4x+cy+2z)\mathbf k$.

1. $\mathbf i$: $c+1=0$. $\mathbf j$: $a-4=0$. $\mathbf k$: $b-2=0$.
2. So $a=4$, $b=2$, $c=-1$.
3. Integrate $F_1$: $\phi=\dfrac{x^2}{2}+2xy+4xz+g$.
4. $2x+g_y=2x-3y-z$ gives $g=-\dfrac{3y^2}{2}-yz+h(z)$.
5. $4x-y+h'=4x-y+2z$ gives $h=z^2$.
6. $\phi=\dfrac{x^2}{2}-\dfrac{3y^2}{2}+z^2+2xy+4xz-yz+C$.

### Example 3: conservative field

$\mathbf F=(y^2\cos x+z^3)\mathbf i+(2y\sin x-4)\mathbf j+3xz^2\,\mathbf k$.

1. $F_{1y}=2y\cos x=F_{2x}$, $F_{1z}=3z^2=F_{3x}$, $F_{2z}=0=F_{3y}$: irrotational.
2. $\phi=y^2\sin x+xz^3+g(y,z)$.
3. $2y\sin x+g_y=2y\sin x-4$, so $g=-4y+h(z)$.
4. $3xz^2+h'=3xz^2$, so $h$ is constant.
5. $\phi=y^2\sin x+xz^3-4y+C$.

### Example 4: a vector potential by inspection

$\mathbf F=(y,z,x)$.

1. $\nabla\cdot\mathbf F=0$.
2. Try $\mathbf A=\left(\dfrac{z^2}{2},\dfrac{x^2}{2},\dfrac{y^2}{2}\right)$.
3. $\nabla\times\mathbf A=(\partial_yA_3-\partial_zA_2,\;\partial_zA_1-\partial_xA_3,\;\partial_xA_2-\partial_yA_1)=(y,z,x)$. $\checkmark$

### Example 5 (exam level): vector potential by construction

$\mathbf F=(x,y,-2z)$.

1. $\nabla\cdot\mathbf F=1+1-2=0$, so a potential exists.
2. $A_1=\displaystyle\int_0^zy\,dz-\int_0^y0\,dy=yz$.
3. $A_2=-\displaystyle\int_0^zx\,dz=-xz$, $A_3=0$.
4. Verify: $\nabla\times(yz,-xz,0)$ has $\mathbf i=0-\partial_z(-xz)=x$, $\mathbf j=\partial_z(yz)=y$, $\mathbf k=-z-z=-2z$. $\checkmark$

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y z
F = [x^2-y*z, y^2-z*x, z^2-x*y];
phi = potential(F, [x y z])
A = vectorPotential([x y -2*z], [x y z])
```

## 5. Common mistakes

- Adding the three integrals $\int F_1dx+\int F_2dy+\int F_3dz$ and counting shared terms twice.
- Skipping the curl check.
- Forgetting the constant of integration is a **function** of the other variables.
- Assuming curl zero is enough on a region with holes: $\mathbf F=\left(\dfrac{-y}{x^2+y^2},\dfrac{x}{x^2+y^2},0\right)$ has zero curl but circulation $2\pi$ round the $z$ axis.

## Why curl zero gives a potential

Define $\phi(P)=\int_{A}^{P}\mathbf F\cdot d\mathbf r$ from a fixed point $A$. If curl is zero on a simply connected region, Stokes theorem shows every closed loop has zero circulation, so $\phi$ does not depend on the path. Moving $P$ a little in $x$ changes $\phi$ by $F_1\,dx$, so $\phi_x=F_1$, and likewise for $y,z$.

## Another worked problem

### Example 6: potential then work

$\mathbf F=(2xyz,\;x^2z+1,\;x^2y)$. Find the work from the origin to $(1,1,1)$.

1. Curl: $F_{1y}=2xz=F_{2x}$, $F_{1z}=2xy=F_{3x}$, $F_{2z}=x^2=F_{3y}$.
2. $\phi=x^2yz+y$.
3. Work $=\phi(1,1,1)-\phi(0,0,0)=2$.

## Quick practice with full steps

**P1.** Is $\mathbf F=(2xy,\;x^2+2yz,\;y^2)$ conservative? Find $\phi$.

1. $F_{1y}=2x=F_{2x}$, $F_{1z}=0=F_{3x}$, $F_{2z}=2y=F_{3y}$. Yes.
2. $\phi=x^2y+g(y,z)$, $g_y=2yz$, so $g=y^2z+h(z)$.
3. $\phi_z=y^2+h'=y^2$. So $\phi=x^2y+y^2z+C$.

**P2.** $\mathbf F=(yz,\,xz,\,xy)$.

1. Curl is zero.
2. $\phi=xyz$.

**P3.** $\mathbf F=(e^y,\;xe^y+2y)$ in the plane. Find $\phi$ and the work from $(0,0)$ to $(1,1)$.

1. $\partial_yF_1=e^y=\partial_xF_2$.
2. $\phi=xe^y+y^2$.
3. Work $=e+1$.

**P4.** Does $\mathbf F=\mathbf r$ have a vector potential?

1. $\nabla\cdot\mathbf r=3\neq0$.
2. No, because the divergence of a curl is always zero.

## A longer exam question

Show that $\mathbf F=r^2\,\mathbf r$ is conservative and find its potential.

1. $\nabla\times(r^2\mathbf r)=\nabla(r^2)\times\mathbf r+r^2\,\nabla\times\mathbf r$.
2. $\nabla(r^2)=2\mathbf r$, and $\mathbf r\times\mathbf r=\mathbf0$, so the curl is zero.
3. Look for $\phi(r)$ with $\nabla\phi=\phi'(r)\,\mathbf r/r$.
4. $\phi'/r=r^2$, so $\phi'=r^3$.
5. $\phi=\dfrac{r^4}{4}+C$.

## Exam notes

**Memorise**

- $\mathbf F=\nabla\phi$ needs curl zero. $\mathbf F=\nabla\times\mathbf A$ needs divergence zero.
- The four equivalent statements.

**Likely questions**

1. **Is a vector potential unique?** No, add any gradient.
2. **Potential of $\mathbf r$.** $r^2/2$.
3. **Work done by a conservative field round a closed path.** Zero.
