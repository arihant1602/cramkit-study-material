---
title: "Method of Variation of Parameters"
summary: "Derivation of the variation of parameters formula and its use for forcing terms that cannot be guessed."
---

# Method of Variation of Parameters

## 1. The idea

Take $y_c=C_1y_1+C_2y_2$ and let the constants become **functions**:

$$y_p=u_1(x)\,y_1+u_2(x)\,y_2$$

It works for **any** continuous right side, also with variable coefficients, as long as $y_1,y_2$ are known.

## 2. Derivation

Write the equation in **standard form**: $y''+p\,y'+q\,y=r(x)$.

1. Differentiate: $y_p'=u_1'y_1+u_2'y_2+u_1y_1'+u_2y_2'$.
2. We have two unknowns and one equation, so we may impose $u_1'y_1+u_2'y_2=0$.
3. Then $y_p''=u_1'y_1'+u_2'y_2'+u_1y_1''+u_2y_2''$.
4. Substitute. The terms with $u_1$ and $u_2$ vanish because $y_1,y_2$ solve the homogeneous equation.
5. What remains: $u_1'y_1'+u_2'y_2'=r$.

Solving the pair by Cramer's rule with $W=y_1y_2'-y_1'y_2$:

$$u_1'=-\frac{y_2\,r}{W},\qquad u_2'=\frac{y_1\,r}{W}$$

$$y_p=-y_1\int\frac{y_2r}{W}\,dx+y_2\int\frac{y_1r}{W}\,dx$$

> [!IMPORTANT]
> $r$ is the right side **after dividing by the coefficient of $y''$**.

## 3. Steps

1. Put the equation in standard form.
2. Find $y_1,y_2$.
3. Compute $W$.
4. Integrate $u_1'$ and $u_2'$. No constants are needed.
5. $y=y_c+u_1y_1+u_2y_2$.

| Basis | Wronskian |
| :--- | :--- |
| $\cos\beta x,\ \sin\beta x$ | $\beta$ |
| $e^{ax},\ e^{bx}$ | $(b-a)e^{(a+b)x}$ |
| $e^{mx},\ xe^{mx}$ | $e^{2mx}$ |

## 4. Worked examples

### Example 1 (easy): exponential forcing

Solve $y''+3y'+2y=2e^x$.

1. $y_1=e^{-x}$, $y_2=e^{-2x}$, $W=-e^{-3x}$.
2. $u_1'=-\dfrac{e^{-2x}\cdot2e^x}{-e^{-3x}}=2e^{2x}$, so $u_1=e^{2x}$.
3. $u_2'=\dfrac{e^{-x}\cdot2e^x}{-e^{-3x}}=-2e^{3x}$, so $u_2=-\dfrac23e^{3x}$.
4. $y_p=e^x-\dfrac23e^x=\dfrac{e^x}{3}$.
5. $y=C_1e^{-x}+C_2e^{-2x}+\dfrac{e^x}{3}$.

### Example 2: cosecant

Solve $y''+y=\operatorname{cosec}x$ on $0<x<\pi$.

1. $y_1=\cos x$, $y_2=\sin x$, $W=1$.
2. $u_1'=-\sin x\csc x=-1$, so $u_1=-x$.
3. $u_2'=\cos x\csc x=\cot x$, so $u_2=\ln\sin x$.
4. $y=C_1\cos x+C_2\sin x-x\cos x+\sin x\ln(\sin x)$.

### Example 3: secant

Solve $y''+y=\sec x$ on $-\pi/2<x<\pi/2$.

1. $W=1$, $u_1'=-\tan x$, $u_2'=1$.
2. $u_1=\ln\cos x$, $u_2=x$.
3. $y=C_1\cos x+C_2\sin x+\cos x\ln\cos x+x\sin x$.

### Example 4 (exam level): tangent

Solve $y''+4y=4\tan2x$.

1. $y_1=\cos2x$, $y_2=\sin2x$, $W=2$.
2. $u_1'=-\dfrac{\sin2x\cdot4\tan2x}{2}=-2\dfrac{\sin^22x}{\cos2x}=-2(\sec2x-\cos2x)$.
3. $u_1=-\ln\vert\sec2x+\tan2x\vert+\sin2x$.
4. $u_2'=\dfrac{\cos2x\cdot4\tan2x}{2}=2\sin2x$, so $u_2=-\cos2x$.
5. In $u_1y_1+u_2y_2$ the terms $\sin2x\cos2x$ cancel.
6. $y=C_1\cos2x+C_2\sin2x-\cos2x\ln\vert\sec2x+\tan2x\vert$.

### Example 5: repeated root with 1/x

Solve $y''-2y'+y=\dfrac{e^x}{x}$, $x>0$.

1. $y_1=e^x$, $y_2=xe^x$, $W=e^{2x}$.
2. $u_1'=-\dfrac{xe^x\cdot e^x/x}{e^{2x}}=-1$, so $u_1=-x$.
3. $u_2'=\dfrac{e^x\cdot e^x/x}{e^{2x}}=\dfrac1x$, so $u_2=\ln x$.
4. $y_p=-xe^x+xe^x\ln x$. The $-xe^x$ term merges into $y_c$.
5. $y=(C_1+C_2x)e^x+xe^x\ln x$.

### Example 6: initial conditions and a leading coefficient

Solve $2y''+y'-y=x+1$, $y(0)=1$, $y'(0)=0$.

1. Standard form: $y''+\tfrac12y'-\tfrac12y=\tfrac{x+1}{2}$.
2. Roots of $2m^2+m-1=0$: $\tfrac12,-1$. $y_1=e^{x/2}$, $y_2=e^{-x}$, $W=-\tfrac32e^{-x/2}$.
3. $u_1'=\dfrac{(x+1)}{3}e^{-x/2}$, so $u_1=-\dfrac23(x+3)e^{-x/2}$.
4. $u_2'=-\dfrac{(x+1)}{3}e^{x}$, so $u_2=-\dfrac{x}{3}e^{x}$.
5. $y_p=-\dfrac23(x+3)-\dfrac x3=-x-2$.
6. $y=C_1e^{x/2}+C_2e^{-x}-x-2$.
7. $y(0)=1$: $C_1+C_2=3$. $y'(0)=0$: $\tfrac{C_1}{2}-C_2=1$.
8. $y=\dfrac83e^{x/2}+\dfrac13e^{-x}-x-2$.

### Example 7: product forcing

Solve $y''-2y'=e^x\sin x$.

1. $y_1=1$, $y_2=e^{2x}$, $W=2e^{2x}$.
2. $u_1'=-\dfrac{e^{2x}\,e^x\sin x}{2e^{2x}}=-\dfrac{e^x\sin x}{2}$, so $u_1=-\dfrac{e^x(\sin x-\cos x)}{4}$.
3. $u_2'=\dfrac{e^{-x}\sin x}{2}$, so $u_2=-\dfrac{e^{-x}(\sin x+\cos x)}{4}$.
4. $y_p=u_1+u_2e^{2x}=-\dfrac{e^x\sin x}{2}$.
5. $y=C_1+C_2e^{2x}-\dfrac12e^x\sin x$.

## 5. Which method

| | Undetermined coefficients | Variation of parameters |
| :--- | :--- | :--- |
| Right side | special forms only | any |
| Coefficients | constant | any, with known $y_1,y_2$ |
| Work | algebra | integration |

## 6. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x
y1 = cos(x); y2 = sin(x); r = 1/sin(x);
W = simplify(y1*diff(y2,x) - diff(y1,x)*y2);
yp = -y1*int(y2*r/W, x) + y2*int(y1*r/W, x)
```

## 7. Common mistakes

- Not dividing by the coefficient of $y''$.
- Swapping the signs of $u_1'$ and $u_2'$.
- Using $y_c$ constants inside $u_1,u_2$.
- Losing $\ln\vert\cdot\vert$ bars or the interval of validity.

## Checks while you work

- After finding $u_1'$ and $u_2'$, test $u_1'y_1+u_2'y_2=0$. It must hold identically.
- Then test $u_1'y_1'+u_2'y_2'=r$.
- If a term of $y_p$ is a multiple of $y_1$ or $y_2$, drop it into $y_c$.

For Example 2: $u_1'y_1+u_2'y_2=-\cos x+\cot x\sin x=0$ and $u_1'y_1'+u_2'y_2'=\sin x+\cot x\cos x=\csc x$. Both hold.

## A complete exam style solution

Solve $y''-4y'+4y=\dfrac{e^{2x}}{x^2}$, $x>0$.

1. Double root $2$: $y_1=e^{2x}$, $y_2=xe^{2x}$.
2. $W=e^{4x}$.
3. $u_1'=-\dfrac{xe^{2x}\cdot e^{2x}x^{-2}}{e^{4x}}=-\dfrac1x$, so $u_1=-\ln x$.
4. $u_2'=\dfrac{e^{2x}\cdot e^{2x}x^{-2}}{e^{4x}}=\dfrac1{x^2}$, so $u_2=-\dfrac1x$.
5. $y_p=-e^{2x}\ln x-e^{2x}$.
6. The term $-e^{2x}$ is part of $y_c$, so $y=(C_1+C_2x)\,e^{2x}-e^{2x}\ln x$.

Undetermined coefficients cannot solve this one, because $x^{-2}$ has infinitely many different derivatives.

## Practice set with full solutions

**P1.** $y''-3y'+2y=e^{3x}$ by variation of parameters.

1. $y_1=e^x$, $y_2=e^{2x}$, $W=e^{3x}$.
2. $u_1'=-\dfrac{e^{2x}e^{3x}}{e^{3x}}=-e^{2x}$, so $u_1=-\tfrac12e^{2x}$.
3. $u_2'=\dfrac{e^{x}e^{3x}}{e^{3x}}=e^{x}$, so $u_2=e^x$.
4. $y_p=-\tfrac12e^{3x}+e^{3x}=\tfrac12e^{3x}$.

**P2.** $y''+y=\tan x$ on $-\pi/2<x<\pi/2$.

1. $W=1$. $u_1'=-\sin x\tan x=\cos x-\sec x$.
2. $u_1=\sin x-\ln|\sec x+\tan x|$.
3. $u_2'=\sin x$, so $u_2=-\cos x$.
4. $y_p=-\cos x\,\ln|\sec x+\tan x|$.

**P3.** $y''+2y'+y=e^{-x}\ln x$, $x>0$.

1. $y_1=e^{-x}$, $y_2=xe^{-x}$, $W=e^{-2x}$.
2. $u_1'=-x\ln x$, so $u_1=-\dfrac{x^2}{2}\ln x+\dfrac{x^2}{4}$.
3. $u_2'=\ln x$, so $u_2=x\ln x-x$.
4. $y_p=e^{-x}\left(\dfrac{x^2}{2}\ln x-\dfrac{3x^2}{4}\right)$.

## Understanding the ideas

**The picture.** $C_1y_1+C_2y_2$ describes free motion. A forcing term keeps nudging the system, so the "constants" drift. $u_1'$ and $u_2'$ measure how fast they drift at each instant, and integrating collects all the nudges.

**One integral form.** Combining the two integrals gives

$$y_p(x)=\int_{x_0}^x\frac{y_1(s)\,y_2(x)-y_1(x)\,y_2(s)}{W(s)}\,r(s)\,ds$$

For $y''+y=r$ this is $y_p=\displaystyle\int_{x_0}^x\sin(x-s)\,r(s)\,ds$. This solution has $y_p(x_0)=y_p'(x_0)=0$.

## Exam notes

**Memorise**

- $u_1'=-y_2r/W$, $u_2'=y_1r/W$.
- $\int\sec x\,dx=\ln\vert\sec x+\tan x\vert$, $\int\cot x\,dx=\ln\vert\sin x\vert$.

**Likely questions**

1. **Why may we set $u_1'y_1+u_2'y_2=0$?** Two unknown functions need two conditions; only one comes from the ODE.
2. **Wronskian of $\cos2x,\sin2x$.** $2$.
3. **Can $W$ be zero?** Not for independent solutions on the interval.
