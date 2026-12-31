---
title: "AES: Structure and Round Transformations"
summary: "The state array, SubBytes, ShiftRows, MixColumns, AddRoundKey and a full worked round."
---

# AES: Structure and Round Transformations

## The idea in plain language

AES (Rijndael, standardised 2001) treats 16 bytes as a 4 by 4 grid and repeatedly substitutes, shifts, mixes and adds a key. It is **not** a Feistel cipher: the whole block changes every round.

| Variant | Key bits | Rounds | Round keys |
|---|---|---|---|
| AES-128 | 128 | 10 | 11 |
| AES-192 | 192 | 12 | 13 |
| AES-256 | 256 | 14 | 15 |

Block size is always 128 bits.

## The state

Bytes fill the state **column by column**: byte 0 to 3 form column 1.

## Round structure

```mermaid
flowchart TD
    P["Plaintext"] --> A0["AddRoundKey with round key 0"]
    A0 --> S["Rounds 1 to 9: SubBytes, ShiftRows, MixColumns, AddRoundKey"]
    S --> L["Round 10: SubBytes, ShiftRows, AddRoundKey"]
    L --> C["Ciphertext"]
```

The last round has no MixColumns.

## SubBytes

Each byte `xy` is replaced by the S-box entry in row `x`, column `y`. The S-box is the multiplicative inverse in $GF(2^8)$ followed by an affine transformation, which makes it strongly non linear.

| x \ y | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **0** | 63 | 7C | 77 | 7B | F2 | 6B | 6F | C5 | 30 | 01 | 67 | 2B | FE | D7 | AB | 76 |
| **1** | CA | 82 | C9 | 7D | FA | 59 | 47 | F0 | AD | D4 | A2 | AF | 9C | A4 | 72 | C0 |
| **2** | B7 | FD | 93 | 26 | 36 | 3F | F7 | CC | 34 | A5 | E5 | F1 | 71 | D8 | 31 | 15 |
| **3** | 04 | C7 | 23 | C3 | 18 | 96 | 05 | 9A | 07 | 12 | 80 | E2 | EB | 27 | B2 | 75 |
| **4** | 09 | 83 | 2C | 1A | 1B | 6E | 5A | A0 | 52 | 3B | D6 | B3 | 29 | E3 | 2F | 84 |
| **5** | 53 | D1 | 00 | ED | 20 | FC | B1 | 5B | 6A | CB | BE | 39 | 4A | 4C | 58 | CF |
| **6** | D0 | EF | AA | FB | 43 | 4D | 33 | 85 | 45 | F9 | 02 | 7F | 50 | 3C | 9F | A8 |
| **7** | 51 | A3 | 40 | 8F | 92 | 9D | 38 | F5 | BC | B6 | DA | 21 | 10 | FF | F3 | D2 |
| **8** | CD | 0C | 13 | EC | 5F | 97 | 44 | 17 | C4 | A7 | 7E | 3D | 64 | 5D | 19 | 73 |
| **9** | 60 | 81 | 4F | DC | 22 | 2A | 90 | 88 | 46 | EE | B8 | 14 | DE | 5E | 0B | DB |
| **A** | E0 | 32 | 3A | 0A | 49 | 06 | 24 | 5C | C2 | D3 | AC | 62 | 91 | 95 | E4 | 79 |
| **B** | E7 | C8 | 37 | 6D | 8D | D5 | 4E | A9 | 6C | 56 | F4 | EA | 65 | 7A | AE | 08 |
| **C** | BA | 78 | 25 | 2E | 1C | A6 | B4 | C6 | E8 | DD | 74 | 1F | 4B | BD | 8B | 8A |
| **D** | 70 | 3E | B5 | 66 | 48 | 03 | F6 | 0E | 61 | 35 | 57 | B9 | 86 | C1 | 1D | 9E |
| **E** | E1 | F8 | 98 | 11 | 69 | D9 | 8E | 94 | 9B | 1E | 87 | E9 | CE | 55 | 28 | DF |
| **F** | 8C | A1 | 89 | 0D | BF | E6 | 42 | 68 | 41 | 99 | 2D | 0F | B0 | 54 | BB | 16 |

## ShiftRows

Row 0 is unchanged; rows 1, 2, 3 rotate **left** by 1, 2, 3 bytes. It moves bytes between columns.

## MixColumns

Each column is multiplied by a fixed matrix in $GF(2^8)$:

$$\begin{pmatrix}02&03&01&01\\01&02&03&01\\01&01&02&03\\03&01&01&02\end{pmatrix}$$

To compute: `01·a = a`, `02·a = xtime(a)` (shift left, XOR `1B` if the top bit was 1), `03·a = xtime(a) XOR a`. Then XOR the four products. Decryption uses the matrix with `0E 0B 0D 09`.

## AddRoundKey

XOR the state with the 128 bit round key. It is its own inverse.

## Worked example: initial step and round 1

Plaintext `ATTACK AT SUNSET`, key `VELLORE-SECURITY` (16 ASCII bytes each).

```text
plaintext: 41 54 54 41 43 4B 20 41 54 20 53 55 4E 53 45 54
key:       56 45 4C 4C 4F 52 45 2D 53 45 43 55 52 49 54 59
```

Each grid below is shown as four columns.

| Stage | Column 1 | Column 2 | Column 3 | Column 4 |
|---|---|---|---|---|
| After AddRoundKey 0 | 17 11 18 0D | 0C 19 65 6C | 07 65 10 00 | 1C 1A 11 0D |
| After SubBytes | F0 82 AD D7 | FE D4 4D 50 | C5 4D CA 63 | 9C A2 82 D7 |
| After ShiftRows | F0 D4 CA D7 | FE 4D 82 D7 | C5 A2 AD 50 | 9C 82 4D 63 |
| After MixColumns | 81 D1 C9 A0 | 65 2E CE 63 | 91 26 D6 FB | 90 37 21 B6 |
| Round key 1 | 6C 65 87 4C | 23 37 C2 61 | 70 72 81 34 | 22 3B D5 6D |
| After round 1 | ED B4 4E EC | 46 19 0C 02 | E1 54 57 CF | B2 0C F4 DB |

### MixColumns for column 1 (F0 D4 CA D7)

`02·F0 = FB`, `02·D4 = B3`, `02·CA = 8F`, `02·D7 = B5`.

| Output byte | XOR of | Result |
|---|---|---|
| 1 | FB, (B3 XOR D4) = 67, CA, D7 | **81** |
| 2 | F0, B3, (8F XOR CA) = 45, D7 | **D1** |
| 3 | F0, D4, 8F, (B5 XOR D7) = 62 | **C9** |
| 4 | (FB XOR F0) = 0B, D4, CA, B5 | **A0** |

The final ciphertext of this block is `1AFDD6BC7B8856294D86D5919B888F8D`.

## Comparison with DES

| Point | DES | AES |
|---|---|---|
| Structure | Feistel | substitution permutation |
| Block | 64 | 128 |
| Key | 56 | 128, 192, 256 |
| Unit | bits | bytes |
| Security | broken by brute force | no practical attack on full AES |

## Solving for missing MixColumns bytes

If a question gives the input column and some output bytes, compute only the rows asked for. For the column `D4 BF 5D 30` the output is `04 66 81 E5`. Row 1: `02·D4 = B3`, `03·BF = DA`, so `B3 XOR DA XOR 5D XOR 30 = 04`.

## Common mistakes

- Filling the state row by row.
- Shifting rows right in encryption.
- Applying MixColumns in the last round.
- Forgetting to XOR `1B` when the top bit of the byte was 1.

## Exam notes

**Memorise**

- [ ] Four steps in order; last round skips MixColumns
- [ ] MixColumns matrix and xtime rule
- [ ] 10/12/14 rounds

**Likely questions**

1. **SubBytes of `53`?**
   `ED`.
2. **Compute `02·87`.**
   `87` shifted is `0E`, top bit was 1, so `0E` XOR `1B` = `15`.
3. **Which step provides key dependence?**
   AddRoundKey only.
4. **Why is AES not a Feistel cipher?**
   The whole state is transformed in each round.
5. **Which step gives non linearity?**
   SubBytes.
