---
title: "Separable Form F(x,p)=G(y,q) and Clairaut Form"
summary: "Solving separable first order PDEs and Clairaut equations, with complete, singular and general integrals."
---

# Separable Form F(x,p)=G(y,q) and Clairaut Form

## 1. Form III: F(x,p) = G(y,q)

$z$ is absent, and the terms in $x,p$ can be moved to one side and those in $y,q$ to the other.

**Why it works:** the left side does not depend on $y$ (or $q$ as a function of $y$) and the right side does not depend on $x$. So we look for solutions where both equal a constant $k$.

**Steps**

1. Separate: $F(x,p)=G(y,q)=k$.
2. Solve $F(x,p)=k$ for $p=f_1(x,k)$.
3. Solve $G(y,q)=k$ for $q=f_2(y,k)$.
4. Integrate $dz=p\,dx+q\,dy$:

$$z=\int f_1(x,k)\,dx+\int f_2(y,k)\,dy+b$$

This is the complete integral, with constants $k,b$. There is **no singular integral**, since $\partial/\partial b$ gives $1=0$.

## 2. Form IV: Clairaut

$$z=px+qy+f(p,q)$$

**Complete integral:** simply replace $p\to a$, $q\to b$:

$$z=ax+by+f(a,b)$$

It is a family of **planes**.

**Singular integral:** differentiate the complete integral:

$$x+\frac{\partial f}{\partial a}=0,\qquad y+\frac{\partial f}{\partial b}=0$$

Solve for $a,b$ in terms of $x,y$ and substitute. This gives the surface that touches all the planes.

**General integral:** put $b=g(a)$ and eliminate $a$ between $z=ax+g(a)y+f(a,g(a))$ and its derivative in $a$.

**Why the complete integral works:** for $z=ax+by+f(a,b)$ we have $p=a$, $q=b$, so the equation is satisfied identically.

## 3. Worked examples: separable

### Example 1 (easy)

Solve $p-x^2=q+y^2$.

1. Both sides $=k$.
2. $p=k+x^2$, $q=k-y^2$.
3. $z=\dfrac{x^3}{3}+kx+ky-\dfrac{y^3}{3}+b$.

### Example 2: squares

Solve $p^2+q^2=x+y$.

1. $p^2-x=y-q^2=k$.
2. $p=\sqrt{x+k}$, $q=\sqrt{y-k}$.
3. $z=\dfrac23(x+k)^{3/2}+\dfrac23(y-k)^{3/2}+b$.

### Example 3: a logarithm

Solve $yp=2yx+\ln q$.

1. Divide by $y$: $p-2x=\dfrac{\ln q}{y}=k$.
2. $p=2x+k$, $q=e^{ky}$.
3. $z=x^2+kx+\dfrac{e^{ky}}{k}+b$, with $k\ne0$.

### Example 4: trigonometric

Solve $q\,(p-\cos x)=\cos y$.

1. $p-\cos x=\dfrac{\cos y}{q}=k$.
2. $p=k+\cos x$, $q=\dfrac{\cos y}{k}$.
3. $z=\sin x+kx+\dfrac{\sin y}{k}+b$.

### Example 5 (exam level): variable coefficients

Solve $p^2y(1+x^2)=qx^2$.

1. $\dfrac{p^2(1+x^2)}{x^2}=\dfrac qy=k^2$.
2. $p=\dfrac{kx}{\sqrt{1+x^2}}$, $q=k^2y$.
3. $z=k\sqrt{1+x^2}+\dfrac{k^2y^2}{2}+b$.

Choosing the constant as $k^2$ avoids square roots of the constant.

## 4. Worked examples: Clairaut

### Example 6 (easy): product

Solve $z=px+qy+pq$.

1. Complete: $z=ax+by+ab$.
2. Singular: $x+b=0$, $y+a=0$.
3. $a=-y$, $b=-x$: $z=-xy-xy+xy=-xy$.
4. Check: $p=-y$, $q=-x$, so $px+qy+pq=-2xy+xy=-xy$. $\checkmark$

### Example 7: sum of squares

Solve $z=px+qy+p^2+q^2$.

1. Complete: $z=ax+by+a^2+b^2$.
2. Singular: $x+2a=0$, $y+2b=0$.
3. $z=-\dfrac{x^2+y^2}{4}$, a paraboloid touching all the planes.

### Example 8: square root term

Solve $z=px+qy+\sqrt{1+p^2+q^2}$.

1. Complete: $z=ax+by+\sqrt{1+a^2+b^2}$.
2. Singular: $x=-\dfrac{a}{S}$, $y=-\dfrac{b}{S}$, where $S=\sqrt{1+a^2+b^2}$.
3. $x^2+y^2=\dfrac{a^2+b^2}{S^2}=1-\dfrac1{S^2}$, so $\dfrac1S=\sqrt{1-x^2-y^2}$.
4. $z=ax+by+S=-\dfrac{a^2+b^2}{S}+S=\dfrac1S$.
5. $z=\sqrt{1-x^2-y^2}$, that is $x^2+y^2+z^2=1$ with $z>0$.

### Example 9 (exam level): fourth degree term

Solve $z=px+qy+p^2q^2$.

1. Complete: $z=ax+by+a^2b^2$.
2. Singular: $x=-2ab^2$, $y=-2a^2b$.
3. Multiply: $xy=4(ab)^3$, so $ab=\left(\dfrac{xy}{4}\right)^{1/3}$.
4. $ax=-2a^2b^2$ and $by=-2a^2b^2$.
5. $z=-4(ab)^2+(ab)^2=-3\left(\dfrac{xy}{4}\right)^{2/3}$.

### Example 10: general integral

For $z=px+qy+pq$, take $b=a$.

1. $z=a(x+y)+a^2$.
2. Differentiate in $a$: $0=x+y+2a$, so $a=-\dfrac{x+y}{2}$.
3. $z=-\dfrac{(x+y)^2}{4}$.
4. Check: $p=q=-(x+y)/2$. Then $px+qy+pq=-\dfrac{(x+y)^2}{2}+\dfrac{(x+y)^2}{4}=z$. $\checkmark$

## 5. Disguised forms

Some equations become standard after a substitution.

| Expression | Substitution | New derivative |
| :--- | :--- | :--- |
| $p/z$, $q/z$ | $Z=\ln z$ | $Z_x=p/z$ |
| $px$, $qy$ | $X=\ln x$, $Y=\ln y$ | $z_X=px$ |
| $pz$, $qz$ | $Z=z^2$ | $Z_x=2zp$ |

### Example 11

Solve $x^2p^2+y^2q^2=1$.

1. $X=\ln x$, $Y=\ln y$ turns it into $z_X^2+z_Y^2=1$, form I.
2. $z=a\ln x+\sqrt{1-a^2}\,\ln y+c$.

## 6. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y a b
z = a*x + b*y + a*b;
S = solve([diff(z,a) == 0, diff(z,b) == 0], [a b]);
simplify(subs(z, [a b], [S.a S.b]))     % -x*y
```

## 7. Common mistakes

- Putting different constants on the two sides.
- Forgetting the additive constant $b$.
- Giving only the complete integral when the singular one is asked.
- Solving Clairaut by integrating. Just substitute $a,b$.

## Choosing the method

| First test | Form | Action |
| :--- | :--- | :--- |
| $z=px+qy+$ a function of $p,q$ only | Clairaut | replace $p,q$ by $a,b$ |
| only $p,q$ | I | $z=ax+by+c$ |
| $z,p,q$ only | II | $u=x+ay$ |
| $z$ absent and the variables split | III | set each side to $k$ |
| linear in $p,q$ with coefficients in $x,y,z$ | Lagrange | auxiliary equations |

## A complete exam style solution

Solve $p^2+x=q^2+y$.

1. Rearrange: $p^2+x=q^2+y=k$.
2. $p=\sqrt{k-x}$ and $q=\sqrt{k-y}$.
3. $dz=\sqrt{k-x}\,dx+\sqrt{k-y}\,dy$.
4. $\int\sqrt{k-x}\,dx=-\tfrac23(k-x)^{3/2}$.
5. $z=-\dfrac23\left[(k-x)^{3/2}+(k-y)^{3/2}\right]+b$.
6. Check: $p=(k-x)^{1/2}$, so $p^2+x=k$, and the same for $q$.

The solution exists where $x\le k$ and $y\le k$.

## Practice set with full solutions

**P1.** $p+q=\sin x+\sin y$.

1. $p-\sin x=\sin y-q=k$.
2. $z=-\cos x+kx-\cos y-ky+b$.

**P2.** $pq=xy$.

1. $\dfrac px=\dfrac yq=k$.
2. $p=kx$, $q=y/k$.
3. $z=\dfrac{kx^2}{2}+\dfrac{y^2}{2k}+b$.

**P3.** $p^2-q^2=x-y$.

1. $p^2-x=q^2-y=k$.
2. $z=\dfrac23(x+k)^{3/2}+\dfrac23(y+k)^{3/2}+b$.

**P4.** $z=px+qy-2\sqrt{pq}$.

1. Complete: $z=ax+by-2\sqrt{ab}$.
2. $x=\sqrt{b/a}$ and $y=\sqrt{a/b}$.
3. So $xy=1$ and no singular surface $z(x,y)$ over a region exists.

**P5.** $z=px+qy+2p$. Give the complete integral and say what the surfaces are.

1. This is Clairaut with $f(p,q)=2p$, so $z=a(x+2)+by$.
2. They are all the planes through the line $x=-2$, $z=0$.

## Understanding the ideas

**Envelope picture.** The Clairaut complete integral is a two parameter family of planes. Neighbouring planes intersect, and the surface they all touch is the singular integral. At the point of contact the surface and plane share $z$, $p$ and $q$, which is why the surface satisfies the same equation.

## Exam notes

**Memorise**

- Separation constant for form III.
- Clairaut complete integral and the two singular conditions.

**Likely questions**

1. **Complete integral of $z=px+qy+p/q$.** $z=ax+by+a/b$.
2. **Is $z=px+qy$ Clairaut?** Yes with $f=0$: $z=ax+by$.
3. **Solve $p+q=x+y$.** $z=\dfrac{x^2+y^2}{2}+k(x-y)+b$.
4. **What is the singular integral geometrically?** The envelope of the planes.
