---
title: "Applications of Number System"
summary: "Divisibility, factors, HCF and LCM, trailing zeros and highest powers, and conversion between bases."
---

# Applications of Number System

## Divisibility rules

| Divisor | Test | Why |
| --- | --- | --- |
| 2, 5, 10 | last digit | $10$ is a multiple of 2 and 5 |
| 4 (8) | last two (three) digits | $100 = 4 \times 25$, $1000 = 8 \times 125$ |
| 3, 9 | digit sum | $10 \equiv 1$ |
| 11 | alternating digit sum from the right | $10 \equiv -1$ |
| 6, 12, 15 | co-prime parts (2 and 3, 3 and 4, 3 and 5) | factors share nothing |
| 7 | subtract twice the last digit from the rest | $10t + u \equiv 0$ iff $t - 2u \equiv 0$ |

## HCF and LCM

- HCF: product of common primes with **lowest** powers. LCM: all primes with **highest** powers.
- For two numbers: HCF x LCM $=$ product.
- **Euclid:** $\gcd(a, b) = \gcd(b, a \bmod b)$, because a common divisor of $a, b$ also divides $a - qb$.

| Word problem | Use |
| --- | --- |
| Largest tile, largest group size | HCF |
| Bells ringing together again, smallest number divisible by all | LCM |
| Largest divisor leaving the same remainder $r$ from $a, b$ | $\gcd(a-r, b-r)$ |

## Factors

If $N = p^a q^b r^c$:

- Number of factors $(a+1)(b+1)(c+1)$.
- Sum of factors $\dfrac{p^{a+1}-1}{p-1}\cdot\dfrac{q^{b+1}-1}{q-1}\cdot\dfrac{r^{c+1}-1}{r-1}$.
- Square factors: use only even powers.

## Highest power of a prime in $n!$

$$E_p(n!) = \left\lfloor \frac np \right\rfloor + \left\lfloor \frac n{p^2} \right\rfloor + \left\lfloor \frac n{p^3} \right\rfloor + \cdots$$

Multiples of $p$ give one factor each, multiples of $p^2$ a second, and so on. **Trailing zeros** of $n!$ $= E_5(n!)$, since 2s are more plentiful.

## Bases

- To decimal: multiply each digit by its place value.
- From decimal: divide repeatedly by the base, read remainders upwards.
- Binary to octal or hex: group bits in threes or fours.

## Solved problems

1. **Missing digit, 9:** $5d4$ divisible by 9 needs $9 + d$ divisible by 9, so $d = 0$ or $9$.
2. **Missing digit, 11:** $7d2$: $2 - d + 7 = 9 - d$ divisible by 11, so $d = 9$.
3. **Factors of 360:** 24 factors, sum $15 \times 13 \times 6 = 1170$, square factors 4 (1, 4, 9, 36).
4. **HCF:** of 1134, 1344, 1512 is 42.
5. **Bells:** ring every 12, 18, 30 s. Together after $\text{lcm} = 180$ s.
6. **Same remainder:** largest number dividing 245 and 1029 leaving 5 and 9: $\gcd(240, 1020) = 60$.
7. **Largest 4-digit number** divisible by 12, 15, 18: $\text{lcm} = 180$, $9999 - 99 = 9900$.
8. **Trailing zeros:** $100!$: $20 + 4 = 24$. $1000!$: $200 + 40 + 8 + 1 = 249$.
9. **Highest power of 3 in $50!$:** $16 + 5 + 1 = 22$.
10. **Highest power of 12 in $100!$ (placement level):** $E_2 = 97$ and $E_3 = 48$. $12 = 2^2 \cdot 3$, so $\min(\lfloor 97/2 \rfloor, 48) = 48$.
11. **Difference of squares:** $481^2 - 19^2 = (481-19)(481+19) = 462 \times 500 = 231000$.
12. **Bases:** $156_{10} = 10011100_2 = 234_8 = 9C_{16}$; $110111_2 = 55$; $325_7 = 3 \times 49 + 2 \times 7 + 5 = 166$.

```python
n = 156
print(bin(n), oct(n), hex(n))
print(int("110111", 2), int("325", 7))
```

```text
0b10011100 0o234 0x9c
55 166
```

## Practice set

1. HCF of 84 and 126.
2. Number of factors of 100.
3. Trailing zeros of $50!$.
4. Remainder when 12345678 is divided by 11.

**Answers:** 1) 42. 2) 9. 3) 12. 4) 4.

## Extra worked problems

1. **Co-primes:** numbers from 1 to 60 co-prime to 60: $\varphi(60) = 16$.
2. **Euclid:** $\gcd(391, 299)$: $391 = 299 + 92$, $299 = 3 \times 92 + 23$, $92 = 4 \times 23$. HCF **23**.
3. **LCM with remainder:** least number leaving 5 on division by 8, 12, 15: $\text{lcm} = 120$, answer **125**.
4. **Divisible by none:** numbers from 1 to 200 not divisible by 2, 3 or 5: $200 - (100 + 66 + 40 - 33 - 20 - 13 + 6) = 54$.

## Why the 7 test works

$10t + u$ and $t - 2u$ are linked by $10(t - 2u) = (10t + u) - 21u$. Since 21 is a multiple of 7 and 10 shares no factor with 7, one is divisible exactly when the other is.

## Common mistakes

- Using LCM where HCF is needed.
- HCF x LCM $=$ product for **three** numbers (it fails).
- Counting trailing zeros as $n/5$ only.
- Testing divisibility by 12 with 2 and 6 (not co-prime).

## Exam notes

**Memorise:** divisibility tests, factor formulas, Legendre's sum for $E_p$.

**Likely questions**

- *HCF and LCM are 6 and 180, one number is 30. The other?* 36.
- *Is 1 prime?* No.
- *Zeros in $25!$?* 6.
