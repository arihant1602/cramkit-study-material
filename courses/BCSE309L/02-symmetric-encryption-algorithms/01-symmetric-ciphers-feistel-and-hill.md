---
title: "Symmetric Ciphers: Block, Stream, Feistel and Hill"
summary: "The symmetric model, stream against block ciphers, the Feistel structure and the Hill cipher."
---

# Symmetric Ciphers: Block, Stream, Feistel and Hill

## The idea in plain language

In symmetric encryption the sender and receiver share one secret key. The same key locks and unlocks. It is fast, but the key has to reach the other side safely.

```mermaid
flowchart LR
    P["Plaintext"] --> E["Encrypt with K"]
    E --> C["Ciphertext"]
    C --> D["Decrypt with K"]
    D --> Q["Plaintext"]
```

$C = E(K,P)$ and $P = D(K,C)$. **Kerckhoffs' principle**: security must rest on the key alone, not on hiding the algorithm.

## Attacks

| Attack | Attacker has |
|---|---|
| Ciphertext only | ciphertext |
| Known plaintext | some plaintext and ciphertext pairs |
| Chosen plaintext | ciphertext of plaintext they choose |
| Chosen ciphertext | plaintext of ciphertext they choose |

Brute force on a $k$ bit key needs on average $2^{k-1}$ trials.

## Block and stream ciphers

| Point | Block cipher | Stream cipher |
|---|---|---|
| Unit | fixed block (64 or 128 bits) | one bit or byte |
| Operation | complex substitution and permutation | XOR with keystream |
| Error propagation | mode dependent | usually none |
| Examples | DES, AES, IDEA | RC4, ChaCha20 |

A block cipher can act as a stream cipher by using CFB, OFB or CTR mode.

**Confusion** makes the key to ciphertext relation complex (S-boxes). **Diffusion** spreads each plaintext bit over many ciphertext bits (permutations and mixing). This is Shannon's substitution permutation idea.

## Feistel structure

Split the block into halves $L_0, R_0$. In round $i$:

$$L_i = R_{i-1},\qquad R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$$

```mermaid
flowchart TD
    L["L of previous round"] --> X["XOR"]
    R["R of previous round"] --> F["F function with round key"]
    F --> X
    R --> NL["New L"]
    X --> NR["New R"]
```

Decryption is the same structure with the round keys in reverse, so $F$ **need not be invertible**: $R_{i-1} = L_i$ and $L_{i-1} = R_i \oplus F(L_i, K_i)$.

Design choices: block size, key size, number of rounds, subkey generation and $F$.

### Toy example

4 bit block $L=10$, $R=11$, $F(R,K) = R \oplus K$, keys $K_1 = 01$, $K_2 = 10$.

| Round | L | R |
|---|---|---|
| start | 10 | 11 |
| 1 | 11 | $10 \oplus (11\oplus01) = 00$ |
| 2 | 00 | $11 \oplus (00\oplus10) = 01$ |

Output (swap) `0100`. Feeding `0100` through the same steps with $K_2$ then $K_1$ and swapping gives `1011` back.

## Hill cipher

A classical block cipher on letters ($A=0,\dots,Z=25$). Take $m$ letters as a column vector and multiply by an $m\times m$ key matrix:

$$C = KP \bmod 26,\qquad P = K^{-1}C \bmod 26$$

For $2\times2$, $K = \begin{pmatrix}a&b\\c&d\end{pmatrix}$:

$$K^{-1} = (ad-bc)^{-1}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} \bmod 26$$

The key is valid only if $\gcd(\det K, 26)=1$. Pad with X if the length is not a multiple of $m$.

### Worked example

$K = \begin{pmatrix}5&8\\17&3\end{pmatrix}$, plaintext `NETS` = (13, 4), (19, 18).

- Block 1: $5\cdot13+8\cdot4 = 97 \equiv 19$, $17\cdot13+3\cdot4 = 233 \equiv 25$: `TZ`.
- Block 2: $5\cdot19+8\cdot18 = 239 \equiv 5$, $17\cdot19+3\cdot18 = 377 \equiv 13$: `FN`.

Ciphertext `TZFN`.

**Decrypt.** $\det = 15 - 136 = -121 \equiv 9$, and $9^{-1}\equiv 3 \pmod{26}$.

$$K^{-1} = 3\begin{pmatrix}3&-8\\-17&5\end{pmatrix} \equiv \begin{pmatrix}9&2\\1&15\end{pmatrix}$$

Check block 1: $9\cdot19+2\cdot25 = 221 \equiv 13$ (N), $19+15\cdot25 = 394 \equiv 4$ (E).

The Hill cipher hides single letter frequencies but is linear, so a few known plaintext pairs reveal $K$.

## Using the key schedule against a Feistel cipher

Suppose a 16 round Feistel cipher has a **palindromic** schedule: $K_9=K_8, K_{10}=K_7, \dots, K_{16}=K_1$. Decryption uses the keys in reverse order, which is the same sequence as encryption. So encryption and decryption are the same function, and with access to an encryption service

$$m = E_k(c)$$

recovers the plaintext from a ciphertext with a single request. Good key schedules avoid this symmetry.

## Making stream and block differences disappear

A block cipher run in CFB, OFB or CTR mode encrypts units smaller than a block with a keystream, so it behaves as a stream cipher.

## Common mistakes

- Thinking the Feistel $F$ must be invertible.
- Forgetting the final swap.
- Using a Hill key with an even determinant or a determinant divisible by 13.
- Dividing by the determinant instead of multiplying by its inverse mod 26.

## Exam notes

**Memorise**

- [ ] $L_i = R_{i-1}$, $R_i = L_{i-1}\oplus F(R_{i-1},K_i)$
- [ ] Confusion and diffusion
- [ ] Hill inverse formula

**Likely questions**

1. **Difference between stream and block ciphers?**
   Stream ciphers combine one bit or byte at a time with a keystream; block ciphers transform a fixed block.
2. **Why is Feistel decryption the same circuit?**
   XOR with $F$ is self cancelling, so only the key order reverses.
3. **Is $\begin{pmatrix}2&4\\1&3\end{pmatrix}$ a valid Hill key?**
   No: determinant 2 shares a factor with 26.
4. **Brute force cost for a 56 bit key on average?**
   $2^{55}$ trials.
5. **What is a known plaintext attack?**
   The attacker holds matching plaintext and ciphertext pairs and seeks the key.
