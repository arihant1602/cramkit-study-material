---
title: "Thinking with Numbers"
summary: "Number puzzles solved by algorithms: Euclid, sieve of primes, pairing, weighing and invariants."
---

# Thinking with Numbers

## The idea

Many puzzles fall to one good idea: **pair terms, halve the search, use parity, or find an invariant** (something that never changes).

## Core algorithms

### Euclid for HCF

Replace $(a, b)$ by $(b, a \bmod b)$ until $b = 0$.

```python
def gcd_trace(a, b):
    while b:
        print(a, "=", a // b, "*", b, "+", a % b)
        a, b = b, a % b
    return a

print("HCF =", gcd_trace(1071, 462))
```

```text
1071 = 2 * 462 + 147
462 = 3 * 147 + 21
147 = 7 * 21 + 0
HCF = 21
```

### Sieve of Eratosthenes

Cross out multiples of each prime. What remains is prime. Start crossing from $p^2$, since smaller multiples were already crossed by smaller primes.

```python
def primes(limit):
    flags = [True] * (limit + 1)
    flags[0] = flags[1] = False
    p = 2
    while p * p <= limit:
        if flags[p]:
            for m in range(p * p, limit + 1, p):
                flags[m] = False
        p += 1
    return [i for i, ok in enumerate(flags) if ok]

print(primes(50))
print(len(primes(100)))
```

```text
[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]
25
```

**Primality test:** to test $n$, try divisors up to $\sqrt n$ only. If $n = ab$ with $a \le b$ then $a \le \sqrt n$.

## Strategies

| Strategy | When to use |
| --- | --- |
| Pairing | sums of sequences |
| Parity (odd or even) | "can it ever be" questions |
| Invariant | repeated operations |
| Ternary split | weighing with a balance |
| Pigeonhole | "must there be two the same" |

## Solved problems

### 1. Gauss pairing (easy)

$1 + 2 + \cdots + 100$: 50 pairs of 101 $= 5050$.

### 2. Odd coin with a balance

9 coins, one is heavier. Split into 3, 3, 3. Weigh two groups; the heavy group is found. Split it into 1, 1, 1 and weigh again: **2 weighings**. In general $k$ weighings handle $3^k$ coins, since each weighing has 3 results.

### 3. Pigeonhole

In any 13 people at least two share a birth month: 13 people, 12 months. In a drawer with red and blue socks, 3 socks guarantee a pair.

### 4. Parity invariant

The numbers 1 to 10 are on a board. Repeatedly erase two and write their difference. Can the last number be 0?

The total $1 + \cdots + 10 = 55$ is odd. Replacing $a, b$ by $\vert a - b \vert$ changes the total by an even amount ($2 \times$ the smaller). So the total stays odd and the last number **cannot** be 0.

### 5. Handshake count

$n$ people, every pair shakes once: 45 handshakes means $n(n-1)/2 = 45$, so $n = 10$.

### 6. Lockers (placement level)

100 closed lockers; pass $k$ toggles every $k$th locker. Which end open?

Locker $m$ is toggled once per factor of $m$. It ends open if $m$ has an odd number of factors, which happens only for **perfect squares**: 10 lockers (1, 4, 9, up to 100).

```python
open_ = [False] * 101
for k in range(1, 101):
    for m in range(k, 101, k):
        open_[m] = not open_[m]
print([m for m in range(1, 101) if open_[m]])
```

```text
[1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
```

### 7. Water jugs

Jugs of 5 L and 3 L, measure 4 L.

| Step | 5 L | 3 L |
| --- | --- | --- |
| Fill 5 | 5 | 0 |
| Pour 5 into 3 | 2 | 3 |
| Empty 3 | 2 | 0 |
| Pour 5 into 3 | 0 | 2 |
| Fill 5 | 5 | 2 |
| Pour 5 into 3 | 4 | 3 |

An amount is measurable only if it is a multiple of $\gcd$ of the jug sizes (and fits).

### 8. Trailing count

How many numbers from 1 to 100 are divisible by neither 2 nor 3? $100 - (50 + 33 - 16) = 33$.

## Practice set

1. HCF of 252 and 105.
2. Weighings needed for 27 coins with one heavier.
3. How many people guarantee two share a weekday of birth?

**Answers:** 1) 21. 2) 3. 3) 8.

## Extra worked problems

### Find the missing number

The numbers 1 to 10 are listed with one missing and the rest add to 48. The full total is 55, so the missing number is **7**.

### Clock of remainders

People in a circle count 1, 2, 3 repeatedly round 5 seats. The person who says number $k$ sits at seat $((k - 1) \bmod 5) + 1$. Number 23 is said at seat 3.

### Swap without a third variable

With $a = a + b$, $b = a - b$, $a = a - b$ the two values exchange. Start $a = 3, b = 5$: $a = 8$, $b = 3$, $a = 5$.

## Common mistakes

- Trial division all the way to $n$.
- Calling 1 a prime.
- Arguing from examples when an invariant proof is needed.

## Exam notes

**Memorise:** Euclid, sieve, square lockers, $3^k$ weighing bound.

**Likely questions**

- *Why only up to $\sqrt n$?* A composite has a factor no larger than its square root.
- *What is an invariant?* A quantity unchanged (or keeping a property) under every allowed move.
- *State the pigeonhole principle.* $n+1$ items in $n$ boxes force a box with 2.
