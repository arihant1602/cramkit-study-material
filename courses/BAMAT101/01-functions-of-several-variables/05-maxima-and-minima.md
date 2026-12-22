---
title: "Maxima and Minima of Functions of Two Variables"
summary: "Critical points, the second derivative test, saddle points and worked unconstrained optimisation problems."
---

# Maxima and Minima of Functions of Two Variables

## 1. Definitions

- **Local maximum** at $(a,b)$: $f(a,b)\ge f(x,y)$ for all points near $(a,b)$.
- **Local minimum:** the reverse inequality.
- **Critical (stationary) point:** $f_x=0$ and $f_y=0$, or a partial derivative does not exist.
- **Saddle point:** a critical point that is neither. $f$ goes up in some directions and down in others.

At an interior extremum of a differentiable function, $f_x=f_y=0$. The converse is false.

## 2. Second derivative test

At a critical point compute $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$ and $D=rt-s^2$.

| Condition | Conclusion |
| :--- | :--- |
| $D>0$, $r<0$ | local maximum |
| $D>0$, $r>0$ | local minimum |
| $D<0$ | saddle point |
| $D=0$ | test fails, examine $f$ directly |

**Why:** by Taylor, near a critical point $\Delta f\approx\tfrac12(rh^2+2shk+tk^2)$. Completing the square gives $\dfrac{1}{2r}\left[(rh+sk)^2+(rt-s^2)k^2\right]$. If $D>0$ the bracket is positive, so the sign of $\Delta f$ is the sign of $r$. If $D<0$ the sign changes with direction.

## 3. Steps

1. Solve $f_x=0$, $f_y=0$ together. List **every** solution.
2. Find $r,s,t$.
3. Evaluate $D$ at each point and classify.
4. State the extreme **values**, not only the points.

## 4. Worked examples

### Example 1 (easy)

$f=x^2+y^2-4x-6y+13$.

1. $f_x=2x-4=0$, $f_y=2y-6=0$, so $(2,3)$.
2. $r=2$, $s=0$, $t=2$, $D=4>0$, $r>0$.
3. Local (and global) minimum $f=0$.

### Example 2: the classic cubic

$f=x^3+y^3-3axy$, $a>0$.

1. $f_x=3x^2-3ay=0$, so $y=x^2/a$. $f_y=3y^2-3ax=0$, so $y^2=ax$.
2. Substituting: $x^4=a^3x$, so $x=0$ or $x=a$. Points $(0,0)$ and $(a,a)$.
3. $r=6x$, $s=-3a$, $t=6y$, $D=36xy-9a^2$.
4. At $(0,0)$: $D=-9a^2<0$, saddle.
5. At $(a,a)$: $D=27a^2>0$, $r=6a>0$, local minimum $-a^3$.

### Example 3: factored function

$f=(3x+4x^3)(y^2+2y)$.

1. $f_x=(3+12x^2)\,y(y+2)=0$ gives $y=0$ or $y=-2$.
2. $f_y=x(3+4x^2)(2y+2)=0$. With $y=0$ or $-2$ the factor $2y+2\ne0$, so $x=0$.
3. Points $(0,0)$ and $(0,-2)$.
4. $r=24x(y^2+2y)$, $s=(3+12x^2)(2y+2)$, $t=2x(3+4x^2)$.
5. At both points $r=t=0$ and $s=\pm6$, so $D=-36<0$. Both are saddle points.

### Example 4 (exam level): nine critical points

$f=2(x^2-y^2)-x^4+y^4$.

1. $f_x=4x(1-x^2)=0$ gives $x\in\{0,\pm1\}$. $f_y=4y(y^2-1)=0$ gives $y\in\{0,\pm1\}$.
2. $r=4-12x^2$, $s=0$, $t=12y^2-4$.

| Points | $r$ | $t$ | $D$ | Type | Value |
| :--- | :-: | :-: | :-: | :--- | :-: |
| $(0,0)$ | $4$ | $-4$ | $-16$ | saddle | $0$ |
| $(\pm1,0)$ | $-8$ | $-4$ | $32$ | maximum | $1$ |
| $(0,\pm1)$ | $4$ | $8$ | $32$ | minimum | $-1$ |
| $(\pm1,\pm1)$ | $-8$ | $8$ | $-64$ | saddle | $0$ |

### Example 5: a design problem

An open box must hold $32$ units of volume. Minimise the material.

1. Sides $x,y$ and height $z=32/(xy)$.
2. $S=xy+2xz+2yz=xy+\dfrac{64}{y}+\dfrac{64}{x}$.
3. $S_x=y-\dfrac{64}{x^2}=0$, $S_y=x-\dfrac{64}{y^2}=0$. Hence $x=y=4$.
4. $r=\dfrac{128}{x^3}=2$, $s=1$, $t=2$, $D=3>0$, $r>0$: minimum.
5. Dimensions $4\times4\times2$, area $S=48$.

### Example 6: when the test fails

- $f=x^4+y^4$ and $g=x^3+y^3$ both have $D=0$ at the origin.
- $f>0$ away from the origin, so it is a minimum.
- $g$ is positive for $x>0$ and negative for $x<0$ on $y=0$, so it is not an extremum.

```plot
y = x^4
y = x^3
x: -1.5, 1.5
y: -1.5, 1.5
```

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y real
f = x^3 + y^3 - 3*x*y;
S = solve([diff(f,x)==0, diff(f,y)==0], [x y]);
H = hessian(f, [x y]);      % [r s; s t]
```

## 6. Common mistakes

- Losing roots by dividing through by $x$ or $y$. Factorise instead.
- Reading $r>0$ as a maximum. Positive $r$ means the surface curves up: **minimum**.
- Using the sign of $r$ when $D<0$. It is a saddle regardless.
- Reporting a local extremum as the global one without checking. $x^3+y^3-3axy$ is unbounded.

## More worked problems

### Example 7: trigonometric function

$f=\sin x\sin y\sin(x+y)$ on $0<x,y<\pi$.

1. $f_x=\sin y\,\sin(2x+y)=0$ and $f_y=\sin x\,\sin(x+2y)=0$.
2. $\sin x,\sin y\ne0$, so $2x+y$ and $x+2y$ are multiples of $\pi$.
3. The solutions in the open square are $(\pi/3,\pi/3)$ and $(2\pi/3,2\pi/3)$.
4. At $(\pi/3,\pi/3)$: $r=t=-\sqrt3$, $s=-\tfrac{\sqrt3}{2}$, $D=\tfrac94>0$. Maximum $\tfrac{3\sqrt3}{8}$.
5. At $(2\pi/3,2\pi/3)$: $r=t=\sqrt3$, $s=\tfrac{\sqrt3}{2}$, $D=\tfrac94>0$. Minimum $-\tfrac{3\sqrt3}{8}$.

### Example 8: best fit line

Fit $y=mx+c$ to $(1,2),(2,3),(3,5)$ by minimising $E=(m+c-2)^2+(2m+c-3)^2+(3m+c-5)^2$.

1. $E_m=0$ gives $14m+6c=23$.
2. $E_c=0$ gives $6m+3c=10$.
3. Solve: $m=\tfrac32$, $c=\tfrac13$.
4. $r=28$, $s=12$, $t=6$, $D=24>0$: minimum, with $E=\tfrac16$.

## Practice set with full solutions

**P1.** $f=x^2-y^2$.

1. Only critical point $(0,0)$. $r=2$, $t=-2$, $D=-4$: saddle.

**P2.** $f=4x+2y-x^2-y^2$.

1. $4-2x=0$ and $2-2y=0$ give $(2,1)$.
2. $r=-2$, $D=4$: maximum, value $5$.

**P3.** $f=x^3+y^3-3x-12y+20$.

1. $x=\pm1$, $y=\pm2$: four points.
2. $r=6x$, $t=6y$, $D=36xy$.
3. $(1,2)$: minimum $f=2$. $(-1,-2)$: maximum $f=38$.
4. $(1,-2)$ and $(-1,2)$: $D<0$, saddles.

**P4.** $f=xy(a-x-y)$, $a>0$.

1. $f_x=y(a-2x-y)=0$, $f_y=x(a-x-2y)=0$.
2. The interior point is $x=y=a/3$.
3. $r=-2a/3$, $s=-a/3$, $t=-2a/3$, $D=a^2/3>0$: maximum $a^3/27$.
4. The points $(0,0)$, $(a,0)$, $(0,a)$ are saddles.

## Understanding the ideas

**Why first derivatives must vanish.** At a smooth peak the tangent plane is horizontal. If some slope were non-zero you could walk uphill and get higher.

**Why one second derivative is not enough.** A surface can curve upwards along both axes and still go down along a diagonal. In $f=x^2+4xy+y^2$, both $f_{xx}$ and $f_{yy}$ are positive, but $D=4-16<0$: it is a saddle. On $y=-x$, $f=-2x^2$.

## A longer exam question

A rectangular box without a lid is made from $108$ square units of material. Find the greatest volume.

1. $xy+2xz+2yz=108$, so $z=\dfrac{108-xy}{2(x+y)}$.
2. $V=xyz=\dfrac{xy(108-xy)}{2(x+y)}$.
3. By the symmetry of $x$ and $y$, $V_x=V_y=0$ gives $x=y$ for the positive solution.
4. With $x=y$: $V=\dfrac{x(108-x^2)}{4}$.
5. $V'=\dfrac{108-3x^2}{4}=0$ gives $x=6$.
6. $y=6$, $z=3$, $V=108$.
7. It is a maximum since $V\to0$ on the edges of the allowed region.

## Exam notes

**Memorise**

- $D=rt-s^2$ and the four cases.

**Likely questions**

1. **Classify the origin for $f=x^3-3xy^2$.** $D=0$. On $y=0$, $f=x^3$ changes sign, so it is a saddle.
2. **Classify the origin for $f=x^2+xy+y^2$.** $r=2$, $D=3$: minimum.
3. **Critical points of $3y^2-2y^3-3x^2+6xy$.** $(0,0)$ saddle, $(2,2)$ local maximum with value $8$.
