---
title: "Number Systems and Base Conversion"
summary: "Digital versus analog, positional number systems, conversion between binary, octal, decimal and hexadecimal, and basic binary arithmetic."
---

# Number Systems and Base Conversion

## 1. Digital Systems

A **digital system** processes information held as discrete values. An **analog** signal can take any value in a range. A digital signal takes only a few fixed levels, almost always two: **0** and **1**.

| Point | Analog | Digital |
| :--- | :--- | :--- |
| Values | Continuous | Discrete |
| Noise | Accumulates | Removed while the level is still recognisable |
| Storage and copying | Degrades | Exact |
| Example | Voltage from a microphone | Data in memory |

- One binary digit is a **bit**. 4 bits make a **nibble**, 8 bits a **byte**.
- A **word** is the number of bits the processor handles at once (16, 32 or 64).
- A digital system is built from **combinational** circuits (output depends only on present inputs) and **sequential** circuits (output also depends on stored state).

## 2. Positional Number Systems

In base (radix) $r$ the digits are $0$ to $r-1$, and each position has a weight that is a power of $r$:

$$N = \sum_{i=-m}^{n-1} d_i \, r^i$$

| System | Base | Digits | Bits per digit |
| :--- | :---: | :--- | :---: |
| Binary | 2 | 0, 1 | 1 |
| Octal | 8 | 0 to 7 | 3 |
| Decimal | 10 | 0 to 9 | none exact |
| Hexadecimal | 16 | 0 to 9, A to F (A = 10, F = 15) | 4 |

The leftmost bit is the **MSB** (most significant), the rightmost the **LSB**.

## 3. Conversion Methods

### Any base to decimal

Multiply each digit by its weight and add.

$$(1011.01)_2 = 8 + 0 + 2 + 1 + 0 + 0.25 = (11.25)_{10}$$

$$(2\text{F})_{16} = 2 \times 16 + 15 = (47)_{10}$$

### Decimal to base r

- **Integer part:** divide by $r$ repeatedly. Read the remainders from **last to first**.
- **Fraction part:** multiply by $r$ repeatedly. Take the integer parts from **first to last**.

### Between binary, octal and hexadecimal

Group bits **starting at the binary point**: in threes for octal, fours for hex. Pad with zeros at the outer ends. To go between octal and hex, pass through binary.

## 4. Worked Example 1: Decimal to Binary and Hex

Convert $123.625_{10}$.

| Step | Quotient | Remainder |
| :--- | :---: | :---: |
| 123 / 2 | 61 | 1 (LSB) |
| 61 / 2 | 30 | 1 |
| 30 / 2 | 15 | 0 |
| 15 / 2 | 7 | 1 |
| 7 / 2 | 3 | 1 |
| 3 / 2 | 1 | 1 |
| 1 / 2 | 0 | 1 (MSB) |

| Step | Result | Bit |
| :--- | :---: | :---: |
| 0.625 x 2 | 1.25 | 1 |
| 0.25 x 2 | 0.5 | 0 |
| 0.5 x 2 | 1.0 | 1 |

So $123.625_{10} = 1111011.101_2$.

Group in fours: `0111 1011 . 1010` gives $7\text{B.A}_{16}$. Group in threes: `001 111 011 . 101` gives $173.5_8$.

## 5. Worked Example 2: Hex to Octal and Decimal

Convert $(\text{BC9.8})_{16}$.

1. Each hex digit to 4 bits: `1011 1100 1001 . 1000`
2. Regroup in threes from the point: `101 111 001 001 . 100`
3. Octal: $5711.4_8$
4. Decimal: $11 \times 256 + 12 \times 16 + 9 + 8/16 = 3017.5$

## 6. A Converter Program

Fractions do not always terminate. $0.1_{10}$ repeats forever in binary, which is why floating point is often inexact.

```python
DIGITS = "0123456789ABCDEF"

def convert(value, base, places=12):
    whole = int(value)
    frac = value - whole
    out = ""
    while True:
        whole, rem = divmod(whole, base)
        out = DIGITS[rem] + out
        if whole == 0:
            break
    if frac:
        out += "."
        for _ in range(places):
            frac *= base
            out += DIGITS[int(frac)]
            frac -= int(frac)
            if frac == 0:
                break
    return out

for v in (123.625, 3017.5, 0.1):
    print(v, "bin", convert(v, 2), "oct", convert(v, 8), "hex", convert(v, 16))
```

Output:

```text
123.625 bin 1111011.101 oct 173.5 hex 7B.A
3017.5 bin 101111001001.1 oct 5711.4 hex BC9.8
0.1 bin 0.000110011001 oct 0.063146314631 hex 0.199999999999
```

## 7. Binary Arithmetic

| $a + b$ | Sum | Carry |
| :---: | :---: | :---: |
| 0 + 0 | 0 | 0 |
| 0 + 1 | 1 | 0 |
| 1 + 0 | 1 | 0 |
| 1 + 1 | 0 | 1 |

Addition: $1011 + 0110 = 10001$ (11 + 6 = 17).

Unsigned multiplication is shift and add: $101 \times 11 = 101 + 1010 = 1111$ (5 x 3 = 15).

### Binary codes

| Code | Rule | 59 in this code |
| :--- | :--- | :--- |
| Pure binary | Positional weights | `111011` |
| BCD (8421) | Each decimal digit in 4 bits | `0101 1001` |
| Excess-3 | BCD of (digit + 3) | `1000 1100` |
| Gray | Neighbours differ in one bit | `100110` |

Binary to Gray: keep the MSB, then XOR each pair of neighbouring bits: $g_i = b_{i+1} \oplus b_i$. Gray code is what orders the rows of a Karnaugh map.

## Common Mistakes

- Reading division remainders top to bottom. The first remainder is the LSB.
- Grouping bits from the left edge. Always group outward from the binary point.
- Treating BCD as binary. $59$ in BCD is 8 bits, not `111011`.
- Forgetting that a trailing group must be padded with zeros on the right of the point (`.1` in hex is `.1000`, which is 8).

## Exam notes

**Memorise:** hex digit to 4-bit patterns, powers of 2 up to $2^{16}$, divide for integers, multiply for fractions.

**Likely questions**

- *Convert $(11000101.101101)_2$ to octal and decimal.* Octal $305.55_8$, decimal $197.703125$.
- *How many values fit in n bits?* $2^n$, from 0 to $2^n - 1$ unsigned.
- *Why is digital preferred?* Noise immunity, exact storage, easy design with integrated circuits.
- *Gray code of 1011?* `1110`.
