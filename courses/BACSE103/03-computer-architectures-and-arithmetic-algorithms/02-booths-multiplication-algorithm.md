---
title: "Booths Multiplication Algorithm"
summary: "Shift and add multiplication, Booth recoding of signed numbers, the flowchart and two register level traces."
---

# Booths Multiplication Algorithm

## 1. Why Booth

Ordinary shift and add multiplication adds the multiplicand once for every 1 in the multiplier, and needs extra steps for negative numbers. **Booth's algorithm** multiplies **signed twos complement** numbers directly and skips over runs of 1s.

The idea: a run of ones equals a difference of two powers of two.

$$00111110_2 = 2^6 - 2^1 = 62$$

So five additions become one subtraction and one addition.

## 2. Recoding

Scan the multiplier from the right with an extra bit $Q_{-1} = 0$. Digit $d_i = Q_{i-1} - Q_i$.

| $Q_i$ | $Q_{i-1}$ | Digit | Action |
| :---: | :---: | :---: | :--- |
| 0 | 0 | 0 | Shift only |
| 0 | 1 | +1 | Add M, then shift (end of a run) |
| 1 | 0 | -1 | Subtract M, then shift (start of a run) |
| 1 | 1 | 0 | Shift only |

- `00111110` recodes to `0 +1 0 0 0 0 -1 0`: 2 operations.
- `01010101` recodes to `+1 -1 +1 -1 +1 -1 +1 -1`: 8 operations, the worst case.

## 3. Algorithm

Registers: **M** multiplicand, **Q** multiplier, **A** accumulator (starts 0), **Q-1** (starts 0), **Count** = n.

```mermaid
flowchart TD
    S["A = 0, Q-1 = 0, M, Q, Count = n"] --> T{"Q0 Q-1"}
    T -->|"10"| SUB["A = A - M"]
    T -->|"01"| ADD["A = A + M"]
    T -->|"00 or 11"| SH["Arithmetic shift right A, Q, Q-1"]
    SUB --> SH
    ADD --> SH
    SH --> C["Count = Count - 1"]
    C --> E{"Count = 0?"}
    E -->|"no"| T
    E -->|"yes"| R["Product in A Q"]
```

**Arithmetic shift right:** A's sign bit is copied into itself, A's LSB moves into Q's MSB, Q's LSB moves into Q-1. Carries out of the adder are ignored.

## 4. Worked Example 1: 13 x (-6), n = 5

$M = 01101$, $-M = 10011$, $Q = 11010$.

| Count | Step | A | Q | Q-1 |
|:---:|:---:|:---:|:---:|:---:|
| init | start | 00000 | 11010 | 0 |
| 1 | 00: no operation | 00000 | 11010 | 0 |
|  | arithmetic shift right | 00000 | 01101 | 0 |
| 2 | 10: A = A - M | 10011 | 01101 | 0 |
|  | arithmetic shift right | 11001 | 10110 | 1 |
| 3 | 01: A = A + M | 00110 | 10110 | 1 |
|  | arithmetic shift right | 00011 | 01011 | 0 |
| 4 | 10: A = A - M | 10110 | 01011 | 0 |
|  | arithmetic shift right | 11011 | 00101 | 1 |
| 5 | 11: no operation | 11011 | 00101 | 1 |
|  | arithmetic shift right | 11101 | 10010 | 1 |

Product $A\,Q$ = `1110110010`. It is negative: its twos complement is `0001001110` = 78, so the result is **-78**. Correct.

## 5. Worked Example 2: (-9) x (-7), n = 5

$M = 10111$, $-M = 01001$, $Q = 11001$.

| Count | Step | A | Q | Q-1 |
|:---:|:---:|:---:|:---:|:---:|
| init | start | 00000 | 11001 | 0 |
| 1 | 10: A = A - M | 01001 | 11001 | 0 |
|  | arithmetic shift right | 00100 | 11100 | 1 |
| 2 | 01: A = A + M | 11011 | 11100 | 1 |
|  | arithmetic shift right | 11101 | 11110 | 0 |
| 3 | 00: no operation | 11101 | 11110 | 0 |
|  | arithmetic shift right | 11110 | 11111 | 0 |
| 4 | 10: A = A - M | 00111 | 11111 | 0 |
|  | arithmetic shift right | 00011 | 11111 | 1 |
| 5 | 11: no operation | 00011 | 11111 | 1 |
|  | arithmetic shift right | 00001 | 11111 | 1 |

Product = `0000111111` = **+63**.

## 6. Code

```python
def booth(m, q, n):
    mask = (1 << n) - 1
    a, q, q1, m_ = 0, q & mask, 0, m & mask
    for _ in range(n):
        if (q & 1, q1) == (1, 0):
            a = (a - m_) & mask
        elif (q & 1, q1) == (0, 1):
            a = (a + m_) & mask
        q1 = q & 1
        q = (q >> 1) | ((a & 1) << (n - 1))
        a = (a >> 1) | (a & (1 << (n - 1)))      # keep the sign
    p = (a << n) | q
    return p - (1 << 2 * n) if p >> (2 * n - 1) else p

print(booth(13, -6, 5), booth(-9, -7, 5))
bad = [(m, q) for m in range(-15, 16) for q in range(-16, 16) if booth(m, q, 5) != m * q]
print("errors with M from -15 to 15:", len(bad))
print("M = -16:", booth(-16, 3, 5), "but the true product is", -48)
```

Output:

```text
-78 63
errors with M from -15 to 15: 0
M = -16: 48 but the true product is -48
```

> [!WARNING]
> If M is the most negative n-bit number ($-16$ for 5 bits), $-M$ does not fit. Use one more bit (n + 1) for the registers.

## 7. Comparison

| Point | Shift and add | Booth |
| :--- | :--- | :--- |
| Signed operands | Needs correction | Direct |
| Adds for a run of ones | One per bit | Two per run |
| Worst case | All ones | Alternating bits |

## Common Mistakes

- Using a logical shift instead of an arithmetic shift.
- Reading the pair in the wrong order. It is $Q_0 Q_{-1}$.
- Choosing n too small to hold both operands with sign.
- Forgetting to shift in the last cycle.
- Including Q-1 in the product.

## Exam notes

**Memorise:** the 10 = subtract, 01 = add rule and the flowchart.

**Likely questions**

- *Number of cycles for n-bit operands?* n.
- *Advantage of Booth?* Handles signed numbers uniformly and skips runs.
- *Worst case?* Alternating 0 and 1.
- *Recode 11110000.* `0 0 0 -1 0 0 0 0`.
