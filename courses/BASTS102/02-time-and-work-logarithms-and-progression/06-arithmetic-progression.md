---
title: "Arithmetic Progression"
summary: "nth term, sum of terms, arithmetic means, symmetric choice of terms and word problems."
---

# Arithmetic Progression

## The idea

In an **arithmetic progression (AP)** each term is the previous one plus a fixed **common difference** $d$.

$$a,\ a+d,\ a+2d,\ \ldots$$

## Formulas with derivations

**nth term:** $a_n = a + (n-1)d$, because from term 1 to term $n$ you add $d$ exactly $n-1$ times.

**Sum:** write the sum forwards and backwards and add.

$$S = a + (a+d) + \cdots + l$$

$$S = l + (l-d) + \cdots + a$$

Each of the $n$ columns totals $a + l$, so

$$S_n = \frac{n}{2}(a + l) = \frac{n}{2}\,[2a + (n-1)d]$$

| Fact | Formula |
| --- | --- |
| Number of terms | $n = \dfrac{l - a}{d} + 1$ |
| Arithmetic mean of $a, b$ | $\dfrac{a+b}{2}$ |
| Term from sum | $a_n = S_n - S_{n-1}$ |
| $k$ means between $a$ and $b$ | $d = \dfrac{b-a}{k+1}$ |
| First $n$ natural numbers | $\dfrac{n(n+1)}{2}$ |
| First $n$ odd numbers | $n^2$ |

## Shortcuts

- **Sum = (number of terms) x (average)**, and the average of an AP is the middle term.
- If $S_n = pn^2 + qn$ it is an AP with $d = 2p$.
- Choose unknown terms symmetrically: 3 terms $a-d, a, a+d$; 4 terms $a-3d, a-d, a+d, a+3d$. The $d$ cancels in the sum.
- Ratio of the $m$th terms of two APs $=$ ratio of their sums of $2m - 1$ terms, because $S_{2m-1} = (2m-1)\,a_m$.

## Solved problems

### 1. A term (easy)

20th term of $7, 11, 15, \ldots$: $7 + 19 \times 4 = 83$.

### 2. Number of terms

$5, 8, 11, \ldots, 98$: $n = \dfrac{98-5}{3} + 1 = 32$.

### 3. Sum of multiples

Sum of multiples of 7 between 100 and 500. First 105, last 497, $n = \dfrac{497-105}{7} + 1 = 57$.

$$S = \frac{57}{2}(105 + 497) = 17157$$

### 4. Terms from the sum

$S_n = 3n^2 + 2n$. Then $a_n = S_n - S_{n-1} = 6n - 1$. The terms are $5, 11, 17, \ldots$.

### 5. Three numbers

Sum 27, product 693. Take $a-d, a, a+d$: $3a = 27$, $a = 9$. $9(81 - d^2) = 693 \implies d^2 = 4$. Numbers **7, 9, 11**.

### 6. Two terms given

7th term 34, 13th term 64. $6d = 30$, $d = 5$, $a = 4$. $S_{20} = 10(8 + 19 \times 5) = 1030$.

### 7. Inserting means

Four means between 8 and 23: $d = \dfrac{15}{5} = 3$: $11, 14, 17, 20$.

### 8. Maximum sum

Find the greatest possible $S_n$ for $40, 37, 34, \ldots$.

The sum grows while terms are positive: $40 - 3(n-1) > 0 \implies n = 14$ (last positive term 1). $S_{14} = \dfrac{14}{2}(40 + 1) = 287$.

### 9. Salary

Monthly salary starts at \$30000 and rises by \$2000 each year. Total earned in 5 years:

$$12 \times (30000 + 32000 + 34000 + 36000 + 38000) = 2040000$$

### 10. Ratio of terms (placement level)

Sums of two APs are in ratio $(7n+1):(4n+27)$. Find the ratio of their 11th terms.

Put $n = 2 \times 11 - 1 = 21$: $\dfrac{148}{111} = \dfrac{4}{3}$.

## Practice set

1. Sum of the first 100 natural numbers.
2. Sum of the first 50 odd numbers.
3. Sum of 15 terms of $3, 7, 11, \ldots$.
4. Which term of $2, 7, 12, \ldots$ is 97?

**Answers:** 1) 5050. 2) 2500. 3) 465. 4) $5(n-1) = 95$, so the 20th.

## Extra worked problems

### Two digit numbers with remainder 1

Two digit numbers leaving 1 on division by 4: $13, 17, \ldots, 97$. $n = \frac{97-13}{4} + 1 = 22$, sum $= 11 \times 110 = 1210$.

### Scaling an AP

The sum $1 + \cdots + 20$ is 210, so the sum of the first 20 multiples of 3 is $3 \times 210 = 630$.

### Negative difference

10th term of $5, 3, 1, \ldots$: $5 + 9 \times (-2) = -13$.

## Which form to use

| You know | Use |
| --- | --- |
| first and last term | $\frac n2(a + l)$ |
| first term and $d$ | $\frac n2[2a + (n-1)d]$ |
| middle term, odd $n$ | $n \times$ middle |

## Common mistakes

- Using $a + nd$ for the nth term.
- Forgetting the $+1$ when counting terms.
- Assuming $a_n = S_n - S_{n-1}$ works for $n = 1$. For $n = 1$ use $a_1 = S_1$.
- Including a zero or negative term when maximising a sum (zero does not change it).

## Exam notes

**Memorise**

- $a_n = a + (n-1)d$, $S_n = \frac n2 (a+l)$.
- $n$ odd numbers sum to $n^2$.

**Likely questions**

- *When are $a, b, c$ in AP?* When $2b = a + c$.
- *What happens to an AP if 5 is added to every term?* Still an AP with the same $d$.
- *Middle term of 9 terms summing to 135?* 15.
