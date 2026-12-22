---
title: "Formation of Partial Differential Equations"
summary: "Building a PDE by eliminating arbitrary constants or arbitrary functions, with order, degree and linearity."
---

# Formation of Partial Differential Equations

## 1. Basics

A **partial differential equation** (PDE) involves an unknown function of two or more variables and its partial derivatives. For $z=z(x,y)$ the standard shorthand is

$$p=z_x,\quad q=z_y,\quad r=z_{xx},\quad s=z_{xy},\quad t=z_{yy}$$

| Term | Meaning |
| :--- | :--- |
| Order | order of the highest derivative |
| Degree | power of that highest derivative, once the equation is polynomial in derivatives |
| Linear | $z$ and its derivatives occur to the first power and are not multiplied together |
| Quasi-linear | linear in the highest derivatives, for example $z\,p+q=1$ |
| Non-linear | for example $pq=z$ |

## 2. Two ways to form a PDE

| You are given | Eliminate by |
| :--- | :--- |
| a family with arbitrary **constants** | differentiating partially in $x$ and in $y$ |
| a relation with arbitrary **functions** | differentiating and cancelling the function and its derivatives |

**Counting rule for constants** (two independent variables):

- Constants equal to $2$: we usually get a **first order** PDE, from the equations for $z$, $p$, $q$.
- Constants fewer than $2$: first order, possibly more than one PDE.
- Constants more than $2$: a **higher order** PDE is needed.

For **functions**: one arbitrary function usually gives a first order PDE, two give a second order one.

### Method for constants

1. Write the relation.
2. Differentiate with respect to $x$ (treat $y$ constant, $z$ depends on $x$).
3. Differentiate with respect to $y$.
4. Eliminate the constants between the three equations.

### Method for functions

- For $z=f(u)$ with $u(x,y,z)$: $p=f'(u)\,(u_x+u_z p)$ and $q=f'(u)\,(u_y+u_z q)$. Divide to remove $f'$.
- For $\phi(u,v)=0$: the gradients of $u$ and $v$, taken along the surface, are dependent:

$$\begin{vmatrix}u_x+u_zp & v_x+v_zp\\ u_y+u_zq & v_y+v_zq\end{vmatrix}=0$$

Expanding always gives the Lagrange form $Pp+Qq=R$ with $P=\dfrac{\partial(u,v)}{\partial(y,z)}$, $Q=\dfrac{\partial(u,v)}{\partial(z,x)}$, $R=\dfrac{\partial(u,v)}{\partial(x,y)}$.

## 3. Worked examples: constants

### Example 1 (easy)

Eliminate $a,b$ from $z=ax^2+by^2$.

1. $p=2ax$, so $a=p/(2x)$.
2. $q=2by$, so $b=q/(2y)$.
3. $z=\dfrac{p}{2x}x^2+\dfrac{q}{2y}y^2$, that is $xp+yq=2z$.

### Example 2: cones

Eliminate $a,b$ from $(x-a)^2+(y-b)^2=z^2\cot^2\alpha$, where $\alpha$ is fixed.

1. Differentiate in $x$: $2(x-a)=2zp\cot^2\alpha$.
2. In $y$: $2(y-b)=2zq\cot^2\alpha$.
3. Substitute: $z^2\cot^4\alpha\,(p^2+q^2)=z^2\cot^2\alpha$.
4. For $z\ne0$: $p^2+q^2=\tan^2\alpha$.

### Example 3: spheres with centre in a plane

Eliminate $h,k$ from $(x-h)^2+(y-k)^2+z^2=\lambda^2$, $\lambda$ fixed.

1. $x-h+zp=0$ and $y-k+zq=0$.
2. So $(zp)^2+(zq)^2+z^2=\lambda^2$.
3. $z^2(p^2+q^2+1)=\lambda^2$.

### Example 4: a logarithmic family

Eliminate $a,b$ from $\ln(az-1)=x+ay+b$.

1. In $x$: $\dfrac{ap}{az-1}=1$.
2. In $y$: $\dfrac{aq}{az-1}=a$, so $q=az-1$.
3. From step 1, $ap=az-1=q$, so $a=q/p$.
4. Then $q=\dfrac{qz}{p}-1$, that is $p(q+1)=qz$.

### Example 5 (exam level): three constants

Eliminate $a,b,c$ from $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$.

1. In $x$: $\dfrac{x}{a^2}+\dfrac{zp}{c^2}=0$. (i)
2. In $y$: $\dfrac{y}{b^2}+\dfrac{zq}{c^2}=0$. (ii)
3. Differentiate (i) again in $x$: $\dfrac1{a^2}+\dfrac{p^2+zr}{c^2}=0$.
4. From (i), $\dfrac1{a^2}=-\dfrac{zp}{c^2x}$.
5. Substituting and multiplying by $c^2x$: $-zp+x(p^2+zr)=0$.
6. **PDE:** $x\,z\,z_{xx}+x\,z_x^2-z\,z_x=0$.

Two other equivalent choices exist (from $y$, or from the mixed derivative), since three constants give more equations than needed.

## 4. Worked examples: functions

### Example 6: a surface of revolution

Eliminate $f$ from $z=f(x^2+y^2)$.

1. $p=2x\,f'$ and $q=2y\,f'$.
2. Divide: $\dfrac pq=\dfrac xy$, so $yp-xq=0$.

### Example 7: z on both sides

Eliminate $f$ from $z=f(x^2+y^2+z^2)$.

1. $p=f'\cdot(2x+2zp)$.
2. $q=f'\cdot(2y+2zq)$.
3. Divide: $p(y+zq)=q(x+zp)$.
4. The terms $zpq$ cancel: $yp-xq=0$.

### Example 8: implicit argument

Eliminate $\psi$ from $\psi(z-x-y)=xy$.

1. In $x$: $\psi'\cdot(p-1)=y$.
2. In $y$: $\psi'\cdot(q-1)=x$.
3. Divide: $\dfrac{p-1}{q-1}=\dfrac yx$, so $x(p-1)=y(q-1)$.

### Example 9: two arbitrary functions

Eliminate $f,g$ from $z=f(x+at)+g(x-at)$.

1. $z_{xx}=f''+g''$.
2. $z_{tt}=a^2f''+a^2g''$.
3. So $z_{tt}=a^2z_{xx}$, the **wave equation**.

### Example 10: two functions of parabolas

Eliminate $f,g$ from $z=f(x^2-y)+g(x^2+y)$.

1. $z_x=2x(f'+g')$.
2. $z_{xx}=2(f'+g')+4x^2(f''+g'')$.
3. $z_y=-f'+g'$ and $z_{yy}=f''+g''$.
4. Since $2(f'+g')=z_x/x$: $z_{xx}=\dfrac{z_x}{x}+4x^2z_{yy}$.

### Example 11: a function of two expressions

Eliminate $\phi$ from $\phi(x^2+y^2+z^2,\;z^2-2xy)=0$.

1. $u=x^2+y^2+z^2$: along the surface $u_x=2(x+zp)$, $u_y=2(y+zq)$.
2. $v=z^2-2xy$: $v_x=2(zp-y)$, $v_y=2(zq-x)$.
3. Determinant zero: $(x+zp)(zq-x)=(y+zq)(zp-y)$.
4. Expand and cancel $z^2pq$: $z(x+y)(q-p)=x^2-y^2$.
5. For $x+y\ne0$: $z(p-q)=y-x$.

## 5. Common mistakes

- Treating $z$ as a constant while differentiating. Write $zp$ or $zq$.
- Stopping while a constant or $f'$ is still present.
- Using first derivatives only when there are three constants.
- Dividing by a factor that may vanish without saying so.

## Why differentiation removes what is arbitrary

A two constant family $z=\phi(x,y,a,b)$ gives three equations: itself, $p=\phi_x$ and $q=\phi_y$. Two of them determine $a$ and $b$, and the third becomes a relation among $x,y,z,p,q$. That relation is true for **every** member of the family, so it is the PDE.

The reverse step, solving the PDE, can recover more surfaces than the original family: the singular and general integrals.

## A complete exam style solution

Form the PDE of all spheres of radius $5$ whose centres lie on the plane $z=0$, then verify it.

1. The family is $(x-a)^2+(y-b)^2+z^2=25$.
2. In $x$: $2(x-a)+2zp=0$, so $x-a=-zp$.
3. In $y$: $y-b=-zq$.
4. Substitute: $z^2p^2+z^2q^2+z^2=25$.
5. **PDE:** $z^2(p^2+q^2+1)=25$. It is first order, second degree, non-linear.
6. Verify with $z=\sqrt{25-x^2-y^2}$: $p=-x/z$, $q=-y/z$, so $z^2(p^2+q^2+1)=x^2+y^2+z^2=25$.

Note that the planes $z=\pm5$ also satisfy the PDE. They touch every sphere of the family: that is the singular integral.

## Practice set with full solutions

**P1.** Eliminate $a,b$ from $z=(x^2+a)(y^2+b)$.

1. $p=2x(y^2+b)$ and $q=2y(x^2+a)$.
2. Multiply: $pq=4xy(x^2+a)(y^2+b)$.
3. $pq=4xyz$.

**P2.** Eliminate $a,b$ from $z=ax+a^2y^2+b$.

1. $p=a$ and $q=2a^2y$.
2. $q=2yp^2$.

**P3.** Eliminate $f$ from $z=e^{y}f(x+y)$.

1. $p=e^yf'$.
2. $q=e^yf+e^yf'=z+p$.
3. $q-p=z$.

**P4.** Eliminate $f$ from $z=f(y/x)$.

1. $p=-\dfrac{y}{x^2}f'$ and $q=\dfrac1xf'$.
2. $xp+yq=0$.

**P5.** Eliminate $f,g$ from $z=f(x)+g(y)+xy$.

1. $p=f'(x)+y$.
2. Differentiate in $y$: $s=z_{xy}=1$.

## Understanding the ideas

**Constants against functions.** An ODE's general solution carries constants. A PDE's carries whole functions, because integrating with respect to $x$ leaves an unknown function of $y$. For example $z_{xy}=0$ gives $z=f(x)+g(y)$.

## Exam notes

**Memorise**

- $p,q,r,s,t$.
- Determinant condition for $\phi(u,v)=0$.
- Two arbitrary functions lead to second order.

**Likely questions**

1. **Form the PDE from $z=ax+by+ab$.** $a=p$, $b=q$: $z=px+qy+pq$.
2. **From $z=f(x-y)$.** $p+q=0$.
3. **From $z=(x+a)(y+b)$.** $p=y+b$, $q=x+a$: $z=pq$.
4. **Order of the PDE from $z=f(x)+g(y)$.** $z_{xy}=0$, second order.
