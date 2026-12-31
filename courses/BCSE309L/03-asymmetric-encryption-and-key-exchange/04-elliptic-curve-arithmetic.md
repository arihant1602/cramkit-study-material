---
title: "Elliptic Curve Arithmetic"
summary: "Curves over prime fields, listing points, point addition, doubling and scalar multiplication."
---

# Elliptic Curve Arithmetic

## The idea in plain language

The points on a certain kind of curve can be "added" to give another point on the curve. Adding a point to itself many times is easy; finding how many times it was added is very hard.

## Definition

Over $GF(p)$, $p>3$:

$$E_p(a,b):\; y^2 \equiv x^3 + ax + b \pmod p,\qquad 4a^3+27b^2 \not\equiv 0 \pmod p$$

The points satisfying it, plus the **point at infinity** $O$, form an abelian group.

## Group rules

For $P=(x_1,y_1)$, $Q=(x_2,y_2)$:

- $P + O = P$
- $-P = (x_1, -y_1 \bmod p)$, and $P + (-P) = O$

**Slope**

$$\lambda = \begin{cases} \dfrac{y_2-y_1}{x_2-x_1} & P \ne Q \\[2mm] \dfrac{3x_1^2+a}{2y_1} & P = Q \end{cases} \pmod p$$

**Sum** $R=(x_3,y_3)$:

$$x_3 = \lambda^2 - x_1 - x_2,\qquad y_3 = \lambda(x_1 - x_3) - y_1 \pmod p$$

Division means multiply by the modular inverse.

On a real curve, addition draws a line through $P$ and $Q$, takes the third intersection and reflects it in the x axis.

## Listing all points

For each $x$, compute $r = x^3+ax+b \bmod p$. If $r$ is a square mod $p$, there are two points $(x, \pm y)$; if $r=0$, one; else none.

Curve $y^2 = x^3+3x+5$ over $GF(17)$. Squares mod 17 are $0,1,2,4,8,9,13,15,16$, with roots: $1\to 1,16$; $2\to6,11$; $4\to2,15$; $8\to5,12$; $9\to3,14$; $13\to8,9$; $15\to7,10$; $16\to4,13$.

| x | r | points | x | r | points |
|---|---|---|---|---|---|
| 0 | 5 | none | 9 | 13 | (9,8) (9,9) |
| 1 | 9 | (1,3) (1,14) | 10 | 15 | (10,7) (10,10) |
| 2 | 2 | (2,6) (2,11) | 11 | 9 | (11,3) (11,14) |
| 3 | 7 | none | 12 | 1 | (12,1) (12,16) |
| 4 | 13 | (4,8) (4,9) | 13 | 14 | none |
| 5 | 9 | (5,3) (5,14) | 14 | 3 | none |
| 6 | 1 | (6,1) (6,16) | 15 | 8 | (15,5) (15,12) |
| 7 | 12 | none | 16 | 1 | (16,1) (16,16) |
| 8 | 14 | none | | | |

22 points plus $O$ gives order **23**. Since 23 is prime, every point other than $O$ generates the group.

## Worked example: doubling and adding

$G = (1,3)$, $a=3$, $p=17$.

**$2G$:** $\lambda = \frac{3\cdot1+3}{2\cdot3} = \frac66 = 1$. $x_3 = 1 - 2 = -1 \equiv 16$. $y_3 = 1(1-16)-3 = -18 \equiv 16$. So $2G = (16,16)$.

**$3G = 2G + G$:** $\lambda = \frac{3-16}{1-16} = \frac{4}{2} = 2$. $x_3 = 4 - 16 - 1 = -13 \equiv 4$. $y_3 = 2(16-4) - 16 = 8$. So $3G = (4,8)$.

**Multiples of $G$**

| k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kG | (1,3) | (16,16) | (4,8) | (11,3) | (5,14) | (9,9) | (15,12) | (10,7) |

| k | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|
| kG | (2,6) | (6,16) | (12,16) | (12,1) | (6,1) | (2,11) | (10,10) | (15,5) |

$23G = O$, and $-G = 22G = (1,14)$.

## Scalar multiplication

Use **double and add** (like square and multiply). For $13G$: $13=1101_2$: $G \to 2G \to 3G \to 6G \to 12G \to 13G$.

```python
def add(P, Q, a=3, p=17):
    if P is None: return Q
    if Q is None: return P
    if P[0] == Q[0] and (P[1] + Q[1]) % p == 0: return None
    if P == Q: l = (3 * P[0] ** 2 + a) * pow(2 * P[1], -1, p) % p
    else: l = (Q[1] - P[1]) * pow(Q[0] - P[0], -1, p) % p
    x = (l * l - P[0] - Q[0]) % p
    return (x, (l * (P[0] - x) - P[1]) % p)

R = None
for k in range(1, 8):
    R = add(R, (1, 3))
print(R)  # (15, 12)
```

## Second example: find $b$, list points, negate

A curve $y^2 = x^3+2x+b \pmod{11}$ passes through $P=(5,3)$. Then $9 \equiv 125+10+b$, so $b \equiv 9-135 \equiv 6$.

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| $x^3+2x+6$ | 6 | 9 | 7 | 6 | 1 | 9 | 3 | 0 | 6 | 5 | 3 |

Squares mod 11 are $0,1,3,4,5,9$. The points are $(1,3), (1,8), (4,1), (4,10), (5,3), (5,8), (6,5), (6,6), (7,0), (9,4), (9,7), (10,5), (10,6)$, so with $O$ the order is 14.

Multiples of $P$: $2P=(1,8)$, $3P=(10,6)$, $4P=(10,5)$, $5P=(1,3)$, $6P=(5,8)$, $7P=O$. So $P$ has order 7, and $-P = (5,8) = 6P$.

## Common mistakes

- Using the addition slope for doubling.
- Forgetting $a$ in $3x_1^2+a$.
- Leaving negative coordinates.
- Forgetting $O$ when counting points.

## Exam notes

**Memorise**

- [ ] Both slope formulas and $x_3, y_3$

**Likely questions**

1. **Negative of $(4,8)$ mod 17?**
   $(4,9)$.
2. **Is $(2,6)$ on $y^2=x^3+3x+5$ mod 17?**
   $36 \equiv 2$ and $8+6+5=19\equiv2$. Yes.
3. **Order of a point?**
   The smallest $n$ with $nP=O$.
4. **What is the identity element?**
   The point at infinity $O$.
5. **What is $P+Q$ when $x$ is equal and $y$ opposite?**
   $O$.
