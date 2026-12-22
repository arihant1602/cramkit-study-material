---
title: "Geometric and Harmonic Progression"
summary: "GP terms and sums including infinite sums, harmonic progression through reciprocals, and the AM, GM, HM relation."
---

# Geometric and Harmonic Progression

## Geometric progression

Each term is the previous one times a fixed **common ratio** $r$: $a, ar, ar^2, \ldots$

$$a_n = ar^{n-1}$$

**Sum:** subtract $rS$ from $S$; all middle terms cancel.

$$S = a + ar + \cdots + ar^{n-1}, \quad rS = ar + \cdots + ar^n$$

$$S_n = \frac{a(r^n - 1)}{r - 1} \quad (r \ne 1)$$

**Infinite GP:** if $\vert r \vert < 1$ then $r^n \to 0$, so

$$S_\infty = \frac{a}{1-r}$$

If $\vert r \vert \ge 1$ the infinite sum does not exist.

- Three terms in GP: take $\dfrac ar, a, ar$, so the product is $a^3$.

## Harmonic progression

$a, b, c$ are in **HP** when $\dfrac1a, \dfrac1b, \dfrac1c$ are in AP.

**Method:** flip, solve as an AP, flip back. There is no simple formula for the sum of an HP.

## Means

For positive $a, b$:

$$A = \frac{a+b}{2}, \quad G = \sqrt{ab}, \quad H = \frac{2ab}{a+b}$$

- $G^2 = A \times H$, since $\dfrac{a+b}{2} \times \dfrac{2ab}{a+b} = ab$.
- $A \ge G \ge H$, equal only when $a = b$. Reason: $(\sqrt a - \sqrt b)^2 \ge 0$ gives $a + b \ge 2\sqrt{ab}$.

| | AP | GP | HP |
| --- | --- | --- | --- |
| Test for $a, b, c$ | $2b = a+c$ | $b^2 = ac$ | $b = \dfrac{2ac}{a+c}$ |
| Constant | difference | ratio | difference of reciprocals |

## Solved problems

### 1. A term (easy)

8th term of $3, 6, 12, \ldots$: $3 \times 2^7 = 384$.

### 2. Finite sum

First 10 terms of $2, 6, 18, \ldots$: $\dfrac{2(3^{10}-1)}{2} = 59048$.

### 3. Infinite sum

$8 + 4 + 2 + \cdots = \dfrac{8}{1 - 1/2} = 16$.

### 4. Recurring decimal

$0.272727\ldots = \dfrac{0.27}{1 - 0.01} = \dfrac{27}{99} = \dfrac{3}{11}$.

### 5. Three numbers in GP

Product 216, sum 26. $a^3 = 216$, $a = 6$. $\dfrac6r + 6 + 6r = 26 \implies 3r^2 - 10r + 3 = 0 \implies r = 3$ or $\frac13$. Numbers **2, 6, 18**.

### 6. Bouncing ball (placement level)

Dropped from 10 m, rebounds $\frac35$ of each fall. Total distance:

$$10 + 2 \times 10 \times \frac35 \times \frac{1}{1 - 3/5} = 10 \times \frac{1 + 3/5}{1 - 3/5} = 40 \text{ m}$$

The first fall happens once; every later height is travelled **twice** (up and down).

### 7. HP term

3rd term $\frac17$ and 7th term $\frac{1}{15}$. Reciprocals: AP with 3rd term 7, 7th term 15, so $d = 2$, $a = 3$. 10th term of AP $= 21$, so HP term $= \dfrac{1}{21}$.

### 8. Means of 4 and 12

$A = 8$, $G = \sqrt{48} \approx 6.93$, $H = \dfrac{96}{16} = 6$. Check $G^2 = 48 = 8 \times 6$.

### 9. Average speed

Equal distances at 60 and 40 km/h: harmonic mean $= \dfrac{2 \times 60 \times 40}{100} = 48$ km/h.

**Why:** time, not speed, adds: $\dfrac{2d}{d/60 + d/40}$.

### 10. Numbers from means

AM 10 and GM 8: $a + b = 20$, $ab = 64$. Roots of $x^2 - 20x + 64 = 0$ are **16 and 4**.

### 11. A disguised GP

Sum $5 + 55 + 555 + \cdots$ to $n$ terms.

$$S = \frac59\,(9 + 99 + 999 + \cdots) = \frac59\left[\frac{10(10^n - 1)}{9} - n\right]$$

For $n = 4$: $5 + 55 + 555 + 5555 = 6170$.

## Practice set

1. 6th term of $5, 10, 20, \ldots$.
2. Sum of 6 terms of $4, 8, 16, \ldots$.
3. $12 + 4 + \frac43 + \cdots$.
4. HM of 3 and 6.

**Answers:** 1) 160. 2) 252. 3) 18. 4) 4.

## Extra worked problems

### Doubling growth

A count of 1000 doubles every hour. After 6 hours: $1000 \times 2^6 = 64000$. After $n$ hours the count is $ar^n$, the $(n+1)$th term.

### Short finite sum

$1 + \frac13 + \frac19 + \frac1{27} + \frac1{81} = \frac{121}{81}$.

### Alternating infinite GP

$4 - 2 + 1 - \frac12 + \cdots$ has $r = -\frac12$, so $S = \frac{4}{1 + 1/2} = \frac83$.

## Spotting the type

Check differences first (AP), then ratios (GP), then differences of reciprocals (HP).

## Common mistakes

- Using $ar^n$ for the nth term.
- Applying $S_\infty$ when $\vert r \vert \ge 1$.
- Averaging speeds arithmetically for equal distances.
- Summing an HP by summing reciprocals and flipping. That is wrong.

## Exam notes

**Memorise**

- $a_n = ar^{n-1}$, $S_n$, $S_\infty = a/(1-r)$.
- $G^2 = AH$, $A \ge G \ge H$.

**Likely questions**

- *If $a, b, c$ are in GP, what are $\log a, \log b, \log c$ in?* AP (positive terms).
- *Can a GP have 0 as a term?* No.
- *Which mean suits rates over equal distances?* The harmonic mean.
