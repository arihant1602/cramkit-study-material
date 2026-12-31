---
title: "Fermat's and Euler's Theorems"
summary: "Prime numbers, Euler's totient function and using the two theorems to reduce large powers."
---

# Fermat's and Euler's Theorems

## The idea in plain language

Powers taken mod $n$ repeat in a cycle. Fermat and Euler tell you a length after which the value returns to 1, so a huge exponent can be replaced by a small one.

## Primes and factorisation

A prime $p > 1$ has no divisors except 1 and itself. Every integer above 1 factors uniquely into primes.

## Euler's totient $\phi(n)$

$\phi(n)$ is the count of integers in $[1, n]$ coprime to $n$.

| Case | Formula |
|---|---|
| $p$ prime | $\phi(p) = p-1$ |
| prime power | $\phi(p^k) = p^k - p^{k-1}$ |
| $\gcd(m,n)=1$ | $\phi(mn) = \phi(m)\phi(n)$ |
| general | $\phi(n) = n\prod_{p \mid n}\left(1-\frac1p\right)$ |

Worked: $5400 = 2^3 \cdot 3^3 \cdot 5^2$.

$$\phi(5400) = (8-4)(27-9)(25-5) = 4 \cdot 18 \cdot 20 = 1440$$

## Fermat's little theorem

If $p$ is prime and $p \nmid a$:

$$a^{p-1} \equiv 1 \pmod p$$

The form $a^p \equiv a \pmod p$ holds for every $a$.

**Proof sketch.** The numbers $a, 2a, \dots, (p-1)a$ mod $p$ are all different and nonzero, so they are $1$ to $p-1$ in some order. Multiplying them: $a^{p-1}(p-1)! \equiv (p-1)!$. Cancel $(p-1)!$, which is coprime to $p$.

### Worked example: $3^{302} \bmod 23$

$3^{22} \equiv 1$. $302 = 22 \times 13 + 16$, so $3^{302} \equiv 3^{16}$.

$3^2 = 9$, $3^4 = 81 \equiv 12$, $3^8 \equiv 144 \equiv 6$, $3^{16} \equiv 36 \equiv 13$.

**Answer: 13.**

### Inverse by Fermat

$a^{-1} \equiv a^{p-2} \pmod p$. For $p=11$, $4^{-1} = 4^9 \bmod 11 = 3$, and $4 \times 3 = 12 \equiv 1$.

## Euler's theorem

If $\gcd(a,n)=1$:

$$a^{\phi(n)} \equiv 1 \pmod n$$

Fermat is the case $n = p$. This theorem is why RSA decryption works.

### Worked example: $7^{222} \bmod 40$

$\gcd(7,40)=1$ and $\phi(40) = \phi(8)\phi(5) = 4 \cdot 4 = 16$. $222 = 16 \times 13 + 14$.

$7^2 = 49 \equiv 9$, $7^4 \equiv 81 \equiv 1$. So $7^{14} = 7^{12}\cdot 7^2 \equiv 9$.

**Answer: 9.**

### Solving a power congruence

Solve $x^{5} \equiv 2 \pmod{35}$ with $\gcd(x,35)=1$. $\phi(35)=24$ and $5 \times 5 = 25 \equiv 1 \pmod{24}$, so raise both sides to the 5th power:

$$x \equiv x^{25} \equiv 2^{5} = 32 \pmod{35}$$

Check: $32 \equiv -3$, and $(-3)^5 = -243 \equiv -243 + 245 = 2$.

### Last digits

"Last two digits of $a^b$" means $a^b \bmod 100$. $\phi(100)=40$, so for $\gcd(a,100)=1$ reduce $b$ mod 40. For $3^{83}$: $3^{83} \equiv 3^3 = 27$.

## Method for any big power

```mermaid
flowchart TD
    A["Compute a^b mod n"] --> B{"gcd of a and n is 1?"}
    B -- yes --> C["Reduce b mod phi of n"]
    C --> D["Square and multiply the small power"]
    B -- no --> E["Square and multiply directly or use CRT"]
```

## More worked reductions

| Problem | Reduce exponent | Small power | Answer |
|---|---|---|---|
| $5^{123} \bmod 19$ | $123 \bmod 18 = 15$ | $5^{15} \bmod 19$ | 7 |
| $7^{100} \bmod 13$ | $100 \bmod 12 = 4$ | $7^4 = 2401$ | 9 |
| $2^{90} \bmod 13$ | $90 \bmod 12 = 6$ | $2^6 = 64$ | 12 |
| $17^{341} \bmod 100$ | $341 \bmod 40 = 21$ | $17^{21} \bmod 100$ | 17 |
| $23^{1002} \bmod 41$ | $1002 \bmod 40 = 2$ | $529 \bmod 41$ | 37 |

For a **sum** of powers, reduce each term separately and add the results mod $n$.

### Listing coprime integers

For $n = 14$: $\phi(14) = 1\cdot6 = 6$ and the integers are $1,3,5,9,11,13$. For $n = 24$: $\phi(24) = \phi(8)\phi(3) = 8$, namely $1,5,7,11,13,17,19,23$.

## Common mistakes

- Reducing the exponent mod $n$ instead of mod $\phi(n)$.
- Using $\phi(n)=n-1$ for composite $n$.
- Using $\phi(p^2) = (p-1)^2$. It is $p(p-1)$.
- Applying the theorems when $a$ and $n$ share a factor.

## Exam notes

**Memorise**

- [ ] $a^{p-1}\equiv1$, $a^{\phi(n)}\equiv1$
- [ ] Totient formulas
- [ ] $\phi(pq) = (p-1)(q-1)$

**Likely questions**

1. **Find $\phi(360)$.**
   $360=2^3 3^2 5$: $4 \cdot 6 \cdot 4 = 96$.
2. **Find $2^{100} \bmod 13$.**
   $100 \bmod 12 = 4$, $2^4 = 16 \equiv 3$.
3. **State Euler's theorem.**
   For coprime $a,n$, $a^{\phi(n)} \equiv 1 \pmod n$.
4. **Is $a^{p-1}\equiv1$ when $p$ divides $a$?**
   No, it is 0.
5. **Find $\phi(77)$.**
   $6\times10 = 60$.
