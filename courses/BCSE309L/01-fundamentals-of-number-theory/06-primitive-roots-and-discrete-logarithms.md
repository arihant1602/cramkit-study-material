---
title: "Primitive Roots and Discrete Logarithms"
summary: "Order of an element, finding primitive roots, the discrete logarithm problem and baby-step giant-step."
---

# Primitive Roots and Discrete Logarithms

## The idea in plain language

Some numbers, when raised to successive powers mod $p$, visit every nonzero value before repeating. Such a number is a primitive root. Going from exponent to value is fast; going back is the discrete logarithm, which is very hard for large $p$.

## Order and primitive root

The **order** of $a$ mod $n$ (with $\gcd(a,n)=1$) is the smallest $k>0$ with $a^k \equiv 1$. The order divides $\phi(n)$.

$g$ is a **primitive root** mod $n$ if its order is $\phi(n)$. Primitive roots exist only for $n = 1, 2, 4, p^k, 2p^k$ ($p$ an odd prime). When they exist there are $\phi(\phi(n))$ of them.

## Test for a primitive root mod $p$

Factor $p-1$. Then $g$ is a primitive root if and only if $g^{(p-1)/q} \not\equiv 1$ for every prime factor $q$ of $p-1$.

For $p=13$: $12 = 2^2\cdot3$, so test exponents 6 and 4.

- $g=2$: $2^6 = 64 \equiv 12$, $2^4 = 16 \equiv 3$. Neither is 1, so 2 is a primitive root.
- $g=3$: $3^6 \equiv 1$. Not a primitive root (its order is 3).

## Full power table mod 13

| $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $2^k$ | 2 | 4 | 8 | 3 | 6 | 12 | 11 | 9 | 5 | 10 | 7 | 1 |
| $3^k$ | 3 | 9 | 1 | 3 | 9 | 1 | 3 | 9 | 1 | 3 | 9 | 1 |
| $4^k$ | 4 | 3 | 12 | 9 | 10 | 1 | 4 | 3 | 12 | 9 | 10 | 1 |
| $5^k$ | 5 | 12 | 8 | 1 | 5 | 12 | 8 | 1 | 5 | 12 | 8 | 1 |

$\phi(12) = 4$, and the four primitive roots of 13 are **2, 6, 7, 11**. Once you have one root $g$, the others are $g^k$ with $\gcd(k,12)=1$: $2^1, 2^5=6, 2^7=11, 2^{11}=7$.

### Composite modulus

For $n=14$, $\phi(14)=6$. The powers of 3 are $3, 9, 13, 11, 5, 1$, so 3 is a primitive root of 14. The other is $3^5 = 5$.

## Discrete logarithm

For primitive root $g$ mod $p$ and $b \not\equiv 0$, the unique $x \in [0, p-2]$ with $g^x \equiv b$ is $x = \operatorname{dlog}_{g,p}(b)$.

Properties (note the modulus is $p-1$):

$$\operatorname{dlog}(ab) \equiv \operatorname{dlog}a + \operatorname{dlog}b \pmod{p-1}$$
$$\operatorname{dlog}(a^r) \equiv r\operatorname{dlog}a \pmod{p-1}$$

### Using the table

Solve $2^x \equiv 9 \pmod{13}$: from the table, $x = 8$.

Solve $7x^{3} \equiv 4 \pmod{13}$ with base 2: $\operatorname{dlog}7 = 11$, $\operatorname{dlog}4 = 2$. So $11 + 3y \equiv 2 \pmod{12}$, $3y \equiv 3 \pmod{12}$, giving $y \equiv 1, 5, 9$. So $x = 2, 6, 5$. Check $x=2$: $7\cdot8 = 56 \equiv 4$.

## Baby-step giant-step

To solve $g^x \equiv b \pmod p$: set $m = \lceil\sqrt{p-1}\rceil$, list $g^j$ for $j<m$, then compute $b(g^{-m})^i$ until it appears in the list. Then $x = im + j$. Time and memory are about $\sqrt p$.

**Example:** $2^x \equiv 18 \pmod{29}$, $m=6$.

Baby steps $j=0..5$: $1,2,4,8,16,3$.

$2^6 \equiv 6$, so $2^{-6} \equiv 5$ (since $6\cdot5=30\equiv1$).

Giant steps: $i=0$: 18 (not in list). $i=1$: $18\cdot5 = 90 \equiv 3 = 2^5$. So $x = 6+5 = 11$. Check: $2^{11} = 2048 \equiv 18$.

## Why cryptography cares

Diffie-Hellman, ElGamal and DSA are safe because no efficient classical algorithm is known for large well chosen $p$. The best general methods (index calculus, number field sieve) are sub exponential, which is why $p$ must be 2048 bits or more. Shor's algorithm on a large quantum computer would break it.

## Common mistakes

- Reducing exponents mod $p$ instead of mod $p-1$.
- Listing only powers up to the first 1 and then miscounting primitive roots.
- Assuming every modulus has a primitive root (8 has none: every odd number squares to 1).

## Exam notes

**Memorise**

- [ ] Primitive root test with exponents $(p-1)/q$
- [ ] Count is $\phi(\phi(n))$

**Likely questions**

1. **Is 5 a primitive root of 11?**
   No. $5^5 = 3125 \equiv 1 \pmod{11}$.
2. **Primitive roots of 9?**
   $\phi(9)=6$; they are 2 and 5.
3. **Why is the discrete log a one way function?**
   Exponentiation takes about $\log x$ multiplications, but no efficient inverse is known.
4. **Order of 3 mod 13?**
   3, since $3^3 = 27 \equiv 1$.
5. **How many primitive roots does 29 have?**
   $\phi(28) = 12$.
