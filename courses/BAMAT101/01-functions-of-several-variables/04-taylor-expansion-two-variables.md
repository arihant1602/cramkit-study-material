---
title: "Taylor Expansion for Two Variables"
summary: "Taylor and Maclaurin series in two variables, linear, quadratic and cubic approximations, with worked expansions."
---

# Taylor Expansion for Two Variables

## 1. The idea

Replace a complicated $f(x,y)$ near $(a,b)$ by a **polynomial** that has the same value and the same derivatives there.

## 2. The formula

Let $h=x-a$, $k=y-b$. All derivatives are evaluated at $(a,b)$:

$$f(x,y)=f+\left(hf_x+kf_y\right)+\frac{1}{2!}\left(h^2f_{xx}+2hkf_{xy}+k^2f_{yy}\right)+\frac{1}{3!}\left(h^3f_{xxx}+3h^2kf_{xxy}+3hk^2f_{xyy}+k^3f_{yyy}\right)+R$$

- The $n$th order group is $\dfrac{1}{n!}\left(h\partial_x+k\partial_y\right)^nf$, with binomial coefficients.
- $(a,b)=(0,0)$ gives the **Maclaurin** series.

**Derivation:** put $g(t)=f(a+th,\,b+tk)$. By the chain rule $g'(t)=(h\partial_x+k\partial_y)f$, and repeating gives the $n$th derivative. The one variable Taylor series $g(1)=g(0)+g'(0)+g''(0)/2!+g'''(0)/3!+R$ is the formula above.

| Name | Keep terms up to |
| :--- | :--- |
| Linear (tangent plane) | order 1 |
| Quadratic | order 2 |
| Cubic | order 3 |

## 3. Method

1. Compute all partial derivatives up to the required order.
2. Evaluate each at $(a,b)$.
3. Substitute, keeping $(x-a)$ and $(y-b)$ unexpanded.

## 4. Worked examples

### Example 1 (easy): a polynomial

Expand $f=x^2+3y^2-9x-9y+26$ about $(2,2)$.

1. $f(2,2)=4+12-18-18+26=6$.
2. $f_x=2x-9=-5$, $f_y=6y-9=3$.
3. $f_{xx}=2$, $f_{xy}=0$, $f_{yy}=6$. Higher derivatives are zero.
4. Result, exact:
$$f=6-5(x-2)+3(y-2)+(x-2)^2+3(y-2)^2$$

### Example 2: Maclaurin approximations

Find quadratic and cubic approximations of $f=xe^y$ at the origin.

| Derivative | $f$ | $f_x$ | $f_y$ | $f_{xx}$ | $f_{xy}$ | $f_{yy}$ | $f_{xxx}$ | $f_{xxy}$ | $f_{xyy}$ | $f_{yyy}$ |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Value at $(0,0)$ | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

1. Quadratic: $x+\dfrac{1}{2}(2xy)=x+xy$.
2. Cubic: add $\dfrac16(3xy^2)$, giving $x+xy+\dfrac{xy^2}{2}$.

### Example 3: product of series

Expand $f=e^x\ln(1+y)$ about $(0,0)$ to third order.

1. $e^x=1+x+\dfrac{x^2}{2}+\cdots$ and $\ln(1+y)=y-\dfrac{y^2}{2}+\dfrac{y^3}{3}-\cdots$
2. Multiply and keep total degree at most 3:
$$f\approx y+xy-\frac{y^2}{2}+\frac{x^2y}{2}-\frac{xy^2}{2}+\frac{y^3}{3}$$

Multiplying known one variable series is often faster than differentiating.

### Example 4: expansion about (1,1)

Expand $f=xy^2+y\cos(x-y)$ about $(1,1)$ to second order.

1. $f(1,1)=1+1=2$.
2. $f_x=y^2-y\sin(x-y)=1$.
3. $f_y=2xy+\cos(x-y)+y\sin(x-y)=3$.
4. $f_{xx}=-y\cos(x-y)=-1$.
5. $f_{xy}=2y-\sin(x-y)+y\cos(x-y)=3$.
6. $f_{yy}=2x+2\sin(x-y)-y\cos(x-y)=1$.
7. With $h=x-1$, $k=y-1$:
$$f\approx 2+h+3k+\frac12\left(-h^2+6hk+k^2\right)$$

### Example 5 (exam level): all three approximations

For $f=\sqrt{20-x^2-7y^2}$ at $(2,1)$.

1. $f(2,1)=\sqrt{9}=3$.
2. $f_x=-x/f$, $f_y=-7y/f$. So $f_x=-\tfrac23$, $f_y=-\tfrac73$.
3. $f_{xx}=-\dfrac{20-7y^2}{f^3}=-\dfrac{13}{27}$, $f_{xy}=-\dfrac{7xy}{f^3}=-\dfrac{14}{27}$, $f_{yy}=-\dfrac{7(20-x^2)}{f^3}=-\dfrac{112}{27}$.
4. Third derivatives at $(2,1)$: $f_{xxx}=-\dfrac{26}{81}$, $f_{xxy}=-\dfrac{49}{81}$, $f_{xyy}=-\dfrac{140}{81}$, $f_{yyy}=-\dfrac{784}{81}$.
5. With $h=x-2$, $k=y-1$:

$$L=3-\frac23h-\frac73k$$

$$Q=L-\frac{13}{54}h^2-\frac{14}{27}hk-\frac{56}{27}k^2$$

$$C=Q-\frac{13}{243}h^3-\frac{49}{162}h^2k-\frac{70}{81}hk^2-\frac{392}{243}k^3$$

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y
taylor(x*exp(y), [x y], [0 0], 'Order', 4)   % terms up to degree 3
```

## 6. Common mistakes

- Forgetting the factor **2** on $hk\,f_{xy}$, or the **3** on the cubic mixed terms.
- Writing $x$ instead of $(x-a)$ when $(a,b)\ne(0,0)$.
- Evaluating derivatives at $(x,y)$ and not at $(a,b)$.
- Multiplying out the brackets. It wastes time and causes errors.

## The remainder and how good the estimate is

After the order $n$ terms, the error is the order $n+1$ group evaluated at some point $(a+\theta h,\,b+\theta k)$ with $0<\theta<1$:

$$R_n=\frac{1}{(n+1)!}\left(h\,\partial_x+k\,\partial_y\right)^{n+1}f(a+\theta h,\,b+\theta k)$$

- If every derivative of order $n+1$ is at most $M$ in size near $(a,b)$, then $\vert R_n\vert\le\dfrac{M}{(n+1)!}\left(\vert h\vert+\vert k\vert\right)^{n+1}$.
- Halving $h$ and $k$ divides the error of a quadratic approximation by about 8.

## More worked problems

### Example 6: use an expansion to estimate

Expand $f=\tan^{-1}(y/x)$ about $(1,1)$ to second order and estimate $f(1.1,0.9)$.

1. $f=\pi/4$ at $(1,1)$.
2. $f_x=\dfrac{-y}{x^2+y^2}=-\tfrac12$, $f_y=\dfrac{x}{x^2+y^2}=\tfrac12$.
3. $f_{xx}=\dfrac{2xy}{(x^2+y^2)^2}=\tfrac12$, $f_{yy}=-\tfrac12$, $f_{xy}=\dfrac{y^2-x^2}{(x^2+y^2)^2}=0$.
4. $f\approx\dfrac\pi4-\dfrac{h}{2}+\dfrac{k}{2}+\dfrac{h^2-k^2}{4}$.
5. With $h=0.1$, $k=-0.1$: $f\approx\dfrac\pi4-0.1=0.68540$. The true value is $0.68573$.

### Example 7: a power function

Expand $x^y$ about $(1,1)$ up to third order and estimate $(1.1)^{1.02}$.

1. Write $x^y=e^{y\ln x}$ with $x=1+h$, $y=1+k$.
2. $y\ln x=(1+k)\left(h-\dfrac{h^2}{2}+\dfrac{h^3}{3}\right)$.
3. Exponentiate and keep total degree at most 3:
$$x^y\approx1+h+hk+\frac{h^2k}{2}$$
4. At $h=0.1$, $k=0.02$: $1+0.1+0.002+0.0001=1.1021$. The true value is $1.10210$.

### Example 8: trigonometric product

Expand $\sin x\sin y$ about the origin to third order.

1. $\sin x=x-\dfrac{x^3}{6}$ and $\sin y=y-\dfrac{y^3}{6}$.
2. The product starts $xy$. The next terms $x^3y$ and $xy^3$ have degree 4.
3. So the third order approximation is just $xy$: the cubic terms are all zero.

## Practice set with full solutions

**P1.** Quadratic approximation of $e^{x}\cos y$ at the origin.

1. $e^x=1+x+\tfrac{x^2}{2}$ and $\cos y=1-\tfrac{y^2}{2}$.
2. Product to degree 2: $1+x+\dfrac{x^2-y^2}{2}$.

**P2.** Linear approximation of $\sqrt{x^2+y^2}$ at $(3,4)$.

1. $f=5$, $f_x=0.6$, $f_y=0.8$.
2. $L=5+0.6(x-3)+0.8(y-4)$.

**P3.** Cubic terms of $\ln(1+x+y)$ at the origin.

1. $\ln(1+s)=s-\tfrac{s^2}{2}+\tfrac{s^3}{3}$ with $s=x+y$.
2. Cubic group: $\dfrac{(x+y)^3}{3}$.

**P4.** Expand $x^2y$ about $(1,2)$ completely.

1. Put $x=1+h$, $y=2+k$.
2. $(1+2h+h^2)(2+k)=2+4h+k+2h^2+2hk+h^2k$.
3. The series is finite, so this is exact.

## Understanding the ideas

**What each order tells you.**

- Order 0: the height of the surface.
- Order 1: its slope, giving the tangent plane.
- Order 2: how it bends. This decides between a bowl, a dome and a saddle, and is the source of the second derivative test.

**The expansion is unique.** However you obtain a polynomial that matches to order $n$, by differentiating or by multiplying known series, it is the same polynomial.

## A longer exam question

Expand $e^{xy}$ about $(1,1)$ to second order.

1. $f(1,1)=e$.
2. $f_x=ye^{xy}=e$ and $f_y=xe^{xy}=e$.
3. $f_{xx}=y^2e^{xy}=e$ and $f_{yy}=x^2e^{xy}=e$.
4. $f_{xy}=(1+xy)e^{xy}=2e$.
5. With $h=x-1$, $k=y-1$:
$$e^{xy}\approx e\left[1+h+k+\frac{h^2+4hk+k^2}{2}\right]$$
6. Check by another route: $xy=1+h+k+hk$, and $e\cdot e^{h+k+hk}$ to second order gives $e\left[1+h+k+hk+\tfrac12(h+k)^2\right]$, the same.

## Exam notes

**Memorise**

- The formula to third order with coefficients $1,2,1$ and $1,3,3,1$.
- Series for $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$.

**Likely questions**

1. **Linear approximation of $e^{x}\cos y$ at the origin.** $1+x$.
2. **Quadratic approximation of $\sin x\sin y$ at the origin.** $xy$.
3. **What is the linear approximation geometrically?** The tangent plane.
