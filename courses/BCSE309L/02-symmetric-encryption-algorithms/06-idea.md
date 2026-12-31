---
title: "IDEA"
summary: "The International Data Encryption Algorithm: three group operations, 52 subkeys and one round worked in hex."
---

# IDEA

## The idea in plain language

IDEA encrypts 64 bit blocks with a 128 bit key. Instead of S-boxes it mixes three different 16 bit operations that do not play nicely together, which gives non linearity.

| Property | Value |
|---|---|
| Block | 64 bits, four 16 bit words $X_1..X_4$ |
| Key | 128 bits |
| Rounds | 8 plus an output transformation |
| Subkeys | 52 of 16 bits (6 per round and 4 at the end) |

## The three operations

| Symbol | Operation |
|---|---|
| $\oplus$ | bitwise XOR |
| $\boxplus$ | addition mod $2^{16}$ |
| $\odot$ | multiplication mod $2^{16}+1$, with the word 0 meaning $2^{16}$ |

$2^{16}+1 = 65537$ is prime, so every word has a multiplicative inverse.

## Subkey generation

Cut the 128 bit key into eight 16 bit words: these are the first 8 subkeys. Rotate the whole key **left by 25 bits** and cut again. Repeat until there are 52.

Round 1 uses $K_1..K_6$, round 2 uses $K_7..K_{12}$, and so on. The output transformation uses $K_{49}..K_{52}$.

## One round

```text
1.  a = X1 (mul) K1          2.  b = X2 (add) K2
3.  c = X3 (add) K3          4.  d = X4 (mul) K4
5.  e = a XOR c              6.  f = b XOR d
7.  g = e (mul) K5           8.  h = f (add) g
9.  i = h (mul) K6           10. j = g (add) i
11. new X1 = a XOR i         12. new X2 = c XOR i
13. new X3 = b XOR j         14. new X4 = d XOR j
```

Steps 5 to 10 form the **MA (multiply-add) structure**. Note that the two middle words are swapped by steps 12 and 13.

```mermaid
flowchart TD
    A["Key mixing: K1 to K4"] --> B["Form e and f by XOR"]
    B --> C["MA structure with K5 and K6"]
    C --> D["XOR back and swap the middle words"]
```

**Output transformation:** $Y_1 = X_1 \odot K_{49}$, $Y_2 = X_3 \boxplus K_{50}$, $Y_3 = X_2 \boxplus K_{51}$, $Y_4 = X_4 \odot K_{52}$. This undoes the last swap.

## Worked example: round 1

Key `000A 000B 000C 000D 000E 000F 0010 0011`, plaintext `1234 5678 9ABC DEF0`.

Subkeys: $K_1..K_6$ = `000A 000B 000C 000D 000E 000F`. After the 25 bit rotation, the next ones begin `1600 1800 1A00 1C00`.

| Step | Value |
|---|---|
| a = 1234 ⊙ 000A | B608 |
| b = 5678 + 000B | 5683 |
| c = 9ABC + 000C | 9AC8 |
| d = DEF0 ⊙ 000D | 5225 |
| e = a XOR c | 2CC0 |
| f = b XOR d | 04A6 |
| g = e ⊙ 000E | 727E |
| h = f + g | 7724 |
| i = h ⊙ 000F | FB16 |
| j = g + i | 6D94 |

Round 1 output: `4D1E 61DE 3B17 3FB1`.

After all 8 rounds and the output transformation the ciphertext is `9E6A 7B51 9642 4644`.

### A multiplication by hand

$X \odot K = (X \cdot K) \bmod 65537$. For `1234` ⊙ `000A`: $4660 \times 10 = 46600 = $ `B608`, which is below 65537, so no reduction.

## Decryption

The same structure with different subkeys: multiplicative inverses (mod 65537) and additive inverses (mod 65536) of the encryption subkeys, taken in reverse order. The MA subkeys $K_5,K_6$ are reused unchanged.

## Strength and use

No practical attack breaks the full cipher. It was used in early PGP. Its 64 bit block is its main limit today.

## Common mistakes

- Using mod $2^{16}$ for multiplication.
- Forgetting that 0 stands for 65536 in multiplication.
- Rotating by 25 each subkey instead of after every 8 subkeys.
- Skipping the middle swap.

## Exam notes

**Memorise**

- [ ] 64/128/8.5 rounds/52 subkeys
- [ ] The 14 round steps and the 25 bit rotation

**Likely questions**

1. **Why three operations?**
   They are algebraically incompatible, which gives confusion without S-boxes.
2. **How many subkeys per round?**
   Six, and four in the final transformation.
3. **Why modulo 65537?**
   It is prime, so multiplication is invertible.
4. **What key size does IDEA use?**
   128 bits.
5. **Which subkeys are reused unchanged in decryption?**
   The two MA structure subkeys of each round.
