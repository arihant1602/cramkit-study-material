---
title: "Linear First Order PDEs by Separation of Variables"
summary: "The product solution method for linear first order PDEs, matching boundary data by superposition."
---

# Linear First Order PDEs by Separation of Variables

## 1. The idea

For a **linear homogeneous** PDE, look for a product

$$u(x,y)=X(x)\,Y(y)$$

Substituting and dividing by $XY$ puts all the $x$ terms on one side and all the $y$ terms on the other. Both must then equal the same **separation constant** $k$. One PDE becomes two ODEs.

**Why a constant:** a function of $x$ alone equal to a function of $y$ alone, for all $x,y$, cannot vary with either.

## 2. Steps

1. Put $u=XY$. Then $u_x=X'Y$ and $u_y=XY'$.
2. Divide by $XY$ and separate.
3. Set each side equal to $k$.
4. Solve the two ODEs.
5. Multiply: $u=Ce^{(\cdot)x+(\cdot)y}$.
6. Match the given condition. If the data is a **sum** of exponentials, take a sum of product solutions (superposition), one $k$ per term.

```mermaid
flowchart LR
    A["u = X(x) Y(y)"] --> B["Divide and separate"]
    B --> C["Each side equals k"]
    C --> D["Two ODEs"]
    D --> E["Superpose to match data"]
```

## 3. Quick pattern

For $\alpha u_x+\beta u_y=\gamma u$, every product solution is $Ce^{mx+ny}$ with

$$\alpha m+\beta n=\gamma$$

So from data $u(0,y)=\sum C_ie^{n_iy}$ we get $u=\sum C_ie^{m_ix+n_iy}$ with $m_i=(\gamma-\beta n_i)/\alpha$. Show the separation steps in an exam, then use this to check.

## 4. Worked examples

### Example 1 (easy)

Solve $u_x=4u_y$, $u(0,y)=8e^{-3y}$.

1. $X'Y=4XY'$, so $\dfrac{X'}{4X}=\dfrac{Y'}{Y}=k$.
2. $X=e^{4kx}$, $Y=e^{ky}$, so $u=Ce^{k(4x+y)}$.
3. $u(0,y)=Ce^{ky}=8e^{-3y}$: $C=8$, $k=-3$.
4. $u=8e^{-12x-3y}$.

### Example 2: with a source term

Solve $u_x=2u_t+u$, $u(x,0)=6e^{-3x}$.

1. $\dfrac{X'}{X}=2\dfrac{T'}{T}+1=k$.
2. $X=e^{kx}$, $T=e^{(k-1)t/2}$.
3. $u(x,0)=Ce^{kx}$: $C=6$, $k=-3$.
4. $u=6e^{-3x-2t}$.

### Example 3: two terms

Solve $4u_x+u_y=3u$, $u(0,y)=3e^{-y}-e^{-5y}$.

1. $4\dfrac{X'}{X}+\dfrac{Y'}{Y}=3$.
2. Put $\dfrac{Y'}{Y}=k$, so $\dfrac{X'}{X}=\dfrac{3-k}{4}$.
3. $u_k=Ce^{(3-k)x/4+ky}$.
4. For $3e^{-y}$: $k=-1$, $x$ exponent $1$. For $-e^{-5y}$: $k=-5$, exponent $2$.
5. $u=3e^{x-y}-e^{2x-5y}$.

### Example 4: initial data in x

Solve $u_t=u_x-2u$, $u(x,0)=10e^{-x}-6e^{-4x}$.

1. $\dfrac{T'}{T}=\dfrac{X'}{X}-2$. Put $\dfrac{X'}{X}=k$: $T=e^{(k-2)t}$.
2. Terms: $k=-1$ gives $T=e^{-3t}$. $k=-4$ gives $e^{-6t}$.
3. $u=10e^{-x-3t}-6e^{-4x-6t}$.

### Example 5: no u term

Solve $3u_x+2u_y=0$, $u(x,0)=4e^{-x}$.

1. $3\dfrac{X'}{X}=-2\dfrac{Y'}{Y}=k$.
2. $u=Ce^{kx/3-ky/2}$.
3. $C=4$, $k/3=-1$, so $k=-3$.
4. $u=4e^{-x+3y/2}$.

### Example 6: variable coefficients

Solve $x\,u_x-2y\,u_y=0$, $u(x,1)=3x^4$.

1. $xX'Y=2yXY'$, so $\dfrac{xX'}{X}=\dfrac{2yY'}{Y}=k$.
2. $X=x^k$, $Y=y^{k/2}$.
3. $u=Cx^ky^{k/2}$. At $y=1$: $C=3$, $k=4$.
4. $u=3x^4y^2$.

### Example 7 (exam level): second order extension

Solve $u_{xx}=u_y+2u$, $u(0,y)=0$, $u_x(0,y)=1+e^{-3y}$.

1. $\dfrac{X''}{X}=\dfrac{Y'}{Y}+2$. Put $\dfrac{Y'}{Y}=k$: $X''=(k+2)X$.
2. The data contains $1$ $(k=0)$ and $e^{-3y}$ $(k=-3)$.
3. $k=0$: $X''=2X$ with $X(0)=0$, $X'(0)=1$: $X=\dfrac{\sinh\sqrt2x}{\sqrt2}$.
4. $k=-3$: $X''=-X$ with $X(0)=0$, $X'(0)=1$: $X=\sin x$.
5. $u=\dfrac{\sinh\sqrt2x}{\sqrt2}+e^{-3y}\sin x$.

The syllabus item is first order; this shows the same method on a second order equation.

## 5. Check by substitution

For Example 3: $u=3e^{x-y}-e^{2x-5y}$.

1. $u_x=3e^{x-y}-2e^{2x-5y}$ and $u_y=-3e^{x-y}+5e^{2x-5y}$.
2. $4u_x+u_y=9e^{x-y}-3e^{2x-5y}=3u$. $\checkmark$
3. $u(0,y)=3e^{-y}-e^{-5y}$. $\checkmark$

```python
import sympy as sp

x, y = sp.symbols("x y")
u = 3*sp.exp(x - y) - sp.exp(2*x - 5*y)
print(sp.simplify(4*u.diff(x) + u.diff(y) - 3*u))
print(u.subs(x, 0))
```

```text
0
3*exp(-y) - exp(-5*y)
```

## 6. When the method fails

- Non-linear equations such as $u_x u_y=u$: superposition is lost.
- Equations that do not separate, such as $u_x+u_y=(x+y^2)u+\sin(xy)$.
- Data that is not a finite sum of the separated solutions needs a series, or use Lagrange's method: $3u_x+2u_y=0$ has general solution $f(2x-3y)$, which fits **any** data.

## 7. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y
u = 3*exp(x - y) - exp(2*x - 5*y);
simplify(4*diff(u,x) + diff(u,y) - 3*u)   % 0
```

## 8. Common mistakes

- Using different constants for the two sides.
- One $k$ for a two term initial condition.
- Losing the term $\gamma u$ while dividing: it becomes the constant $\gamma$.
- Matching the condition before multiplying $X$ and $Y$.

## Comparing with Lagrange

A linear first order equation can also be solved by Lagrange's method, which gives the most general solution. For $4u_x+u_y=3u$:

1. $\dfrac{dx}{4}=\dfrac{dy}{1}=\dfrac{du}{3u}$.
2. $x-4y=c_1$ and $ue^{-3y}=c_2$.
3. $u=e^{3y}f(x-4y)$.
4. With $u(0,y)=3e^{-y}-e^{-5y}$: $e^{3y}f(-4y)=3e^{-y}-e^{-5y}$. Put $s=-4y$: $f(s)=3e^{s}-e^{2s}$.
5. $u=e^{3y}\left(3e^{x-4y}-e^{2x-8y}\right)=3e^{x-y}-e^{2x-5y}$.

It matches Example 3. Use this as a check, but show separation of variables when the question asks for it.

## A complete exam style solution

Solve $u_x+u_y=2(x+y)\,u$.

1. $X'Y+XY'=2(x+y)XY$.
2. $\dfrac{X'}{X}-2x=2y-\dfrac{Y'}{Y}=k$.
3. $\ln X=x^2+kx$ and $\ln Y=y^2-ky$.
4. $u=C\,e^{x^2+y^2+k(x-y)}$.
5. Check: $u_x+u_y=(2x+k+2y-k)\,u=2(x+y)\,u$.

## Practice set with full solutions

**P1.** $u_x=3u_y$, $u(0,y)=5e^{2y}$.

1. $X'/X=3Y'/Y=k$, so $u=Ce^{kx+ky/3}$.
2. $C=5$ and $k=6$.
3. $u=5e^{6x+2y}$.

**P2.** $2u_x-u_y=0$, $u(x,0)=e^{4x}$.

1. $2m-n=0$ with $u=e^{mx+ny}$.
2. $m=4$ gives $n=8$.
3. $u=e^{4x+8y}$.

**P3.** $u_x+u_y=u$, $u(x,0)=2e^{3x}+e^{-x}$.

1. $m+n=1$.
2. $m=3$ gives $n=-2$. $m=-1$ gives $n=2$.
3. $u=2e^{3x-2y}+e^{-x+2y}$.

**P4.** $y\,u_x+x\,u_y=0$.

1. $\dfrac{X'}{xX}=-\dfrac{Y'}{yY}=k$.
2. $X=e^{kx^2/2}$, $Y=e^{-ky^2/2}$.
3. $u=Ce^{k(x^2-y^2)/2}$.

## Understanding the ideas

**Why exponentials.** A first order separated equation $X'=mX$ has only exponential solutions. So the method builds answers from exponentials, or from powers when the coefficients are $x$ and $y$. Superposition then lets you assemble any finite combination required by the data.

## Exam notes

**Memorise**

- $u=XY$, separate, constant $k$, superpose.

**Likely questions**

1. **Solve $u_x=u_y+u$, $u(x,0)=3e^{-5x}+2e^{-3x}$.** $u=3e^{-5x-6y}+2e^{-3x-4y}$, since $X'/X=k$ and $Y'/Y=k-1$.
2. **Solve $u_x+2u_y=0$, $u(0,y)=4e^{-2y}$.** $u=4e^{4x-2y}$.
3. **Why must the PDE be linear and homogeneous for superposition?** Only then is a sum of solutions a solution.
