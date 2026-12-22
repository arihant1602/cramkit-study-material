---
title: "Modified Booth Multiplication"
summary: "Radix 4 Booth recoding that examines three bits at a time and halves the number of partial products, with two traced examples."
---

# Modified Booth Multiplication

**Modified Booth** (radix 4, or bit pair recoding) handles **two** multiplier bits per step. It needs only $n/2$ steps, and the alternating pattern that hurts ordinary Booth is no longer a problem.

## 1. Recoding Table

Look at bits $Q_{i+1} Q_i Q_{i-1}$ with $Q_{-1} = 0$, moving two places each step. The digit is

$$d = -2Q_{i+1} + Q_i + Q_{i-1}$$

| $Q_{i+1}$ | $Q_i$ | $Q_{i-1}$ | Digit | Add to A |
| :---: | :---: | :---: | :---: | :--- |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | +1 | +M |
| 0 | 1 | 0 | +1 | +M |
| 0 | 1 | 1 | +2 | +2M |
| 1 | 0 | 0 | -2 | -2M |
| 1 | 0 | 1 | -1 | -M |
| 1 | 1 | 0 | -1 | -M |
| 1 | 1 | 1 | 0 | 0 |

- $2M$ is M shifted left once, so no extra multiplier is needed.
- After each operation, arithmetic shift right **by 2**.
- n must be even. If not, sign extend the multiplier by one bit.
- A is made 2 bits wider than n so that $\pm 2M$ fits.

## 2. Steps

```mermaid
flowchart TD
    S["A = 0, Q-1 = 0"] --> D["Read Q1 Q0 Q-1 and pick digit"]
    D --> A["A = A + digit times M"]
    A --> H["Arithmetic shift right A Q Q-1 by 2"]
    H --> E{"n/2 steps done?"}
    E -->|"no"| D
    E -->|"yes"| R["Product in A Q"]
```

## 3. Worked Example 1: 13 x (-6), n = 6

$M = 001101$, $Q = 111010$, A is 8 bits.

| Step | Operation | A | Q | Q-1 |
|:---:|:---:|:---:|:---:|:---:|
| init | start | 00000000 | 111010 | 0 |
| 1 | 100: add -2M | 11100110 | 111010 | 0 |
|  | shift right by 2 | 11111001 | 101110 | 1 |
| 2 | 101: add -M | 11101100 | 101110 | 1 |
|  | shift right by 2 | 11111011 | 001011 | 1 |
| 3 | 111: add 0 | 11111011 | 001011 | 1 |
|  | shift right by 2 | 11111110 | 110010 | 1 |

The product is in the low 2n = 12 bits: `111110110010` = **-78**, in 3 steps instead of 6.

## 4. Worked Example 2: (-11) x 7, n = 6

$M = 110101$, $Q = 000111$.

| Step | Operation | A | Q | Q-1 |
|:---:|:---:|:---:|:---:|:---:|
| init | start | 00000000 | 000111 | 0 |
| 1 | 110: add -M | 00001011 | 000111 | 0 |
|  | shift right by 2 | 00000010 | 110001 | 1 |
| 2 | 011: add +2M | 11101100 | 110001 | 1 |
|  | shift right by 2 | 11111011 | 001100 | 0 |
| 3 | 000: add 0 | 11111011 | 001100 | 0 |
|  | shift right by 2 | 11111110 | 110011 | 0 |

Product `111110110011` = **-77**.

## 5. Partial Product View

Recode $Q = 111010$ as digit pairs: $(111010)_2 = -6$ gives digits $0, -1, -2$ (most significant first).

$$0 \times 16 + (-1) \times 4 + (-2) \times 1 = -6$$

So $13 \times (-6) = -2(13) - 1(13)\cdot 4 + 0 = -26 - 52 = -78$.

## 6. Code

```python
def modified_booth(m, q, n):
    digits, prev = [], 0
    for i in range(0, n, 2):
        b0, b1 = q >> i & 1, q >> (i + 1) & 1
        digits.append(-2 * b1 + b0 + prev)
        prev = b1
    return digits, sum(d * m * 4 ** k for k, d in enumerate(digits))

print(modified_booth(13, -6, 6))
print(modified_booth(-11, 7, 6))
print(all(modified_booth(m, q, 6)[1] == m * q for m in range(-32, 32) for q in range(-32, 32)))
```

Output:

```text
([-2, -1, 0], -78)
([-1, 2, 0], -77)
True
```

The digit lists are printed least significant first.

## 7. Booth Versus Modified Booth

| Point | Booth (radix 2) | Modified (radix 4) |
| :--- | :--- | :--- |
| Bits examined | 2 | 3 (overlapping) |
| Steps for n bits | n | n/2 |
| Multiples | $0, \pm M$ | $0, \pm M, \pm 2M$ |
| Shift per step | 1 | 2 |
| Worst case operations | n | n/2 |

## Worked Example 3: Sign Extending an Odd Width

Multiply $M = 7$ by $Q = -9$. In 5 bits $Q = 10111$. The width must be even, so sign extend to 6 bits: `110111`.

| Step | Bits $Q_{i+1} Q_i Q_{i-1}$ | Digit | Weight | Partial product |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 110 | -1 | 1 | -7 |
| 1 | 011 | +2 | 4 | 56 |
| 2 | 110 | -1 | 16 | -112 |

Sum: $-7 + 56 - 112 = -63$, which equals $7 \times (-9)$.

```python
q, m, prev, total = -9 & 0b111111, 7, 0, 0
for k in range(3):
    b0, b1 = q >> 2 * k & 1, q >> (2 * k + 1) & 1
    d = -2 * b1 + b0 + prev
    total += d * m * 4 ** k
    print(f"bits {b1}{b0}{prev}  digit {d:+d}  partial {d * m * 4 ** k}")
    prev = b1
print("product", total)
```

Output:

```text
bits 110  digit -1  partial -7
bits 011  digit +2  partial 56
bits 110  digit -1  partial -112
product -63
```

## Common Mistakes

- Moving three bits at a time. Groups overlap by one bit, so move by two.
- Shifting by one.
- Using too narrow an A register, so $2M$ overflows.
- Mixing up +2 (011) and -2 (100).

## Exam notes

**Memorise:** the 8-row recoding table, or the formula $d = -2Q_{i+1} + Q_i + Q_{i-1}$.

**Likely questions**

- *Why is it faster?* Half the partial products.
- *Recode 011110.* Digits from the MSB: +2, 0, -2.
- *What is 2M in hardware?* A one bit left shift of M.
