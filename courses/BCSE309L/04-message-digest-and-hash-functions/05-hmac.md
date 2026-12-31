---
title: "HMAC"
summary: "Keyed hashing with inner and outer pads, structure, worked pad computation and security."
---

# HMAC

## The idea in plain language

HMAC makes a message authentication code out of an ordinary hash function and a shared key. It hashes twice: once with the key mixed one way, then again with the key mixed another way.

## Definition

$$HMAC(K,M) = H\Big[(K^+ \oplus opad) \,\|\, H\big[(K^+ \oplus ipad)\,\|\,M\big]\Big]$$

| Symbol | Meaning |
|---|---|
| $b$ | block size of $H$ in bits (512 for MD5 and SHA-256) |
| $n$ | hash output size |
| $K^+$ | key padded with zeros to $b$ bits (hashed first if longer than $b$) |
| $ipad$ | byte `36` repeated $b/8$ times |
| $opad$ | byte `5C` repeated $b/8$ times |
| $S_i, S_o$ | $K^+\oplus ipad$ and $K^+\oplus opad$ |

```mermaid
flowchart TD
    K["K padded to block size"] --> SI["XOR ipad gives Si"]
    K --> SO["XOR opad gives So"]
    SI --> H1["Hash Si then message"]
    M["Message"] --> H1
    H1 --> H2["Hash So then inner digest"]
    SO --> H2
    H2 --> T["Tag"]
```

## Worked example: the pads

Key byte `4B` (`K`).

| | Binary |
|---|---|
| Key | 0100 1011 |
| ipad `36` | 0011 0110 |
| $S_i$ byte | 0111 1101 (`7D`) |
| opad `5C` | 0101 1100 |
| $S_o$ byte | 0001 0111 (`17`) |

Key `OK` (`4F 4B`) with a 512 bit block: $S_i = $ `79 7D` followed by 62 bytes of `36`; $S_o = $ `13 17` followed by 62 bytes of `5C`. Each is 64 bytes, the MD5 block size.

Exam versions with a tiny $n$ use a block of that size; XOR only the bits given, and state the assumption.

## Code

```python
import hashlib, hmac

def hmac_sha256(key, msg):
    b = 64
    if len(key) > b:
        key = hashlib.sha256(key).digest()
    key = key.ljust(b, b"\x00")
    si = bytes(x ^ 0x36 for x in key)
    so = bytes(x ^ 0x5C for x in key)
    return hashlib.sha256(so + hashlib.sha256(si + msg).digest()).hexdigest()

k, m = b"key", b"The quick brown fox"
print(hmac_sha256(k, m))
print(hmac_sha256(k, m) == hmac.new(k, m, hashlib.sha256).hexdigest())  # True
```

The tag printed is `203d1e5cedd2d18f8c5a3beff0bd9c1ebcb97097dfcb288c46b00c9227fde2c0`.

## Design goals

- Use existing hash functions as black boxes, with little extra cost (three extra compression calls, two of them precomputable per key).
- Replace the hash easily if it weakens.
- Handle keys simply.
- Have a security proof based on the hash's compression function.

## Why two layers

$H(K\|M)$ is open to **length extension** and $H(M\|K)$ lets a hash collision carry over. The outer hash hides the inner state, so neither works.

## Security

- Forging needs the key or a weakness in the compression function.
- Offline birthday attacks do not apply because tags need the key.
- Brute force on the key costs $2^{k}$; on the tag $2^{n}$.
- HMAC gives integrity and authentication but **not non repudiation**, since both sides hold the key.

| Point | HMAC | Digital signature |
|---|---|---|
| Key | shared secret | private and public |
| Speed | fast | slow |
| Who can verify | key holders | anyone |
| Non repudiation | no | yes |

**Used in:** TLS, IPsec, SSH, API request signing, JWT `HS256`.

## Common mistakes

- Swapping ipad and opad.
- Padding the key on the left.
- Hashing the key when it is shorter than the block.
- Comparing tags with early exit, which leaks timing. Use `hmac.compare_digest`.

## Exam notes

**Memorise**

- [ ] Formula, `36` and `5C`

**Likely questions**

1. **Can an attacker who sees tags forge a new one?**
   No, without the key, assuming a sound compression function.
2. **Why is HMAC safe even with a collision weak hash?**
   The attacker cannot compute hashes offline without the key.
3. **How many hash calls?**
   Two.
4. **What if the key is longer than the block?**
   Hash it first.
5. **Does HMAC encrypt?**
   No, the message stays readable.
