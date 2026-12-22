---
title: "Triple Integrals in Cylindrical and Spherical Coordinates"
summary: "Change of variables from Cartesian to cylindrical and spherical coordinates, their volume elements and limits."
---

# Triple Integrals in Cylindrical and Spherical Coordinates

## 1. The two systems

| | Cylindrical $(r,\theta,z)$ | Spherical $(\rho,\phi,\theta)$ |
| :--- | :--- | :--- |
| $x$ | $r\cos\theta$ | $\rho\sin\phi\cos\theta$ |
| $y$ | $r\sin\theta$ | $\rho\sin\phi\sin\theta$ |
| $z$ | $z$ | $\rho\cos\phi$ |
| $dV$ | $r\,dr\,d\theta\,dz$ | $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$ |
| Use for | axis symmetry | symmetry about a point |

- $\phi$ is measured from the **positive $z$ axis**, $0\le\phi\le\pi$.
- $\theta$ goes round the $z$ axis, $0\le\theta<2\pi$.
- $x^2+y^2+z^2=\rho^2$ and $r=\rho\sin\phi$.

> [!NOTE]
> Some books swap the names $\theta$ and $\phi$. State your convention.

| Surface | Cylindrical | Spherical |
| :--- | :--- | :--- |
| sphere radius $a$ | $r^2+z^2=a^2$ | $\rho=a$ |
| cone $z=\sqrt{x^2+y^2}$ | $z=r$ | $\phi=\pi/4$ |
| cylinder radius $a$ | $r=a$ | $\rho\sin\phi=a$ |
| paraboloid $z=x^2+y^2$ | $z=r^2$ | $\rho=\cos\phi/\sin^2\phi$ |

## 2. Worked examples

### Example 1 (easy): volume of a sphere

$$V=\int_0^{2\pi}\int_0^\pi\int_0^a\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\cdot2\cdot\frac{a^3}{3}=\frac{4\pi a^3}{3}$$

Also $\displaystyle\iiint(x^2+y^2+z^2)\,dV=2\pi\cdot2\cdot\frac{a^5}{5}=\frac{4\pi a^5}{5}$.

### Example 2: paraboloid and cylinder

Volume bounded by $az=x^2+y^2$, the cylinder $x^2+y^2=b^2$ and $z=0$.

1. $0\le z\le r^2/a$, $0\le r\le b$, $0\le\theta\le2\pi$.
2. $V=\displaystyle\int_0^{2\pi}\int_0^b\frac{r^2}{a}\,r\,dr\,d\theta=\frac{\pi b^4}{2a}$.
3. For $a=2,b=2$: $V=4\pi$.

### Example 3: between a paraboloid and a cone

Volume below $z=8-x^2-y^2$, above $z=-\sqrt{4x^2+4y^2}$, inside $x^2+y^2=4$.

1. $-2r\le z\le8-r^2$, $0\le r\le2$.
2. $V=2\pi\displaystyle\int_0^2(8-r^2+2r)\,r\,dr$.
3. $=2\pi\left(16-4+\dfrac{16}{3}\right)=\dfrac{104\pi}{3}$.

### Example 4: cylinder cut by a slanted plane

Volume bounded by $x^2+y^2=a^2$, $y+z=2a$ and $z=0$.

1. $0\le z\le2a-r\sin\theta$.
2. $V=\displaystyle\int_0^{2\pi}\int_0^a(2a-r\sin\theta)\,r\,dr\,d\theta$.
3. The $\sin\theta$ term integrates to zero. $V=2\pi a^3$.

### Example 5: ice cream cone

Volume inside $\rho=a$ and above the cone $z=\sqrt{x^2+y^2}$.

1. $0\le\rho\le a$, $0\le\phi\le\pi/4$.
2. $V=2\pi\displaystyle\int_0^{\pi/4}\sin\phi\,d\phi\int_0^a\rho^2d\rho=\frac{2\pi a^3}{3}\left(1-\frac{\sqrt2}{2}\right)=\frac{\pi a^3(2-\sqrt2)}{3}$.

### Example 6: a hemisphere moment

$\iiint z\,dV$ over $x^2+y^2+z^2\le a^2$, $z\ge0$.

1. $z=\rho\cos\phi$, $0\le\phi\le\pi/2$.
2. $2\pi\displaystyle\int_0^{\pi/2}\sin\phi\cos\phi\,d\phi\int_0^a\rho^3d\rho=2\pi\cdot\frac12\cdot\frac{a^4}{4}=\frac{\pi a^4}{4}$.
3. Divided by volume $2\pi a^3/3$, the centroid height is $3a/8$.

### Example 7 (exam level): a spherical shell

$\iiint\dfrac{dV}{\sqrt{x^2+y^2+z^2}}$ between radii $a$ and $2a$.

1. Integrand $1/\rho$.
2. $4\pi\displaystyle\int_a^{2a}\rho\,d\rho=4\pi\cdot\frac{3a^2}{2}=6\pi a^2$.

### Example 8: choose cylindrical

Evaluate $\iiint(x^2+y^2)\,dV$ between $z=x^2+y^2$ and $z=4$.

1. $r^2\le z\le4$, $0\le r\le2$.
2. $2\pi\displaystyle\int_0^2r^2(4-r^2)\,r\,dr=2\pi\left(16-\frac{64}{6}\right)=\frac{32\pi}{3}$.

## 3. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
f = @(th, phi, rho) rho.^2 .* sin(phi);
V = integral3(f, 0, 2*pi, 0, pi/4, 0, 1)    % pi*(2 - sqrt(2))/3
```

## 4. Common mistakes

- Writing $dV=dr\,d\theta\,dz$ without $r$, or missing $\sin\phi$.
- Taking $\phi$ from $0$ to $2\pi$. It only goes to $\pi$.
- Using $0\le\phi\le\pi/2$ for a full sphere.
- Forgetting that $r$ (distance from the axis) and $\rho$ (from the origin) differ.

## Where the volume elements come from

- **Cylindrical:** a polar area cell $r\,dr\,d\theta$ times a height $dz$.
- **Spherical:** a small box with sides $d\rho$, $\rho\,d\phi$ (along a meridian) and $\rho\sin\phi\,d\theta$ (round the axis). Multiply to get $\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$.

**Choosing:** write the bounding surfaces in both systems and keep the one with constant limits.

## More worked problems

### Example 9: sphere with a drilled hole

Volume left when the cylinder $r\le1$ is removed from the ball of radius $2$.

1. $1\le r\le2$, $-\sqrt{4-r^2}\le z\le\sqrt{4-r^2}$.
2. $V=2\pi\displaystyle\int_1^2 2\sqrt{4-r^2}\,r\,dr$.
3. $=4\pi\left[-\dfrac{(4-r^2)^{3/2}}{3}\right]_1^2=4\pi\cdot\dfrac{3\sqrt3}{3}=4\sqrt3\,\pi$.

### Example 10: cone below, sphere above

Volume with $z\ge\sqrt{x^2+y^2}$ inside $x^2+y^2+z^2=2$, using cylindrical coordinates.

1. They meet where $2r^2=2$, so $r=1$.
2. $r\le z\le\sqrt{2-r^2}$.
3. $V=2\pi\displaystyle\int_0^1\left(\sqrt{2-r^2}-r\right)r\,dr=2\pi\left(\frac{2\sqrt2-1}{3}-\frac13\right)$.
4. $V=\dfrac{4\pi(\sqrt2-1)}{3}$.

## Practice set with full solutions

**P1.** Volume of a cone of radius $a$ and height $h$.

1. $0\le z\le h(1-r/a)$.
2. $V=2\pi h\displaystyle\int_0^a\left(1-\frac ra\right)r\,dr=\frac{\pi a^2h}{3}$.

**P2.** Volume between spheres of radius $1$ and $2$ above the $xy$ plane.

1. Half the shell: $\dfrac12\cdot\dfrac{4\pi}{3}(8-1)=\dfrac{14\pi}{3}$.

**P3.** $\iiint z\,dV$ over $x^2+y^2\le1$, $0\le z\le2$.

1. $\displaystyle\int_0^{2\pi}\int_0^1\int_0^2z\,r\,dz\,dr\,d\theta=2\pi\cdot\tfrac12\cdot2=2\pi$.

**P4.** $\iiint e^{-\rho^3}dV$ over all space.

1. $4\pi\displaystyle\int_0^\infty\rho^2e^{-\rho^3}d\rho=4\pi\cdot\tfrac13=\dfrac{4\pi}{3}$.

## A longer exam question

Find the volume inside both the cylinder $x^2+y^2\le1$ and the sphere $x^2+y^2+z^2\le4$.

1. $0\le r\le1$, $-\sqrt{4-r^2}\le z\le\sqrt{4-r^2}$.
2. $V=4\pi\displaystyle\int_0^1\sqrt{4-r^2}\,r\,dr$.
3. $=4\pi\left[-\dfrac{(4-r^2)^{3/2}}{3}\right]_0^1$.
4. $V=\dfrac{4\pi}{3}\left(8-3\sqrt3\right)$.
5. Check: adding the drilled ball volume $4\sqrt3\,\pi$ gives $\dfrac{32\pi}{3}$, the whole ball.

## Exam notes

**Memorise**

- Both transformations and volume elements.
- Jacobians $r$ and $\rho^2\sin\phi$.

**Likely questions**

1. **Which system for a cone capped by a sphere?** Spherical.
2. **Convert $z=\sqrt{3(x^2+y^2)}$.** $\phi=\pi/6$.
3. **Volume of a cylinder by integration.** $\int_0^{2\pi}\int_0^a\int_0^h r\,dz\,dr\,d\theta=\pi a^2h$.
