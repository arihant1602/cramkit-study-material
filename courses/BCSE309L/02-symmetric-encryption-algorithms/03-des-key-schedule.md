---
title: "DES: Key Generation"
summary: "Parity drop, left circular shifts, compression permutation and three round keys computed bit by bit."
---

# DES: Key Generation

## The idea in plain language

From one 64 bit key DES makes sixteen 48 bit round keys: throw away the parity bits, split the rest into two halves, rotate both halves a little each round, and pick 48 bits.

```mermaid
flowchart TD
    K["64 bit key"] --> PC1["PC-1: drop parity, 56 bits"]
    PC1 --> CD["C0 and D0, 28 bits each"]
    CD --> LS["Left circular shift"]
    LS --> PC2["PC-2: compress to 48 bit Ki"]
    LS --> LS
```

## PC-1 (parity drop)

The first 28 entries form $C_0$, the last 28 form $D_0$.

| | | | | | | |
|---|---|---|---|---|---|---|
| 57 | 49 | 41 | 33 | 25 | 17 | 9 |
| 1 | 58 | 50 | 42 | 34 | 26 | 18 |
| 10 | 2 | 59 | 51 | 43 | 35 | 27 |
| 19 | 11 | 3 | 60 | 52 | 44 | 36 |
| 63 | 55 | 47 | 39 | 31 | 23 | 15 |
| 7 | 62 | 54 | 46 | 38 | 30 | 22 |
| 14 | 6 | 61 | 53 | 45 | 37 | 29 |
| 21 | 13 | 5 | 28 | 20 | 12 | 4 |

## Shift schedule

| Round | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Left shifts | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 1 |

The total is 28, so $C_{16}=C_0$ and $D_{16}=D_0$.

## PC-2 (compression)

Applied to the 56 bit string $C_iD_i$. Bits 9, 18, 22, 25, 35, 38, 43 and 54 are dropped.

| | | | | | | | |
|---|---|---|---|---|---|---|---|
| 14 | 17 | 11 | 24 | 1 | 5 | 3 | 28 |
| 15 | 6 | 21 | 10 | 23 | 19 | 12 | 4 |
| 26 | 8 | 16 | 7 | 27 | 20 | 13 | 2 |
| 41 | 52 | 31 | 37 | 47 | 55 | 30 | 40 |
| 51 | 45 | 33 | 48 | 44 | 49 | 39 | 56 |
| 34 | 53 | 46 | 42 | 50 | 36 | 29 | 32 |

## Worked example: key `1F2E3D4C5B6A7988`

**Binary key**

`00011111 00101110 00111101 01001100 01011011 01101010 01111001 10001000`

**After PC-1**

- $C_0$ = `1000000001111000011001100101`
- $D_0$ = `0011001100001111111111110101`

**Rounds**

| Round | Shift | $C_i$ | $D_i$ |
|---|---|---|---|
| 1 | 1 | `0000000011110000110011001011` | `0110011000011111111111101010` |
| 2 | 1 | `0000000111100001100110010110` | `1100110000111111111111010100` |
| 3 | 2 | `0000011110000110011001011000` | `0011000011111111111101010011` |

**After PC-2**

| Key | Binary (groups of 6) | Hex |
|---|---|---|
| $K_1$ | 011000 010011 001000 001000 101011 111101 110011 111000 | `613208AFDCF8` |
| $K_2$ | 011100 000011 000011 101100 110010 110111 111010 111010 | `7030ECCB7EBA` |
| $K_3$ | 100100 001100 010001 010000 111111 010101 101100 111001 | `90C450FD5B39` |

## Code

```python
PC1 = [57,49,41,33,25,17,9,1,58,50,42,34,26,18,10,2,59,51,43,35,27,19,11,3,60,52,44,36,
       63,55,47,39,31,23,15,7,62,54,46,38,30,22,14,6,61,53,45,37,29,21,13,5,28,20,12,4]
PC2 = [14,17,11,24,1,5,3,28,15,6,21,10,23,19,12,4,26,8,16,7,27,20,13,2,
       41,52,31,37,47,55,30,40,51,45,33,48,44,49,39,56,34,53,46,42,50,36,29,32]
SHIFTS = [1,1,2,2,2,2,2,2,1,2,2,2,2,2,2,1]

bits = format(int("1F2E3D4C5B6A7988", 16), "064b")
k = "".join(bits[i - 1] for i in PC1)
c, d = k[:28], k[28:]
for i, s in enumerate(SHIFTS[:3], 1):
    c, d = c[s:] + c[:s], d[s:] + d[:s]
    key = "".join((c + d)[j - 1] for j in PC2)
    print(i, format(int(key, 2), "012X"))
```

## Exam method

1. Write the key in binary, 8 bits per row, and number the rows. PC-1 then reads column wise from the bottom row upward, which you can use as a check.
2. Split into $C_0$, $D_0$.
3. Shift each half separately (never the 56 bits as one).
4. Apply PC-2 to the joined halves.

## Common mistakes

- Shifting $C_i$ and $D_i$ together.
- Shifting from $C_0$ by only the current round's amount. Shifts accumulate.
- Dropping every eighth bit by hand and then applying PC-1 to the 56 bit result. PC-1 positions refer to the 64 bit key.

## Exam notes

**Memorise**

- [ ] PC-1, shift, PC-2
- [ ] One shift in rounds 1, 2, 9, 16; two elsewhere

**Likely questions**

1. **Length of each round key?**
   48 bits.
2. **Why is decryption easy?**
   The same keys are used in reverse order.
3. **Why is the effective key 56 bits?**
   Bits 8, 16, ..., 64 are parity and are discarded by PC-1.
4. **How many bits does PC-2 drop?**
   8, from 56 to 48.
5. **What is a weak key?**
   One that makes all sixteen round keys the same.
