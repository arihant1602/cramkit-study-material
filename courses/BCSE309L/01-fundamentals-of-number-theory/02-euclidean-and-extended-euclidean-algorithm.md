---
title: "Euclidean and Extended Euclidean Algorithm"
summary: "Finding the GCD, Bezout coefficients and modular inverses with a table."
---

# Euclidean and Extended Euclidean Algorithm

## The idea in plain language

The GCD of two numbers does not change if you replace the larger one by its remainder on dividing by the smaller. Repeat until the remainder is 0. The **extended** version also tracks how each remainder is built from the two starting numbers, which gives modular inverses.

## Definitions

- $\gcd(a,b)$: the largest integer dividing both. $a$ and $b$ are **coprime** if it is 1.
- **Bezout identity**: there are integers $s,t$ with $sa + tb = \gcd(a,b)$.
- **Multiplicative inverse** of $b$ mod $n$: $x$ with $bx \equiv 1 \pmod n$. It exists exactly when $\gcd(b,n)=1$.

## Euclidean algorithm

$$\gcd(a,b) = \gcd(b, a \bmod b), \qquad \gcd(a,0)=a$$

Example: $\gcd(1547, 560)$.

| Step | Division |
|---|---|
| 1 | $1547 = 2\times560 + 427$ |
| 2 | $560 = 1\times427 + 133$ |
| 3 | $427 = 3\times133 + 28$ |
| 4 | $133 = 4\times28 + 21$ |
| 5 | $28 = 1\times21 + 7$ |
| 6 | $21 = 3\times7 + 0$ |

So the GCD is 7.

## Extended Euclidean algorithm

Start with $r_1=a, r_2=b$, $s_1=1, s_2=0$, $t_1=0, t_2=1$. At each row, $q = \lfloor r_1/r_2 \rfloor$, then

$$r = r_1 - q r_2,\quad s = s_1 - q s_2,\quad t = t_1 - q t_2$$

and shift each pair along. Stop when $r_2 = 0$. Then $r_1$ is the GCD and $s_1, t_1$ are the Bezout coefficients.

### Worked example: inverse of 1234 mod 4321

| $q$ | $r_1$ | $r_2$ | $r$ | $s_1$ | $s_2$ | $s$ | $t_1$ | $t_2$ | $t$ |
|---|---|---|---|---|---|---|---|---|---|
| 3 | 4321 | 1234 | 619 | 1 | 0 | 1 | 0 | 1 | -3 |
| 1 | 1234 | 619 | 615 | 0 | 1 | -1 | 1 | -3 | 4 |
| 1 | 619 | 615 | 4 | 1 | -1 | 2 | -3 | 4 | -7 |
| 153 | 615 | 4 | 3 | -1 | 2 | -307 | 4 | -7 | 1075 |
| 1 | 4 | 3 | 1 | 2 | -307 | 309 | -7 | 1075 | -1082 |
| 3 | 3 | 1 | 0 | -307 | 309 | -1234 | 1075 | -1082 | 4321 |

At the end $r_1 = 1$, $s = 309$, $t = -1082$, so

$$309(4321) + (-1082)(1234) = 1$$

Taking mod 4321: $1234 \times (-1082) \equiv 1$. The inverse is $-1082 + 4321 = 3239$.

Check: $1234 \times 3239 = 3996926$, and $3996926 \bmod 4321 = 1$.

> [!TIP]
> For an inverse you only need the $t$ columns. Put the modulus in $r_1$ and the number in $r_2$; the answer is the final $t_1$, made positive.

### Second example: does an inverse exist?

For 9 mod 26:

| $q$ | $r_1$ | $r_2$ | $r$ | $t_1$ | $t_2$ | $t$ |
|---|---|---|---|---|---|---|
| 2 | 26 | 9 | 8 | 0 | 1 | -2 |
| 1 | 9 | 8 | 1 | 1 | -2 | 3 |
| 8 | 8 | 1 | 0 | -2 | 3 | -26 |

GCD is 1 and $t_1 = 3$, so $9^{-1} \equiv 3 \pmod{26}$. For 8 mod 26 the GCD is 2, so there is no inverse.

## Code

```python
def egcd(a, b):
    s1, s2, t1, t2 = 1, 0, 0, 1
    while b:
        q = a // b
        a, b = b, a - q * b
        s1, s2 = s2, s1 - q * s2
        t1, t2 = t2, t1 - q * t2
    return a, s1, t1

g, s, t = egcd(4321, 1234)
print(g, s, t, t % 4321)  # 1 309 -1082 3239
```

The number of steps is $O(\log \min(a,b))$, so it is fast even for numbers with thousands of bits.

## Where it is used

RSA private key $d = e^{-1} \bmod \phi(n)$, the Chinese Remainder Theorem, elliptic curve slopes, DSA's $k^{-1}$ and the Hill cipher key inverse.

## Common mistakes

- Putting the number in $r_1$ and the modulus in $r_2$, then reading the wrong coefficient.
- Leaving the inverse negative.
- Claiming an inverse exists when the GCD is not 1.
- Skipping the check. Multiply back: it takes ten seconds.

## Exam notes

**Memorise**

- [ ] $\gcd(a,b)=\gcd(b, a \bmod b)$
- [ ] Table columns $q, r_1, r_2, r, t_1, t_2, t$ and $t = t_1 - q t_2$

**Likely questions**

1. **Find $\gcd(252,198)$ and express it as $252x+198y$.**
   GCD 18, $252(4) + 198(-5) = 18$.
2. **Inverse of 7 mod 40.**
   $7\times23 = 161 \equiv 1$. Answer 23.
3. **When does $a^{-1} \bmod n$ exist?**
   Exactly when $\gcd(a,n)=1$.
4. **Inverse of 3 mod 11?**
   4, since $3\times4 = 12 \equiv 1$.
5. **Does the algorithm need $a>b$?**
   No. If $a<b$ the first step has $q=0$ and swaps them.
