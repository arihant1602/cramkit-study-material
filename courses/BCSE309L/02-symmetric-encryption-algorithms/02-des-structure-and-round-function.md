---
title: "DES: Structure and Round Function"
summary: "The 16 round Feistel network, expansion, S-boxes, P permutation and a full worked first round."
---

# DES: Structure and Round Function

## The idea in plain language

The Data Encryption Standard encrypts 64 bit blocks with a 56 bit key using 16 identical Feistel rounds. It is now broken by brute force, but it is the standard example of block cipher design.

| Property | Value |
|---|---|
| Block | 64 bits |
| Key | 64 bits given, 56 used (8 parity bits) |
| Rounds | 16 |
| Round key | 48 bits |

## Overall flow

```mermaid
flowchart TD
    P["64 bit plaintext"] --> IP["Initial permutation"]
    IP --> R["16 Feistel rounds with K1 to K16"]
    R --> SW["32 bit swap"]
    SW --> FP["Inverse initial permutation"]
    FP --> C["64 bit ciphertext"]
```

IP and its inverse add no security. Decryption uses the same flow with $K_{16}$ to $K_1$.

Tables are read as "output bit $i$ comes from input bit number in position $i$". Bit 1 is the leftmost.

### Initial permutation

| | | | | | | | |
|---|---|---|---|---|---|---|---|
| 58 | 50 | 42 | 34 | 26 | 18 | 10 | 2 |
| 60 | 52 | 44 | 36 | 28 | 20 | 12 | 4 |
| 62 | 54 | 46 | 38 | 30 | 22 | 14 | 6 |
| 64 | 56 | 48 | 40 | 32 | 24 | 16 | 8 |
| 57 | 49 | 41 | 33 | 25 | 17 | 9 | 1 |
| 59 | 51 | 43 | 35 | 27 | 19 | 11 | 3 |
| 61 | 53 | 45 | 37 | 29 | 21 | 13 | 5 |
| 63 | 55 | 47 | 39 | 31 | 23 | 15 | 7 |

## The round function F(R, K)

```mermaid
flowchart LR
    R["R 32 bits"] --> E["Expansion E to 48"]
    E --> X["XOR with round key"]
    X --> S["8 S-boxes, 6 bits to 4 bits"]
    S --> P["P permutation 32 bits"]
```

### Expansion table E

Each 4 bit group borrows one neighbouring bit on each side.

| | | | | | |
|---|---|---|---|---|---|
| 32 | 1 | 2 | 3 | 4 | 5 |
| 4 | 5 | 6 | 7 | 8 | 9 |
| 8 | 9 | 10 | 11 | 12 | 13 |
| 12 | 13 | 14 | 15 | 16 | 17 |
| 16 | 17 | 18 | 19 | 20 | 21 |
| 20 | 21 | 22 | 23 | 24 | 25 |
| 24 | 25 | 26 | 27 | 28 | 29 |
| 28 | 29 | 30 | 31 | 32 | 1 |

### S-box rule

For 6 input bits $b_1b_2b_3b_4b_5b_6$: **row** $= b_1b_6$ (0 to 3), **column** $= b_2b_3b_4b_5$ (0 to 15). The entry is written as 4 bits.

Examples: S2 with `101101` has row `11` = 3, column `0110` = 6, output 4 = `0100`. S5 with `010011` has row 1, column 9, output 0 = `0000`. S7 with `111110` has row 2, column 15, output 2 = `0010`.

The S-boxes are the only non linear part of DES.

**S1**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 14 | 4 | 13 | 1 | 2 | 15 | 11 | 8 | 3 | 10 | 6 | 12 | 5 | 9 | 0 | 7 |
| **1** | 0 | 15 | 7 | 4 | 14 | 2 | 13 | 1 | 10 | 6 | 12 | 11 | 9 | 5 | 3 | 8 |
| **2** | 4 | 1 | 14 | 8 | 13 | 6 | 2 | 11 | 15 | 12 | 9 | 7 | 3 | 10 | 5 | 0 |
| **3** | 15 | 12 | 8 | 2 | 4 | 9 | 1 | 7 | 5 | 11 | 3 | 14 | 10 | 0 | 6 | 13 |

**S2**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 15 | 1 | 8 | 14 | 6 | 11 | 3 | 4 | 9 | 7 | 2 | 13 | 12 | 0 | 5 | 10 |
| **1** | 3 | 13 | 4 | 7 | 15 | 2 | 8 | 14 | 12 | 0 | 1 | 10 | 6 | 9 | 11 | 5 |
| **2** | 0 | 14 | 7 | 11 | 10 | 4 | 13 | 1 | 5 | 8 | 12 | 6 | 9 | 3 | 2 | 15 |
| **3** | 13 | 8 | 10 | 1 | 3 | 15 | 4 | 2 | 11 | 6 | 7 | 12 | 0 | 5 | 14 | 9 |

**S3**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 10 | 0 | 9 | 14 | 6 | 3 | 15 | 5 | 1 | 13 | 12 | 7 | 11 | 4 | 2 | 8 |
| **1** | 13 | 7 | 0 | 9 | 3 | 4 | 6 | 10 | 2 | 8 | 5 | 14 | 12 | 11 | 15 | 1 |
| **2** | 13 | 6 | 4 | 9 | 8 | 15 | 3 | 0 | 11 | 1 | 2 | 12 | 5 | 10 | 14 | 7 |
| **3** | 1 | 10 | 13 | 0 | 6 | 9 | 8 | 7 | 4 | 15 | 14 | 3 | 11 | 5 | 2 | 12 |

**S4**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 7 | 13 | 14 | 3 | 0 | 6 | 9 | 10 | 1 | 2 | 8 | 5 | 11 | 12 | 4 | 15 |
| **1** | 13 | 8 | 11 | 5 | 6 | 15 | 0 | 3 | 4 | 7 | 2 | 12 | 1 | 10 | 14 | 9 |
| **2** | 10 | 6 | 9 | 0 | 12 | 11 | 7 | 13 | 15 | 1 | 3 | 14 | 5 | 2 | 8 | 4 |
| **3** | 3 | 15 | 0 | 6 | 10 | 1 | 13 | 8 | 9 | 4 | 5 | 11 | 12 | 7 | 2 | 14 |

**S5**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 2 | 12 | 4 | 1 | 7 | 10 | 11 | 6 | 8 | 5 | 3 | 15 | 13 | 0 | 14 | 9 |
| **1** | 14 | 11 | 2 | 12 | 4 | 7 | 13 | 1 | 5 | 0 | 15 | 10 | 3 | 9 | 8 | 6 |
| **2** | 4 | 2 | 1 | 11 | 10 | 13 | 7 | 8 | 15 | 9 | 12 | 5 | 6 | 3 | 0 | 14 |
| **3** | 11 | 8 | 12 | 7 | 1 | 14 | 2 | 13 | 6 | 15 | 0 | 9 | 10 | 4 | 5 | 3 |

**S6**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 12 | 1 | 10 | 15 | 9 | 2 | 6 | 8 | 0 | 13 | 3 | 4 | 14 | 7 | 5 | 11 |
| **1** | 10 | 15 | 4 | 2 | 7 | 12 | 9 | 5 | 6 | 1 | 13 | 14 | 0 | 11 | 3 | 8 |
| **2** | 9 | 14 | 15 | 5 | 2 | 8 | 12 | 3 | 7 | 0 | 4 | 10 | 1 | 13 | 11 | 6 |
| **3** | 4 | 3 | 2 | 12 | 9 | 5 | 15 | 10 | 11 | 14 | 1 | 7 | 6 | 0 | 8 | 13 |

**S7**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 4 | 11 | 2 | 14 | 15 | 0 | 8 | 13 | 3 | 12 | 9 | 7 | 5 | 10 | 6 | 1 |
| **1** | 13 | 0 | 11 | 7 | 4 | 9 | 1 | 10 | 14 | 3 | 5 | 12 | 2 | 15 | 8 | 6 |
| **2** | 1 | 4 | 11 | 13 | 12 | 3 | 7 | 14 | 10 | 15 | 6 | 8 | 0 | 5 | 9 | 2 |
| **3** | 6 | 11 | 13 | 8 | 1 | 4 | 10 | 7 | 9 | 5 | 0 | 15 | 14 | 2 | 3 | 12 |

**S8**

| row | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 13 | 2 | 8 | 4 | 6 | 15 | 11 | 1 | 10 | 9 | 3 | 14 | 5 | 0 | 12 | 7 |
| **1** | 1 | 15 | 13 | 8 | 10 | 3 | 7 | 4 | 12 | 5 | 6 | 11 | 0 | 14 | 9 | 2 |
| **2** | 7 | 11 | 4 | 1 | 9 | 12 | 14 | 2 | 0 | 6 | 10 | 13 | 15 | 3 | 5 | 8 |
| **3** | 2 | 1 | 14 | 7 | 4 | 10 | 8 | 13 | 15 | 12 | 9 | 0 | 3 | 5 | 6 | 11 |

### P permutation

| | | | | | | | |
|---|---|---|---|---|---|---|---|
| 16 | 7 | 20 | 21 | 29 | 12 | 28 | 17 |
| 1 | 15 | 23 | 26 | 5 | 18 | 31 | 10 |
| 2 | 8 | 24 | 14 | 32 | 27 | 3 | 9 |
| 19 | 13 | 30 | 6 | 22 | 11 | 4 | 25 |

## Worked example: round 1

Plaintext `0123456789ABCDEF`, key `1F2E3D4C5B6A7988`, $K_1$ = `613208AFDCF8` (derived in the next topic).

**Step 1. IP** gives `CC00CCFFF0AAF0AA`, so $L_0$ = `CC00CCFF`, $R_0$ = `F0AAF0AA`.

**Step 2. Expansion** $E(R_0)$:

`011110 100001 010101 010101 011110 100001 010101 010101`

**Step 3. XOR** with $K_1$ = `011000 010011 001000 001000 101011 111101 110011 111000`:

`000110 110010 011101 011101 110101 011100 100110 101101`

**Step 4. S-boxes**

| Box | Input | Row | Column | Output |
|---|---|---|---|---|
| S1 | 000110 | 0 | 3 | 1 = 0001 |
| S2 | 110010 | 2 | 9 | 8 = 1000 |
| S3 | 011101 | 1 | 14 | 15 = 1111 |
| S4 | 011101 | 1 | 14 | 14 = 1110 |
| S5 | 110101 | 3 | 10 | 0 = 0000 |
| S6 | 011100 | 0 | 14 | 5 = 0101 |
| S7 | 100110 | 2 | 3 | 13 = 1101 |
| S8 | 101101 | 3 | 6 | 8 = 1000 |

S-box output `18FE05D8`.

**Step 5. P** gives `0E59314F`.

**Step 6.** $R_1 = L_0 \oplus$ `0E59314F` = `CC00CCFF` $\oplus$ `0E59314F` = `C259FDB0`, and $L_1$ = `F0AAF0AA`.

After all 16 rounds, swap and inverse IP, the ciphertext is `8E9568C02DC56CCA`.

## Properties and strength

- **Avalanche effect**: flipping one input bit changes about half the output bits.
- **Weak keys**: 4 keys make all round keys equal, so encrypting twice returns the plaintext.
- **Brute force**: $2^{56}$ is feasible; it was demonstrated in under a day in 1999.
- **Double DES** falls to a meet in the middle attack (about $2^{57}$ work). **Triple DES** $C = E_{K_1}(D_{K_2}(E_{K_3}(P)))$ is much stronger but slow and now retired.

## Common mistakes

- Reading the S-box row from the first two bits. It is the first and last.
- XORing the key before expansion.
- Forgetting the final swap before inverse IP.
- Numbering bits from the right.

## Exam notes

**Memorise**

- [ ] E, XOR, S, P order
- [ ] Row = outer bits, column = middle bits
- [ ] 64 bit block, 56 bit key, 16 rounds

**Likely questions**

1. **S1 output for 111111?**
   Row 3, column 15: 13 = `1101`.
2. **Why expand R?**
   To match the 48 bit key and make each bit affect two S-boxes.
3. **Which component gives confusion?**
   The S-boxes.
4. **How many S-boxes and what size?**
   8, each 6 bits in and 4 bits out.
5. **What is meet in the middle?**
   Encrypting from one end and decrypting from the other to match middle values, which breaks double encryption.
