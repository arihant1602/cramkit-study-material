---
title: "Directional Derivative"
summary: "Rate of change of a scalar field in a chosen direction, its maximum value and exam problems."
---

# Directional Derivative

## 1. Definition

The rate of change of $\phi$ at $P$ in the direction of the **unit** vector $\hat{\mathbf u}$:

$$D_{\mathbf u}\phi=\lim_{h\to0}\frac{\phi(P+h\hat{\mathbf u})-\phi(P)}{h}=\nabla\phi\cdot\hat{\mathbf u}$$

**Why:** along the line $\mathbf r(h)=P+h\hat{\mathbf u}$ the chain rule gives $\dfrac{d\phi}{dh}=\nabla\phi\cdot\mathbf r'(h)=\nabla\phi\cdot\hat{\mathbf u}$.

## 2. Maximum and minimum

$D_{\mathbf u}\phi=\vert\nabla\phi\vert\cos\theta$.

| Direction | Value |
| :--- | :--- |
| along $\nabla\phi$ | maximum $=\vert\nabla\phi\vert$ |
| opposite | minimum $=-\vert\nabla\phi\vert$ |
| perpendicular | $0$ (along the level surface) |

## 3. Steps

1. Compute $\nabla\phi$ and evaluate at $P$.
2. Get the direction vector: given directly, as a line $PQ$, or as a normal to a surface.
3. **Normalise** it.
4. Dot the two.

## 4. Worked examples

### Example 1 (easy)

$\phi=x^2-y^2+2z^2$ at $(1,2,3)$ in the direction $4\mathbf i-2\mathbf j+\mathbf k$.

1. $\nabla\phi=(2x,-2y,4z)=(2,-4,12)$.
2. $\hat{\mathbf u}=(4,-2,1)/\sqrt{21}$.
3. $D=\dfrac{8+8+12}{\sqrt{21}}=\dfrac{28}{\sqrt{21}}$.

### Example 2: towards a point and the maximum

$\phi=xy+yz+zx$ at $(1,2,0)$ towards $\mathbf i+2\mathbf j+2\mathbf k$.

1. $\nabla\phi=(y+z,\;x+z,\;x+y)=(2,1,3)$.
2. $\hat{\mathbf u}=(1,2,2)/3$.
3. $D=\dfrac{2+2+6}{3}=\dfrac{10}{3}$.
4. Greatest rate $=\vert\nabla\phi\vert=\sqrt{14}$, along $(2,1,3)$.

### Example 3: direction of a surface normal

$\phi=x^2yz+4xz^2$ at $(1,-2,-1)$ along the normal to the level surface $x\ln z-y^2=-4$ at $(-1,2,1)$.

1. $\nabla\phi=(2xyz+4z^2,\;x^2z,\;x^2y+8xz)=(8,-1,-10)$.
2. $g=x\ln z-y^2$, $\nabla g=(\ln z,-2y,x/z)=(0,-4,-1)$ at $(-1,2,1)$. Check: $g=-4$.
3. $\hat{\mathbf n}=(0,-4,-1)/\sqrt{17}$.
4. $D=\dfrac{0+4+10}{\sqrt{17}}=\dfrac{14}{\sqrt{17}}$.

The other normal direction gives $-14/\sqrt{17}$. State which one you use.

### Example 4: along the outward normal

$\phi=xyz$ at $(3,1,3)$ along the normal to the surface $z=xy$, taken as $\nabla(z-xy)$ (the normal with positive $z$ component).

1. $\nabla\phi=(yz,xz,xy)=(3,9,3)$.
2. $\nabla(z-xy)=(-y,-x,1)=(-1,-3,1)$, length $\sqrt{11}$.
3. $D=\dfrac{-3-27+3}{\sqrt{11}}=-\dfrac{27}{\sqrt{11}}$.

### Example 5 (exam level): find the constants

The derivative of $\phi=axy^2+byz+cz^2x^3$ at $(1,2,-1)$ has **maximum** magnitude $64$ in the direction of the positive $z$ axis. Find $a,b,c$.

1. $\nabla\phi=(ay^2+3cz^2x^2,\;2axy+bz,\;by+2czx^3)$.
2. At $P$: $(4a+3c,\;4a-b,\;2b-2c)$.
3. Maximum along $\mathbf k$ means the first two components vanish: $b=4a$ and $c=-\dfrac{4a}{3}$.
4. Third component $=2b-2c=8a+\dfrac{8a}{3}=\dfrac{32a}{3}=64$.
5. $a=6$, $b=24$, $c=-8$.

## 5. Check numerically

```python
import numpy as np

phi = lambda p: p[0]**2 - p[1]**2 + 2*p[2]**2
P = np.array([1.0, 2.0, 3.0])
u = np.array([4.0, -2.0, 1.0]); u /= np.linalg.norm(u)
h = 1e-6
print(round((phi(P + h*u) - phi(P - h*u)) / (2*h), 4), round(28/np.sqrt(21), 4))
```

```text
6.1101 6.1101
```

## 6. Common mistakes

- Not normalising $\mathbf u$. This is the most common lost mark.
- Using the point $(-1,2,1)$ to evaluate $\nabla\phi$ when it belongs to the surface.
- Quoting the maximum **value** when the question asks for the **direction**, or the reverse.

## Where it appears

- **Heat flow** goes along $-\nabla T$, from hot to cold.
- **Gradient descent** steps along $-\nabla f$, the direction of fastest decrease.
- **Walking on a contour** keeps the value fixed, so the derivative is zero.

A direction given by angle $\theta$ in the plane is $\hat{\mathbf u}=(\cos\theta,\sin\theta)$, so $D=f_x\cos\theta+f_y\sin\theta$.

## More worked problems

### Example 6: along a line to a second point

$f=xy^2+yz^3$ at $P=(2,-1,1)$ along the direction $(1,2,2)$.

1. $\nabla f=(y^2,\;2xy+z^3,\;3yz^2)=(1,-3,-3)$.
2. $\hat{\mathbf u}=(1,2,2)/3$.
3. $D=\dfrac{1-6-6}{3}=-\dfrac{11}{3}$. The function decreases in that direction.

### Example 7: fastest change on a surface temperature

$T=x^2+y^2-z$ at $(1,1,2)$.

1. $\nabla T=(2,2,-1)$, length $3$.
2. Fastest increase along $(2,2,-1)/3$ at rate $3$.
3. Fastest decrease along $(-2,-2,1)/3$ at rate $-3$.

## Quick practice with full steps

**P1.** $f=x^2y$ at $(1,2)$ towards the point $(4,6)$.

1. Direction $(3,4)$, unit $(0.6,0.8)$.
2. $\nabla f=(2xy,x^2)=(4,1)$.
3. $D=2.4+0.8=3.2$.

**P2.** $\phi=x^2+y^2+z^2$ at $(1,1,1)$ along $(1,-1,0)$.

1. $\nabla\phi=(2,2,2)$.
2. The dot product with $(1,-1,0)/\sqrt2$ is $0$.
3. The direction is tangent to the sphere.

**P3.** Greatest rate of increase of $\phi=xy^2z^3$ at $(1,1,1)$.

1. $\nabla\phi=(y^2z^3,\,2xyz^3,\,3xy^2z^2)=(1,2,3)$.
2. Greatest rate $\sqrt{14}$, along $(1,2,3)$.

**P4.** In which directions is the derivative of $f=x^2+y^2$ at $(1,0)$ equal to $1$?

1. $\nabla f=(2,0)$, so $2\cos\theta=1$.
2. $\theta=\pm60^\circ$.

## A longer exam question

The temperature is $T=\dfrac{100}{x^2+y^2+z^2}$. At $(3,0,4)$, find the rate of change towards the origin and the direction of fastest cooling.

1. $\nabla T=-\dfrac{200}{r^4}(x,y,z)$.
2. $r=5$, so $\nabla T=-\dfrac{200}{625}(3,0,4)=-0.32\,(3,0,4)$.
3. Unit vector towards the origin: $-(0.6,0,0.8)$.
4. $D=0.32\,(3\times0.6+4\times0.8)=0.32\times5=1.6$ per unit length: it warms.
5. Fastest cooling is along $-\nabla T$, that is outward along $(0.6,0,0.8)$, at rate $1.6$.

## Exam notes

**Memorise**

- $D_{\mathbf u}\phi=\nabla\phi\cdot\hat{\mathbf u}$, maximum $\vert\nabla\phi\vert$.

**Likely questions**

1. **In which direction does $\phi$ decrease fastest?** $-\nabla\phi$.
2. **What is the derivative along a tangent to a level surface?** Zero.
3. **Derivative of $\phi=x^2+y^2$ at $(3,4)$ along $\mathbf i$.** $6$.
