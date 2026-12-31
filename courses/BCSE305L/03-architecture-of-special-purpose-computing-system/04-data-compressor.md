---
title: "Data Compressor"
summary: "Architecture of an embedded data compressor, run length, Huffman and dictionary coding with worked examples and requirements."
---

# Data Compressor

## The idea

Storage and link bandwidth cost money and energy. A **data compressor** takes a stream of symbols and produces a shorter stream from which the original (or a close copy) can be rebuilt. It sits inside modems, cameras, data loggers and satellites.

| Type | Recovery | Used for | Methods |
| --- | --- | --- | --- |
| Lossless | Exact | Text, code, medical records | Run length, Huffman, LZ |
| Lossy | Approximate | Images, audio, video | JPEG, MP3, H.264 |

$$\text{compression ratio} = \frac{\text{original size}}{\text{compressed size}}$$

## Architecture

```mermaid
flowchart LR
    IN["Input port"] --> IB["Input buffer"]
    IB --> E["Encoder"]
    T["Symbol table"] <--> E
    E --> BP["Bit packer"]
    BP --> OB["Output buffer"]
    OB --> OUT["Output port"]
    C["Control: start, table update, errors"] --> E
```

The **bit packer** is needed because codes have different lengths while memory and ports work in whole bytes. The buffers absorb the changing output rate.

## Requirements

| Requirement | Example figure |
| --- | --- |
| Function | Lossless table-based coding |
| Throughput | Keep up with the input rate |
| Latency | Bounded delay per symbol |
| Memory | Table plus buffers fit on chip |
| Power and cost | Fit a low-cost controller |
| Reliability | Detect errors; resynchronise after a bad block |

## Method 1: run length encoding

Replace repeats with count and symbol.

`AAAAAABBBBCCCCCCCCDD` (20 characters) becomes `6A4B8C2D` (8 characters). Ratio $= 20/8 = 2.5$. Data with no runs gets **longer**.

```c
#include <stdio.h>

int main(void)
{
    const char *s = "AAAAAABBBBCCCCCCCCDD";
    int i = 0;
    while (s[i]) {
        int n = 1;
        while (s[i + n] == s[i]) n++;
        printf("%d%c", n, s[i]);
        i += n;
    }
    printf("\n");
    return 0;
}
```

Output: `6A4B8C2D`

## Method 2: Huffman coding

Give frequent symbols short codes, with no code a prefix of another. Build a tree by repeatedly merging the two least probable nodes.

### Worked example

Symbols A, B, C, D, E with probabilities 0.4, 0.2, 0.2, 0.1, 0.1.

1. Merge D and E: 0.2.
2. Merge (DE) with C: 0.4.
3. Merge (CDE) with B: 0.6.
4. Merge with A: 1.0.

| Symbol | Code | Length |
| --- | --- | --- |
| A | 0 | 1 |
| B | 10 | 2 |
| C | 110 | 3 |
| D | 1110 | 4 |
| E | 1111 | 4 |

Average length $= 0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4) = 2.2$ bits.

A fixed code needs 3 bits for five symbols, so the ratio is $3/2.2 = 1.36$. Entropy, the lower limit, is about 2.12 bits per symbol. (Ties can be merged in other ways giving different codes with the same average.)

Decode `0 10 110 1111` gives A B C E.

## Method 3: dictionary (LZ) coding

Replace a repeated string by a reference (distance back, length) or a dictionary index. It learns patterns as it goes, needs no table in advance and is used in ZIP and PNG.

## Table-based hardware compressor

A table maps each input byte to a code and its length. For each symbol: look up, append the bits to a shift register, and send out a byte whenever 8 bits have gathered.

### Worked example: sizing

Input arrives at 1 MB/s. The encoder needs 40 clock cycles per byte.

- Required clock $= 10^6 \times 40 = 40$ MHz.
- A 256 entry table with up to 16 bit codes and a length byte needs $256 \times 3 = 768$ bytes.
- With average 5 bits per byte, output rate $= 5/8$ MB/s $= 625$ kB/s, ratio 1.6.

So a controller with at least a 50 MHz clock gives some margin.

## Trade-offs

Better compression costs more memory, time and energy. A radio sensor node compresses when the energy saved in transmission exceeds the energy spent compressing.

## Common mistakes

- Using lossy coding on data that must be exact.
- Forgetting that the decoder needs the same table.
- Ignoring data expansion for incompressible input.
- Building a Huffman code that is not prefix free.

## Exam notes

**Memorise:** block diagram, lossless versus lossy, ratio formula, Huffman steps.

**Likely questions**

1. *Why buffers?* Input and output rates differ and vary.
2. *Prefix property?* No codeword begins another, so decoding is unambiguous.
3. *When does RLE fail?* When data has few repeats.
4. *Ratio if 1 MB becomes 250 KB (binary units)?* About 4.
