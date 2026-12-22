---
title: "Stokes Theorem"
summary: "Circulation as the flux of the curl, right hand orientation, and verification on planes, cubes and hemispheres."
---

# Stokes Theorem

## 1. Statement

Let $S$ be an oriented, piecewise smooth surface with simple closed boundary $C$, and $\mathbf F$ have continuous partials near $S$:

$$\oint_C\mathbf F\cdot d\mathbf r=\iint_S(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS$$

**Right hand rule:** curl the fingers along $C$; the thumb gives $\hat{\mathbf n}$. For $\hat{\mathbf n}=\mathbf k$, go anticlockwise seen from above.

- Green theorem is the flat case in the $xy$ plane.
- Any surface with the **same boundary** gives the same flux of the curl. Pick the easiest, often the flat disc.

## 2. Worked examples

### Example 1 (verify): rectangle

$\mathbf F=(x^2+y^2)\mathbf i-2xy\,\mathbf j$, rectangle $-a\le x\le a$, $0\le y\le b$, $\hat{\mathbf n}=\mathbf k$.

| Side (anticlockwise) | Value |
| :--- | :-: |
| $y=0$, $x:-a\to a$ | $2a^3/3$ |
| $x=a$, $y:0\to b$ | $-ab^2$ |
| $y=b$, $x:a\to-a$ | $-2a^3/3-2ab^2$ |
| $x=-a$, $y:b\to0$ | $-ab^2$ |

Sum $=-4ab^2$. Surface side: $(\nabla\times\mathbf F)\cdot\mathbf k=-2y-2y=-4y$, and $\displaystyle\int_{-a}^a\int_0^b-4y\,dy\,dx=-4ab^2$. **Verified.**

### Example 2 (verify): hemisphere

$\mathbf F=(2x-y)\mathbf i-yz^2\,\mathbf j-y^2z\,\mathbf k$, upper half of $x^2+y^2+z^2=1$, outward.

1. $C$: $x=\cos t$, $y=\sin t$, $z=0$, anticlockwise.
2. $\oint=\displaystyle\int_0^{2\pi}(2\cos t-\sin t)(-\sin t)\,dt=\pi$.
3. $\nabla\times\mathbf F$: $\mathbf i=-2yz+2yz=0$, $\mathbf j=0$, $\mathbf k=1$.
4. $\iint\mathbf k\cdot\hat{\mathbf n}\,dS$ equals the area of the projected disc, $\pi$. **Verified.**

### Example 3 (verify): triangle

$\mathbf F=y^2\,\mathbf i+x^2\,\mathbf j-(x+z)\,\mathbf k$, triangle $(0,0,0),(1,0,0),(1,1,0)$, in that order.

1. Side 1: $y=0$, $z=0$, $\mathbf F\cdot d\mathbf r=y^2dx=0$.
2. Side 2: $x=1$, $y:0\to1$: $\int_0^1 1\,dy=1$.
3. Side 3: $x=y=1-t$: $\int_0^1-2(1-t)^2dt=-\dfrac23$.
4. Line total $\dfrac13$.
5. $(\nabla\times\mathbf F)\cdot\mathbf k=2x-2y$. $\displaystyle\int_0^1\int_0^x(2x-2y)\,dy\,dx=\int_0^1x^2dx=\frac13$. **Verified.**

### Example 4 (verify, exam level): open cube

$\mathbf F=(y-z+2)\mathbf i+(yz+4)\mathbf j-xz\,\mathbf k$ over the five faces of the cube $0\le x,y,z\le2$, leaving out $z=0$, normals outward.

1. $\nabla\times\mathbf F=(-y,\;z-1,\;-1)$.

| Face | $\hat{\mathbf n}$ | Flux of curl |
| :--- | :-: | :-: |
| $x=2$ | $\mathbf i$ | $\iint-y=-4$ |
| $x=0$ | $-\mathbf i$ | $\iint y=4$ |
| $y=2$ | $\mathbf j$ | $\iint(z-1)=0$ |
| $y=0$ | $-\mathbf j$ | $\iint(1-z)=0$ |
| $z=2$ | $\mathbf k$ | $\iint-1=-4$ |

Total $=-4$.

2. Boundary: the square in $z=0$, anticlockwise. There $\mathbf F=(y+2,4,0)$.
3. The sides give $4$ (bottom), $8$ (right), $-8$ (top), $-8$ (left). Sum $=-4$. **Verified.**

### Example 5: choose the easy surface

$\mathbf F=(-y^3,x^3,z)$, $S$: $z=4-x^2-y^2$, $z\ge0$, upward.

1. Boundary: $x^2+y^2=4$, anticlockwise.
2. Line: $\displaystyle\int_0^{2\pi}16(\sin^4t+\cos^4t)\,dt=16\cdot\frac{3\pi}{2}=24\pi$.
3. Surface: use the flat disc. $(\nabla\times\mathbf F)\cdot\mathbf k=3r^2$, and $\displaystyle\int_0^{2\pi}\int_0^23r^3\,dr\,d\theta=24\pi$. **Verified.**

## 3. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y z
curl([y-z+2, y*z+4, -x*z], [x y z])    % [-y; z-1; -1]
```

## 4. Common mistakes

- Orientation of $C$ not matching $\hat{\mathbf n}$.
- Including the missing face of the cube in the surface.
- Using $\mathbf F\cdot\hat{\mathbf n}$ instead of $(\nabla\times\mathbf F)\cdot\hat{\mathbf n}$.

## Idea of the proof

Cut $S$ into tiny patches. The circulation round one patch is approximately $(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,\Delta S$. Adding all patches, every internal edge is traversed twice in opposite directions and cancels. Only the outer boundary $C$ remains.

## Another worked problem

### Example 6 (verify): a tilted triangle

$\mathbf F=(z,x,y)$ on the plane $x+y+z=1$ in the first octant, normal upward.

1. $\nabla\times\mathbf F=(1,1,1)$ and $\hat{\mathbf n}\,dS=(1,1,1)\,dx\,dy$.
2. Surface side: $\displaystyle\iint3\,dx\,dy=3\cdot\tfrac12=\tfrac32$.
3. Line side: the path $(1,0,0)\to(0,1,0)\to(0,0,1)\to(1,0,0)$. Each side contributes $\tfrac12$, total $\tfrac32$. **Verified.**

## Practice set with full solutions

**P1.** $\oint\mathbf F\cdot d\mathbf r$ for $\mathbf F=(-y,x,0)$ on the unit circle, two ways.

1. Line: integrand $1$, value $2\pi$.
2. Curl $=2\mathbf k$, flux through the disc $2\pi$.

**P2.** The same $\mathbf F$ with the hemisphere $z=\sqrt{1-x^2-y^2}$.

1. The boundary is unchanged, so the answer is $2\pi$.

**P3.** $\mathbf F=(z,x,y)$ on the circle $x^2+y^2=9$, $z=0$.

1. $(\nabla\times\mathbf F)\cdot\mathbf k=1$.
2. Value $=$ area $=9\pi$.

**P4.** Flux of $\nabla\times(x^2,y^2,z^2)$ through any surface.

1. The curl is $\mathbf0$, so the flux is $0$.

**P5.** Why does the orientation matter?

1. Reversing $\hat{\mathbf n}$ changes the sign of the surface side.
2. The right hand rule then reverses $C$, changing the sign of the line side too.

## A longer exam question

Evaluate $\oint_C\mathbf F\cdot d\mathbf r$ for $\mathbf F=(-y^2,\,x,\,z^2)$, where $C$ is the cut of the plane $y+z=2$ with the cylinder $x^2+y^2=1$, anticlockwise from above.

1. $\nabla\times\mathbf F=(0,0,1+2y)$.
2. Take $S$ as the part of the plane inside the cylinder: $z=2-y$, $\hat{\mathbf n}\,dS=(0,1,1)\,dx\,dy$.
3. $(\nabla\times\mathbf F)\cdot\hat{\mathbf n}\,dS=(1+2y)\,dx\,dy$.
4. Over the unit disc, $\iint2y=0$.
5. Value $=\pi$.

## Exam notes

**Memorise**

- Statement and right hand rule.

**Likely questions**

1. **Flux of $\nabla\times\mathbf F$ through a closed surface.** $0$, as the boundary is empty.
2. **$\oint\mathbf r\cdot d\mathbf r$.** $0$, since curl $\mathbf r=\mathbf0$.
3. **Relation to Green theorem.** Green is Stokes in the plane with $\mathbf F=(P,Q,0)$.
