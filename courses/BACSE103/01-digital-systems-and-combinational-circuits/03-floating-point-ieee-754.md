---
title: "Floating Point Representation and IEEE 754"
summary: "Normalised scientific notation in binary, the IEEE 754 single and double formats, special values, encoding, decoding, rounding and addition."
---

# Floating Point Representation and IEEE 754

Floating point is scientific notation in binary. The point "floats" because an exponent records where it belongs, so the same 32 bits can hold very large and very small values.

$$\text{value} = (-1)^S \times M \times 2^{E}$$

- **S** sign, **M** significand (mantissa), **E** exponent.
- **Normalised** form: exactly one 1 before the point, $1.f \times 2^E$. Because that bit is always 1, it is **not stored** (the hidden bit).

## 1. IEEE 754 Formats

| Format | Total bits | Sign | Exponent | Fraction | Bias |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Single precision | 32 | 1 | 8 | 23 | 127 |
| Double precision | 64 | 1 | 11 | 52 | 1023 |

```text
single:  | S (1) |  exponent (8)  |          fraction (23)          |
bit        31      30 ........ 23   22 .......................... 0
```

For a normalised number:

$$\text{value} = (-1)^S \times (1.F)_2 \times 2^{E_{stored} - 127}$$

**Why a biased exponent?** It makes the stored exponent unsigned, so two positive floats compare in the same order as their bit patterns.

## 2. Special Values (single precision)

| Stored exponent | Fraction | Meaning |
| :---: | :---: | :--- |
| 0 | 0 | $\pm 0$ |
| 0 | non-zero | Denormalised: $0.F \times 2^{-126}$ |
| 1 to 254 | any | Normalised number |
| 255 | 0 | $\pm \infty$ |
| 255 | non-zero | NaN (not a number) |

- Largest normal value: $(2 - 2^{-23}) \times 2^{127} \approx 3.40 \times 10^{38}$.
- Smallest normal positive: $2^{-126} \approx 1.18 \times 10^{-38}$.
- Smallest denormal: $2^{-149} \approx 1.40 \times 10^{-45}$.

## 3. Encoding Steps

1. Record the sign.
2. Convert the magnitude to binary.
3. Normalise to $1.f \times 2^E$.
4. Stored exponent $= E + 127$, written in 8 bits.
5. Fraction = bits after the point, padded with zeros to 23.
6. Join S, exponent, fraction and group in fours for hex.

## 4. Worked Example 1: Encode -118.625

1. Sign = 1.
2. $118 = 1110110_2$ and $0.625 = .101_2$, so $1110110.101_2$.
3. Normalise: $1.110110101 \times 2^6$.
4. Exponent $= 6 + 127 = 133 = 10000101_2$.
5. Fraction = `11011010100000000000000`.

```text
1 10000101 11011010100000000000000
= 1100 0010 1110 1101 0100 0000 0000 0000
= 0xC2ED4000
```

## 5. Worked Example 2: Decode 0x41460000

1. Bits: `0 10000010 10001100000000000000000`.
2. S = 0, stored exponent = 130, so $E = 3$.
3. Significand $= 1.100011_2$.
4. Value $= 1.100011_2 \times 2^3 = 1100.011_2 = 12.375$.

## 6. Worked Example 3: 0.1 and Rounding

$0.1 = 1.100110011001100\ldots_2 \times 2^{-4}$. The pattern repeats forever, so it is rounded to 23 bits (IEEE default: **round to nearest, ties to even**).

## 7. Check With Code

```python
import struct

def show(x):
    word = struct.unpack(">I", struct.pack(">f", x))[0]
    s, e, f = word >> 31, (word >> 23) & 0xFF, word & 0x7FFFFF
    back = struct.unpack(">f", struct.pack(">f", x))[0]
    print(f"{x:>9}  0x{word:08X}  S={s} E={e:3d} F={f:023b}  stored={back!r}")

for v in (-118.625, 12.375, 0.1, 1.0, -0.75, 85.125):
    show(v)
d = struct.unpack(">Q", struct.pack(">d", -118.625))[0]
print(f"double of -118.625 = 0x{d:016X}")
print(0.1 + 0.2 == 0.3, 0.1 + 0.2)
```

Output:

```text
 -118.625  0xC2ED4000  S=1 E=133 F=11011010100000000000000  stored=-118.625
   12.375  0x41460000  S=0 E=130 F=10001100000000000000000  stored=12.375
      0.1  0x3DCCCCCD  S=0 E=123 F=10011001100110011001101  stored=0.10000000149011612
      1.0  0x3F800000  S=0 E=127 F=00000000000000000000000  stored=1.0
    -0.75  0xBF400000  S=1 E=126 F=10000000000000000000000  stored=-0.75
   85.125  0x42AA4000  S=0 E=133 F=01010100100000000000000  stored=85.125
double of -118.625 = 0xC05DA80000000000
False 0.30000000000000004
```

In double precision the stored exponent of -118.625 is $6 + 1023 = 1029$.

## 8. Floating Point Addition

```mermaid
flowchart TD
    A["Compare exponents"] --> B["Shift the smaller significand right until exponents match"]
    B --> C["Add or subtract significands"]
    C --> D["Normalise the result"]
    D --> E["Round, then renormalise if needed"]
    E --> F["Check overflow and underflow"]
```

**Example:** $12.375 + 0.75$.

- $12.375 = 1.100011 \times 2^3$ and $0.75 = 1.1 \times 2^{-1}$.
- Align: $0.75 = 0.00011 \times 2^3$.
- Add: $1.100011 + 0.000110 = 1.101001$.
- Result $1.101001 \times 2^3 = 1101.001_2 = 13.125$. Already normalised.

**Multiplication:** XOR the signs, add the exponents (subtract one bias, since both include it), multiply the significands, normalise, round.

## More Worked Examples

### Decode a negative word: 0xC1580000

1. Bits: `1 10000010 10110000000000000000000`.
2. S = 1, stored exponent 130, so $E = 3$.
3. Significand $1.1011_2$, value $-1.1011_2 \times 2^3 = -1101.1_2 = -13.5$.

### Multiply 12.5 by -0.375

- $12.5 = 1.1001_2 \times 2^3$ and $-0.375 = -1.1_2 \times 2^{-2}$.
- Sign: $0 \oplus 1 = 1$.
- Exponent: $3 + (-2) = 1$. With stored values: $130 + 125 - 127 = 128$.
- Significands: $1.1001 \times 1.1 = 10.01011$.
- Normalise: $1.001011 \times 2^2$. Result $-100.1011_2 = -4.6875$.

### Spacing of floats

The gap between neighbouring single precision numbers in $[2^E, 2^{E+1})$ is $2^{E-23}$. Above $2^{24}$ not every integer can be stored.

```python
import struct

def single(x):
    return struct.unpack(">f", struct.pack(">f", x))[0]

print(struct.unpack(">f", bytes.fromhex("C1580000"))[0], 12.5 * -0.375)
print(single(16777216.0), single(16777217.0), single(16777218.0))
tiny = struct.unpack(">f", bytes.fromhex("00000001"))[0]
print(tiny == 2.0 ** -149, tiny)
```

Output:

```text
-13.5 -4.6875
16777216.0 16777216.0 16777218.0
True 1.401298464324817e-45
```

## Common Mistakes

- Storing the hidden leading 1 in the fraction.
- Writing the actual exponent without adding 127.
- Padding the fraction on the left. Zeros go on the **right**.
- Assuming floating point addition is associative. Rounding can make $(a+b)+c \ne a+(b+c)$.

## Exam notes

**Memorise:** field widths 1, 8, 23 and 1, 11, 52; bias 127 and 1023; the special value table.

**Likely questions**

- *Encode -0.75.* $-1.1 \times 2^{-1}$, exponent 126, word `0xBF400000`.
- *Encode 85.125.* $1.010101001 \times 2^6$, word `0x42AA4000`.
- *What do all-ones exponent and zero fraction mean?* Infinity.
- *Why is there a bias?* So exponents are stored unsigned and compare easily.
- *Why is 0.1 + 0.2 not exactly 0.3?* None of them has a finite binary expansion.
