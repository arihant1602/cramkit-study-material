---
title: "Stream Ciphers and Random Bit Generation"
summary: "Keystreams, one time pad, true and pseudo random generators, LCG, Blum Blum Shub and CTR based DRBG."
---

# Stream Ciphers and Random Bit Generation

## The idea in plain language

A stream cipher makes a long string of random looking bits from a short key and XORs it with the message. Keys, IVs and nonces also need random bits. So everything depends on a good generator.

$$C_i = P_i \oplus k_i,\qquad P_i = C_i \oplus k_i$$

## One time pad

If the keystream is truly random, as long as the message and never reused, the cipher is **perfectly secret**. It is impractical because the key is as long as the data. Stream ciphers replace it with a **pseudorandom** keystream.

## Requirements for a keystream

- Long period before repeating.
- Passes statistical tests: balance of 0s and 1s, runs, no correlations.
- **Unpredictable**: earlier bits give no help guessing the next, or past bits.
- Key long enough to resist brute force (at least 128 bits).
- Never reuse a key and nonce pair.

| Type | Keystream depends on | Note |
|---|---|---|
| Synchronous | key only | lost bits break synchronisation |
| Self synchronising | key and previous ciphertext | recovers after errors |

## Types of generators

| Generator | Source | Use |
|---|---|---|
| TRNG | physical noise: thermal noise, timing jitter | seeds |
| PRNG | deterministic algorithm from a seed, open ended stream | keystreams |
| PRF | fixed length output from a seed and input | session keys, nonces |

A TRNG output is usually **conditioned** (hashed) to remove bias.

```mermaid
flowchart LR
    N["Noise source"] --> C["Conditioning"]
    C --> S["Seed"]
    S --> G["Deterministic generator"]
    G --> O["Pseudorandom bits"]
    G --> G
```

## Linear congruential generator

$$X_{n+1} = (aX_n + c) \bmod m$$

With $a=5$, $c=3$, $m=16$, $X_0=7$: $6, 1, 8, 11, 10, 5, 12, 15$. It is fast but **not secure**: a few outputs reveal $a$, $c$ and $m$.

## Blum Blum Shub

Choose primes $p,q$ with $p\equiv q\equiv 3 \pmod 4$, $n=pq$, a seed $s$ coprime to $n$. $X_0 = s^2 \bmod n$, then $X_i = X_{i-1}^2 \bmod n$ and output the last bit.

Example: $p=11$, $q=23$, $n=253$, $s=3$, $X_0=9$.

| i | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $X_i$ | 81 | 236 | 36 | 31 | 202 | 71 |
| bit | 1 | 0 | 0 | 1 | 0 | 1 |

With large primes, predicting the next bit is as hard as factoring $n$. It is secure but slow.

## Generators from block ciphers

**CTR method** (the basis of CTR_DRBG): state is a key $K$ and counter $V$. Output blocks are $E(K, V{+}1), E(K, V{+}2), \dots$. After a request, the key and $V$ are refreshed so old output cannot be recovered.

**OFB method:** $X_i = E(K, X_{i-1})$.

**ANSI X9.17** uses triple DES with the date and time and a secret seed:

$$R_i = EDE(K, V_i \oplus EDE(K, DT_i)),\quad V_{i+1} = EDE(K, R_i \oplus EDE(K, DT_i))$$

Hash and HMAC based DRBGs follow the same pattern with a hash function.

> [!CAUTION]
> Ordinary library generators such as Python's `random` are not for keys. Use the operating system generator.

```python
import secrets
print(len(secrets.token_bytes(16)))  # 16
```

## Common mistakes

- Treating statistical randomness as unpredictability.
- Seeding with the current time only.
- Reusing a keystream.

## Exam notes

**Memorise**

- [ ] TRNG, PRNG, PRF
- [ ] LCG and BBS formulas

**Likely questions**

1. **Why is keystream reuse fatal?**
   $C_1\oplus C_2 = P_1\oplus P_2$, which leaks both messages.
2. **Condition on BBS primes?**
   Both are 3 mod 4.
3. **Why is LCG unsuitable?**
   It is linear and predictable.
4. **What is conditioning?**
   Removing bias from raw noise, usually by hashing.
5. **What is a period?**
   The number of outputs before the sequence repeats.
