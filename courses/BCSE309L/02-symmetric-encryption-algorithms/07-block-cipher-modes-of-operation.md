---
title: "Block Cipher Modes of Operation"
summary: "ECB, CBC, CFB, OFB and CTR with formulas, diagrams, error behaviour and a toy worked example."
---

# Block Cipher Modes of Operation

## The idea in plain language

A block cipher only handles one block. A **mode** says how to use it on a long message without leaking patterns.

## The five modes

Here $E$ and $D$ are block encryption and decryption with key $K$.

| Mode | Encryption | Decryption |
|---|---|---|
| ECB | $C_i = E(P_i)$ | $P_i = D(C_i)$ |
| CBC | $C_i = E(P_i \oplus C_{i-1})$, $C_0 = IV$ | $P_i = D(C_i) \oplus C_{i-1}$ |
| CFB | $C_i = E(C_{i-1}) \oplus P_i$ | $P_i = E(C_{i-1}) \oplus C_i$ |
| OFB | $O_i = E(O_{i-1})$, $C_i = P_i \oplus O_i$, $O_0 = IV$ | same with $C_i$ |
| CTR | $C_i = P_i \oplus E(\text{ctr}+i-1)$ | same with $C_i$ |

CFB, OFB and CTR use only $E$, even to decrypt. CFB can also work on $s$ bits at a time using a shift register.

```mermaid
flowchart LR
    IV["IV"] --> X1["XOR P1"]
    X1 --> E1["Encrypt"]
    E1 --> C1["C1"]
    C1 --> X2["XOR P2"]
    X2 --> E2["Encrypt"]
    E2 --> C2["C2"]
```

*CBC encryption.*

```mermaid
flowchart LR
    N1["Counter 1"] --> E1["Encrypt"] --> X1["XOR P1"] --> C1["C1"]
    N2["Counter 2"] --> E2["Encrypt"] --> X2["XOR P2"] --> C2["C2"]
```

*CTR encryption. Blocks are independent.*

## Properties

| Point | ECB | CBC | CFB | OFB | CTR |
|---|---|---|---|---|---|
| Hides repeated blocks | no | yes | yes | yes | yes |
| Parallel encryption | yes | no | no | no | yes |
| Parallel decryption | yes | yes | yes | no | yes |
| Padding needed | yes | yes | no | no | no |
| One flipped ciphertext bit damages | 1 block | that block and 1 bit of next | 1 bit now, next block(s) | 1 bit | 1 bit |
| Typical use | single short values such as keys | general data | streaming bytes | noisy channels | fast bulk data |

None of these gives integrity on its own. Use a MAC or an authenticated mode such as GCM.

## IV and nonce

A **nonce** must never repeat under one key. An **IV** is a starting value; for CBC and CFB it must also be **unpredictable** (random). A counter is fine as a CTR nonce but not as a CBC IV.

Reusing a nonce in CTR or OFB gives the same keystream, so $C_1 \oplus C_2 = P_1 \oplus P_2$.

## Worked example with a toy cipher

4 bit cipher $E$:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| E(x) | 14 | 4 | 13 | 1 | 2 | 15 | 11 | 8 | 3 | 10 | 6 | 12 | 5 | 9 | 0 | 7 |

Plaintext blocks `1010 1010 0111`, IV `0011` (CTR starts at `0101`).

| Mode | $C_1$ | $C_2$ | $C_3$ |
|---|---|---|---|
| ECB | 0110 | 0110 | 1000 |
| CBC | 1010 | 1110 | 1010 |
| CFB | 1011 | 0110 | 1100 |
| OFB | 1011 | 1110 | 0101 |
| CTR | 0101 | 0001 | 1111 |

CBC working: $1010\oplus0011 = 1001$ (9), $E(9)=10=$ `1010`. Next $1010\oplus1010 = 0000$, $E(0)=14=$ `1110`. Next $0111\oplus1110 = 1001$, $E(9) =$ `1010`.

ECB shows the repeat: $C_1 = C_2$ because $P_1=P_2$. CBC does not.

## Common mistakes

- Using decryption $D$ in CFB, OFB or CTR.
- Saying ECB is fine because AES is strong. Patterns still show.
- Using a fixed IV.

## Exam notes

**Memorise**

- [ ] Formulas for all five modes
- [ ] Which are parallel and which act as stream ciphers

**Likely questions**

1. **Why prefer CBC to ECB?**
   Chaining makes equal plaintext blocks give different ciphertext.
2. **IV against nonce?**
   A nonce only needs to be unique; a CBC IV must also be unpredictable.
3. **Which mode allows random access decryption and parallel encryption?**
   CTR.
4. **Which mode is like a self synchronising stream cipher?**
   CFB.
5. **What happens if a CTR counter repeats?**
   The keystream repeats and the XOR of the two plaintexts leaks.
