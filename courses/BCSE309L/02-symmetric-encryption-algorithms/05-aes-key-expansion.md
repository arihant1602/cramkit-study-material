---
title: "AES Key Expansion"
summary: "RotWord, SubWord and Rcon, with round keys 1 and 2 of AES-128 computed step by step."
---

# AES Key Expansion

## The idea in plain language

AES-128 stretches a 16 byte key into 44 four byte words. Every group of four words is one round key. Each new word is the XOR of the word four places back and the previous word, with an extra scramble on every fourth word.

## Algorithm

$w_0..w_3$ are the key. For $i = 4$ to 43:

1. $temp = w_{i-1}$
2. If $i \bmod 4 = 0$: $temp = \text{SubWord}(\text{RotWord}(temp)) \oplus \text{Rcon}[i/4]$
3. $w_i = w_{i-4} \oplus temp$

- **RotWord**: $[a_0,a_1,a_2,a_3] \to [a_1,a_2,a_3,a_0]$
- **SubWord**: S-box on each byte (table in the previous topic)
- **Rcon[j]**: $[rc_j, 00, 00, 00]$, where $rc_j$ doubles in $GF(2^8)$

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| rc | 01 | 02 | 04 | 08 | 10 | 20 | 40 | 80 | 1B | 36 |

```mermaid
flowchart TD
    A["w(i-1)"] --> B{"i divisible by 4?"}
    B -- yes --> C["RotWord, SubWord, XOR Rcon"]
    B -- no --> D["use as it is"]
    C --> E["XOR with w(i-4) gives w(i)"]
    D --> E
```

## Worked example

Key `VELLORE-SECURITY`:

| Word | Bytes |
|---|---|
| $w_0$ | 56 45 4C 4C |
| $w_1$ | 4F 52 45 2D |
| $w_2$ | 53 45 43 55 |
| $w_3$ | 52 49 54 59 |

### Round key 1

- RotWord($w_3$) = `49 54 59 52`
- SubWord = `3B 20 CB 00`
- XOR Rcon[1] = `3A 20 CB 00`

| Word | Calculation | Result |
|---|---|---|
| $w_4$ | $w_0$ XOR 3A20CB00 | 6C 65 87 4C |
| $w_5$ | $w_1$ XOR $w_4$ | 23 37 C2 61 |
| $w_6$ | $w_2$ XOR $w_5$ | 70 72 81 34 |
| $w_7$ | $w_3$ XOR $w_6$ | 22 3B D5 6D |

### Round key 2

- RotWord($w_7$) = `3B D5 6D 22`
- SubWord = `E2 03 3C 93`
- XOR Rcon[2] = `E0 03 3C 93`

| Word | Calculation | Result |
|---|---|---|
| $w_8$ | $w_4$ XOR E0033C93 | 8C 66 BB DF |
| $w_9$ | $w_5$ XOR $w_8$ | AF 51 79 BE |
| $w_{10}$ | $w_6$ XOR $w_9$ | DF 23 F8 8A |
| $w_{11}$ | $w_7$ XOR $w_{10}$ | FD 18 2D E7 |

## Finding a later round key from an earlier one

If a question gives round key $n-1$ and asks for round key $n$, treat the four given words as $w_{4n-4}..w_{4n-1}$ and apply the same steps with Rcon[n]. For round 3 use `04`.

A given 4 by 4 grid must be read **by columns** to form the words.

## Design aims

- Knowing part of one round key should not reveal many others.
- Rcon removes symmetry between rounds.
- Cheap on small processors.

The schedule is reversible: from any one AES-128 round key the original key can be recovered.

## Common mistakes

- Applying SubWord before RotWord is harmless (they commute), but XORing Rcon before SubWord is wrong.
- Adding Rcon to every byte instead of the first.
- Using rows of the key grid as words.

## Exam notes

**Memorise**

- [ ] 44 words, RotWord, SubWord, Rcon
- [ ] Rcon sequence

**Likely questions**

1. **How many words for AES-128 and AES-256?**
   44 and 60.
2. **Why is rc[9] equal to 1B?**
   `80` doubled overflows, so XOR `1B`.
3. **Is RotWord applied to all words?**
   No, only when $i$ is a multiple of 4 (for 128 bit keys).
4. **How many round keys does AES-128 use?**
   11.
5. **Size of one round key?**
   128 bits, four words.
