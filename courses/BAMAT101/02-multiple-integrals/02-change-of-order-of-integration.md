---
title: "Change of Order of Integration"
summary: "Re-describing the region with the other strip direction to make an iterated integral solvable."
---

# Change of Order of Integration

## 1. Why

Some integrals cannot be done in the given order, for example $\int e^{y^2}dy$, $\int\dfrac{\sin x}{x}dx$ or $\int\dfrac{e^{-y}}{y}dy$. The region stays the same, so we may integrate in the other order.

## 2. Steps

1. Read the limits and write the region as inequalities.
2. **Sketch** it. Mark corners.
3. Draw a strip in the other direction.
4. Write new inner limits from the strip and new constant outer limits.
5. Split the region if the entry or exit curve changes.

| Given | Region | Changed |
| :--- | :--- | :--- |
| $\int_0^1\int_x^1 dy\,dx$ | $0\le x\le y\le1$ | $\int_0^1\int_0^y dx\,dy$ |
| $\int_0^a\int_0^{x} dy\,dx$ | $0\le y\le x\le a$ | $\int_0^a\int_y^a dx\,dy$ |

## 3. Worked examples

### Example 1 (easy)

$I=\displaystyle\int_0^1\int_x^1e^{y^2}dy\,dx$

1. Region: $0\le x\le 1$, $x\le y\le1$.
2. Horizontal strip: $0\le x\le y$, $0\le y\le1$.
3. $I=\displaystyle\int_0^1\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\frac{e-1}{2}$.

### Example 2: a cube root limit

$I=\displaystyle\int_0^8\int_{\sqrt[3]y}^{2}\sqrt{x^4+1}\,dx\,dy$

1. Region: $\sqrt[3]y\le x\le2$, so $0\le y\le x^3$ with $0\le x\le2$.
2. $I=\displaystyle\int_0^2x^3\sqrt{x^4+1}\,dx$.
3. Put $t=x^4+1$, $dt=4x^3dx$: $I=\dfrac14\displaystyle\int_1^{17}\sqrt t\,dt$.
4. $I=\dfrac{17\sqrt{17}-1}{6}$.

### Example 3: the region splits

$I=\displaystyle\int_0^1\int_0^{y+4}\frac{2y+1}{x+1}\,dx\,dy$

1. Region: $0\le y\le1$, $0\le x\le y+4$. It is a trapezium with corners $(0,0),(4,0),(5,1),(0,1)$.
2. Vertical strips: for $0\le x\le4$, $0\le y\le1$. For $4\le x\le5$, $x-4\le y\le1$.
3. First piece: $\displaystyle\int_0^4\frac{2}{x+1}dx=2\ln5$, since $\int_0^1(2y+1)\,dy=2$.
4. Second piece: $\displaystyle\int_{x-4}^1(2y+1)\,dy=2-(x-4)^2-(x-4)=-x^2+7x-10$.
5. Divide by $x+1$: $\dfrac{-x^2+7x-10}{x+1}=-x+8-\dfrac{18}{x+1}$.
6. Integrate 4 to 5: $-\dfrac92+8-18\ln\dfrac65=\dfrac72-18\ln6+18\ln5$.
7. Total: $I=\dfrac72+20\ln5-18\ln6\approx3.4371$.

### Example 4: curved and straight boundary

$I=\displaystyle\int_0^1\int_x^{\sqrt{2-x^2}}\frac{x}{\sqrt{x^2+y^2}}\,dy\,dx$

1. Region: above $y=x$, below the circle $x^2+y^2=2$.
2. Horizontal strips: for $0\le y\le1$, $0\le x\le y$. For $1\le y\le\sqrt2$, $0\le x\le\sqrt{2-y^2}$.
3. Inner antiderivative in $x$ is $\sqrt{x^2+y^2}$.
4. Piece 1: $\displaystyle\int_0^1(\sqrt2-1)\,y\,dy=\frac{\sqrt2-1}{2}$.
5. Piece 2: $\displaystyle\int_1^{\sqrt2}(\sqrt2-y)\,dy=\frac{(\sqrt2-1)^2}{2}=\frac{3-2\sqrt2}{2}$.
6. $I=\dfrac{2-\sqrt2}{2}=1-\dfrac{\sqrt2}{2}$.

### Example 5 (exam level): infinite region

$I=\displaystyle\int_0^\infty\int_0^xxe^{-x^2/y}\,dy\,dx$

1. Region: $0\le y\le x<\infty$. Changed: $y$ from 0 to $\infty$, $x$ from $y$ to $\infty$.
2. $\displaystyle\int_y^\infty xe^{-x^2/y}dx=\left[-\frac y2e^{-x^2/y}\right]_y^\infty=\frac y2e^{-y}$.
3. $I=\dfrac12\displaystyle\int_0^\infty ye^{-y}dy=\dfrac12$.

### Example 6: two pieces become one

$I=\displaystyle\int_0^1\int_0^y\frac xy\,dx\,dy+\int_1^2\int_0^{2-y}\frac xy\,dx\,dy$

1. Both pieces together: the triangle with corners $(0,0),(1,1),(0,2)$, that is $x\le y\le2-x$, $0\le x\le1$.
2. $I=\displaystyle\int_0^1x\ln\frac{2-x}{x}\,dx$.
3. By parts, $\int_0^1x\ln(2-x)\,dx=2\ln2-\dfrac54$ and $\int_0^1x\ln x\,dx=-\dfrac14$.
4. $I=2\ln2-1$.

## 4. Check numerically

```python
from scipy.integrate import dblquad
import numpy as np

v = dblquad(lambda x, y: (2*y + 1)/(x + 1), 0, 1, 0, lambda y: y + 4)[0]
print(round(v, 6), round(3.5 + 20*np.log(5) - 18*np.log(6), 6))
```

```text
3.437088 3.437088
```

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command)
syms x y
I = int(int(exp(y^2), x, 0, y), y, 0, 1)   % reversed order: exp(1)/2 - 1/2
```

## 6. Common mistakes

- Swapping the limits without sketching: $\int_0^1\int_0^x$ does **not** become $\int_0^x\int_0^1$.
- Missing the split into two regions.
- Using the wrong root: on $x^2+y^2=2$ with $x\ge0$, take $x=+\sqrt{2-y^2}$.
- Changing the integrand. Only the limits change.

## Reading limits correctly

In $\displaystyle\int_c^d\int_{h_1(y)}^{h_2(y)}f\,dx\,dy$ the inner limits are the curves $x=h_1(y)$ (left edge) and $x=h_2(y)$ (right edge). The outer limits are horizontal lines $y=c$ and $y=d$.

To invert a boundary:

| Boundary | Solve for the other variable |
| :--- | :--- |
| $y=x^2$, $x\ge0$ | $x=\sqrt y$ |
| $y=2x+1$ | $x=(y-1)/2$ |
| $x^2+y^2=a^2$, upper | $y=\sqrt{a^2-x^2}$ |
| $y=e^x$ | $x=\ln y$ |

## More worked problems

### Example 7: a cube in the denominator

$I=\displaystyle\int_0^4\int_{\sqrt x}^2\frac{dy\,dx}{1+y^3}$

1. Region: $\sqrt x\le y\le2$, that is $0\le x\le y^2$ with $0\le y\le2$.
2. $I=\displaystyle\int_0^2\frac{y^2}{1+y^3}dy=\frac13\ln(1+y^3)\Big|_0^2=\frac{\ln9}{3}$.

### Example 8: exponential of a product

$I=\displaystyle\int_0^1\int_y^1x^2e^{xy}\,dx\,dy$

1. Region: $0\le y\le x\le1$.
2. $I=\displaystyle\int_0^1\int_0^xx^2e^{xy}dy\,dx=\int_0^1x\left(e^{x^2}-1\right)dx$.
3. $I=\dfrac{e-1}{2}-\dfrac12=\dfrac{e-2}{2}$.

### Example 9: sine over its argument

$\displaystyle\int_0^\pi\int_x^\pi\frac{\sin y}{y}dy\,dx=\int_0^\pi\int_0^y\frac{\sin y}{y}dx\,dy=\int_0^\pi\sin y\,dy=2$

## Practice set with full solutions

**P1.** $\displaystyle\int_0^2\int_{y/2}^1e^{x^2}dx\,dy$

1. Region: $0\le y\le2x$, $0\le x\le1$.
2. $\displaystyle\int_0^12x\,e^{x^2}dx=e-1$.

**P2.** $\displaystyle\int_0^1\int_{\sqrt y}^1\sqrt{1+x^3}\,dx\,dy$

1. Region: $0\le y\le x^2$, $0\le x\le1$.
2. $\displaystyle\int_0^1x^2\sqrt{1+x^3}\,dx=\left[\tfrac29(1+x^3)^{3/2}\right]_0^1=\tfrac29(2\sqrt2-1)$.

**P3.** $\displaystyle\int_0^1\int_x^1\sin(y^2)\,dy\,dx$

1. Region: $0\le x\le y\le1$.
2. $\displaystyle\int_0^1y\sin(y^2)\,dy=\frac{1-\cos1}{2}$.

**P4.** Change the order of $\displaystyle\int_0^1\int_{y}^{2-y}f\,dx\,dy$.

1. The region is the triangle $(0,0),(2,0),(1,1)$.
2. $\displaystyle\int_0^1\int_0^xf\,dy\,dx+\int_1^2\int_0^{2-x}f\,dy\,dx$.

## Understanding the ideas

**Why the value does not change.** Both orders add the same volume, one by slicing it parallel to the $y$ axis and the other parallel to the $x$ axis. Fubini's theorem guarantees equality for continuous integrands on bounded regions.

## A longer exam question

Evaluate $\displaystyle\int_0^a\int_{x^2/a}^{2a-x}xy\,dy\,dx$ by changing the order.

1. The region lies above $y=x^2/a$ and below $y=2a-x$, for $0\le x\le a$. The curves meet at $(a,a)$.
2. Horizontal strips: for $0\le y\le a$, $0\le x\le\sqrt{ay}$. For $a\le y\le2a$, $0\le x\le2a-y$.
3. Piece 1: $\displaystyle\int_0^a y\,\frac{ay}{2}\,dy=\frac{a^4}{6}$.
4. Piece 2: $\displaystyle\int_a^{2a}y\,\frac{(2a-y)^2}{2}dy$.
5. Put $s=2a-y$: $\dfrac12\displaystyle\int_0^a(2a-s)s^2ds=\frac12\left(\frac{2a^4}{3}-\frac{a^4}{4}\right)=\frac{5a^4}{24}$.
6. Total $\dfrac{3a^4}{8}$.

## Exam notes

**Memorise**

- Sketch, strip, split.
- Integrals that force a change of order: $e^{x^2}$, $\sin y/y$, $e^{-y}/y$.

**Likely questions**

1. **Change the order of $\int_0^\infty\int_x^\infty\dfrac{e^{-y}}{y}dy\,dx$ and evaluate.** $\int_0^\infty\int_0^y\dfrac{e^{-y}}y dx\,dy=\int_0^\infty e^{-y}dy=1$.
2. **Change the order of $\int_0^1\int_{x^2}^x f\,dy\,dx$.** $\int_0^1\int_y^{\sqrt y}f\,dx\,dy$.
3. **Does the value change?** No, for a continuous (or non-negative) integrand.
