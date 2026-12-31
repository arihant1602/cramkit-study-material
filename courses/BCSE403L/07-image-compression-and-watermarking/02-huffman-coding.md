---
title: "Huffman Coding"
summary: "Building optimal prefix codes, computing average length, entropy and efficiency, and decoding."
---

# Huffman Coding

## Idea

Give short codes to frequent symbols and long codes to rare ones. Huffman builds the **optimal prefix code** (no codeword is the start of another) for symbol by symbol coding.

## Algorithm

1. List symbols with probabilities.
2. Combine the **two smallest** into a new node with their sum.
3. Repeat until one node remains.
4. Label the two branches at each node 0 and 1, and read each code from the root down.

## Worked example

| Symbol | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| $p$ | 0.4 | 0.2 | 0.2 | 0.1 | 0.1 |

| Step | Merge | New node |
| --- | --- | --- |
| 1 | D (0.1) + E (0.1) | DE 0.2 |
| 2 | B (0.2) + C (0.2) | BC 0.4 |
| 3 | DE (0.2) + A (0.4) | ADE 0.6 |
| 4 | BC (0.4) + ADE (0.6) | root 1.0 |

```mermaid
flowchart TB
    R["1.0"] -->|"1"| BC["BC 0.4"]
    R -->|"0"| ADE["ADE 0.6"]
    BC -->|"1"| B["B"]
    BC -->|"0"| C["C"]
    ADE -->|"0"| A["A"]
    ADE -->|"1"| DE["DE 0.2"]
    DE -->|"1"| D["D"]
    DE -->|"0"| E["E"]
```

| Symbol | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| code | 00 | 11 | 10 | 011 | 010 |
| length | 2 | 2 | 2 | 3 | 3 |

$$L_{avg}=0.8+0.4+0.4+0.3+0.3=2.2 \text{ bits}$$

$$H=-\sum p\log_2p=2.122 \text{ bits}, \qquad \eta=2.122/2.2=96.45\%$$

Against a fixed 3 bit code, $C=3/2.2=1.36$.

**Decoding** $0001110$: read until a codeword matches: 00 = A, then 011 = D, then 10 = C. Result ADC.

## Notes on ties and words

- Different tie breaking gives different codes, possibly different lengths per symbol, but the **same** $L_{avg}$.
- For a word, first count letters: the probability is count divided by word length. For "BANANA": A $3/6$, N $2/6$, B $1/6$; codes of lengths 1, 2, 2 give $L_{avg}=1.5$ bits and $H=1.459$, $\eta=97.3\%$.

## When the code is perfect

If all probabilities are powers of $1/2$, then $l_k=-\log_2p_k$ exactly, so $L_{avg}=H$ and $\eta=100\%$.

## Limits

- Needs the probabilities (or two passes).
- Each symbol takes at least 1 bit, which is wasteful when one symbol has probability near 1.
- A single bit error can desynchronise decoding.

## Second worked example: probabilities that are powers of one half

Seven messages with $p=0.25,0.25,0.125,0.125,0.125,0.0625,0.0625$. Merging gives lengths $2,2,3,3,3,4,4$, for example codes $10, 11, 001, 010, 011, 0000, 0001$.

$$L_{avg}=2(0.5)+3(0.375)+4(0.125)=2.625$$

$$H=0.25(2)(2)+0.125(3)(3)+0.0625(4)(2)=2.625$$

Efficiency is $100\%$ and redundancy 0.

## Common mistakes

- Merging the two largest.
- Reading codes from leaf to root without reversing.
- Using $\log_{10}$. Use $\log_2x=\ln x/\ln2$.

## Exam notes

**Memorise:** algorithm, $L_{avg}$, $H$, $\eta$.

**Likely questions**

1. *What is a prefix code?* No codeword prefixes another, so decoding is instant.
2. *When is $\eta=100\%$?* Dyadic probabilities.
3. *Where is Huffman used in images?* The entropy coding stage of JPEG.
