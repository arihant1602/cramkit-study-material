---
title: "Gauss Divergence Theorem"
summary: "Outward flux as the volume integral of the divergence, verified on boxes, spheres, cylinders and hemispheres."
---

# Gauss Divergence Theorem

## 1. Statement

Let $V$ be a solid bounded by a closed, piecewise smooth surface $S$ with **outward** unit normal $\hat{\mathbf n}$, and $\mathbf F$ have continuous partials on $V$:

$$\iint_S\mathbf F\cdot\hat{\mathbf n}\,dS=\iiint_V\nabla\cdot\mathbf F\,dV$$

**Idea:** total outflow equals the sum of all sources inside. Fluxes across internal faces cancel.

- $S$ must be **closed**. If it is open, add a cap and subtract its flux.
- If $\nabla\cdot\mathbf F=0$, the total flux is zero.

## 2. Worked examples

### Example 1 (verify): a box

$\mathbf F=2xy\,\mathbf i+yz^2\,\mathbf j+xz\,\mathbf k$ on $0\le x\le2$, $0\le y\le1$, $0\le z\le3$.

**Volume side:** $\nabla\cdot\mathbf F=2y+z^2+x$. With volume $6$: $\iiint2y=6$, $\iiint z^2=18$, $\iiint x=6$. Total $30$.

**Surface side**

| Face | Integrand | Flux |
| :--- | :--- | :-: |
| $x=2$ | $4y$ | $6$ |
| $x=0$ | $0$ | $0$ |
| $y=1$ | $z^2$ | $18$ |
| $y=0$ | $0$ | $0$ |
| $z=3$ | $3x$ | $6$ |
| $z=0$ | $0$ | $0$ |

Sum $=30$. **Verified.**

### Example 2 (verify): general box

$\mathbf F=(x^2-yz,\;y^2-zx,\;z^2-xy)$ on $0\le x\le a$, $0\le y\le b$, $0\le z\le c$.

1. $\nabla\cdot\mathbf F=2(x+y+z)$, so $\iiint=abc(a+b+c)$.
2. Face $x=a$: $\int_0^b\int_0^c(a^2-yz)=a^2bc-\dfrac{b^2c^2}{4}$. Face $x=0$: $\iint yz=\dfrac{b^2c^2}{4}$. Pair sum $a^2bc$.
3. The $y$ pair gives $ab^2c$, the $z$ pair $abc^2$.
4. Total $abc(a+b+c)$. **Verified.**

### Example 3: a sphere

Evaluate $\iint_S(ax^2+by^2+cz^2)\,dS$ on $x^2+y^2+z^2=1$.

1. The outward normal is $(x,y,z)$, so $\mathbf F=(ax,by,cz)$.
2. $\nabla\cdot\mathbf F=a+b+c$.
3. Result $\dfrac{4\pi}{3}(a+b+c)$.

### Example 4 (verify, exam level): cylinder

$\mathbf F=(4x,-2y^2,z^2)$, solid $x^2+y^2\le4$, $0\le z\le3$.

**Volume:** $\nabla\cdot\mathbf F=4-4y+2z$. Integrating, $4$ gives $48\pi$, $-4y$ gives $0$, $2z$ gives $36\pi$. Total $84\pi$.

**Surface**

- Bottom $z=0$: $-z^2=0$.
- Top $z=3$: $9\times4\pi=36\pi$.
- Side: $\hat{\mathbf n}=(\cos\theta,\sin\theta,0)$, $dS=2\,d\theta\,dz$. $\mathbf F\cdot\hat{\mathbf n}=8\cos^2\theta-8\sin^3\theta$. $\displaystyle\int_0^3\int_0^{2\pi}(\cdot)\,2\,d\theta\,dz=48\pi$.

Sum $84\pi$. **Verified.**

### Example 5 (verify): closed hemisphere

$\mathbf F=(xz^2,\;x^2y-z^3,\;2xy+y^2z)$, solid $z\ge0$, $x^2+y^2+z^2\le a^2$.

1. $\nabla\cdot\mathbf F=z^2+x^2+y^2=\rho^2$.
2. Volume: $\displaystyle\int_0^{2\pi}\int_0^{\pi/2}\int_0^a\rho^4\sin\phi\,d\rho\,d\phi\,d\theta=\dfrac{2\pi a^5}{5}$.
3. Base ($\hat{\mathbf n}=-\mathbf k$): $-\iint2xy\,dA=0$.
4. Curved part ($\hat{\mathbf n}=\mathbf r/a$): $\mathbf F\cdot\hat{\mathbf n}=\dfrac1a\left[x^2z^2+x^2y^2-yz^3+2xyz+y^2z^2\right]$. The odd terms $-yz^3$ and $2xyz$ integrate to zero.
5. With $\overline{x^2y^2}=\overline{x^2z^2}=\overline{y^2z^2}=a^4/15$ over the hemisphere of area $2\pi a^2$: flux $=\dfrac1a\cdot\dfrac{3a^4}{15}\cdot2\pi a^2=\dfrac{2\pi a^5}{5}$. **Verified.**

## 3. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
f = @(x,y,z) 2*y + z.^2 + x;
I = integral3(f, 0, 2, 0, 1, 0, 3)    % 30
```

## 4. Common mistakes

- Using inward normals.
- Applying the theorem to an open surface.
- Substituting the surface equation into the **volume** integral ($\rho\ne a$ inside).
- Forgetting a face.

## Another worked problem

### Example 6 (verify): paraboloid with a lid

$\mathbf F=(x,y,z)$, solid $0\le z\le1-x^2-y^2$.

1. Volume side: $\nabla\cdot\mathbf F=3$, volume $=\displaystyle2\pi\int_0^1(1-r^2)r\,dr=\frac\pi2$. Integral $\dfrac{3\pi}{2}$.
2. Curved top, upward: $\hat{\mathbf n}\,dS=(2x,2y,1)\,dx\,dy$, so $\mathbf F\cdot=2r^2+1-r^2=1+r^2$. $2\pi\displaystyle\int_0^1(1+r^2)r\,dr=\dfrac{3\pi}{2}$.
3. Base: $\hat{\mathbf n}=-\mathbf k$, $z=0$, flux $0$. **Verified.**

## Quick practice with full steps

**P1.** Flux of $\mathbf F=(x^3,y^3,z^3)$ out of the unit sphere.

1. $\nabla\cdot\mathbf F=3(x^2+y^2+z^2)=3\rho^2$.
2. $3\displaystyle\iiint\rho^2\,dV=3\cdot\frac{4\pi}{5}=\frac{12\pi}{5}$.

## When to use it

- A closed surface with several faces: one volume integral replaces them all.
- A constant divergence: flux $=$ constant times volume.
- An open surface: close it, apply the theorem, subtract the cap.

**P2.** Flux of $\mathbf F=(x,y,z+1)$ upward through the hemisphere $x^2+y^2+z^2=1$, $z\ge0$.

1. Close with the disc $z=0$. $\nabla\cdot\mathbf F=3$, so the total outward flux is $3\cdot\dfrac{2\pi}{3}=2\pi$.
2. Disc, $\hat{\mathbf n}=-\mathbf k$: flux $=-\iint1\,dA=-\pi$.
3. Hemisphere flux $=2\pi-(-\pi)=3\pi$.

**P3.** Flux of $\mathbf F=(2x,3y,4z)$ out of the sphere of radius $a$.

1. Divergence $9$.
2. $9\cdot\dfrac{4\pi a^3}{3}=12\pi a^3$.

**P4.** Flux of $\mathbf F=(x^2,y^2,z^2)$ out of the unit cube $[0,1]^3$.

1. $\nabla\cdot\mathbf F=2(x+y+z)$.
2. Each variable averages $\tfrac12$, so the integral is $3$.
3. Check: faces $x=1$, $y=1$, $z=1$ give $1$ each.

## A longer exam question

Find the outward flux of $\mathbf F=(x^3,\,x^2y,\,x^2z)$ through the closed cylinder $x^2+y^2=a^2$, $0\le z\le b$.

1. $\nabla\cdot\mathbf F=3x^2+x^2+x^2=5x^2$.
2. $\iiint5x^2\,dV=5\displaystyle\int_0^b\int_0^{2\pi}\int_0^ar^2\cos^2\theta\,r\,dr\,d\theta\,dz$.
3. $=5\cdot b\cdot\pi\cdot\dfrac{a^4}{4}$.
4. Flux $=\dfrac{5\pi a^4b}{4}$.

## Exam notes

**Memorise**

- Statement, outward normal, closed surface.

**Likely questions**

1. **$\iint_S\mathbf r\cdot\hat{\mathbf n}\,dS$.** $3V$.
2. **$\iint_S\hat{\mathbf n}\cdot(\nabla\times\mathbf F)\,dS$ on a closed surface.** $0$.
3. **Which theorem relates a surface integral to a volume integral?** Gauss.
