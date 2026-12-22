---
title: "Lagrange Linear Equation Pp + Qq = R"
summary: "Solving quasi-linear first order PDEs through auxiliary equations, by grouping and by multipliers."
---

# Lagrange Linear Equation Pp + Qq = R

## 1. The equation

$$P\,p+Q\,q=R,\qquad P,Q,R \text{ functions of } x,y,z$$

It is linear in $p$ and $q$ (quasi-linear overall).

**Theorem.** If $u(x,y,z)=c_1$ and $v(x,y,z)=c_2$ are two independent solutions of the **auxiliary (subsidiary) equations**

$$\frac{dx}{P}=\frac{dy}{Q}=\frac{dz}{R}$$

then the general solution is $\phi(u,v)=0$, or equivalently $u=f(v)$.

**Why:** the vector $(P,Q,R)$ is tangent to the solution surface, because the surface normal is $(p,q,-1)$ and $(P,Q,R)\cdot(p,q,-1)=0$. So the surface is made of the curves that follow $(P,Q,R)$, and $u,v$ are constant on each curve.

## 2. Ways to find u and v

| Method | When | How |
| :--- | :--- | :--- |
| Grouping | two ratios involve only two variables | solve that ODE directly |
| Substitution | one solution found | use it to remove a variable |
| Multipliers $(l,m,n)$ with $lP+mQ+nR=0$ | symmetry | then $l\,dx+m\,dy+n\,dz=0$ |
| Exact combination | numerator is the differential of the denominator | each ratio equals $\dfrac{l\,dx+m\,dy+n\,dz}{lP+mQ+nR}$ |

**Standard multipliers to try:** $(1,1,1)$, $(x,y,z)$, $\left(\dfrac1x,\dfrac1y,\dfrac1z\right)$, $(x,-y,-z)$.

**Checking:** $u$ is correct exactly when $P\,u_x+Q\,u_y+R\,u_z=0$.

## 3. Worked examples

### Example 1 (easy)

Solve $xp+yq=z$.

1. $\dfrac{dx}{x}=\dfrac{dy}{y}=\dfrac{dz}{z}$.
2. From the first pair: $u=x/y$. From the second: $v=y/z$.
3. $\phi\left(\dfrac xy,\dfrac yz\right)=0$.

### Example 2: square roots

Solve $p\sqrt x+q\sqrt y=\sqrt z$.

1. $\dfrac{dx}{\sqrt x}=\dfrac{dy}{\sqrt y}$ gives $\sqrt x-\sqrt y=c_1$.
2. $\dfrac{dy}{\sqrt y}=\dfrac{dz}{\sqrt z}$ gives $\sqrt y-\sqrt z=c_2$.
3. $\phi(\sqrt x-\sqrt y,\;\sqrt y-\sqrt z)=0$.

### Example 3: multipliers

Solve $x(y-z)\,p+y(z-x)\,q=z(x-y)$.

1. $P+Q+R=0$, so $dx+dy+dz=0$: $u=x+y+z$.
2. With $(1/x,1/y,1/z)$: $(y-z)+(z-x)+(x-y)=0$, so $\ln x+\ln y+\ln z$ is constant: $v=xyz$.
3. $\phi(x+y+z,\;xyz)=0$.

### Example 4: a second symmetric type

Solve $x(y^2-z^2)\,p+y(z^2-x^2)\,q=z(x^2-y^2)$.

1. Multipliers $(x,y,z)$: $x^2(y^2-z^2)+y^2(z^2-x^2)+z^2(x^2-y^2)=0$, so $u=x^2+y^2+z^2$.
2. Multipliers $(1/x,1/y,1/z)$: the sum is $0$, so $v=xyz$.
3. $\phi(x^2+y^2+z^2,\;xyz)=0$.

### Example 5: reduce then integrate

Solve $y^2p-xyq=x(z-2y)$.

1. $\dfrac{dx}{y^2}=\dfrac{dy}{-xy}$ gives $x\,dx+y\,dy=0$, so $u=x^2+y^2$.
2. $\dfrac{dy}{-xy}=\dfrac{dz}{x(z-2y)}$ gives $\dfrac{dz}{dy}+\dfrac zy=2$.
3. Linear ODE with integrating factor $y$: $(zy)'=2y$, so $v=yz-y^2$.
4. $\phi(x^2+y^2,\;yz-y^2)=0$.

### Example 6: constant vector multipliers

Solve $(mz-ny)\,p+(nx-lz)\,q=ly-mx$.

1. Multipliers $(l,m,n)$ give zero: $u=lx+my+nz$.
2. Multipliers $(x,y,z)$ give zero: $v=x^2+y^2+z^2$.
3. $\phi(lx+my+nz,\;x^2+y^2+z^2)=0$. These surfaces are built from circles about the axis $(l,m,n)$.

### Example 7 (exam level): differences

Solve $(x^2-yz)\,p+(y^2-zx)\,q=z^2-xy$.

1. $dx-dy$ over $P-Q=(x-y)(x+y+z)$.
2. $dy-dz$ over $Q-R=(y-z)(x+y+z)$.
3. So $\dfrac{d(x-y)}{x-y}=\dfrac{d(y-z)}{y-z}$, giving $u=\dfrac{x-y}{y-z}$.
4. Multipliers $(1,1,1)$ and $(x,y,z)$: $x\,dx+y\,dy+z\,dz$ over $(x+y+z)(x^2+y^2+z^2-xy-yz-zx)$, and $dx+dy+dz$ over $x^2+y^2+z^2-xy-yz-zx$.
5. So $x\,dx+y\,dy+z\,dz=(x+y+z)\,d(x+y+z)$, giving $v=xy+yz+zx$.
6. $\phi\left(\dfrac{x-y}{y-z},\;xy+yz+zx\right)=0$.

### Example 8: quadratic coefficients

Solve $(z^2-2yz-y^2)\,p+x(y+z)\,q=x(y-z)$.

1. Multipliers $(x,y,z)$ give zero: $u=x^2+y^2+z^2$.
2. From the last two ratios: $(y-z)\,dy=(y+z)\,dz$.
3. $y\,dy-(z\,dy+y\,dz)-z\,dz=0$, so $v=y^2-2yz-z^2$.
4. $\phi(x^2+y^2+z^2,\;y^2-2yz-z^2)=0$.

### Example 9: forcing on the right

Solve $p-q=\ln(x+y)$.

1. $\dfrac{dx}{1}=\dfrac{dy}{-1}=\dfrac{dz}{\ln(x+y)}$.
2. $u=x+y=c_1$.
3. Then $dz=\ln c_1\,dx$, so $z-x\ln(x+y)=c_2$.
4. $z=x\ln(x+y)+f(x+y)$.

### Example 10: tangent term

Solve $p+3q=5z+\tan(y-3x)$.

1. $\dfrac{dx}{1}=\dfrac{dy}{3}=\dfrac{dz}{5z+\tan(y-3x)}$.
2. $u=y-3x=c_1$.
3. $dx=\dfrac{dz}{5z+\tan c_1}$ gives $5x-\ln\left(5z+\tan(y-3x)\right)=c_2$.
4. $\phi\left(y-3x,\;5x-\ln(5z+\tan(y-3x))\right)=0$.

## 4. Given a curve: particular surface

To find the surface through a curve, write $u,v$ on the curve with a parameter, find the relation between them, and put it back.

### Example 11

Solve $xp+yq=z$ through the circle $x^2+y^2=1$, $z=1$.

1. $u=x/z$, $v=y/z$ are invariants.
2. On the circle $z=1$: $u=x$, $v=y$, so $u^2+v^2=1$.
3. Surface: $x^2+y^2=z^2$, a cone.

## 5. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y z
P = x*(y - z);  Q = y*(z - x);  R = z*(x - y);
u = x*y*z;
simplify(P*diff(u,x) + Q*diff(u,y) + R*diff(u,z))   % 0
```

## 6. Common mistakes

- Using $u$ and $v$ that depend on each other.
- Writing $u+v=c$ as the answer instead of $\phi(u,v)=0$.
- Multipliers with $lP+mQ+nR\ne0$ treated as zero.
- Forgetting to use the first invariant when integrating the second (and forgetting to put it back at the end).

## A way to choose multipliers

1. Look for a variable missing from a pair of ratios. If found, integrate that pair first.
2. Otherwise add or subtract $P,Q,R$ and look for a common factor.
3. Try $lP+mQ+nR=0$ with $(1,1,1)$, then $(x,y,z)$, then $(1/x,1/y,1/z)$.
4. If $(1/x,1/y,1/z)$ works, the invariant is a product of powers.
5. Verify both invariants with $Pu_x+Qu_y+Ru_z=0$. This takes a minute and catches sign errors.

## A complete exam style solution

Solve $(y+z)\,p+(z+x)\,q=x+y$.

1. $\dfrac{dx}{y+z}=\dfrac{dy}{z+x}=\dfrac{dz}{x+y}$.
2. $dx-dy$ over $y-x$, so this ratio is $-\dfrac{d(x-y)}{x-y}$.
3. $dy-dz$ over $z-y$, which is $-\dfrac{d(y-z)}{y-z}$.
4. Equating: $\ln(x-y)-\ln(y-z)$ is constant, so $u=\dfrac{x-y}{y-z}$.
5. $dx+dy+dz$ over $2(x+y+z)$ equals $-\dfrac{d(x-y)}{x-y}$.
6. $\tfrac12\ln(x+y+z)+\ln(x-y)$ is constant, so $v=(x-y)^2(x+y+z)$.
7. $\phi\left(\dfrac{x-y}{y-z},\;(x-y)^2(x+y+z)\right)=0$.

## Practice set with full solutions

**P1.** $2p+3q=1$.

1. $\dfrac{dx}{2}=\dfrac{dy}{3}=\dfrac{dz}{1}$.
2. $u=3x-2y$, $v=x-2z$.
3. $\phi(3x-2y,\;x-2z)=0$.

**P2.** $yp-xq=0$.

1. $x\,dx+y\,dy=0$ and $dz=0$.
2. $z=f(x^2+y^2)$: surfaces of revolution.

**P3.** $x^2p+y^2q=z^2$.

1. $\dfrac{dx}{x^2}=\dfrac{dy}{y^2}$ gives $\dfrac1x-\dfrac1y=c_1$.
2. $\dfrac{dy}{y^2}=\dfrac{dz}{z^2}$ gives $\dfrac1y-\dfrac1z=c_2$.
3. $\phi\left(\dfrac1x-\dfrac1y,\;\dfrac1y-\dfrac1z\right)=0$.

**P4.** $p+q=z$.

1. $x-y=c_1$.
2. $dz/z=dx$ gives $ze^{-x}=c_2$.
3. $z=e^{x}f(x-y)$.

## Understanding the ideas

**Characteristic curves.** The auxiliary equations describe a family of curves in space. The curves are fixed by $u=c_1$ and $v=c_2$. A solution surface is any one parameter bundle of them, and choosing the bundle means choosing a relation $\phi(u,v)=0$. A given boundary curve selects which curves are in the bundle.

## Exam notes

**Memorise**

- Auxiliary equations and $\phi(u,v)=0$.
- The standard multiplier sets.

**Likely questions**

1. **Solve $p+q=1$.** $\phi(x-y,\;x-z)=0$.
2. **Solve $yzp+zxq=xy$.** $\phi(x^2-y^2,\;x^2-z^2)=0$.
3. **Solve $x^2p+y^2q=(x+y)z$.** $\phi\left(\dfrac1x-\dfrac1y,\;\dfrac{x-y}{z}\right)=0$.
4. **Solve $xp-yq=y^2-x^2$.** $\phi\left(xy,\;z+\dfrac{x^2+y^2}{2}\right)=0$.
