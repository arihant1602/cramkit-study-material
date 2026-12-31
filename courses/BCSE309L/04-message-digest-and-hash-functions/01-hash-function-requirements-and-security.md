---
title: "Hash Functions: Requirements and Security"
summary: "What a cryptographic hash must do, its uses, the three resistance properties and the Merkle-Damgard construction."
---

# Hash Functions: Requirements and Security

## The idea in plain language

A hash function squeezes any amount of data into a short fixed length **fingerprint**. Change one bit and the fingerprint changes completely. You cannot work backwards from it.

$$h = H(M)$$

## Uses

| Use | How |
|---|---|
| Message integrity | send or protect $H(M)$ |
| Digital signature | sign $H(M)$ instead of $M$ |
| Password storage | store a salted slow hash |
| Message authentication | HMAC |
| Key derivation, random bits | hash a secret |
| Intrusion detection | compare file hashes |

A plain hash alone does **not** authenticate: an attacker changes $M$ and recomputes $H(M)$. The hash must be protected by a key or a signature.

## Requirements

1. Accepts input of any size.
2. Produces fixed size output.
3. Easy to compute.
4. **Preimage resistant** (one way): given $h$, infeasible to find $M$ with $H(M)=h$.
5. **Second preimage resistant** (weak collision resistant): given $M$, infeasible to find $M' \ne M$ with $H(M')=H(M)$.
6. **Collision resistant** (strong): infeasible to find any pair $M \ne M'$ with equal hashes.
7. Output looks random.

Collision resistance implies second preimage resistance. A function meeting 1 to 5 is a **weak** hash; 1 to 6 is **strong**.

## Attack effort for an $n$ bit hash

| Property | Brute force work |
|---|---|
| Preimage | $2^n$ |
| Second preimage | $2^n$ |
| Collision | $2^{n/2}$ (birthday) |

Cryptanalysis can do better than brute force: collisions are practical for MD5 and SHA-1.

## Which property matters where

| Application | Needs |
|---|---|
| Password hashing | preimage resistance |
| File integrity against a change | second preimage |
| Digital signature of a document someone else wrote | collision resistance |

## A bad hash and why

XOR of all blocks: $h = M_1 \oplus M_2 \oplus \dots$. Swapping two blocks gives the same hash, and anyone can append a block that forces any desired value.

```python
def xor_hash(data):
    h = 0
    for b in data:
        h ^= b
    return h

print(xor_hash(b"AB"), xor_hash(b"BA"))  # 3 3
```

Also a simple sum mod 256 and CRC are **not** cryptographic: CRC detects accidents, not attackers.

## Merkle-Damgard construction

Pad the message with its length, split into blocks $Y_i$, and iterate a compression function $f$:

$$CV_0 = IV,\quad CV_i = f(CV_{i-1}, Y_{i-1}),\quad H(M) = CV_L$$

```mermaid
flowchart LR
    IV["IV"] --> F1["f"]
    Y0["Block 0"] --> F1
    F1 --> F2["f"]
    Y1["Block 1"] --> F2
    F2 --> F3["f"]
    Y2["Padded last block"] --> F3
    F3 --> H["Hash"]
```

If $f$ is collision resistant, so is the whole hash. MD5, SHA-1 and SHA-2 use this. SHA-3 uses the **sponge** construction instead.

**Length extension:** for plain Merkle-Damgard, knowing $H(K\|M)$ and the length lets an attacker compute $H(K\|M\|pad\|M')$. HMAC prevents this.

## Why some algorithms last and others fail

| Factor | Survivors (AES, SHA-2, RSA, ECC) | Failures (DES, MD5) |
|---|---|---|
| Key or output size | large margin | 56 bit key, 128 bit digest |
| Cryptanalysis | no practical shortcut after long public study | collision attacks on MD5 |
| Agility | parameters can grow | fixed sizes |
| Efficiency | hardware support | speed helps the attacker once the margin is gone |

## Integrity is not non repudiation

A system that only keeps logs can be edited by an administrator, so it gives neither guarantee on its own. Chaining each entry's hash to the previous one detects edits; a signature by the user on each action is what provides non repudiation.

## Common mistakes

- Calling hashing "encryption". There is no key and no decryption.
- Mixing up second preimage and collision.
- Saying collisions do not exist. They must, since inputs outnumber outputs; they are only hard to find.

## Exam notes

**Memorise**

- [ ] Three resistance properties and their work factors
- [ ] Merkle-Damgard recurrence

**Likely questions**

1. **Weak against strong collision resistance?**
   Weak fixes one message; strong allows choosing both.
2. **Why must the hash be protected in integrity checks?**
   Otherwise an attacker recomputes it.
3. **Which property protects stored passwords?**
   Preimage resistance, plus salt and slow hashing.
4. **Why is CRC not a cryptographic hash?**
   An attacker can change data and fix the CRC.
5. **Output size of SHA-256?**
   256 bits.
