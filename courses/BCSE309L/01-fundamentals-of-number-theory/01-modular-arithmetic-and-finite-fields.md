---
title: "Modular Arithmetic and Finite Fields"
summary: "Congruences, fast exponentiation, groups, rings, fields, GF(p) and GF(2^n) arithmetic."
---

# Modular Arithmetic and Finite Fields

## The idea in plain language

Cryptography works with a fixed set of numbers that wraps around, like a clock. On a 12 hour clock, 10 + 5 is 3. Working "mod n" keeps every number small, and some operations become easy to do but very hard to undo.

## Congruence

$a \equiv b \pmod n$ means $n$ divides $a-b$. The value $a \bmod n$ is the remainder in $\{0,1,\dots,n-1\}$.

For negative numbers, add multiples of $n$ until the result is in range: $-17 \bmod 5 = 3$ because $-17 = 5(-4) + 3$.

### Properties

| Rule | Statement |
|---|---|
| Addition | $(a+b) \bmod n = ((a \bmod n)+(b \bmod n)) \bmod n$ |
| Subtraction | $(a-b) \bmod n = ((a \bmod n)-(b \bmod n)) \bmod n$ |
| Multiplication | $(ab) \bmod n = ((a \bmod n)(b \bmod n)) \bmod n$ |
| Cancellation | $ab \equiv ac$ implies $b \equiv c$ only if $\gcd(a,n)=1$ |
| Inverse | $a^{-1} \bmod n$ exists only if $\gcd(a,n)=1$ |

Cancellation failure: $6\times3 \equiv 6\times7 \equiv 2 \pmod 8$ but $3 \not\equiv 7$, because $\gcd(6,8)=2$.

## Fast modular exponentiation (square and multiply)

To compute $b^e \bmod m$, write $e$ in binary. Start with $r=1$. For each bit from the left: square $r$; if the bit is 1, also multiply by $b$. Reduce mod $m$ after each step.

### Worked example: $11^{213} \bmod 101$

$213 = 11010101_2$.

| Bit | After squaring | After multiply (if bit is 1) |
|---|---|---|
| 1 | 1 | 11 |
| 1 | 20 | 18 |
| 0 | 21 | 21 |
| 1 | 37 | 3 |
| 0 | 9 | 9 |
| 1 | 81 | 83 |
| 0 | 21 | 21 |
| 1 | 37 | 3 |

So $11^{213} \bmod 101 = 3$.

```python
def power(b, e, m):
    r = 1
    for bit in bin(e)[2:]:
        r = r * r % m
        if bit == "1":
            r = r * b % m
    return r

print(power(11, 213, 101))  # 3
```

The cost is about $\log_2 e$ squarings and at most as many multiplications.

## Groups, rings and fields

| Structure | Operations | Requirements |
|---|---|---|
| Group | one | closure, associativity, identity, inverse |
| Abelian group | one | group and commutative |
| Ring | $+$ and $\times$ | abelian group under $+$; $\times$ closed, associative, distributes over $+$ |
| Commutative ring | | ring with commutative $\times$ |
| Integral domain | | commutative ring with 1 and no zero divisors |
| Field | | integral domain where every nonzero element has a multiplicative inverse |

A **cyclic group** has a **generator** $g$ whose powers give every element.

Examples:

- $(\mathbb{Z}, +)$ is an abelian group. $\mathbb{Z}$ with $+$ and $\times$ is a ring and an integral domain, but not a field (2 has no integer inverse).
- $\mathbb{Z}_8$ is a commutative ring, not a field: $2\times4 \equiv 0$, so it has zero divisors.
- $\mathbb{Z}_7$ is a field. Inverses: $1\to1, 2\to4, 3\to5, 4\to2, 5\to3, 6\to6$.
- The set of even integers is a ring without a multiplicative identity.

## Finite fields

A finite field has order $p^n$ for a prime $p$. It is written $GF(p^n)$.

### GF(p)

Integers $0$ to $p-1$ with arithmetic mod $p$. Every nonzero element has an inverse.

### GF(2^n)

Elements are polynomials of degree below $n$ with coefficients 0 or 1, written as $n$ bit strings.

- **Addition and subtraction** are XOR.
- **Multiplication** is polynomial multiplication reduced modulo a fixed **irreducible polynomial** of degree $n$.

Note that $\mathbb{Z}_{2^n}$ is not a field (2 has no inverse), which is why the polynomial construction is needed.

#### GF(2^3) with $x^3+x+1$

With generator $g = x = 010$:

| Power | $g^0$ | $g^1$ | $g^2$ | $g^3$ | $g^4$ | $g^5$ | $g^6$ |
|---|---|---|---|---|---|---|---|
| Value | 001 | 010 | 100 | 011 | 110 | 111 | 101 |

To multiply $110 \times 101$: $g^4 \cdot g^6 = g^{10} = g^{10 \bmod 7} = g^3 = 011$.

#### GF(2^8) as used in AES

The modulus is $m(x) = x^8+x^4+x^3+x+1$ (hex `11B`). Multiplying by $x$ (byte `02`) is the **xtime** operation: shift left one bit; if the bit shifted out was 1, XOR with `1B`.

Worked: `57` times `83`. Write `83` $= 80 \oplus 02 \oplus 01$. Repeated xtime on `57` gives `57`, `AE`, `47`, `8E`, `07`, `0E`, `1C`, `38` for multipliers `01` to `80`. So

$$57 \times 83 = 57 \oplus AE \oplus 38 = C1$$

## Common mistakes

- Giving a negative remainder.
- Cancelling a factor that is not coprime to the modulus.
- Saying $\mathbb{Z}_n$ is always a field. It is only when $n$ is prime.
- Using ordinary addition with carries in $GF(2^n)$.

## Exam notes

**Memorise**

- [ ] Group, ring, field axioms
- [ ] $\mathbb{Z}_n$ is a field exactly when $n$ is prime
- [ ] Square and multiply
- [ ] AES modulus $x^8+x^4+x^3+x+1$ and xtime

**Likely questions**

1. **Does $\mathbb{Z}_6$ form a field?**
   No. $2\times3 \equiv 0$, so 2 and 3 have no inverses. It is a commutative ring.
2. **Compute $5^{13} \bmod 23$.**
   $13 = 1101_2$: $5, 10, 8, 21$. Answer 21.
3. **Add `A5` and `3C` in GF(2^8).**
   XOR gives `99`.
4. **What is a zero divisor?**
   A nonzero $a$ with $ab \equiv 0$ for a nonzero $b$, such as 4 in $\mathbb{Z}_8$.
5. **How many elements has $GF(2^8)$?**
   256, each one a byte.
