---
title: "Green Theorem in the Plane"
summary: "Statement of the theorem, orientation, verification on standard regions and area by line integrals."
---

# Green Theorem in the Plane

## 1. Statement

Let $C$ be a simple closed, piecewise smooth curve **anticlockwise**, bounding $R$. If $P,Q$ have continuous first partials on an open set containing $R$:

$$\oint_CP\,dx+Q\,dy=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$$

- "Anticlockwise" means the region stays on your **left**.
- Clockwise orientation gives the negative.
- For holes, the outer curve runs anticlockwise and the inner ones clockwise.

**Idea of proof (simple region):** $\displaystyle\iint P_y\,dA=\int_a^b[P(x,g_2)-P(x,g_1)]\,dx=-\oint P\,dx$. The same for $Q$.

**Area:** $A=\dfrac12\oint(x\,dy-y\,dx)$.

## 2. How to verify

1. Line side: split $C$ into pieces, parametrise each with direction, add.
2. Area side: integrate $Q_x-P_y$.
3. State that both agree.

## 3. Worked examples

### Example 1 (verify): triangle

$P=3x^2-8y^2$, $Q=4y-6xy$; triangle $(0,0),(1,0),(0,1)$.

**Line integral**

| Side | Parametrisation | Value |
| :--- | :--- | :-: |
| $C_1$: $(0,0)\to(1,0)$ | $y=0$, $\int_0^1 3x^2dx$ | $1$ |
| $C_2$: $(1,0)\to(0,1)$ | $x=1-t,\;y=t$, $0\le t\le1$ | $8/3$ |
| $C_3$: $(0,1)\to(0,0)$ | $x=0$, $\int_1^0 4y\,dy$ | $-2$ |

On $C_2$: $P=3(1-t)^2-8t^2$, $dx=-dt$, $Q=4t-6(1-t)t$, $dy=dt$, so the integrand is $-3(1-t)^2+8t^2+4t-6t+6t^2=11t^2+4t-3$, whose integral is $\tfrac83$. Total $=\dfrac53$.

**Double integral:** $Q_x-P_y=-6y+16y=10y$, and $\displaystyle\int_0^1\int_0^{1-x}10y\,dy\,dx=\frac53$. **Verified.**

### Example 2 (verify): between a line and a parabola

$P=xy+y^2$, $Q=x^2$; region between $y=x^2$ and $y=x$.

1. Anticlockwise: along $y=x^2$ from $0$ to $1$, then along $y=x$ back.
2. Parabola: $\int_0^1\left[(x^3+x^4)+x^2\cdot2x\right]dx=\int_0^1(3x^3+x^4)\,dx=\dfrac{19}{20}$.
3. Line: $\int_1^0(2x^2+x^2)\,dx=-1$.
4. Line total $-\dfrac1{20}$.
5. Area side: $Q_x-P_y=x-2y$. $\displaystyle\int_0^1\int_{x^2}^x(x-2y)\,dy\,dx=\int_0^1(x^4-x^3)\,dx=-\frac1{20}$. **Verified.**

### Example 3 (verify): unit square

$P=x^2+2xy$, $Q=y^2+x^3y$.

| Side | Value |
| :--- | :-: |
| bottom $(y=0)$: $\int_0^1x^2dx$ | $1/3$ |
| right $(x=1)$: $\int_0^1(y^2+y)\,dy$ | $5/6$ |
| top $(y=1)$: $\int_1^0(x^2+2x)\,dx$ | $-4/3$ |
| left $(x=0)$: $\int_1^0y^2\,dy$ | $-1/3$ |

Sum $=-\dfrac12$. Area side: $\iint(3x^2y-2x)\,dA=\dfrac12-1=-\dfrac12$. **Verified.**

### Example 4 (verify): circle

$\oint(-y^3\,dx+x^3\,dy)$ on $x^2+y^2=a^2$.

1. Line: $x=a\cos t$, $y=a\sin t$: integrand $a^4(\sin^4t+\cos^4t)$. $\int_0^{2\pi}=a^4\left(\dfrac{3\pi}{4}+\dfrac{3\pi}{4}\right)=\dfrac{3\pi a^4}{2}$.
2. Area: $\iint3(x^2+y^2)\,dA=3\displaystyle\int_0^{2\pi}\int_0^ar^3\,dr\,d\theta=\dfrac{3\pi a^4}{2}$. **Verified.**

### Example 5: area of an ellipse

$x=a\cos t$, $y=b\sin t$: $A=\dfrac12\displaystyle\int_0^{2\pi}ab(\cos^2t+\sin^2t)\,dt=\pi ab$.

## 4. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
syms x y
I = int(int(10*y, y, 0, 1-x), x, 0, 1)    % 5/3
```

## 5. Common mistakes

- Computing $P_y-Q_x$.
- Going clockwise.
- Using the theorem when $P,Q$ are singular inside: $\left(\dfrac{-y}{x^2+y^2},\dfrac{x}{x^2+y^2}\right)$ around the origin gives $2\pi$, not $0$.
- Missing one side of the curve.

## Two forms of Green theorem

| Form | Statement | Measures |
| :--- | :--- | :--- |
| Circulation | $\oint\mathbf F\cdot d\mathbf r=\iint(Q_x-P_y)\,dA$ | rotation |
| Flux | $\oint\mathbf F\cdot\hat{\mathbf n}\,ds=\iint(P_x+Q_y)\,dA$ | outflow |

## Another worked problem

### Example 6: work round a circle

Find the work of $\mathbf F=(x^3+y)\,\mathbf i+(2x+y^3)\,\mathbf j$ round the circle $x^2+y^2=4$, anticlockwise.

1. $P=x^3+y$, $Q=2x+y^3$, so $Q_x-P_y=2-1=1$.
2. Work $=\iint1\,dA=$ area $=4\pi$.
3. The terms $x^3$ and $y^3$ contribute nothing: each is an exact differential.

## Quick practice with full steps

**P1.** $\oint(e^x\,dx+xy\,dy)$ round the square $0\le x,y\le1$.

1. $Q_x-P_y=y-0=y$.
2. $\displaystyle\int_0^1\int_0^1y\,dy\,dx=\frac12$.

**P2.** Area inside $x=\cos^3t$, $y=\sin^3t$.

1. $x\,dy-y\,dx=3\sin^2t\cos^2t\,dt$.
2. $A=\dfrac32\displaystyle\int_0^{2\pi}\sin^2t\cos^2t\,dt=\frac32\cdot\frac\pi4=\frac{3\pi}{8}$.

## When to use it

- A closed path with several sides: the double integral is usually one step instead of three or four.
- A region that is hard to integrate over but whose boundary is easy: go the other way, as in the area formula.
- An **open** path: close it with a simple segment, apply the theorem, then subtract the segment's integral.

**P3.** $\int_C(x-y)\,dx+(x+y)\,dy$ along the upper unit semicircle from $(1,0)$ to $(-1,0)$.

1. Close with the diameter from $(-1,0)$ to $(1,0)$. The loop is anticlockwise.
2. $Q_x-P_y=1+1=2$, so the loop integral is $2\cdot\dfrac\pi2=\pi$.
3. On the diameter $y=0$: $\int_{-1}^1x\,dx=0$.
4. The integral along $C$ is $\pi$.

**P4.** $\oint(y^2\,dx+x^2\,dy)$ round the triangle $(0,0),(1,0),(1,1)$.

1. $Q_x-P_y=2x-2y$.
2. $\displaystyle\int_0^1\int_0^x(2x-2y)\,dy\,dx=\frac13$.

**P5.** $\oint(3y\,dx+5x\,dy)$ round any circle of radius $2$, anticlockwise.

1. $Q_x-P_y=2$.
2. Value $2\cdot4\pi=8\pi$.

## A longer exam question

Evaluate $\oint_C(x^2-2xy)\,dx+(x^2y+3)\,dy$ round the region bounded by $y^2=8x$ and $x=2$.

1. $Q_x-P_y=2xy+2x$.
2. Region: $-4\le y\le4$ when $0\le x\le2$, with $-\sqrt{8x}\le y\le\sqrt{8x}$.
3. The term $2xy$ is odd in $y$ and integrates to zero.
4. $\displaystyle\int_0^22x\cdot2\sqrt{8x}\,dx=8\sqrt2\int_0^2x^{3/2}dx$.
5. $=8\sqrt2\cdot\dfrac25\cdot2^{5/2}=\dfrac{128}{5}$.

## Exam notes

**Memorise**

- Statement with orientation, area formula.

**Likely questions**

1. **State Green theorem.** As in section 1.
2. **Evaluate $\oint x\,dy$ round a square of side 2.** $4$, the area.
3. **When is $\oint P\,dx+Q\,dy=0$ for all loops?** When $Q_x=P_y$ on a simply connected region.
