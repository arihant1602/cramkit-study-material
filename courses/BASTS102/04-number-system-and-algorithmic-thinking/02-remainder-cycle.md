---
title: "Remainder Cycle and Modular Arithmetic"
summary: "Remainder cycles, negative remainders, Fermat, Euler and Wilson theorems, and simultaneous remainders."
---

# Remainder Cycle and Modular Arithmetic

## The idea

$a \equiv b \pmod m$ means $a$ and $b$ leave the same remainder on division by $m$, that is $m$ divides $a - b$.

You may replace any number by its remainder **inside sums, differences and products**:

$$(a + b) \bmod m = ((a \bmod m) + (b \bmod m)) \bmod m$$

$$(ab) \bmod m = ((a \bmod m)(b \bmod m)) \bmod m$$

**Why:** write $a = pm + r$, $b = qm + s$. Then $ab = m(pqm + ps + qr) + rs$. Only $rs$ matters.

Division is **not** allowed in general.

## Method: find the cycle

Compute remainders of $a, a^2, a^3, \ldots$ until one repeats.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| $2^n \bmod 7$ | 2 | 4 | 1 | 2 | 4 | 1 |

Cycle length 3, so $2^{100} \bmod 7$ uses $100 \bmod 3 = 1$: remainder 2.

## Shortcuts

| Tool | Statement | Why or condition |
| --- | --- | --- |
| Negative remainder | $17 \equiv -1 \pmod{18}$ | $(-1)^n$ is trivial |
| Aim for 1 | find $a^k \equiv 1$ | then exponent reduces mod $k$ |
| Fermat | $a^{p-1} \equiv 1 \pmod p$ | $p$ prime, $p$ does not divide $a$ |
| Euler | $a^{\varphi(m)} \equiv 1 \pmod m$ | $\gcd(a, m) = 1$ |
| Wilson | $(p-1)! \equiv -1 \pmod p$ | $p$ prime |
| $x^n - a^n$ | divisible by $x - a$ | factor theorem |

**Why Fermat holds:** the numbers $a, 2a, \ldots, (p-1)a$ leave the remainders $1, \ldots, p-1$ in some order (no two are equal mod $p$). Multiplying them all gives $a^{p-1}(p-1)! \equiv (p-1)!$, and $(p-1)!$ can be cancelled.

**Euler's totient:** $\varphi(n) = n\prod (1 - 1/p)$ over distinct primes $p$ of $n$. Example $\varphi(100) = 100 \times \frac12 \times \frac45 = 40$.

## Solved problems

### 1. Simple cycle (easy)

$2^{100} \bmod 7 = 2$ (table above). $2^{50} \bmod 7$: $50 \bmod 3 = 2$, so 4.

### 2. Cycle with 13

$3^3 = 27 \equiv 1 \pmod{13}$. $3^{50} = (3^3)^{16} \times 3^2 \equiv 9$.

### 3. Negative remainder

$17^{200} \bmod 18 = (-1)^{200} = 1$. And $25^{25} \bmod 26 = (-1)^{25} = -1 \equiv 25$.

### 4. Product

$1421 \times 1423 \times 1425 \pmod{12}$. Remainders 5, 7, 9. $5 \times 7 = 35 \equiv -1$, then $-9 \equiv 3$.

### 5. Fermat

$5^{120} \bmod 11$: $5^{10} \equiv 1$, so $(5^{10})^{12} \equiv 1$.

### 6. Factorials

$1! + 2! + \cdots + 49!$ mod 15: from $5!$ on each term is divisible by 15. $33 \bmod 15 = 3$.

### 7. Wilson

$16! \bmod 17 = 16$ (that is $-1$). For $15!$: $16! = 16 \times 15! \equiv -1 \times 15!$, so $15! \equiv 1$.

### 8. Big power mod 7

$10^{100}$: $10 \equiv 3$, and $3^6 \equiv 1$. $100 \bmod 6 = 4$, $3^4 = 81 \equiv 4$.

### 9. Two conditions

Smallest $x$ leaving 3 when divided by 5 and 4 when divided by 7. Numbers $\equiv 4 \pmod 7$: 4, 11, 18. The first $\equiv 3 \pmod 5$ is **18**. All solutions: $18 + 35k$.

### 10. Three conditions (placement level)

$x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$, $x \equiv 2 \pmod 7$.

- Mod 7 and 3 both give 2: $x \equiv 2 \pmod{21}$: 2, 23, 44.
- $23 \bmod 5 = 3$. Smallest **23**, general $23 + 105k$.

### 11. Tower

$32^{32^{32}} \bmod 7$: $32 \equiv 4$, and $4^3 = 64 \equiv 1$. Exponent $32^{32} \bmod 3 = 2^{32} \bmod 3 = 1$. So the remainder is **4**.

## Practice set

1. $4^{100} \bmod 9$.
2. $10! \bmod 11$.
3. $7^{222} \bmod 10$.
4. Smallest positive number leaving 1 on division by 4, 6 and 9 (greater than 1).

**Answers:** 1) $4^3 \equiv 1$, $4^{100} \equiv 4$. 2) 10. 3) 9. 4) $\text{lcm} = 36$, so 37.

## Extra worked problems

1. **$9^{100} \bmod 8$:** $9 \equiv 1$, so 1.
2. **$2^{89} \bmod 89$:** 89 is prime, $a^p \equiv a$, so 2.
3. **$6^{100} \bmod 7$:** $6 \equiv -1$, so 1.
4. **$100! \bmod 97$:** 97 is one of the factors, so 0.
5. **$3^{1000} \bmod 7$:** $3^6 \equiv 1$, $1000 \bmod 6 = 4$, $81 \equiv 4$.

## Which tool first

| Situation | Try |
| --- | --- |
| base is one less or more than the divisor | $\pm 1$ |
| prime divisor | Fermat |
| composite, co-prime | Euler or a short cycle |
| factorial | does the divisor appear as a factor |

## Common mistakes

- Using Fermat when the modulus is not prime.
- Using Euler when $\gcd(a, m) \ne 1$.
- Leaving a negative remainder as the final answer. Add $m$.
- Cancelling a common factor without also dividing the modulus.

## Exam notes

**Memorise:** remainder rules, Fermat, Euler, Wilson, $\varphi$ formula.

**Likely questions**

- *Remainder of $100!$ by 101?* 100.
- *$\varphi(36)$?* 12.
- *Why does a remainder sequence of powers repeat?* Only $m$ remainders exist and each determines the next.
