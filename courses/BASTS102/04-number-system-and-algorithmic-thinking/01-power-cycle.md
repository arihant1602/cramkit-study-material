---
title: "Power Cycle and Unit Digits"
summary: "Cyclicity of unit digits and last two digits, with towers of powers and sums."
---

# Power Cycle and Unit Digits

## The idea

The last digit of a product depends **only on the last digits** of the factors. So the last digits of $a, a^2, a^3, \ldots$ repeat in a short cycle.

**Why it must repeat:** there are only 10 possible last digits, and each power is obtained from the previous one by the same rule (multiply by $a$). Once a digit reappears, everything after it repeats.

## Cycle table

| Base ends in | Cycle of unit digits | Length |
| --- | --- | --- |
| 0, 1, 5, 6 | same digit always | 1 |
| 4 | 4, 6 | 2 |
| 9 | 9, 1 | 2 |
| 2 | 2, 4, 8, 6 | 4 |
| 3 | 3, 9, 7, 1 | 4 |
| 7 | 7, 9, 3, 1 | 4 |
| 8 | 8, 4, 2, 6 | 4 |

## Method

1. Keep only the unit digit of the base.
2. Divide the exponent by the cycle length (4 always works).
3. Remainder $r$ picks the $r$th term. **Remainder 0 means the last term**, not the first.

> [!TIP]
> Only the **last two digits of the exponent** are needed for divisibility by 4.

```mermaid
flowchart LR
  A["7 to the 1: 7"] --> B["7 to the 2: 9"] --> C["7 to the 3: 3"] --> D["7 to the 4: 1"] --> A
```

## Last two digits

The last two digits are the remainder mod 100.

| Base type | Rule |
| --- | --- |
| Ends in 1 | tens digit $=$ (tens digit of base) x (unit digit of exponent), take its last digit; unit digit 1 |
| Ends in 3, 7, 9 | raise to make it end in 1, then use the rule above |
| 76 | every power ends in 76 |
| 25 | every power ends in 25 |

**Why the rule for 1 works:** $(10t + 1)^n = 1 + n \cdot 10t + (\text{terms with } 100)$. Only $1 + 10tn$ survives mod 100.

## Solved problems

### 1. Power of 7 (easy)

$7^{95}$: $95 \bmod 4 = 3$, third term of 7, 9, 3, 1: **3**.

### 2. Power of 3

$3^{47}$: $47 \bmod 4 = 3$: **7**.

### 3. Remainder zero

$2^{100}$: $100 \bmod 4 = 0$, so take the 4th term: **6**. And $8^{63}$: $63 \bmod 4 = 3$: **2**.

### 4. Product

$13^{24} \times 17^{31}$: $3^{24}$ ends in 1, $7^{31}$ ($31 \bmod 4 = 3$) ends in 3. Product ends in **3**.

### 5. Sum

$4^{61} + 9^{62}$: 4 to an odd power ends in 4, 9 to an even power ends in 1. Total ends in **5**.

### 6. Factorial sum

$1! + 2! + \cdots + 100!$. From $5!$ on, every term ends in 0. $1 + 2 + 6 + 24 = 33$: **3**.

### 7. Tower of powers

$7^{7^7}$: exponent $7^7 \bmod 4 = 3^7 \bmod 4 = 3$ (since $7 \equiv -1$, $(-1)^7 = -1 \equiv 3$). Third term: **3**.

$2^{3^4} = 2^{81}$: $81 \bmod 4 = 1$: **2**.

### 8. Last two digits, base ending in 1

$21^{400}$: tens $= 2 \times 0 = 0$, so **01**. $11^{23}$: tens $= 1 \times 3 = 3$, so **31**.

### 9. Last two digits, base ending in 7 (placement level)

$7^{100}$: $7^4 = 2401$ ends in 01. So $7^{100} = (7^4)^{25}$ ends in **01**.

$2^{999}$: $2^{10} = 1024$ ends in 24, and $24^{\text{odd}}$ ends in 24, $24^{\text{even}}$ ends in 76. $2^{999} = (2^{10})^{99} \times 2^9$ gives $24 \times 512 = 12288$: **88**.

## Practice set

1. Unit digit of $3^{75}$.
2. Unit digit of $1987^{1987}$.
3. Last two digits of $2^{200}$.
4. Unit digit of $1^5 + 2^5 + 3^5 + 4^5 + 5^5$.

**Answers:** 1) 7. 2) $7^3$, so 3. 3) $(2^{10})^{20}$, $24^{20}$ ends in **76**. 4) $n^5$ ends like $n$, $1+2+3+4+5 = 15$: **5**.

## Extra worked problems

1. **$17^{153}$:** unit digit of $7^{153}$, $153 \bmod 4 = 1$: **7**.
2. **$31^{786}$ last two digits:** tens $= 3 \times 6 = 18$, take 8; answer **81**.
3. **Product of unit digits:** $2^{10} \times 3^{10} = 6^{10}$, ends in **6**.
4. **Is $3^{20} - 1$ divisible by 10?** $20 \bmod 4 = 0$ gives unit digit 1, so yes.

## Common mistakes

- Taking the first term when the remainder is 0.
- Reducing the exponent mod 10 instead of the cycle length.
- Reducing the base mod the cycle length.
- Using 76 and 25 rules for unit digit only questions, which is unnecessary work.

## Exam notes

**Memorise:** the cycle table; cycle length divides 4; 76 and 25 repeat.

**Likely questions**

- *Why is 4 enough for every digit?* All cycle lengths (1, 2, 4) divide 4.
- *Unit digit of $5^{1000}$?* 5.
- *Unit digit of $(2137)^{754}$?* $7^{754}$, $754 \bmod 4 = 2$: 9.
