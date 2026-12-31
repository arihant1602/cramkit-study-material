---
title: "Arithmetic Coding"
summary: "Encoding a whole message as one number by narrowing an interval, and decoding it."
---

# Arithmetic Coding

## Idea

Huffman gives each symbol a whole number of bits. Arithmetic coding gives the **whole message** one subinterval of $[0,1)$; likely messages get wide intervals, which need few bits.

## Encoding rule

Give each symbol a slice $[c_{lo},c_{hi})$ of $[0,1)$ sized by its probability. Start with $low=0$, $high=1$. For each symbol:

$$R=high-low, \quad high=low+R\,c_{hi}, \quad low=low+R\,c_{lo}$$

(compute the new high from the **old** low).

## Worked example: encode "bacb"

| Symbol | a | b | c |
| --- | --- | --- | --- |
| $p$ | 0.5 | 0.3 | 0.2 |
| slice | $[0,0.5)$ | $[0.5,0.8)$ | $[0.8,1)$ |

| Read | low | high | width |
| --- | --- | --- | --- |
| start | 0 | 1 | 1 |
| b | 0.5 | 0.8 | 0.3 |
| a | 0.5 | 0.65 | 0.15 |
| c | 0.62 | 0.65 | 0.03 |
| b | 0.635 | 0.644 | 0.009 |

Any number in $[0.635, 0.644)$ identifies the message. The width 0.009 is the product $0.3\times0.5\times0.2\times0.3$.

The shortest binary fraction inside is $0.101001_2=0.640625$ (6 bits). The information content is $-\log_2 0.009=6.8$ bits.

> [!NOTE]
> Six bits work only if the decoder knows the message length and pads with zeros. If any continuation of the bits must still stay inside the interval, 8 bits are needed: $10100011$.

## Decoding 0.640625 (4 symbols)

Find the slice holding the value, output the symbol, then rescale: $v\leftarrow(v-c_{lo})/(c_{hi}-c_{lo})$.

| $v$ | slice | symbol |
| --- | --- | --- |
| 0.640625 | $[0.5,0.8)$ | b |
| 0.46875 | $[0,0.5)$ | a |
| 0.9375 | $[0.8,1)$ | c |
| 0.6875 | $[0.5,0.8)$ | b |

The decoder stops by the known length or an **end of message symbol**.

## Practical issues

Finite precision cannot hold ever shorter intervals. Real coders **renormalise**: when low and high share a leading bit, output it and shift. **Adaptive** and context models update the probabilities while coding (used in JBIG2, JPEG 2000, H.264).

## Huffman against arithmetic

| | Huffman | Arithmetic |
| --- | --- | --- |
| Unit coded | symbol | whole message |
| Bits per symbol | integer | can be fractional |
| Efficiency with skewed data | poorer | near entropy |
| Cost | low | higher |

## Common mistakes

- Using the updated low to compute high.
- Forgetting that the order of slices must match between encoder and decoder.

## Exam notes

**Memorise:** update equations and the decode rescaling.

**Likely questions**

1. *Why can it beat Huffman?* No whole bit per symbol restriction.
2. *What is transmitted?* One binary fraction (plus length or end symbol).
3. *Interval width after a message?* The product of the symbol probabilities.
