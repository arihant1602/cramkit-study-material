---
title: "Method of Undetermined Coefficients"
summary: "Guessing the form of a particular integral for polynomial, exponential and trigonometric forcing, including resonance."
---

# Method of Undetermined Coefficients

## 1. When it applies

For $ay''+by'+cy=f(x)$ with **constant** $a,b,c$, and $f$ built from:

- polynomials,
- exponentials $e^{kx}$,
- $\sin\beta x$, $\cos\beta x$,
- sums and products of these.

It does **not** work for $\tan x$, $\sec x$, $\ln x$ or $1/x$. Use variation of parameters there.

**Why it works:** derivatives of these functions stay in the same small family. So we guess a member of that family with unknown coefficients and solve linear equations for them.

## 2. Trial forms

| $f(x)$ | Trial $y_p$ | "Root" to compare |
| :--- | :--- | :--- |
| polynomial of degree $n$ | $A_nx^n+\cdots+A_0$ | $0$ |
| $e^{kx}$ | $Ae^{kx}$ | $k$ |
| $\cos\beta x$ or $\sin\beta x$ | $A\cos\beta x+B\sin\beta x$ | $\pm i\beta$ |
| $e^{kx}\cos\beta x$ | $e^{kx}(A\cos\beta x+B\sin\beta x)$ | $k\pm i\beta$ |
| $x^ne^{kx}$ | $(A_nx^n+\cdots+A_0)\,e^{kx}$ | $k$ |

**Modification rule:** if the "root" is a root of the auxiliary equation of multiplicity $s$, multiply the trial by $x^s$ ($s=1$ or $2$).

**Sum rule:** if $f=f_1+f_2$, find a particular integral for each and add.

## 3. Steps

1. Solve the homogeneous equation and write $y_c$.
2. Write the trial $y_p$. Check it against $y_c$ and apply the modification rule.
3. Differentiate, substitute, compare coefficients.
4. $y=y_c+y_p$. Apply initial conditions last.

**Shift trick for $e^{kx}g(x)$:** put $y=e^{kx}u$. Then $(D-r)y=e^{kx}(D+k-r)u$, which removes the exponential.

## 4. Worked examples

### Example 1 (easy): polynomial forcing

Solve $y''-3y'+2y=x^2$.

1. Roots $1,2$: $y_c=C_1e^x+C_2e^{2x}$.
2. Trial $y_p=Ax^2+Bx+C$.
3. Substitute: $2A-3(2Ax+B)+2(Ax^2+Bx+C)=x^2$.
4. $x^2$: $2A=1$, so $A=\tfrac12$. $x$: $-6A+2B=0$, so $B=\tfrac32$. Constant: $2A-3B+2C=0$, so $C=\tfrac74$.
5. $y=C_1e^x+C_2e^{2x}+\dfrac{x^2}{2}+\dfrac{3x}{2}+\dfrac74$.

### Example 2: trigonometric forcing

Find $y_p$ for $y''-3y'-4y=2\sin x$.

1. Trial $A\sin x+B\cos x$.
2. LHS: $(-A\sin x-B\cos x)-3(A\cos x-B\sin x)-4(A\sin x+B\cos x)$.
3. $\sin x$: $-5A+3B=2$. $\cos x$: $-3A-5B=0$.
4. $A=-\tfrac{5}{17}$, $B=\tfrac{3}{17}$.
5. $y_p=-\tfrac{5}{17}\sin x+\tfrac{3}{17}\cos x$.

### Example 3: double root resonance plus a second term

Solve $y''-4y'+4y=e^{2x}+\cos2x$.

1. Double root $2$: $y_c=(C_1+C_2x)e^{2x}$.
2. For $e^{2x}$, $2$ has multiplicity $2$, so trial $Ax^2e^{2x}$. With the shift, $D^2(Ax^2)=2A=1$, so $A=\tfrac12$.
3. For $\cos2x$: trial $B\cos2x+C\sin2x$. LHS $=8B\sin2x-8C\cos2x$.
4. $-8C=1$ and $B=0$: $C=-\tfrac18$.
5. $y=(C_1+C_2x)e^{2x}+\dfrac{x^2}{2}e^{2x}-\dfrac18\sin2x$.

### Example 4: exponential times trigonometric

Find $y_p$ for $y''-3y'-4y=-8e^x\cos2x$.

1. Trial $e^x(A\cos2x+B\sin2x)$, or put $y=e^xu$.
2. With $D\to D+1$: $(D+1)^2-3(D+1)-4=D^2-D-6$.
3. Solve $u''-u'-6u=-8\cos2x$ with $u=A\cos2x+B\sin2x$.
4. LHS $=(-10A-2B)\cos2x+(2A-10B)\sin2x$.
5. $2A-10B=0$ gives $A=5B$. Then $-52B=-8$, so $B=\tfrac{2}{13}$, $A=\tfrac{10}{13}$.
6. $y_p=\dfrac{e^x}{13}(10\cos2x+2\sin2x)$.

### Example 5: polynomial and sine together

Solve $y''-2y'+3y=x^3+\sin x$.

1. $m=1\pm i\sqrt2$, so $y_c=e^x(C_1\cos\sqrt2x+C_2\sin\sqrt2x)$.
2. Polynomial: trial $Ax^3+Bx^2+Cx+E$.
3. Compare: $3A=1$; $-6A+3B=0$; $6A-4B+3C=0$; $2B-2C+3E=0$.
4. $A=\tfrac13$, $B=\tfrac23$, $C=\tfrac29$, $E=-\tfrac{8}{27}$.
5. Sine: trial $P\cos x+Q\sin x$. $\cos x$: $2P-2Q=0$. $\sin x$: $2P+2Q=1$. So $P=Q=\tfrac14$.
6. $y=y_c+\dfrac{x^3}{3}+\dfrac{2x^2}{3}+\dfrac{2x}{9}-\dfrac{8}{27}+\dfrac{\cos x+\sin x}{4}$.

### Example 6: product of sines

Solve $y''+y=2\sin x\sin2x$.

1. $2\sin x\sin2x=\cos x-\cos3x$.
2. $y_c=C_1\cos x+C_2\sin x$.
3. $\cos x$ is resonant: trial $x(A\cos x+B\sin x)$. LHS $=-2A\sin x+2B\cos x$, so $A=0$, $B=\tfrac12$.
4. $-\cos3x$: trial $C\cos3x$. $-8C=-1$, so $C=\tfrac18$.
5. $y=C_1\cos x+C_2\sin x+\dfrac x2\sin x+\dfrac18\cos3x$.

### Example 7 (exam level): high order resonance

Solve $y''-4y'+4y=x^3e^{2x}+xe^{2x}$.

1. Put $y=e^{2x}u$. The operator $(D-2)^2$ becomes $D^2$.
2. So $u''=x^3+x$.
3. Integrate twice: $u=\dfrac{x^5}{20}+\dfrac{x^3}{6}$.
4. $y=(C_1+C_2x)e^{2x}+\left(\dfrac{x^5}{20}+\dfrac{x^3}{6}\right)e^{2x}$.

### Example 8: resonance with an exponential

Find $y_p$ for $4y''-4y'+y=16e^{x/2}$.

1. $(2m-1)^2=0$: double root $\tfrac12$.
2. Put $y=e^{x/2}u$: the equation becomes $4u''=16$.
3. $u=2x^2$, so $y_p=2x^2e^{x/2}$.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms y(x)
sol = dsolve(diff(y,x,2) - 3*diff(y,x) + 2*y == x^2)
```

## 6. Common mistakes

- Trying only $A\sin x$ when $y'$ is present. Always include both sine and cosine.
- Missing lower powers: for $x^2$ the trial needs $x$ and constant terms too.
- Forgetting the factor $x^s$. The symptom is an impossible equation such as $0=1$.
- Multiplying the **whole** of a sum by $x$ when only one part is resonant.

## Recognising resonance quickly

Compare the "root" of the forcing with the roots of the auxiliary equation **before** differentiating anything.

| Equation | Forcing root | Auxiliary roots | Trial |
| :--- | :-: | :-: | :--- |
| $y''-y=e^{x}$ | $1$ | $\pm1$ | $Axe^x$ |
| $y''-2y'+y=e^{x}$ | $1$ | $1,1$ | $Ax^2e^x$ |
| $y''+y=\cos x$ | $\pm i$ | $\pm i$ | $x(A\cos x+B\sin x)$ |
| $y''+y=\cos2x$ | $\pm2i$ | $\pm i$ | $A\cos2x+B\sin2x$ |
| $y''-2y'+2y=e^x\sin x$ | $1\pm i$ | $1\pm i$ | $xe^x(A\cos x+B\sin x)$ |

## A complete exam style solution

Solve $y''-y=2e^{x}$ with $y(0)=0$, $y'(0)=1$.

1. $y_c=C_1e^x+C_2e^{-x}$.
2. $1$ is a simple root, so take $y_p=Axe^x$.
3. $y_p'=A(1+x)e^x$ and $y_p''=A(2+x)e^x$.
4. $y_p''-y_p=2Ae^x=2e^x$, so $A=1$.
5. $y=C_1e^x+C_2e^{-x}+xe^x$.
6. $y(0)=C_1+C_2=0$. $y'(0)=C_1-C_2+1=1$.
7. $C_1=C_2=0$, so $y=xe^x$.

The initial conditions are applied to the **whole** solution. Applying them to $y_c$ alone would give the wrong constants.

## Practice set with full solutions

**P1.** $y''+4y=8x$.

1. $y_c=C_1\cos2x+C_2\sin2x$.
2. Trial $Ax+B$: $4Ax+4B=8x$, so $A=2$, $B=0$.
3. $y=y_c+2x$.

**P2.** $y''-y'-2y=4e^{3x}$.

1. Roots $2,-1$, and $3$ is not one of them.
2. Trial $Ae^{3x}$: $(9-3-2)A=4$, so $A=1$.
3. $y=C_1e^{2x}+C_2e^{-x}+e^{3x}$.

**P3.** $y''+2y'+y=2e^{-x}$.

1. $-1$ is a double root.
2. Trial $Ax^2e^{-x}$. With $y=e^{-x}u$ the equation is $u''=2$.
3. $u=x^2$, so $y=(C_1+C_2x+x^2)e^{-x}$.

**P4.** $y''+y=4x\cos x$. Give only the trial form.

1. Forcing root $\pm i$ equals the auxiliary roots, so multiply by $x$.
2. Trial $x\left[(Ax+B)\cos x+(Cx+D)\sin x\right]$.
3. Substituting gives $A=0$, $B=1$, $C=1$, $D=0$, so $y_p=x\cos x+x^2\sin x$.

## Understanding the ideas

**Why the modification rule works.** If the forcing $e^{kx}$ already solves the homogeneous equation, then substituting $Ae^{kx}$ gives zero, which can never equal $e^{kx}$. Multiplying by $x$ creates a term that survives: for a simple root, $(D-k)(D-r)\,xe^{kx}=(k-r)\,e^{kx}$.

The size of the response also shows this. Off resonance it is $\dfrac{1}{F(k)}e^{kx}$, with $F$ the auxiliary polynomial. As $k$ approaches a root, that number blows up, and the true solution changes shape to $xe^{kx}$.

**Formula for exponential forcing.** $y_p=\dfrac{e^{kx}}{F(k)}$ if $F(k)\ne0$; $\dfrac{xe^{kx}}{F'(k)}$ if $k$ is a simple root; $\dfrac{x^2e^{kx}}{F''(k)}$ if it is a double root.

## Exam notes

**Memorise**

- The trial table and the modification rule.
- The shift rule for $e^{kx}$.

**Likely questions**

1. **Trial for $y''-y=xe^x$.** $x(Ax+B)e^x$.
2. **Trial for $y''+4y=\sin2x$.** $x(A\cos2x+B\sin2x)$.
3. **Trial for $y''+y'=x$.** $x(Ax+B)$, since $0$ is a simple root.
4. **Why not for $\sec x$?** Its derivatives never close into a finite family.
