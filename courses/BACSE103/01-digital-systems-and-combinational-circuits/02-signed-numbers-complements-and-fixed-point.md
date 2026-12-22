---
title: "Signed Numbers, Complements and Fixed Point"
summary: "Sign-magnitude, ones and twos complement, subtraction by complements, overflow detection and fixed point formats."
---

# Signed Numbers, Complements and Fixed Point

Hardware stores only bits, so the sign must be encoded in the bits too. The chosen encoding decides how simple the adder can be.

## 1. Complements

For a number of $n$ bits:

| Complement | Value | Quick method |
| :--- | :--- | :--- |
| Ones complement | $(2^n - 1) - N$ | Invert every bit |
| Twos complement | $2^n - N$ | Invert every bit, then add 1 |

Shortcut for twos complement: copy bits from the right up to and including the first 1, then invert the rest.

In general base $r$ there is the $(r-1)$'s complement and the $r$'s complement (9's and 10's in decimal).

## 2. Three Signed Representations

MSB = 0 means positive, 1 means negative, in all three.

| 4 bits | Sign-magnitude | Ones complement | Twos complement |
| :---: | :---: | :---: | :---: |
| 0111 | +7 | +7 | +7 |
| 0001 | +1 | +1 | +1 |
| 0000 | +0 | +0 | 0 |
| 1000 | -0 | -7 | -8 |
| 1001 | -1 | -6 | -7 |
| 1110 | -6 | -1 | -2 |
| 1111 | -7 | -0 | -1 |

| Property | Sign-magnitude | Ones complement | Twos complement |
| :--- | :--- | :--- | :--- |
| Range (n bits) | $\pm(2^{n-1}-1)$ | $\pm(2^{n-1}-1)$ | $-2^{n-1}$ to $2^{n-1}-1$ |
| Zeros | Two | Two | One |
| Adder | Needs sign comparison | Needs end-around carry | Plain binary adder |

> [!IMPORTANT]
> Computers use twos complement: one zero, and the same adder does signed and unsigned addition.

In twos complement the MSB has a **negative weight**:

$$N = -b_{n-1}2^{n-1} + \sum_{i=0}^{n-2} b_i 2^i$$

So $1011 = -8 + 2 + 1 = -5$.

**Sign extension:** to widen a twos complement number, copy the sign bit. $-5$ is `1011` in 4 bits and `11111011` in 8 bits.

## 3. Subtraction by Adding the Complement

$A - B = A + (\text{twos complement of } B)$. Discard the carry out of the MSB.

### Worked Example 1: 13 - 9 in 8 bits

```text
  13 = 00001101
  -9 = 11110111     (00001001 inverted is 11110110, plus 1)
 sum = 1 00000100   discard the carry, result = 00000100 = +4
```

### Worked Example 2: 9 - 13 in 8 bits

```text
   9 = 00001001
 -13 = 11110011
 sum = 11111100     no carry, sign bit 1, so negative
       twos complement of 11111100 is 00000100 = 4, result = -4
```

With **ones complement**, a carry out is added back to the LSB (end-around carry).

## 4. Overflow

**Overflow** means the true result does not fit in $n$ bits.

- It can occur only when adding two numbers of the **same sign** (or subtracting numbers of opposite signs).
- Test: $V = C_{n-1} \oplus C_n$ (carry into the sign bit XOR carry out of it).

```python
def add8(a, b):
    ua, ub = a & 0xFF, b & 0xFF
    c_in_msb = ((ua & 0x7F) + (ub & 0x7F)) >> 7
    total = ua + ub
    c_out = total >> 8
    r = total & 0xFF
    signed = r - 256 if r & 0x80 else r
    print(f"{a:5d} + {b:5d} = {r:08b} = {signed:5d}  C7={c_in_msb} C8={c_out} V={c_in_msb ^ c_out}")

add8(13, -9)
add8(9, -13)
add8(100, 50)
add8(-100, -50)
add8(-1, -1)
```

Output:

```text
   13 +    -9 = 00000100 =     4  C7=1 C8=1 V=0
    9 +   -13 = 11111100 =    -4  C7=0 C8=0 V=0
  100 +    50 = 10010110 =  -106  C7=1 C8=0 V=1
 -100 +   -50 = 01101010 =   106  C7=0 C8=1 V=1
   -1 +    -1 = 11111110 =    -2  C7=1 C8=1 V=0
```

100 + 50 = 150 exceeds +127, so the pattern reads as a negative number and $V = 1$. For $-1 + -1$ there is a carry out but **no** overflow.

## 5. Fixed Point Representation

In **fixed point** the binary point sits at an agreed position that is not stored. A format with 1 sign bit, $I$ integer bits and $F$ fraction bits is often written Q$I$.$F$.

- Stored integer = value x $2^F$.
- Resolution (smallest step) = $2^{-F}$.
- Range (twos complement) = $-2^{I}$ to $2^{I} - 2^{-F}$.

| Special case | Point position | Holds |
| :--- | :--- | :--- |
| Integer | Right of LSB | Whole numbers |
| Pure fraction | Right of sign bit | Values from -1 to just below 1 |

### Worked Example 3: Q3.4 (8 bits)

Encode $+5.3125$ and $-5.3125$.

- $5.3125 \times 16 = 85 = $ `01010101`, read as `0101.0101`.
- $-5.3125$ is the twos complement: `10101011`, read as `1010.1011`.
- Range is $-8$ to $+7.9375$, step $0.0625$.

A value such as 5.3 cannot be stored exactly: $5.3 \times 16 = 84.8$, rounded to 85, giving 5.3125 (error 0.0125).

### Fixed point arithmetic

- Add and subtract: ordinary integer addition, if both use the same $F$.
- Multiply: the product has $2F$ fraction bits, so shift right by $F$.
- Divide: shift the dividend left by $F$ first.

| Point | Fixed point | Floating point |
| :--- | :--- | :--- |
| Range | Small | Very large |
| Precision | Uniform step | Step grows with magnitude |
| Hardware | Integer ALU | Needs an FPU |
| Typical use | Low cost embedded and signal processing | Scientific computing |

## Common Mistakes

- Forgetting the "add 1" in twos complement.
- Keeping the final carry in twos complement subtraction.
- Calling every carry out an overflow.
- Extending a negative number with zeros instead of ones.
- Writing $-8$ as a 4-bit sign-magnitude number. It does not exist there.

## Exam notes

**Memorise:** ranges of all three forms, $V = C_{n-1} \oplus C_n$, resolution $2^{-F}$.

**Likely questions**

- *Represent -25 in 8 bits in all three forms.* Sign-magnitude `10011001`, ones `11100110`, twos `11100111`.
- *Why twos complement?* Single zero and one adder for both addition and subtraction.
- *Value of `10000000` in 8-bit twos complement?* -128. It has no positive counterpart.
- *Compare fixed and floating point.* Use the table above.
