---
title: "Linear Second Order ODEs with Constant Coefficients"
summary: "Structure of solutions, the auxiliary equation and the three root cases, with initial and boundary value problems."
---

# Linear Second Order ODEs with Constant Coefficients

## 1. The equation

$$a\,y''+b\,y'+c\,y=f(x),\qquad a\neq0$$

- **Second order:** the highest derivative is $y''$.
- **Linear:** $y,y',y''$ appear to the first power and are not multiplied together.
- **Constant coefficients:** $a,b,c$ are numbers.
- **Homogeneous** if $f=0$, otherwise **non-homogeneous**.

In operator form, with $D=d/dx$: $(aD^2+bD+c)\,y=f(x)$.

## 2. Structure of the general solution

$$y=y_c+y_p$$

| Part | Name | What it is |
| :--- | :--- | :--- |
| $y_c$ | complementary function | general solution of the homogeneous equation, two arbitrary constants |
| $y_p$ | particular integral | any one solution of the full equation, no constants |

**Superposition:** if $y_1,y_2$ solve the homogeneous equation, so does $C_1y_1+C_2y_2$.

**Independence:** $y_1,y_2$ form a basis when the **Wronskian** is non-zero:

$$W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=y_1y_2'-y_1'y_2\neq0$$

**Why $y_c+y_p$ is everything:** if $y$ is any solution of the full equation, then $y-y_p$ satisfies the homogeneous one, so it is a combination of $y_1,y_2$.

## 3. The auxiliary equation

Try $y=e^{mx}$ in $ay''+by'+cy=0$:

$$(am^2+bm+c)\,e^{mx}=0\;\Rightarrow\;am^2+bm+c=0$$

| Roots | Condition | Complementary function |
| :--- | :--- | :--- |
| real, distinct $m_1,m_2$ | $b^2>4ac$ | $C_1e^{m_1x}+C_2e^{m_2x}$ |
| repeated $m$ | $b^2=4ac$ | $(C_1+C_2x)\,e^{mx}$ |
| complex $\alpha\pm i\beta$ | $b^2<4ac$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

**Repeated root:** only one exponential appears. Put $y=v\,e^{mx}$. Since $m$ is a double root, the equation reduces to $v''=0$, so $v=C_1+C_2x$.

**Complex roots:** by Euler's formula $e^{(\alpha\pm i\beta)x}=e^{\alpha x}(\cos\beta x\pm i\sin\beta x)$. Real and imaginary parts are both real solutions.

```mermaid
flowchart TD
    A["Write the auxiliary equation"] --> B{"Discriminant"}
    B -->|"positive"| C["Two exponentials"]
    B -->|"zero"| D["Exponential times a linear factor"]
    B -->|"negative"| E["Exponential times cos and sin"]
```

## 4. Initial and boundary value problems

- **Initial value problem:** $y(x_0)$ and $y'(x_0)$ are given. There is exactly one solution.
- **Boundary value problem:** values at two points. There may be one, none or infinitely many.

## 5. Worked examples

### Example 1 (easy): distinct roots

Solve $x''+3x'+2x=0$.

1. $m^2+3m+2=0$.
2. $(m+1)(m+2)=0$, so $m=-1,-2$.
3. $x=C_1e^{-t}+C_2e^{-2t}$.

### Example 2: repeated root

Solve $y''-10y'+25y=0$.

1. $(m-5)^2=0$, so $m=5$ twice.
2. $y=(C_1+C_2x)\,e^{5x}$.

### Example 3: complex roots

Solve $y''-4y'+5y=0$.

1. $m=\dfrac{4\pm\sqrt{16-20}}{2}=2\pm i$.
2. $y=e^{2x}(C_1\cos x+C_2\sin x)$.

### Example 4: initial value problem

Solve $y''+y'-6y=0$, $y(0)=1$, $y'(0)=0$.

1. $(m-2)(m+3)=0$, so $y=C_1e^{2x}+C_2e^{-3x}$.
2. $y(0)=1$: $C_1+C_2=1$.
3. $y'=2C_1e^{2x}-3C_2e^{-3x}$, so $y'(0)=0$ gives $2C_1=3C_2$.
4. $C_1=\tfrac35$, $C_2=\tfrac25$.
5. $y=\tfrac35e^{2x}+\tfrac25e^{-3x}$.

### Example 5: damped oscillation with initial data

Solve $y''+2y'+10y=0$, $y(0)=1$, $y'(0)=5$.

1. $m=-1\pm3i$, so $y=e^{-x}(C_1\cos3x+C_2\sin3x)$.
2. $y(0)=C_1=1$.
3. $y'=e^{-x}\left[(3C_2-C_1)\cos3x-(3C_1+C_2)\sin3x\right]$.
4. $y'(0)=3C_2-1=5$, so $C_2=2$.
5. $y=e^{-x}(\cos3x+2\sin3x)$.

```plot
y = exp(-x)*(cos(3*x)+2*sin(3*x))
x: 0, 6
y: -1, 2
```

### Example 6 (exam level): boundary values

Solve $y''+y=0$ with (a) $y(0)=2$, $y(\pi/2)=-2$, (b) $y(0)=0$, $y(\pi)=1$, (c) $y(0)=0$, $y(\pi)=0$.

1. General solution $y=C_1\cos x+C_2\sin x$.
2. (a) $C_1=2$ and $C_2=-2$: the unique solution is $y=2\cos x-2\sin x$.
3. (b) $C_1=0$, then $y(\pi)=C_2\sin\pi=0\ne1$: **no solution**.
4. (c) $C_1=0$ and $C_2$ is free: **infinitely many**, $y=C_2\sin x$.

### Example 7: amplitude of simple harmonic motion

$x''+4x=0$ with $x(0)=3$, $x'(0)=8$. Find the greatest value of $x$.

1. $x=C_1\cos2t+C_2\sin2t$.
2. $C_1=3$ and $2C_2=8$, so $C_2=4$.
3. $x=3\cos2t+4\sin2t=5\cos(2t-\delta)$ with $\tan\delta=4/3$.
4. Greatest value $=\sqrt{3^2+4^2}=5$.

## 6. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms y(x)
Dy = diff(y, x);
sol = dsolve(diff(y, x, 2) + Dy - 6*y == 0, y(0) == 1, Dy(0) == 0)
```

## 7. Common mistakes

- Writing $C_1e^{5x}+C_2e^{5x}$ for a repeated root. That is only one constant.
- Keeping $i$ in the final answer for complex roots.
- Dropping the $e^{\alpha x}$ factor when $\alpha\ne0$.
- Applying initial conditions to $y_c$ **before** adding $y_p$ in a non-homogeneous problem.
- Not dividing consistently: the roots of $2m^2+m-1=0$ are $\tfrac12$ and $-1$.

## Reading the behaviour from the roots

You can describe a solution without solving for the constants. This is useful for checking an answer and for the applications later in this module.

| Roots | What the graph does as $x\to\infty$ |
| :--- | :--- |
| both negative | decays to zero without oscillating |
| one positive | grows without bound (unless its constant is zero) |
| $\alpha\pm i\beta$, $\alpha<0$ | oscillates inside a shrinking envelope |
| $\alpha\pm i\beta$, $\alpha>0$ | oscillates inside a growing envelope |
| $\pm i\beta$ | steady oscillation with period $2\pi/\beta$ |

**Working backwards.** If you are told the solutions, you can rebuild the equation. A basis $e^{2x},e^{-3x}$ means the auxiliary equation is $(m-2)(m+3)=m^2+m-6=0$, so the equation is $y''+y'-6y=0$. A basis $e^{x}\cos2x,\;e^{x}\sin2x$ means $m=1\pm2i$, so $m^2-2m+5=0$.

## A complete exam style solution

Solve $4y''+4y'+y=0$ with $y(0)=2$, $y'(0)=0$.

1. Auxiliary equation $4m^2+4m+1=(2m+1)^2=0$.
2. Double root $m=-\tfrac12$.
3. General solution $y=(C_1+C_2x)\,e^{-x/2}$.
4. $y(0)=C_1=2$.
5. $y'=C_2e^{-x/2}-\tfrac12(C_1+C_2x)\,e^{-x/2}$, so $y'(0)=C_2-\tfrac{C_1}{2}=0$ and $C_2=1$.
6. $y=(2+x)\,e^{-x/2}$.
7. Check: $y(0)=2$ and $y'(x)=-\tfrac{x}{2}e^{-x/2}$, which is $0$ at $x=0$.

**Marks are usually lost** by stopping at step 3, or by differentiating the product wrongly in step 5.

## Practice set with full solutions

**P1.** $y''-5y'+6y=0$, $y(0)=1$, $y'(0)=0$.

1. $(m-2)(m-3)=0$, so $y=C_1e^{2x}+C_2e^{3x}$.
2. $C_1+C_2=1$ and $2C_1+3C_2=0$.
3. $C_1=3$, $C_2=-2$: $y=3e^{2x}-2e^{3x}$.

**P2.** $y''+6y'+9y=0$, $y(0)=0$, $y'(0)=4$.

1. $(m+3)^2=0$, so $y=(C_1+C_2x)e^{-3x}$.
2. $C_1=0$, and then $y'(0)=C_2=4$.
3. $y=4xe^{-3x}$. Its maximum is at $x=\tfrac13$, where $y=\dfrac{4}{3e}$.

**P3.** $y''-2y'+5y=0$, $y(0)=2$, $y'(0)=0$.

1. $m=1\pm2i$, so $y=e^x(C_1\cos2x+C_2\sin2x)$.
2. $C_1=2$.
3. $y'(0)=C_1+2C_2=0$, so $C_2=-1$.
4. $y=e^x(2\cos2x-\sin2x)$.

**P4.** Find the equation whose solutions include $e^{-x}$ and $xe^{-x}$.

1. These mean $m=-1$ twice.
2. $(m+1)^2=m^2+2m+1$.
3. The equation is $y''+2y'+y=0$.

## Understanding the ideas

**Why exactly two constants.** A second order equation needs two pieces of information to fix a solution: where you start and how fast you are moving. The existence and uniqueness theorem says these two numbers determine the whole solution, so the solution set has exactly two free parameters.

## Exam notes

**Memorise**

- The three root cases.
- $y=y_c+y_p$ and the Wronskian.

**Likely questions**

1. **Solve $y''+9y=0$.** $C_1\cos3x+C_2\sin3x$.
2. **Solve $y''-9y=0$.** $C_1e^{3x}+C_2e^{-3x}$.
3. **Solve $y''=0$.** $C_1+C_2x$.
4. **Wronskian of $e^{ax},e^{bx}$.** $(b-a)e^{(a+b)x}$, non-zero when $a\ne b$.
5. **When do all solutions decay to zero?** When every root has negative real part.
