---
title: "Cauchy-Euler Differential Equations"
summary: "Reducing equidimensional equations to constant coefficients with the substitution x equals e to the t."
---

# Cauchy-Euler Differential Equations

## 1. The form

$$a\,x^2y''+b\,xy'+c\,y=f(x),\qquad x>0$$

Each power of $x$ matches the order of the derivative. It is also called the **equidimensional** equation.

## 2. The substitution

Put $x=e^t$, so $t=\ln x$. Let $\theta=\dfrac{d}{dt}$.

1. $\dfrac{dy}{dx}=\dfrac{dy}{dt}\cdot\dfrac{dt}{dx}=\dfrac1x\,\theta y$, so $xy'=\theta y$.
2. $\dfrac{d^2y}{dx^2}=\dfrac{d}{dx}\left(\dfrac1x\theta y\right)=-\dfrac{1}{x^2}\theta y+\dfrac{1}{x^2}\theta^2y$.
3. So $x^2y''=\theta(\theta-1)\,y$.

$$\big[a\,\theta(\theta-1)+b\,\theta+c\big]\,y=f(e^t)$$

This has **constant coefficients**. Solve in $t$, then put $t=\ln x$.

For third order, $x^3y'''=\theta(\theta-1)(\theta-2)\,y$.

## 3. Direct indicial equation

For the homogeneous case try $y=x^m$: $a\,m(m-1)+bm+c=0$.

| Roots | Solution for $x>0$ |
| :--- | :--- |
| distinct $m_1,m_2$ | $C_1x^{m_1}+C_2x^{m_2}$ |
| repeated $m$ | $(C_1+C_2\ln x)\,x^m$ |
| $\alpha\pm i\beta$ | $x^\alpha\left[C_1\cos(\beta\ln x)+C_2\sin(\beta\ln x)\right]$ |

For $x<0$ replace $x$ by $\vert x\vert$.

```mermaid
flowchart LR
    A["x-equation with variable coefficients"] --> B["Put x = e^t"]
    B --> C["Constant coefficient equation in t"]
    C --> D["Solve for y(t)"]
    D --> E["Put t = ln x"]
```

## 4. Worked examples

### Example 1 (easy): distinct roots

Solve $x^2y''+2xy'-6y=0$.

1. $m(m-1)+2m-6=m^2+m-6=0$.
2. $m=2,-3$.
3. $y=C_1x^2+C_2x^{-3}$.

### Example 2: complex roots

Solve $x^2y''+xy'+y=0$.

1. $m^2+1=0$, so $m=\pm i$.
2. $y=C_1\cos(\ln x)+C_2\sin(\ln x)$.

### Example 3: repeated root with forcing

Solve $x^2y''-xy'+y=\ln x$.

1. $\theta(\theta-1)-\theta+1=(\theta-1)^2$, right side $t$.
2. $y_c=(C_1+C_2t)e^t$.
3. Trial $At+B$: $(\theta-1)^2(At+B)=-2A+At+B$.
4. $A=1$, $B=2$.
5. $y=(C_1+C_2\ln x)\,x+\ln x+2$.

### Example 4: polynomial forcing

Solve $2x^2y''+3xy'-3y=x^3$.

1. $2\theta(\theta-1)+3\theta-3=2\theta^2+\theta-3=(\theta-1)(2\theta+3)$.
2. $y_c=C_1x+C_2x^{-3/2}$.
3. Right side $e^{3t}$: $y_p=\dfrac{e^{3t}}{(3-1)(6+3)}=\dfrac{x^3}{18}$.
4. $y=C_1x+C_2x^{-3/2}+\dfrac{x^3}{18}$.

### Example 5 (exam level): sine of log

Solve $x^2y''-3xy'+5y=\sin(\ln x)$.

1. $\theta^2-4\theta+5$, roots $2\pm i$.
2. $y_c=x^2\left[C_1\cos(\ln x)+C_2\sin(\ln x)\right]$.
3. Trial $y_p=A\sin t+B\cos t$. Then $(\theta^2-4\theta+5)y_p=(4A+4B)\sin t+(4B-4A)\cos t$.
4. $4B-4A=0$ and $4A+4B=1$: $A=B=\tfrac18$.
5. $y=x^2\left[C_1\cos(\ln x)+C_2\sin(\ln x)\right]+\dfrac{\sin(\ln x)+\cos(\ln x)}{8}$.

### Example 6: log forcing with complex roots

Solve $x^2y''+xy'+9y=\ln x$.

1. $(\theta^2+9)\,y=t$.
2. $y_c=C_1\cos3t+C_2\sin3t$.
3. Trial $At+B$: $9At+9B=t$, so $A=\tfrac19$, $B=0$.
4. $y=C_1\cos(3\ln x)+C_2\sin(3\ln x)+\dfrac{\ln x}{9}$.

### Example 7: resonance in t

Solve $x^2y''-2xy'-4y=x^2$ and $x^2y''-4xy'+6y=x^4$.

1. First: $\theta^2-3\theta-4=(\theta-4)(\theta+1)$. $y_p=\dfrac{e^{2t}}{(2-4)(3)}=-\dfrac{x^2}{6}$. So $y=C_1x^4+C_2x^{-1}-\dfrac{x^2}{6}$.
2. Second: $\theta^2-5\theta+6=(\theta-2)(\theta-3)$. $y_p=\dfrac{e^{4t}}{2\cdot1}=\dfrac{x^4}{2}$. So $y=C_1x^2+C_2x^3+\dfrac{x^4}{2}$.

### Example 8: multiply first

Solve $\dfrac{d^2v}{dr^2}+\dfrac1r\dfrac{dv}{dr}=\dfrac{12\ln r}{r^2}$.

1. Multiply by $r^2$: $r^2v''+rv'=12\ln r$.
2. With $r=e^t$: $\theta^2v=12t$.
3. Integrate twice: $v=2t^3+C_1t+C_2$.
4. $v=2(\ln r)^3+C_1\ln r+C_2$.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms y(x)
sol = dsolve(x^2*diff(y,x,2) + 2*x*diff(y,x) - 6*y == 0)
```

## 6. Common mistakes

- Writing $x^2y''=\theta^2y$. It is $\theta(\theta-1)y$.
- Leaving the right side in $x$ while solving in $t$.
- Forgetting to return to $x$ at the end.
- Using variation of parameters without dividing by $ax^2$ first.

## The same operator in full detail

It helps to see the third derivative once, so the pattern is clear.

1. $x^2y''=\theta(\theta-1)y$ can be written $y''=x^{-2}(\theta^2-\theta)y$.
2. Differentiate again: $y'''=-2x^{-3}(\theta^2-\theta)y+x^{-3}(\theta^3-\theta^2)y$.
3. So $x^3y'''=(\theta^3-3\theta^2+2\theta)\,y=\theta(\theta-1)(\theta-2)\,y$.

## Particular integrals in t

Once the equation is in $t$, every constant coefficient tool works.

| Right side in $x$ | Becomes | Particular integral |
| :--- | :--- | :--- |
| $x^k$ | $e^{kt}$ | $\dfrac{x^k}{F(k)}$ if $F(k)\neq0$ |
| $x^k$ with $F(k)=0$ simple | $e^{kt}$ | $\dfrac{x^k\ln x}{F'(k)}$ |
| $\ln x$ | $t$ | try $At+B$ |
| $\sin(\ln x)$ | $\sin t$ | try $A\sin t+B\cos t$ |

Here $F(\theta)$ is the polynomial on the left side.

## A complete exam style solution

Solve $x^2y''-3xy'+4y=x^2$, $x>0$, with $y(1)=1$, $y'(1)=2$.

1. $\theta(\theta-1)-3\theta+4=(\theta-2)^2$.
2. $y_c=(C_1+C_2\ln x)\,x^2$.
3. The right side $e^{2t}$ is a double root: $(\theta-2)^2u\,e^{2t}=e^{2t}\theta^2u$, so $\theta^2u=1$ and $u=t^2/2$.
4. $y=\left(C_1+C_2\ln x+\tfrac12\ln^2x\right)x^2$.
5. $y(1)=C_1=1$.
6. $y'(1)=C_2+2C_1=2$, so $C_2=0$.
7. $y=x^2\left(1+\tfrac12\ln^2x\right)$.

## Practice set with full solutions

**P1.** $x^2y''-4xy'+4y=0$.

1. $m(m-1)-4m+4=m^2-5m+4=0$.
2. $m=1,4$: $y=C_1x+C_2x^4$.

**P2.** $x^2y''-3xy'+4y=0$.

1. $(m-2)^2=0$.
2. $y=(C_1+C_2\ln x)x^2$.

**P3.** $x^2y''-xy'+2y=0$.

1. $m^2-2m+2=0$, so $m=1\pm i$.
2. $y=x\left[C_1\cos(\ln x)+C_2\sin(\ln x)\right]$.

**P4.** $x^2y''+xy'-y=8x^3$.

1. $\theta^2-1$ on the left.
2. $y_c=C_1x+C_2x^{-1}$.
3. $y_p=\dfrac{8x^3}{9-1}=x^3$.
4. $y=C_1x+C_2x^{-1}+x^3$.

**P5.** $x^2y''+xy'-4y=x^2$.

1. $\theta^2-4=(\theta-2)(\theta+2)$, and $2$ is a simple root.
2. $F'(\theta)=2\theta$, so $F'(2)=4$.
3. $y_p=\dfrac{x^2\ln x}{4}$.
4. $y=C_1x^2+C_2x^{-2}+\dfrac{x^2\ln x}{4}$.

## Understanding the ideas

**Scaling symmetry.** Replace $x$ by $cx$ in $x^2y''$ or $xy'$ and nothing changes. The equation treats all scales alike, so the natural variable is $\ln x$, in which scaling becomes a shift. Shift invariant equations are exactly the constant coefficient ones.

**The point x = 0.** The coefficient of $y''$ vanishes there, so solutions may blow up or oscillate infinitely fast, as $x^{-3}$ or $\cos(\ln x)$ do. That is why solutions are stated for $x>0$.

## Exam notes

**Memorise**

- $xy'=\theta y$, $x^2y''=\theta(\theta-1)y$.
- The three root cases with $\ln x$.

**Likely questions**

1. **Solve $x^2y''-2y=0$.** $m^2-m-2=0$: $C_1x^2+C_2x^{-1}$.
2. **Solve $x^2y''+3xy'+y=0$.** $(C_1+C_2\ln x)/x$.
3. **Why does $x=e^t$ work?** Each $x^k\,d^k/dx^k$ becomes a polynomial in $d/dt$.
