---
title: "Primality Testing"
summary: "Trial division, the Fermat test, Carmichael numbers and the Miller-Rabin test."
---

# Primality Testing

## The idea in plain language

RSA and Diffie-Hellman need primes hundreds of digits long. Checking every divisor is impossible, so we run quick tests that either prove a number is composite or say it is very probably prime.

## Trial division

Test divisors up to $\sqrt n$. Correct but needs about $2^{n/2}$ work for an $n$ bit number. Only useful for small factors.

## Fermat test

Pick $a$ with $1 < a < n-1$. If $a^{n-1} \bmod n \ne 1$, then $n$ is **composite**. If it equals 1, $n$ is **probably prime**.

Example: is 19 prime, base 7? $7^2 = 49 \equiv 11$, $7^4 \equiv 121 \equiv 7$, $7^8 \equiv 49 \equiv 11$, $7^{16} \equiv 121 \equiv 7$, so $7^{18} = 7^{16}\cdot7^2 \equiv 77 \equiv 1$. So 19 passes (it is prime).

### Weakness: Carmichael numbers

A composite $n$ with $a^{n-1} \equiv 1$ for every $a$ coprime to $n$ is a Carmichael number. The smallest is $561 = 3\cdot11\cdot17$: $2^{560} \bmod 561 = 1$. The Fermat test is fooled.

## Miller-Rabin test

### Fact used

For an odd prime $p$, the only square roots of 1 mod $p$ are $1$ and $-1$. So if a number other than $\pm1$ squares to 1, the modulus is composite.

### Algorithm

1. Write $n-1 = 2^k q$ with $q$ odd.
2. Pick a random $a$, $1 < a < n-1$.
3. Compute $x = a^q \bmod n$. If $x = 1$ or $x = n-1$, answer **probably prime**.
4. Repeat $k-1$ times: $x = x^2 \bmod n$. If $x = n-1$, answer **probably prime**.
5. Otherwise answer **composite**.

```python
def miller_rabin(n, a):
    k, q = 0, n - 1
    while q % 2 == 0:
        k, q = k + 1, q // 2
    x = pow(a, q, n)
    if x in (1, n - 1):
        return "probably prime"
    for _ in range(k - 1):
        x = x * x % n
        if x == n - 1:
            return "probably prime"
    return "composite"

for n, a in [(97, 5), (221, 137), (221, 21), (561, 2)]:
    print(n, a, miller_rabin(n, a))
```

### Worked example 1: $n=97$, $a=5$

$96 = 2^5 \cdot 3$. $x_0 = 5^3 \bmod 97 = 28$. Squaring: $28 \to 8 \to 64 \to 22 \to 96$. We reached $n-1=96$: **probably prime**.

### Worked example 2: $n=221 = 13 \cdot 17$

$220 = 2^2 \cdot 55$.

| Base $a$ | $a^{55}$ | squared | Verdict |
|---|---|---|---|
| 137 | 188 | 205 | composite |
| 21 | 200 | 220 | probably prime (wrong) |

Base 21 is a **strong liar** for 221. Another base catches it.

### Worked example 3: $n = 561$, $a=2$

$560 = 2^4 \cdot 35$. Sequence: $263, 166, 67, 1$. It never hits 560 and reaches 1 from 67, a non trivial square root of 1. **Composite**, so Miller-Rabin is not fooled by Carmichael numbers in this way.

## Error probability

A composite passes a random base with probability at most $1/4$. After $t$ independent rounds the error is at most $4^{-t}$. With $t=10$ that is below one in a million.

## AKS

The AKS algorithm (2002) decides primality deterministically in polynomial time. It is slower in practice, so Miller-Rabin is what libraries use.

| Test | Type | Fooled by | Speed |
|---|---|---|---|
| Trial division | Deterministic | Nothing | Exponential |
| Fermat | Probabilistic | Carmichael numbers, liars | Fast |
| Miller-Rabin | Probabilistic | Rare liars, at most 1/4 | Fast |
| AKS | Deterministic | Nothing | Polynomial, slow |

## Generating a large prime

Pick a random odd number of the required size, run Miller-Rabin several times, and if it fails add 2 and retry. Primes near $N$ are spaced about $\ln N$ apart, so success comes quickly.

## Common mistakes

- Saying "prime" instead of "probably prime".
- Forgetting that $k$ counts the powers of 2 in $n-1$, not in $n$.
- Stopping at $x = 1$ after squaring and calling it prime. Reaching 1 without passing $n-1$ means composite.

## Exam notes

**Memorise**

- [ ] $n-1 = 2^k q$; the five algorithm steps
- [ ] Error at most $4^{-t}$; 561 is a Carmichael number

**Likely questions**

1. **Why prefer Miller-Rabin to the Fermat test?**
   No composite passes for all bases.
2. **Factor $n-1$ for $n=29$.**
   $28 = 2^2 \cdot 7$.
3. **Can Miller-Rabin declare a prime composite?**
   No. A "composite" answer is always right.
4. **What does a Fermat result other than 1 prove?**
   The number is composite, without giving a factor.
5. **Why choose several bases?**
   Each independent base cuts the chance of error by at least four.
