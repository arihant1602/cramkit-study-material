---
title: "First Order Non-linear PDEs: Forms F(p,q)=0 and F(z,p,q)=0"
summary: "Complete, singular and general integrals, and the methods for equations without x and y, or without x, y explicitly."
---

# First Order Non-linear PDEs: Forms F(p,q)=0 and F(z,p,q)=0

## 1. Kinds of solutions

For a first order PDE $F(x,y,z,p,q)=0$:

| Solution | Contains | How obtained |
| :--- | :--- | :--- |
| **Complete integral** | two arbitrary constants | by the method for the form |
| **Particular integral** | none | give the constants values |
| **Singular integral** | none, and not a particular case | eliminate $a,b$ from $\phi=0$, $\phi_a=0$, $\phi_b=0$ |
| **General integral** | an arbitrary function | put $b=g(a)$, eliminate $a$ with $\phi_a=0$ |

Geometrically, the singular integral is the **envelope** of the two parameter family of surfaces.

## 2. Form I: F(p,q) = 0

No $x,y,z$ appear.

**Idea:** take $p=a$ and $q=b$ constants. Then $dz=a\,dx+b\,dy$, so

$$z=ax+by+c,\qquad F(a,b)=0$$

Solve $F(a,b)=0$ for $b=\psi(a)$. The complete integral is $z=ax+\psi(a)\,y+c$.

- **Singular integral:** differentiating in $c$ gives $1=0$. There is **none**.
- **General integral:** $z=ax+\psi(a)y+g(a)$ with $0=x+\psi'(a)y+g'(a)$.

## 3. Form II: F(z,p,q) = 0

$x,y$ are absent.

**Idea:** look for $z=z(u)$ with $u=x+ay$. Then

$$p=\frac{dz}{du},\qquad q=a\,\frac{dz}{du}$$

The PDE becomes an ordinary differential equation in $z(u)$.

**Steps**

1. Put $p=z'$, $q=az'$.
2. Solve for $z'=\dfrac{dz}{du}$.
3. Separate and integrate: $\displaystyle\int\frac{dz}{z'}=u+b$.
4. Replace $u$ by $x+ay$.
5. Look for a singular integral, often $z=$ constant.

```mermaid
flowchart LR
    A["F(z,p,q)=0"] --> B["u = x + a y"]
    B --> C["ODE in z(u)"]
    C --> D["Separate and integrate"]
    D --> E["Complete integral"]
```

## 4. Worked examples: form I

### Example 1 (easy)

Solve $pq=1$.

1. $ab=1$, so $b=1/a$ with $a\ne0$.
2. $z=ax+\dfrac ya+c$.
3. Check: $p=a$, $q=1/a$, product $1$.

### Example 2: quadratic relation

Solve $p^2+q^2=npq$, with $\vert n\vert\ge2$.

1. $b^2-nab+a^2=0$, so $b=\dfrac{a\left(n\pm\sqrt{n^2-4}\right)}{2}$.
2. $z=ax+\dfrac a2\left(n\pm\sqrt{n^2-4}\right)y+c$.

### Example 3: square roots

Solve $\sqrt p+\sqrt q=1$.

1. $\sqrt b=1-\sqrt a$, so $b=(1-\sqrt a)^2$, with $0\le a\le1$.
2. $z=ax+(1-\sqrt a)^2y+c$.

### Example 4: rational relation

Solve $2p-3q=pq$.

1. $2a-3b=ab$, so $b=\dfrac{2a}{a+3}$, $a\ne-3$.
2. $z=ax+\dfrac{2a}{a+3}\,y+c$.
3. Singular integral: none.

## 5. Worked examples: form II

### Example 5: sum of squares

Solve $p^2+q^2=z^2$.

1. $(1+a^2)z'^2=z^2$, so $z'=\dfrac{z}{\sqrt{1+a^2}}$.
2. $\ln z=\dfrac{u}{\sqrt{1+a^2}}+\ln C$.
3. $z=C\exp\!\left(\dfrac{x+ay}{\sqrt{1+a^2}}\right)$.
4. The sign of the root can be absorbed by $a$ and the direction of $u$. In the form $z=Ce^{\alpha x+\beta y}$ the condition is $\alpha^2+\beta^2=1$.
5. $z=0$ satisfies the PDE and is obtained with $C=0$, so there is no separate singular integral.

### Example 6: product form

Solve $p(1+q)=qz$.

1. $z'(1+az')=az'z$.
2. For $z'\ne0$: $1+az'=az$, so $z'=\dfrac{az-1}{a}$.
3. $\dfrac{a\,dz}{az-1}=du$, so $\ln(az-1)=u+b$.
4. $\ln(az-1)=x+ay+b$.

### Example 7 (exam level): with a root

Solve $z^2(p^2+q^2+1)=1$.

1. $z^2\left[(1+a^2)z'^2+1\right]=1$.
2. $z'=\dfrac{\sqrt{1-z^2}}{z\sqrt{1+a^2}}$.
3. $\displaystyle\int\frac{z\,dz}{\sqrt{1-z^2}}=\frac{u+b}{\sqrt{1+a^2}}$, so $-\sqrt{1-z^2}=\dfrac{u+b}{\sqrt{1+a^2}}$.
4. Squaring: $(x+ay+b)^2=(1+a^2)(1-z^2)$.
5. **Singular integral:** $z=\pm1$. Then $p=q=0$ and $z^2=1$, which satisfies the PDE.

### Example 8: fourth degree in p

Solve $q^2=z^2p^2(1-p^2)$.

1. $a^2z'^2=z^2z'^2(1-z'^2)$.
2. For $z'\ne0$: $z'^2=1-\dfrac{a^2}{z^2}$, so $z'=\dfrac{\sqrt{z^2-a^2}}{z}$.
3. $\displaystyle\int\frac{z\,dz}{\sqrt{z^2-a^2}}=u+b$, so $\sqrt{z^2-a^2}=u+b$.
4. $z^2-a^2=(x+ay+b)^2$.
5. $z=0$ also satisfies the PDE: it is a singular solution.

### Example 9: cubes

Solve $p^3+q^3=27z$.

1. $(1+a^3)z'^3=27z$, so $z'=\dfrac{3z^{1/3}}{(1+a^3)^{1/3}}$.
2. $\displaystyle\int z^{-1/3}dz=\frac32z^{2/3}=\frac{3(u+b)}{(1+a^3)^{1/3}}$.
3. $z^{2/3}=\dfrac{2(u+b)}{(1+a^3)^{1/3}}$.
4. Cube both sides: $(1+a^3)\,z^2=8(x+ay+b)^3$.
5. $z=0$ is a singular solution.

## 6. Checking a solution

Always differentiate the answer and substitute. For Example 8:

1. From $z^2=a^2+(x+ay+b)^2$: $zp=u+b$ and $zq=a(u+b)$.
2. So $p=(u+b)/z$ and $q=ap$.
3. $1-p^2=a^2/z^2$, so $z^2p^2(1-p^2)=a^2p^2=q^2$. $\checkmark$

## 7. MATLAB lab

```matlab
% not runnable (MATLAB lab command, needs Symbolic Math Toolbox)
syms x y a b
z = sqrt((x + a*y + b)^2 + a^2);
p = diff(z, x);  q = diff(z, y);
simplify(q^2 - z^2*p^2*(1 - p^2))   % 0
```

## 8. Common mistakes

- Treating $a$ and $b$ in $F(a,b)=0$ as independent. Only one of them is free, plus $c$.
- Writing $q=z'$ instead of $az'$.
- Losing the second constant after integrating.
- Claiming a singular integral for $F(p,q)=0$.
- Dividing by $z'$ without noting that $z=$ constant may be a solution.

## Why the substitution u = x + ay works

When $x$ and $y$ do not appear, shifting a solution in $x$ or $y$ gives another solution. A travelling profile $z=f(x+ay)$ respects this symmetry: its level lines are the parallel lines $x+ay=$ constant. The constant $a$ is the first arbitrary constant, and the constant of integration $b$ is the second.

## A complete exam style solution

Find the complete, singular and general integrals of $p^2+q^2=4$.

1. This is form I with $a^2+b^2=4$, so $b=\sqrt{4-a^2}$, $|a|\le2$.
2. **Complete:** $z=ax+\sqrt{4-a^2}\,y+c$.
3. A neat form is $a=2\cos\alpha$, giving $z=2x\cos\alpha+2y\sin\alpha+c$.
4. **Singular:** $\partial/\partial c$ gives $1=0$, so none.
5. **General:** put $c=g(\alpha)$: $z=2x\cos\alpha+2y\sin\alpha+g(\alpha)$ together with $0=-2x\sin\alpha+2y\cos\alpha+g'(\alpha)$.
6. Taking $g=0$: $\tan\alpha=y/x$, so $z=\pm2\sqrt{x^2+y^2}$, a cone. Check: $p^2+q^2=4$.

## Practice set with full solutions

**P1.** $p^3-q^3=0$.

1. $a^3=b^3$, so $b=a$ for real values.
2. $z=a(x+y)+c$.

**P2.** $p^2+q=1$.

1. $b=1-a^2$.
2. $z=ax+(1-a^2)y+c$.

**P3.** $z=p^2+q^2$.

1. $(1+a^2)z'^2=z$.
2. $\dfrac{dz}{\sqrt z}=\dfrac{du}{\sqrt{1+a^2}}$.
3. $2\sqrt z=\dfrac{u+b}{\sqrt{1+a^2}}$.
4. $4(1+a^2)z=(x+ay+b)^2$.
5. $z=0$ is a singular solution.

**P4.** $pq=z$.

1. $az'^2=z$, with $a>0$.
2. $2\sqrt z=\dfrac{u+b}{\sqrt a}$.
3. $4az=(x+ay+b)^2$.

## Understanding the ideas

**Complete is not all.** A complete integral is only a two parameter family. Other solutions are built from it as envelopes, which is what the general and singular integrals are. In an exam, give the complete integral first and then whichever of the other two is asked.

## Exam notes

**Memorise**

- Form I: $z=ax+by+c$ with $F(a,b)=0$.
- Form II: $u=x+ay$, $p=z'$, $q=az'$.

**Likely questions**

1. **Complete integral of $p=q$.** $z=a(x+y)+c$.
2. **Complete integral of $p+q=pq$.** $z=ax+\dfrac{a}{a-1}y+c$.
3. **Solve $zpq=p+q$.** $z\,az'^2=(1+a)z'$ gives $azz'=1+a$, so $az^2=2(1+a)(x+ay+b)$.
4. **How many constants in a complete integral?** Two, the number of independent variables.
