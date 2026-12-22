---
title: "Line Integrals"
summary: "Scalar and vector line integrals, work and circulation, parametrisation, path independence and orientation."
---

# Line Integrals

## 1. Two kinds

Let $C:\mathbf r(t)$, $t$ from $a$ to $b$.

| Type | Formula | Use |
| :--- | :--- | :--- |
| Scalar | $\displaystyle\int_Cf\,ds=\int_a^bf(\mathbf r(t))\,\vert\mathbf r'(t)\vert\,dt$ | length, mass of a wire |
| Vector | $\displaystyle\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt$ | work, circulation |

In components: $\int_C F_1\,dx+F_2\,dy+F_3\,dz$.

**Orientation:** reversing the direction changes the sign of the vector integral, not of the scalar one.

## 2. Parametrisations

| Path | Parametrisation |
| :--- | :--- |
| Segment $A\to B$ | $A+t(B-A)$, $0\le t\le1$ |
| Circle radius $a$, anticlockwise | $(a\cos t,a\sin t)$, $0\le t\le2\pi$ |
| Graph $y=g(x)$ | $(t,g(t))$ |
| Helix | $(\cos t,\sin t,t)$ |

For a conservative field $\mathbf F=\nabla\phi$: $\displaystyle\int_A^B\mathbf F\cdot d\mathbf r=\phi(B)-\phi(A)$.

**Proof:** $\int_a^b\nabla\phi\cdot\mathbf r'\,dt=\int_a^b\frac{d}{dt}\phi(\mathbf r(t))\,dt=\phi(B)-\phi(A)$.

## 3. Worked examples

### Example 1 (easy): along a parabola

$\mathbf F=3xy\,\mathbf i-y^2\,\mathbf j$, $C:y=2x^2$ from $(0,0)$ to $(1,2)$.

1. $dy=4x\,dx$.
2. $\mathbf F\cdot d\mathbf r=3x(2x^2)\,dx-(4x^4)(4x\,dx)=(6x^3-16x^5)\,dx$.
3. $\displaystyle\int_0^1=\frac32-\frac83=-\frac76$.

### Example 2: scalar integral

$\int_C(x+y)\,ds$ on the quarter circle of radius 2 in the first quadrant.

1. $\mathbf r=(2\cos t,2\sin t)$, $0\le t\le\pi/2$, $ds=2\,dt$.
2. $\displaystyle\int_0^{\pi/2}(2\cos t+2\sin t)\,2\,dt=4(1+1)=8$.

### Example 3: a helix

$\mathbf F=(-y,x,z)$ on $(\cos t,\sin t,t)$, $0\le t\le2\pi$.

1. $\mathbf r'=(-\sin t,\cos t,1)$.
2. $\mathbf F\cdot\mathbf r'=\sin^2t+\cos^2t+t=1+t$.
3. Integral $=2\pi+2\pi^2$.

### Example 4: path dependence

$\mathbf F=(y,-x)$ from $(0,0)$ to $(1,1)$.

1. Along $y=x$: $\int_0^1(t-t)\,dt=0$.
2. Along $y=x^2$: $\int_0^1\left(t^2-t\cdot2t\right)dt=-\dfrac13$.
3. Different values: $\mathbf F$ is **not** conservative (curl is $-2\mathbf k$).

### Example 5 (exam level): work by a conservative field

$\mathbf F=(2xy+z^3,\;x^2,\;3xz^2)$ from $(1,-2,1)$ to $(3,1,4)$.

1. Curl: $F_{1y}=2x=F_{2x}$, $F_{1z}=3z^2=F_{3x}$, $F_{2z}=0=F_{3y}$.
2. $\phi=x^2y+xz^3$.
3. $\phi(3,1,4)=9+192=201$, $\phi(1,-2,1)=-2+1=-1$.
4. Work $=202$.

### Example 6: circulation

$\mathbf F=(-y,x)$ round $x^2+y^2=a^2$ anticlockwise.

1. $\mathbf r=a(\cos t,\sin t)$, $\mathbf F\cdot\mathbf r'=a^2$.
2. Circulation $=2\pi a^2$.

## 4. Check numerically

```python
from scipy.integrate import quad
import numpy as np

v = quad(lambda t: 3*t*(2*t**2) - (2*t**2)**2 * 4*t, 0, 1)[0]
w = quad(lambda t: np.sin(t)**2 + np.cos(t)**2 + t, 0, 2*np.pi)[0]
print(round(v, 6), round(w, 4), round(2*np.pi + 2*np.pi**2, 4))
```

```text
-1.166667 26.0224 26.0224
```

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
syms t x y
r = [t, 2*t^2];  F = [3*x*y, -y^2];
I = int(subs(F, [x y], r) * diff(r, t).', t, 0, 1)   % -7/6
```

## 6. Common mistakes

- Using $ds=dt$ without the factor $\vert\mathbf r'\vert$.
- Wrong direction on a closed path.
- Using the potential method for a non-conservative field.
- Forgetting to substitute **both** $y$ and $dy$.

## Meaning

- $\int_Cf\,ds$ with $f=1$ is the **length** of $C$. With $f=$ density it is the mass of a wire.
- $\int_C\mathbf F\cdot d\mathbf r$ adds the **tangential** part of the force along the path.

## Another worked problem

### Example 7: same ends, two paths

$\mathbf F=(xy,\;yz,\;zx)$ from $(0,0,0)$ to $(1,1,1)$.

1. Straight line $(t,t,t)$: $\int_0^13t^2\,dt=1$.
2. Twisted cubic $(t,t^2,t^3)$: $\mathbf F=(t^3,t^5,t^4)$ and $\mathbf r'=(1,2t,3t^2)$.
3. Dot: $t^3+2t^6+3t^6=t^3+5t^6$. Integral $=\dfrac14+\dfrac57=\dfrac{27}{28}$.
4. Different answers, so the field is not conservative.

## Quick practice with full steps

**P1.** Length of $(t^2,t^3)$, $0\le t\le1$.

1. $\vert\mathbf r'\vert=\sqrt{4t^2+9t^4}=t\sqrt{4+9t^2}$.
2. Put $u=4+9t^2$, $du=18t\,dt$.
3. $L=\dfrac1{18}\displaystyle\int_4^{13}\sqrt u\,du=\frac{13^{3/2}-8}{27}$.

**P2.** $\int_Cy\,dx+x\,dy$ along any path from $(0,0)$ to $(2,3)$.

1. The integrand is $d(xy)$.
2. Value $=xy$ at the end minus start $=6$.

**P3.** $\oint_C x^2y\,dx$ on the unit circle.

1. $x=\cos t$, $y=\sin t$: integrand $-\cos^2t\sin^2t$.
2. $\displaystyle\int_0^{2\pi}\cos^2t\sin^2t\,dt=\frac\pi4$, so the value is $-\dfrac\pi4$.

**P4.** Mass of the segment from $(0,0)$ to $(3,4)$ with density $x$.

1. $x=3t$, $y=4t$, $ds=5\,dt$.
2. $\displaystyle\int_0^13t\cdot5\,dt=\frac{15}{2}$.

## A longer exam question

Find the work of $\mathbf F=(2y+3,\;xz,\;yz-x)$ along $x=2t^2$, $y=t$, $z=t^3$ from $t=0$ to $1$.

1. $dx=4t\,dt$, $dy=dt$, $dz=3t^2dt$.
2. $F_1dx=(2t+3)\,4t=8t^2+12t$.
3. $F_2dy=2t^5$.
4. $F_3dz=(t^4-2t^2)\,3t^2=3t^6-6t^4$.
5. $\displaystyle\int_0^1\left(3t^6+2t^5-6t^4+8t^2+12t\right)dt=\frac37+\frac13-\frac65+\frac83+6$.
6. Work $=\dfrac{288}{35}$.

## Exam notes

**Memorise**

- Parametrise, substitute, integrate. Potential shortcut.

**Likely questions**

1. **$\int_C\nabla\phi\cdot d\mathbf r$ on a closed curve.** $0$.
2. **Length of one turn of $(\cos t,\sin t,t)$.** $2\pi\sqrt2$.
3. **Effect of reversing $C$ on work.** Sign changes.
