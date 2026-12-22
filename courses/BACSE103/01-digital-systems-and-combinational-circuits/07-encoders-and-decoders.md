---
title: "Encoders and Decoders"
summary: "Binary decoders with enable, decoder based function design, the error detecting decoder, binary and priority encoders and code display decoding."
---

# Encoders and Decoders

- A **decoder** turns an $n$-bit code into one of up to $2^n$ output lines.
- An **encoder** does the reverse: one of $2^n$ input lines becomes an $n$-bit code.

## 1. Decoder

A 2-to-4 decoder with enable E (active high):

| E | A1 | A0 | Y0 | Y1 | Y2 | Y3 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | X | X | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 1 |

Each output is a **minterm**: $Y_i = E \cdot m_i$. Many real chips have active-low outputs built from NAND gates.

```mermaid
flowchart LR
    A["3-bit code A B C"] --> D["3 to 8 decoder"]
    E["Enable"] --> D
    D --> Y["Y0 to Y7, one active"]
```

**Larger decoders:** two 3-to-8 decoders make a 4-to-16 decoder. Connect the new MSB to the enable of the second and its complement to the enable of the first.

**Uses:** memory chip select, instruction opcode decoding, realising functions.

## 2. Worked Example 1: Full Adder With a Decoder

A decoder produces all minterms, so OR the ones you need.

$$S = \Sigma m(1,2,4,7), \qquad C_{out} = \Sigma m(3,5,6,7)$$

One 3-to-8 decoder and two 4-input OR gates.

## 3. Worked Example 2: Six Outputs With an Error Signal

Three inputs $A B C$, six outputs $D_0$ to $D_5$. If the input is 6 or 7, **all** outputs must go to 1.

Error signal: inputs 110 and 111 share $A = B = 1$, so $E_r = AB$.

$$D_i = m_i + AB$$

| A B C | D0 | D1 | D2 | D3 | D4 | D5 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 000 | 1 | 0 | 0 | 0 | 0 | 0 |
| 001 | 0 | 1 | 0 | 0 | 0 | 0 |
| 010 | 0 | 0 | 1 | 0 | 0 | 0 |
| 011 | 0 | 0 | 0 | 1 | 0 | 0 |
| 100 | 0 | 0 | 0 | 0 | 1 | 0 |
| 101 | 0 | 0 | 0 | 0 | 0 | 1 |
| 110 | 1 | 1 | 1 | 1 | 1 | 1 |
| 111 | 1 | 1 | 1 | 1 | 1 | 1 |

Hardware: one 3-to-8 decoder gives $m_0$ to $m_5$. OR each with $Y_6 + Y_7$ (or with one AND gate producing $AB$).

```python
for v in range(8):
    a, b, c = v >> 2 & 1, v >> 1 & 1, v & 1
    err = a & b
    print(f"{a}{b}{c}", *[int(v == i) | err for i in range(6)])
```

Output:

```text
000 1 0 0 0 0 0
001 0 1 0 0 0 0
010 0 0 1 0 0 0
011 0 0 0 1 0 0
100 0 0 0 0 1 0
101 0 0 0 0 0 1
110 1 1 1 1 1 1
111 1 1 1 1 1 1
```

## 4. Encoder

8-to-3 (octal to binary) encoder, assuming exactly one input is 1:

$$x = D_4 + D_5 + D_6 + D_7$$

$$y = D_2 + D_3 + D_6 + D_7$$

$$z = D_1 + D_3 + D_5 + D_7$$

Two weaknesses:

- If two inputs are 1, the output is wrong ($D_3$ and $D_4$ give 111).
- All inputs 0 looks the same as $D_0 = 1$.

## 5. Priority Encoder

The **highest numbered** active input wins. A valid bit V says whether any input is active.

| D3 | D2 | D1 | D0 | x | y | V |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

K-map minimisation gives:

$$x = D_2 + D_3, \qquad y = D_3 + D_1D_2', \qquad V = D_0 + D_1 + D_2 + D_3$$

Priority encoders are used to pick the highest priority **interrupt**.

```python
ok = True
for v in range(1, 16):
    d = [v >> i & 1 for i in range(4)]
    x = d[2] | d[3]
    y = d[3] | d[1] & (1 - d[2])
    ok &= 2 * x + y == max(i for i in range(4) if d[i])
print("priority encoder equations correct:", bool(ok))
```

Output:

```text
priority encoder equations correct: True
```

## 6. BCD to Seven Segment Decoder

A code converter: 4-bit BCD input, seven outputs a to g driving the segments. Inputs 10 to 15 are dont cares, which shrinks the logic. For example segment e is on for digits 0, 2, 6, 8 only:

$$e = B'D' + CD'$$

with inputs $A B C D$ (A is the MSB).

## Comparison

| Block | Inputs | Outputs | Gates used |
| :--- | :---: | :---: | :--- |
| Decoder | $n$ + enable | up to $2^n$ | AND or NAND |
| Encoder | up to $2^n$ | $n$ | OR |
| Demultiplexer | 1 data + $n$ select | $2^n$ | AND |

## Common Mistakes

- Confusing decoder with demultiplexer. A decoder with enable **is** a demultiplexer when E carries the data.
- Forgetting the valid bit in a priority encoder.
- Using OR gates on an active-low decoder. There you need NAND.

## Exam notes

**Memorise:** $Y_i = E \cdot m_i$, the octal encoder equations, the priority table.

**Likely questions**

- *Realise a function with a decoder.* Decoder plus OR of the required minterms.
- *How many 2-to-4 decoders make a 4-to-16?* Five: one selects which of four is enabled.
- *Need for a priority encoder?* Handles several active inputs.
- *Minimum input bits for 6 distinct commands?* 3, because $2^2 = 4 < 6 \le 2^3$.
