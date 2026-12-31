---
title: "JPEG Compression"
summary: "The baseline JPEG pipeline with level shift, DCT, quantisation, zigzag scan and entropy coding."
---

# JPEG Compression

## Pipeline (baseline)

```mermaid
flowchart LR
    A["RGB to YCbCr"] --> B["Subsample Cb, Cr"]
    B --> C["Split into 8x8 blocks"]
    C --> D["Subtract 128"]
    D --> E["2D DCT"]
    E --> F["Quantise"]
    F --> G["Zigzag scan"]
    G --> H["DC: difference; AC: run length"]
    H --> I["Huffman coding"]
```

| Step | Reason |
| --- | --- |
| YCbCr and subsampling | the eye sees less colour detail than brightness |
| Level shift | centre values on zero |
| DCT | pack energy into few coefficients |
| Quantisation | discard what is not noticed (**the main loss**) |
| Zigzag | order low to high frequency, giving long zero runs |
| Entropy coding | lossless packing |

$$\hat T(u,v)=\text{round}\left[\frac{T(u,v)}{Z(u,v)}\right], \qquad \dot T(u,v)=\hat T(u,v)\,Z(u,v)$$

$Z$ is the quantisation table, with small steps at low frequencies and large steps at high ones. The standard luminance table begins with the row $16, 11, 10, 16, 24, 40, 51, 61$. Lower quality scales $Z$ up.

## Zigzag order for the first coefficients

$(0,0),(0,1),(1,0),(2,0),(1,1),(0,2),(0,3),(1,2),(2,1),(3,0),\ldots$

## Worked example

Take an $8\times8$ block in which **every row** is $140,142,145,149,155,160,164,166$.

1. Subtract 128: $12,14,17,21,27,32,36,38$.
2. 2D DCT. Because rows are identical, only the first row of $T$ is nonzero: $197,\,-75.4,\,3.2,\,1.0,\,-1.0,\,-1.1,\,-0.2,\,0.8$.
3. Divide by $16,11,10,16,\ldots$ and round: $12,\,-7,\,0,0,0,0,0,0$.
4. Zigzag: $12,\,-7$, then end of block (EOB).
5. DC is coded as the difference from the previous block's DC; AC as (zero run, value) pairs.
6. Decode: multiply ($192,\,-77$), inverse DCT, add 128, round: every row becomes $139,141,144,149,155,160,163,165$.

Maximum error is 1 grey level, although 64 pixels were reduced to two numbers.

## Artefacts

| Artefact | Cause |
| --- | --- |
| Blocking | blocks quantised independently |
| Ringing near edges | high frequencies removed |
| Colour bleeding | chroma subsampling |

**JPEG 2000** uses wavelets, avoids blocks and supports lossless mode.

| Good for | Poor for |
| --- | --- |
| photographs | text, line art, sharp graphics |

## Entropy coding detail

The DC difference and each AC value are sent as a size category (the number of bits needed for the magnitude) followed by those bits. For AC terms the category is paired with the preceding run of zeros, and this (run, size) pair is what gets the Huffman code. A run longer than 15 uses a special symbol for 16 zeros. In the worked block, $-7$ needs 3 bits, so it is sent as the code for run 0, size 3, followed by 3 bits, and then EOB.

## Common mistakes

- Forgetting the level shift or the final $+128$.
- Calling the DCT the lossy step. Apart from rounding it is reversible.
- Running a normal row by row scan instead of zigzag.

## Exam notes

**Memorise:** the pipeline order and quantisation equations.

**Likely questions**

1. *Why $8\times8$ blocks?* A balance of cost and local correlation.
2. *Why is DC coded differentially?* Neighbouring block averages are similar.
3. *How is quality controlled?* By scaling the quantisation table.
