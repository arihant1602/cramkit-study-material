---
title: "Chinese Remainder Theorem"
summary: "Solving simultaneous congruences, including ones with coefficients, and why CRT speeds up RSA."
---

# Chinese Remainder Theorem

## The idea in plain language

If you know the remainders of a number for several coprime moduli, you can rebuild the number (up to the product of the moduli).

## Statement

Let $m_1,\dots,m_k$ be **pairwise coprime**, $M = \prod m_i$. The system $x \equiv a_i \pmod{m_i}$ has exactly one solution mod $M$:

$$x = \sum_{i=1}^{k} a_i M_i y_i \bmod M,\qquad M_i = \frac{M}{m_i},\quad y_i = M_i^{-1} \bmod m_i$$

It works because $M_i y_i$ is 1 mod $m_i$ and 0 mod every other modulus.

## Steps

1. Check the moduli are pairwise coprime.
2. Compute $M$ and each $M_i$.
3. Find each inverse $y_i$ (reduce $M_i$ mod $m_i$ first).
4. Sum and reduce mod $M$.
5. Verify every congruence.

## Worked example 1

$x \equiv 2 \pmod 3$, $x \equiv 4 \pmod 7$, $x \equiv 6 \pmod{11}$. $M = 231$.

| $i$ | $a_i$ | $m_i$ | $M_i$ | $M_i \bmod m_i$ | $y_i$ | $a_i M_i y_i$ |
|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 77 | 2 | 2 | 308 |
| 2 | 4 | 7 | 33 | 5 | 3 | 396 |
| 3 | 6 | 11 | 21 | 10 | 10 | 1260 |

Sum $= 1964$, and $1964 \bmod 231 = 116$. Check: $116 \bmod 3 = 2$, $\bmod 7 = 4$, $\bmod 11 = 6$.

## Worked example 2: coefficients on $x$

Solve $3x \equiv 5 \pmod 7$, $5x \equiv 3 \pmod 8$, $4x \equiv 7 \pmod 9$.

First clear each coefficient by multiplying by its inverse:

- $3^{-1} \bmod 7 = 5$, so $x \equiv 25 \equiv 4 \pmod 7$.
- $5^{-1} \bmod 8 = 5$, so $x \equiv 15 \equiv 7 \pmod 8$.
- $4^{-1} \bmod 9 = 7$, so $x \equiv 49 \equiv 4 \pmod 9$.

Now $M=504$.

| $a_i$ | $m_i$ | $M_i$ | $y_i$ | term |
|---|---|---|---|---|
| 4 | 7 | 72 | 4 | 1152 |
| 7 | 8 | 63 | 7 | 3087 |
| 4 | 9 | 56 | 5 | 1120 |

Sum $=5359$, $5359 \bmod 504 = 319$. Check: $319 \bmod 7 = 4$, $\bmod 8 = 7$, $\bmod 9 = 4$.

## Worked example 3: word problem

"Tied in bundles of 5, 1 stick is left; in bundles of 8, 3 are left. Find the smallest count." Here $x \equiv 1 \pmod 5$, $x\equiv 3 \pmod 8$, $M=40$. $M_1 = 8, y_1 = 2$; $M_2=5, y_2=5$. $x = 1\cdot8\cdot2 + 3\cdot5\cdot5 = 91 \equiv 11 \pmod{40}$.

## Code

```python
from math import prod

def crt(a, m):
    M = prod(m)
    return sum(ai * (M // mi) * pow(M // mi, -1, mi) for ai, mi in zip(a, m)) % M

print(crt([2, 4, 6], [3, 7, 11]))  # 116
print(crt([4, 7, 4], [7, 8, 9]))   # 319
```

## Non coprime moduli

If $\gcd(m_i,m_j) = g > 1$, a solution exists only if $a_i \equiv a_j \pmod g$. For example $x\equiv1 \pmod 4$ and $x \equiv 2 \pmod 6$ has none, because one says $x$ is odd and the other even. When consistent, substitute: $x = a_1 + m_1 t$ and solve for $t$.

## Use in cryptography

RSA decryption with $p$ and $q$ computes $C^{d \bmod (p-1)} \bmod p$ and $C^{d \bmod (q-1)} \bmod q$ and combines them by CRT. This is about four times faster than working mod $n$.

## Checking your work quickly

- Each term $a_i M_i y_i$ must be congruent to $a_i$ mod $m_i$ and to 0 mod the other moduli.
- If one $a_i$ is 0, that term drops out, so there is no need to find its inverse.
- A negative $a_i$ is fine; reduce the final sum into the range 0 to $M-1$.

For two moduli there is a shortcut: write $x = a_1 + m_1 t$ and solve the second congruence for $t$. For $x\equiv1 \pmod 5$, $x\equiv3\pmod 8$: $1+5t\equiv3 \pmod 8$, so $5t\equiv2$, $t \equiv 5\cdot2 = 10 \equiv 2$, $x = 11$.

## Common mistakes

- Skipping the coprimality check.
- Using CRT before removing coefficients of $x$.
- Taking $M_i^{-1}$ mod $M$ instead of mod $m_i$.
- Stopping at the big sum without reducing mod $M$.

## Exam notes

**Memorise**

- [ ] $x = \sum a_i M_i y_i \bmod M$

**Likely questions**

1. **$x\equiv2 \pmod 5$, $x\equiv3 \pmod 7$.**
   $x = 17 \pmod{35}$.
2. **What condition guarantees a unique solution mod $M$?**
   Pairwise coprime moduli.
3. **All solutions of worked example 1?**
   $x = 116 + 231k$.
4. **Solve $x\equiv1 \pmod 2$, $x\equiv2\pmod3$.**
   $x = 5 \pmod 6$.
5. **Why is CRT faster for RSA?**
   It works with numbers half as long, and cost grows roughly with the cube of the length.
