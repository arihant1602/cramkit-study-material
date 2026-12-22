---
title: "Surface and Volume Integrals"
summary: "Surface area elements, flux through oriented surfaces and volume integrals of scalar and vector fields."
---

# Surface and Volume Integrals

## 1. Surface integrals

Parametrise $S$ by $\mathbf r(u,v)$ over $D$. The vector $\mathbf r_u\times\mathbf r_v$ is normal to $S$.

$$\iint_Sg\,dS=\iint_Dg\,\vert\mathbf r_u\times\mathbf r_v\vert\,du\,dv,\qquad\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS=\pm\iint_D\mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv$$

The sign is chosen to match the **stated orientation**. The second integral is the **flux**.

| Surface | $\hat{\mathbf n}\,dS$ |
| :--- | :--- |
| $z=f(x,y)$, upward | $(-f_x,-f_y,1)\,dx\,dy$ |
| cylinder $x^2+y^2=a^2$, outward | $(\cos\theta,\sin\theta,0)\,a\,d\theta\,dz$ |
| sphere radius $a$, outward | $(\mathbf r/a)\,a^2\sin\phi\,d\phi\,d\theta$ |

**Projection method:** $dS=\dfrac{dx\,dy}{\vert\hat{\mathbf n}\cdot\mathbf k\vert}$.

## 2. Volume integrals

$\iiint_V\phi\,dV$ is a number. $\iiint_V\mathbf F\,dV$ is a vector, integrated component by component.

## 3. Worked examples

### Example 1: flux through a plane

$\mathbf F=(x+y^2)\mathbf i-2x\,\mathbf j+2yz\,\mathbf k$, $S$: plane $2x+y+2z=6$ in the first octant, normal away from the origin.

1. $z=3-x-\dfrac y2$, so $\hat{\mathbf n}\,dS=(1,\tfrac12,1)\,dx\,dy$.
2. $\mathbf F\cdot=(x+y^2)-x+2yz=y^2+2y\left(3-x-\dfrac y2\right)=6y-2xy$.
3. Projection: $0\le x\le3$, $0\le y\le6-2x$.
4. $\displaystyle\int_0^3\int_0^{6-2x}(6y-2xy)\,dy\,dx=\int_0^3(3-x)(6-2x)^2dx=81$.

### Example 2: flux through a cylinder

$\mathbf F=z\,\mathbf i+x\,\mathbf j-3y^2z\,\mathbf k$, $S$: $x^2+y^2=16$ in the first octant, $0\le z\le5$, outward.

1. $x=4\cos\theta$, $y=4\sin\theta$, $\hat{\mathbf n}=(\cos\theta,\sin\theta,0)$, $dS=4\,d\theta\,dz$.
2. $\mathbf F\cdot\hat{\mathbf n}\,dS=(4z\cos\theta+16\cos\theta\sin\theta)\,d\theta\,dz$.
3. $\displaystyle\int_0^5\int_0^{\pi/2}=\int_0^5(4z+8)\,dz=50+40=90$.

### Example 3: scalar surface integral

$\iint_Sz\,dS$ on the hemisphere radius $a$, $z\ge0$.

1. $z=a\cos\phi$, $dS=a^2\sin\phi\,d\phi\,d\theta$.
2. $2\pi a^3\displaystyle\int_0^{\pi/2}\cos\phi\sin\phi\,d\phi=\pi a^3$.

### Example 4: volume integral of a divergence

$\mathbf F=(2x^2-3z)\mathbf i-2xy\,\mathbf j-4x\,\mathbf k$, $V$: $x,y,z\ge0$, $2x+2y+z\le4$.

1. $\nabla\cdot\mathbf F=4x-2x=2x$.
2. $\displaystyle\int_0^2\int_0^{2-x}\int_0^{4-2x-2y}2x\,dz\,dy\,dx=\int_0^2 2x(2-x)^2dx=\frac83$.

### Example 5: volume integral of a vector

$\mathbf F=2xz\,\mathbf i-x\,\mathbf j+y^2\,\mathbf k$, $V$: $0\le x\le2$, $0\le y\le6$, $x^2\le z\le4$.

1. $\mathbf i$: $\int_0^2\int_0^6\int_{x^2}^4 2xz\,dz\,dy\,dx=\int_0^2 6x(16-x^4)\,dx=128$.
2. $\mathbf j$: $-\int_0^2 6x(4-x^2)\,dx=-24$.
3. $\mathbf k$: $\int_0^6y^2dy\int_0^2(4-x^2)\,dx=72\cdot\dfrac{16}{3}=384$.
4. Result $128\,\mathbf i-24\,\mathbf j+384\,\mathbf k$.

### Example 6 (exam level): volume integral of a curl

$\mathbf F=(3x^2-2z)\mathbf i-4xy\,\mathbf j-5x\,\mathbf k$, $V$: $x,y,z\ge0$, $2x+2y+z\le4$.

1. $\nabla\times\mathbf F=(0,\;3,\;-4y)$.
2. $V$ has intercepts $2,2,4$, so volume $=\dfrac{2\cdot2\cdot4}{6}=\dfrac83$.
3. $\iiint y\,dV=V\cdot\bar y=\dfrac83\cdot\dfrac24=\dfrac43$.
4. Result $8\,\mathbf j-\dfrac{16}{3}\,\mathbf k$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
q = integral2(@(x,y) 6*y - 2*x.*y, 0, 3, 0, @(x) 6 - 2*x)   % 81
```

## 5. Common mistakes

- Using $dS=dx\,dy$ on a slanted surface.
- Ignoring orientation. Always write which normal you chose.
- Using $(f_x,f_y,-1)$ when the upward normal is asked.
- Substituting $z$ of the surface into a volume integral. Only surface integrals do that.

## Why the cross product gives area

A small parameter rectangle maps to a parallelogram with sides $\mathbf r_u\,du$ and $\mathbf r_v\,dv$. Its area is $\vert\mathbf r_u\times\mathbf r_v\vert\,du\,dv$. For $z=f(x,y)$: $\mathbf r_x\times\mathbf r_y=(-f_x,-f_y,1)$, so $dS=\sqrt{1+f_x^2+f_y^2}\,dx\,dy$.

## Another worked problem

### Example 7: area of a paraboloid

Area of $z=x^2+y^2$ for $x^2+y^2\le1$.

1. $dS=\sqrt{1+4r^2}\,r\,dr\,d\theta$.
2. $A=2\pi\left[\dfrac{(1+4r^2)^{3/2}}{12}\right]_0^1=\dfrac{\pi(5\sqrt5-1)}{6}$.

## Quick practice with full steps

**P1.** Flux of $\mathbf F=\mathbf k$ upward through the part of $z=4-x^2-y^2$ with $z\ge0$.

1. $\hat{\mathbf n}\,dS=(2x,2y,1)\,dx\,dy$.
2. $\mathbf F\cdot\hat{\mathbf n}\,dS=dx\,dy$.
3. Flux $=$ area of the disc $x^2+y^2\le4$, which is $4\pi$.

**P2.** $\iiint_V(x^2+y^2+z^2)\,dV$ over the unit ball.

1. $\displaystyle\int_0^{2\pi}\int_0^\pi\int_0^1\rho^4\sin\phi\,d\rho\,d\phi\,d\theta=\frac{4\pi}{5}$.

## Choosing an orientation

- **Closed surface:** the usual choice is **outward**.
- **Graph $z=f(x,y)$:** "upward" means a positive $\mathbf k$ component.
- **Open surface with boundary:** the normal and the direction round the boundary are tied by the right hand rule.
- Reversing the normal changes the sign of the flux but not of $\iint g\,dS$.

**P3.** Flux of $\mathbf F=z\,\mathbf k$ through the unit hemisphere $z\ge0$, outward.

1. $\hat{\mathbf n}=(x,y,z)$, so $\mathbf F\cdot\hat{\mathbf n}=z^2=\cos^2\phi$.
2. Flux $=2\pi\displaystyle\int_0^{\pi/2}\cos^2\phi\sin\phi\,d\phi=\frac{2\pi}{3}$.
3. Check: it equals the volume of the hemisphere, as the flat base ($z=0$) carries no flux and $\nabla\cdot\mathbf F=1$.

**P4.** Surface area of the plane $x+y+z=1$ in the first octant.

1. $dS=\sqrt3\,dx\,dy$.
2. Area $=\sqrt3\cdot\tfrac12=\dfrac{\sqrt3}{2}$.

**P5.** Flux of $\mathbf F=(x,y,0)$ outward through the curved surface $x^2+y^2=4$, $0\le z\le3$.

1. $\mathbf F\cdot\hat{\mathbf n}=r=2$.
2. Area $2\pi\cdot2\cdot3=12\pi$, so the flux is $24\pi$.

## A longer exam question

Find the flux of $\mathbf F=(y,\,x,\,z)$ upward through $z=1-x^2-y^2$, $z\ge0$.

1. $\hat{\mathbf n}\,dS=(2x,2y,1)\,dx\,dy$.
2. $\mathbf F\cdot=2xy+2xy+z=4xy+1-x^2-y^2$.
3. Over the unit disc $\iint4xy=0$ by symmetry.
4. $\iint(1-x^2-y^2)\,dA=2\pi\displaystyle\int_0^1(1-r^2)\,r\,dr=\frac\pi2$.
5. Flux $=\dfrac\pi2$.

## Exam notes

**Memorise**

- $\hat{\mathbf n}\,dS$ for graph, cylinder, sphere.

**Likely questions**

1. **Surface area of a sphere radius $a$.** $\iint a^2\sin\phi\,d\phi\,d\theta=4\pi a^2$.
2. **Flux of $\mathbf r$ outward through a sphere of radius $a$.** $4\pi a^3$.
3. **What is flux physically?** Volume of fluid crossing the surface per unit time.
