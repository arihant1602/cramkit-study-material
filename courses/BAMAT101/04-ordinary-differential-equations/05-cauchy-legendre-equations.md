---
title: "Cauchy-Legendre Linear Equations"
summary: "Equations with powers of a linear factor ax plus b, reduced to constant coefficients by a logarithmic substitution."
---

# Cauchy-Legendre Linear Equations

## 1. The form

$$k_0(ax+b)^2y''+k_1(ax+b)\,y'+k_2\,y=f(x),\qquad ax+b>0$$

It is a shifted and scaled Cauchy-Euler equation. Putting $a=1,b=0$ gives Cauchy-Euler.

## 2. Substitution

Let $ax+b=e^t$, $t=\ln(ax+b)$, $\theta=d/dt$.

1. $\dfrac{dt}{dx}=\dfrac{a}{ax+b}$.
2. $y'=\dfrac{a}{ax+b}\,\theta y$, so $(ax+b)\,y'=a\,\theta y$.
3. $y''=\dfrac{a^2}{(ax+b)^2}(\theta^2-\theta)y$, so $(ax+b)^2y''=a^2\,\theta(\theta-1)\,y$.

$$\big[k_0a^2\theta(\theta-1)+k_1a\,\theta+k_2\big]\,y=f\!\left(\frac{e^t-b}{a}\right)$$

> [!IMPORTANT]
> Note $a^2$ with the second derivative and $a$ with the first. Rewrite the right side in $t$ using $x=(e^t-b)/a$.

## 3. Steps

1. Identify $a,b$. Check that every derivative carries the same factor $(ax+b)$.
2. Substitute to get a constant coefficient equation.
3. Convert the right side.
4. Solve: $y_c+y_p$.
5. Return to $x$ with $e^t=ax+b$ and $t=\ln(ax+b)$.

## 4. Worked examples

### Example 1 (easy): homogeneous

Solve $(x+2)^2y''-(x+2)\,y'-3y=0$.

1. $a=1$: $\theta(\theta-1)-\theta-3=\theta^2-2\theta-3$.
2. Roots $3,-1$.
3. $y=C_1(x+2)^3+\dfrac{C_2}{x+2}$.

### Example 2: polynomial forcing

Solve $(2x+1)^2y''-2(2x+1)\,y'-12y=6x$.

1. $a=2$: $4\theta(\theta-1)-4\theta-12=4(\theta^2-2\theta-3)$.
2. $x=(e^t-1)/2$, so $6x=3e^t-3$.
3. $4(\theta-3)(\theta+1)\,y=3e^t-3$.
4. For $3e^t$: $\dfrac{3e^t}{4(-2)(2)}=-\dfrac{3}{16}e^t$.
5. For $-3$: $\dfrac{-3}{4(-3)(1)}=\dfrac14$.
6. $y=C_1(2x+1)^3+\dfrac{C_2}{2x+1}-\dfrac{3}{16}(2x+1)+\dfrac14$.

### Example 3: cosine of log

Solve $(x+1)^2y''+(x+1)\,y'+y=4\cos\ln(x+1)$.

1. $(\theta^2+1)\,y=4\cos t$.
2. $y_c=C_1\cos t+C_2\sin t$.
3. Resonance: trial $t(A\cos t+B\sin t)$, giving $(\theta^2+1)y_p=2B\cos t-2A\sin t$.
4. $B=2$, $A=0$.
5. $y=C_1\cos\ln(x+1)+C_2\sin\ln(x+1)+2\ln(x+1)\sin\ln(x+1)$.

### Example 4: sine of double log

Solve $(1+x)^2y''+(1+x)\,y'+y=\sin\left(2\ln(1+x)\right)$.

1. $(\theta^2+1)\,y=\sin2t$.
2. $y_p=\dfrac{\sin2t}{-4+1}=-\dfrac13\sin2t$.
3. $y=C_1\cos\ln(1+x)+C_2\sin\ln(1+x)-\dfrac13\sin\left(2\ln(1+x)\right)$.

### Example 5 (exam level): quadratic right side

Solve $(3x+2)^2y''+3(3x+2)\,y'-36y=3x^2+4x+1$.

1. $a=3$: $9\theta(\theta-1)+9\theta-36=9(\theta^2-4)$.
2. $x=(e^t-2)/3$. Then $3x^2=\dfrac{(e^t-2)^2}{3}$ and $4x=\dfrac{4e^t-8}{3}$.
3. Right side $=\dfrac{e^{2t}-4e^t+4+4e^t-8+3}{3}=\dfrac{e^{2t}-1}{3}$.
4. $(\theta^2-4)\,y=\dfrac{e^{2t}-1}{27}$.
5. $e^{2t}$ is resonant: $y_{p1}=\dfrac{t\,e^{2t}}{27\cdot4}$.
6. Constant: $y_{p2}=\dfrac{-1/27}{-4}=\dfrac{1}{108}$.
7. $y=C_1(3x+2)^2+\dfrac{C_2}{(3x+2)^2}+\dfrac{(3x+2)^2\ln(3x+2)+1}{108}$.

### Example 6: initial conditions

Solve $(x+1)^2y''-2y=0$, $y(0)=2$, $y'(0)=1$.

1. $\theta(\theta-1)-2=\theta^2-\theta-2$, roots $2,-1$.
2. $y=C_1(x+1)^2+C_2(x+1)^{-1}$.
3. $y(0)=C_1+C_2=2$.
4. $y'(0)=2C_1-C_2=1$.
5. $C_1=1$, $C_2=1$: $y=(x+1)^2+\dfrac{1}{x+1}$.

### Example 7: repeated root

Solve $(2x-1)^2y''-2(2x-1)\,y'+4y=0$, $x>\tfrac12$.

1. $4\theta(\theta-1)-4\theta+4=4(\theta^2-2\theta+1)$.
2. Double root $1$.
3. $y=(2x-1)\left[C_1+C_2\ln(2x-1)\right]$.

## 5. Cauchy-Euler and Legendre side by side

| | Cauchy-Euler | Legendre |
| :--- | :--- | :--- |
| Factor | $x$ | $ax+b$ |
| Substitution | $x=e^t$ | $ax+b=e^t$ |
| First derivative term | $\theta y$ | $a\,\theta y$ |
| Second derivative term | $\theta(\theta-1)y$ | $a^2\theta(\theta-1)y$ |

## 6. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms y(x)
ode = (2*x+1)^2*diff(y,x,2) - 2*(2*x+1)*diff(y,x) - 12*y == 6*x;
sol = dsolve(ode)
```

## 7. Common mistakes

- Forgetting $a$ and $a^2$.
- Leaving $x$ on the right side.
- Returning with $t=\ln x$ in place of $\ln(ax+b)$.
- Confusing this with **Legendre's polynomial equation** $(1-x^2)y''-2xy'+n(n+1)y=0$, which is a different equation.

## Derivation in full

1. With $t=\ln(ax+b)$, the chain rule gives $\dfrac{dy}{dx}=\dfrac{dy}{dt}\dfrac{dt}{dx}=\dfrac{a}{ax+b}\dfrac{dy}{dt}$.
2. Differentiate again. Two terms appear: one from the factor $\dfrac{a}{ax+b}$, one from $\dfrac{dy}{dt}$.
3. The first is $-\dfrac{a^2}{(ax+b)^2}\dfrac{dy}{dt}$.
4. The second is $\dfrac{a}{ax+b}\cdot\dfrac{a}{ax+b}\dfrac{d^2y}{dt^2}$.
5. Adding: $y''=\dfrac{a^2}{(ax+b)^2}\left(\dfrac{d^2y}{dt^2}-\dfrac{dy}{dt}\right)$.

**Alternative route.** Put $X=ax+b$ first. Then $y'=a\,y_X$ and $y''=a^2y_{XX}$, and the equation is an ordinary Cauchy-Euler equation in $X$. Both routes give the same answer.

## A complete exam style solution

Solve $(x+3)^2y''-4(x+3)\,y'+6y=x$, $x>-3$.

1. $a=1$: $\theta(\theta-1)-4\theta+6=\theta^2-5\theta+6=(\theta-2)(\theta-3)$.
2. $y_c=C_1(x+3)^2+C_2(x+3)^3$.
3. Right side: $x=e^t-3$.
4. For $e^t$: $\dfrac{e^t}{(1-2)(1-3)}=\dfrac{e^t}{2}$.
5. For $-3$: $\dfrac{-3}{6}=-\dfrac12$.
6. $y=C_1(x+3)^2+C_2(x+3)^3+\dfrac{x+3}{2}-\dfrac12$.
7. The particular part simplifies to $\dfrac{x+2}{2}$.
8. Check: $y_p=(x+2)/2$ gives $-4(x+3)\cdot\tfrac12+3(x+2)=x$.

## Practice set with full solutions

**P1.** $(x-1)^2y''+(x-1)y'-4y=0$, $x>1$.

1. $\theta(\theta-1)+\theta-4=\theta^2-4$.
2. $y=C_1(x-1)^2+C_2(x-1)^{-2}$.

**P2.** $(2x+3)^2y''-2(2x+3)y'-12y=0$.

1. $a=2$: $4\theta(\theta-1)-4\theta-12=4(\theta^2-2\theta-3)$.
2. Roots $3,-1$: $y=C_1(2x+3)^3+C_2(2x+3)^{-1}$.

**P3.** $(x+2)^2y''+(x+2)y'+4y=0$.

1. $\theta^2+4=0$.
2. $y=C_1\cos\left(2\ln(x+2)\right)+C_2\sin\left(2\ln(x+2)\right)$.

**P4.** $(3x+1)^2y''-3(3x+1)y'+9y=0$.

1. $a=3$: $9\theta(\theta-1)-9\theta+9=9(\theta-1)^2$.
2. $y=(3x+1)\left[C_1+C_2\ln(3x+1)\right]$.

**P5.** $(x+1)^2y''-(x+1)y'-3y=(x+1)^2$.

1. $\theta^2-2\theta-3$, right side $e^{2t}$.
2. $y_p=\dfrac{e^{2t}}{4-4-3}=-\dfrac{(x+1)^2}{3}$.
3. $y=C_1(x+1)^3+\dfrac{C_2}{x+1}-\dfrac{(x+1)^2}{3}$.

## Understanding the ideas

**What is special.** A linear equation with variable coefficients usually has no closed form solution. This one does because the coefficient of each derivative is exactly the matching power of one linear factor. If the factors differ, as in $(x+1)^2y''+(x+2)y'$, the substitution fails.

**The singular point** is $x=-b/a$, where the factor vanishes. State your solution on one side of it.

**Normalising the constant.** $(2x+1)^2$ and $4(x+\tfrac12)^2$ are the same thing, so you may also substitute $x+\tfrac12=e^t$. The constants $C_1,C_2$ absorb the difference.

## Exam notes

**Memorise**

- $(ax+b)y'=a\theta y$ and $(ax+b)^2y''=a^2\theta(\theta-1)y$.

**Likely questions**

1. **Reduce $(5x+2)^2y''+y=0$.** $(25\theta^2-25\theta+1)y=0$.
2. **Which substitution for $(x-1)^2y''$ terms?** $x-1=e^t$.
3. **Where is the solution valid?** On the side where $ax+b>0$; use $\vert ax+b\vert$ otherwise.
