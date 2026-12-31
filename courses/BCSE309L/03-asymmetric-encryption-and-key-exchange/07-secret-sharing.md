---
title: "Secret Sharing"
summary: "XOR and additive sharing and Shamir's (k, n) threshold scheme with Lagrange reconstruction."
---

# Secret Sharing

## The idea in plain language

Split a secret into pieces so that no single person can use it, but enough people together can rebuild it. A bank vault that needs any 3 of 5 managers is the classic case.

A **(k, n) threshold scheme** gives $n$ shares such that any $k$ recover the secret and any $k-1$ learn nothing.

## Simple (n, n) schemes

- **XOR:** choose random $s_1,\dots,s_{n-1}$, set $s_n = S \oplus s_1 \oplus \dots \oplus s_{n-1}$. All are needed.
  Example: $S = 1011$, $s_1 = 0110$, $s_2 = 1100$, $s_3 = 1011\oplus0110\oplus1100 = 0001$.
- **Additive:** $s_n = S - \sum s_i \bmod m$. With $S=42$, $m=100$, $s_1 = 77$, $s_2 = 88$: $s_3 = 42-165 \bmod 100 = 77$.

Losing one share loses the secret.

## Shamir's scheme

Idea: $k$ points determine a unique polynomial of degree $k-1$.

**Sharing**

1. Pick a prime $p > S$ and $> n$.
2. Choose random $a_1,\dots,a_{k-1}$.
3. $f(x) = S + a_1x + \dots + a_{k-1}x^{k-1} \bmod p$.
4. Share $i$ is $(i, f(i))$, $i = 1..n$.

**Reconstruction** (Lagrange at $x=0$):

$$S = f(0) = \sum_{i=1}^{k} y_i \prod_{j \ne i} \frac{-x_j}{x_i - x_j} \pmod p$$

## Worked example: (3, 5)

$p=31$, $S=11$, $f(x) = 11 + 7x + 5x^2$.

| x | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| f(x) mod 31 | 23 | 14 | 15 | 26 | 16 |

Rebuild from shares 1, 3 and 5:

| $x_i$ | numerator $\prod(-x_j)$ | denominator $\prod(x_i-x_j)$ | $\ell_i \bmod 31$ | $y_i \ell_i \bmod 31$ |
|---|---|---|---|---|
| 1 | $(-3)(-5)=15$ | $(-2)(-4)=8$ | 29 | 16 |
| 3 | $(-1)(-5)=5$ | $(2)(-2)=-4$ | 22 | 20 |
| 5 | $(-1)(-3)=3$ | $(4)(2)=8$ | 12 | 6 |

$S = 16+20+6 = 42 \equiv 11$. Correct.

Inverses used: $8^{-1} = 4$ and $27^{-1} = 23$ mod 31.

```python
p = 31
shares = [(1, 23), (3, 15), (5, 16)]
s = 0
for xi, yi in shares:
    num = den = 1
    for xj, _ in shares:
        if xj != xi:
            num = num * -xj
            den = den * (xi - xj)
    s += yi * num * pow(den, -1, p)
print(s % p)  # 11
```

## Properties

| Property | Meaning |
|---|---|
| Perfect secrecy | $k-1$ shares are consistent with every possible secret |
| Ideal | each share is the size of the secret |
| Extensible | new shares can be added without changing old ones |
| Homomorphic | adding shares of two secrets gives shares of the sum |

Weakness: a dishonest holder can submit a false share. **Verifiable secret sharing** (Feldman) lets holders check shares. The dealer is also a single point of trust.

**Uses:** key escrow and recovery, root keys of certificate authorities, threshold signatures, multi party computation.

## Homomorphic property worked

In a (2, 3) scheme mod 31, share secret 4 with $f(x)=4+3x$ and secret 9 with $g(x)=9+5x$. Shares: $f = 7, 10, 13$ and $g = 14, 19, 24$. Adding gives $21, 29, 37\equiv6$. Using points 1 and 2: the line through (1, 21) and (2, 29) has value $21\cdot2 - 29 = 13$ at 0, which is $4+9$. So holders can total secret values (for example votes) without seeing any of them.

## Common mistakes

- Using ordinary fractions instead of modular inverses.
- Letting the constant term be random. It is the secret.
- Handing out $f(0)$ as a share.
- Choosing degree $k$ instead of $k-1$.

## Exam notes

**Memorise**

- [ ] Degree $k-1$, secret is $f(0)$
- [ ] Lagrange formula at 0

**Likely questions**

1. **How many shares reconstruct a degree 4 polynomial?**
   5.
2. **What does one share reveal in a (2, n) scheme?**
   Nothing.
3. **Difference between (n, n) and (k, n)?**
   (n, n) needs everyone; (k, n) tolerates loss of $n-k$ shares.
4. **What is the threshold?**
   The least number of shares that rebuild the secret.
5. **Why work mod a prime?**
   So that every nonzero value has an inverse and secrecy is perfect.
