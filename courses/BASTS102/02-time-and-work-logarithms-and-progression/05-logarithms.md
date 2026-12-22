---
title: "Logarithms"
summary: "Definition and laws of logarithms with proofs, change of base, digit counting and logarithmic equations."
---

# Logarithms

## The idea

A logarithm answers "**what power**?".

$$\log_a N = x \iff a^x = N, \qquad a > 0,\ a \ne 1,\ N > 0$$

So $\log_2 64 = 6$ because $2^6 = 64$.

- $\log$ without a base usually means base 10 (common log). $\ln$ is base $e$.
- Negative numbers and zero have **no** real logarithm, because a positive base to any power is positive.

## Laws and why they hold

Let $\log_a M = p$ and $\log_a N = q$, so $M = a^p$, $N = a^q$.

| Law | Proof |
| --- | --- |
| $\log_a MN = \log_a M + \log_a N$ | $MN = a^{p+q}$ |
| $\log_a \dfrac{M}{N} = \log_a M - \log_a N$ | $M/N = a^{p-q}$ |
| $\log_a M^k = k\log_a M$ | $M^k = a^{pk}$ |
| $\log_a 1 = 0$, $\log_a a = 1$ | $a^0 = 1$, $a^1 = a$ |
| $a^{\log_a N} = N$ | definition |
| $\log_a N = \dfrac{\log_b N}{\log_b a}$ | take $\log_b$ of $a^x = N$: $x\log_b a = \log_b N$ |
| $\log_a b = \dfrac{1}{\log_b a}$ | change of base with $N = b$ |
| $\log_{a^m} N = \dfrac1m \log_a N$ | change of base to $a$ |

```plot
x: 0.1, 10
y: -3, 4
y = log(x) / log(2)
y = log(x) / log(10)
```

Both curves pass through $(1, 0)$. A larger base grows more slowly.

## Characteristic and mantissa

For $N > 0$: $\log_{10} N = \text{characteristic} + \text{mantissa}$, where the characteristic is an integer and $0 \le$ mantissa $< 1$.

- **Digits of a large integer** $N$: $\lfloor \log_{10} N \rfloor + 1$.
- **Zeros after the decimal point** in $0 < N < 1$: $\lfloor -\log_{10} N \rfloor$ (when $N$ is not an exact power of 10).

Keep these values: $\log 2 = 0.3010$, $\log 3 = 0.4771$, $\log 7 = 0.8451$, and $\log 5 = 1 - \log 2 = 0.6990$.

## Solved problems

### 1. Direct value (easy)

$\log_2 64 = 6$, $\log_5 \frac{1}{25} = -2$, $\log_9 27 = \frac{3}{2}$.

### 2. Using log 2

$\log 5 = \log \frac{10}{2} = 1 - 0.3010 = 0.6990$. And $\log 12 = 2\log 2 + \log 3 = 1.0791$.

### 3. Number of digits

Digits in $2^{50}$: $50 \times 0.3010 = 15.05$, so **16** digits. Digits in $3^{100}$: $47.71$, so **48** digits.

### 4. Zeros after the point

$(0.2)^{20}$: $\log = 20 \times (0.3010 - 1) = -13.98$. There are **13** zeros.

### 5. Equation with a domain check

$\log_2 x + \log_2 (x - 2) = 3$.

$x(x-2) = 8 \implies x^2 - 2x - 8 = 0 \implies x = 4$ or $-2$. The log needs $x > 2$, so $x = 4$.

### 6. Mixed bases

$\log_3 x + \log_9 x + \log_{81} x = 7$.

$$\log_3 x\left(1 + \tfrac12 + \tfrac14\right) = 7 \implies \log_3 x = 4 \implies x = 81$$

### 7. Reciprocal trick

$$\frac{1}{\log_3 60} + \frac{1}{\log_4 60} + \frac{1}{\log_5 60} = \log_{60} 3 + \log_{60} 4 + \log_{60} 5 = \log_{60} 60 = 1$$

### 8. Unknown base

$\log_x \frac18 = -\frac32 \implies x^{-3/2} = 2^{-3} \implies x = 4$.

### 9. Identity proof (placement level)

If $a^2 + b^2 = 7ab$, show $\log\dfrac{a+b}{3} = \dfrac12(\log a + \log b)$.

$(a+b)^2 = a^2 + b^2 + 2ab = 9ab$, so $\left(\dfrac{a+b}{3}\right)^2 = ab$. Take logs of both sides.

### 10. Doubling time

Money grows at 10% compound. Years to double: $n = \dfrac{\log 2}{\log 1.1} \approx 7.27$, so it has doubled after **8** full years.

## Practice set

1. $\log_3 243$.
2. $\log 8 + \log 125$.
3. Digits in $5^{20}$.
4. Solve $\log_{10} (3x + 1) = 2$.

**Answers:** 1) 5. 2) $\log 1000 = 3$. 3) $20 \times 0.6990 = 13.98$, so 14. 4) $x = 33$.

## Extra worked problems

### Digits of a power of 6

$\log 6 = \log 2 + \log 3 = 0.7781$. $30 \times 0.7781 = 23.34$, so $6^{30}$ has **24** digits.

### Zeros in a power of a third

$\log (1/3)^{10} = -10 \times 0.4771 = -4.771$, so there are **4** zeros after the decimal point.

### Logs as unknowns

$\log_2 (\log_2 x) = 1$. Then $\log_2 x = 2$, so $x = 4$. Work from the outside in.

### Comparing powers

Which is larger, $2^{30}$ or $3^{20}$? Logs are $9.03$ and $9.54$, so $3^{20}$.

## Solving strategy

1. Write the domain conditions first.
2. Bring all logs to one base.
3. Combine into one log on each side.
4. Remove the log and solve.
5. Reject roots outside the domain.

## Common mistakes

- $\log(M + N) \ne \log M + \log N$.
- $\dfrac{\log M}{\log N} \ne \log M - \log N$.
- $(\log x)^2 \ne \log x^2$.
- Keeping a root that makes an argument negative.

## Exam notes

**Memorise**

- Product, quotient, power and change of base laws.
- $\log 2$, $\log 3$, $\log 7$.
- Digits $= \lfloor \log N \rfloor + 1$.

**Likely questions**

- *Why is $\log_1 x$ undefined?* $1^y = 1$ for every $y$, so no unique power exists.
- *$\log_a b \cdot \log_b c \cdot \log_c a$?* 1.
- *Value of $25^{\log_5 3}$?* $5^{2\log_5 3} = 9$.
