---
title: "Electronic Mail Security and PGP"
summary: "Email threats, PGP authentication, confidentiality, compression, radix-64, key rings and trust."
---

# Electronic Mail Security and PGP

## The idea in plain language

Ordinary email is a postcard. **Pretty Good Privacy** (Phil Zimmermann, 1991; standardised as OpenPGP) puts it in a sealed, signed envelope using a mix of public key and symmetric cryptography.

## Services

| Service | How |
|---|---|
| Authentication | hash signed with sender's private key |
| Confidentiality | one time session key, itself encrypted with receiver's public key |
| Compression | ZIP after signing, before encryption |
| Email compatibility | radix-64 (ASCII armour) |
| Segmentation | split large messages |

## Authentication

$$\text{send } Z(M \,\|\, E(PR_a, H(M)))$$

Receiver decompresses, recovers the hash with $PU_a$ and compares with its own hash of $M$.

## Confidentiality

$$\text{send } E(PU_b, K_s)\,\|\,E(K_s, Z(M))$$

## Both together

```mermaid
flowchart TD
    M["Message"] --> H["Hash"]
    H --> S["Sign with sender private key"]
    S --> J["Join signature and message"]
    M --> J
    J --> Z["Compress"]
    Z --> E["Encrypt with session key"]
    Ks["Random session key"] --> E
    Ks --> K["Encrypt with receiver public key"]
    K --> C["Concatenate"]
    E --> C
    C --> R["Radix-64 and send"]
```

Receiver: decode radix-64, decrypt $K_s$ with own private key, decrypt, decompress, verify signature.

**Why sign before compressing:** the signature can be verified later without recompressing, since compression implementations differ. **Why compress before encrypting:** less data and less plaintext redundancy.

## Radix-64

3 bytes (24 bits) become 4 printable characters of 6 bits, expanding data by about 33%.

Example: `VIT` = `01010110 01001001 01010100`, regrouped `010101 100100 100101 010100` = 21, 36, 37, 20 = `VklU`.

```python
import base64
print(base64.b64encode(b"VIT"))  # b'VklU'
```

## Message format

Three parts: session key component (recipient key ID, encrypted $K_s$), signature component (timestamp, sender key ID, leading two octets of the digest, signed digest), and the message (filename, timestamp, data).

## Key rings

| Ring | Holds |
|---|---|
| Private key ring | your own key pairs; private keys encrypted under a passphrase hash |
| Public key ring | other people's public keys with trust information |

A user may have several key pairs, so messages carry a **key ID** (the low 64 bits of the public key in classic PGP).

## Web of trust

No central CA. For each key PGP records:

- **owner trust**: how much you trust this person to sign others' keys,
- **signature trust**: trust in each signer,
- **key legitimacy**: computed from the signatures.

A key is legitimate if signed by yourself, by one fully trusted signer or by enough partially trusted ones. Owners can issue **revocation certificates**.

## Worked walk through

Alice sends a signed, encrypted note to Bob.

| Step | Alice does | Key used |
|---|---|---|
| 1 | hashes the message | none |
| 2 | signs the hash and prepends it with her key ID | Alice private (passphrase unlocks it) |
| 3 | compresses signature and message | none |
| 4 | encrypts with a random session key | $K_s$ |
| 5 | encrypts $K_s$ and adds Bob's key ID | Bob public |
| 6 | converts to radix-64 | none |

Bob uses the key ID to pick the right private key, recovers $K_s$, decrypts, decompresses, then looks up Alice's public key by her key ID and verifies. A change to any byte makes the hashes differ, so integrity and authentication come from the same signature.

## Where keys come from

The session key is generated from a random number generator seeded with keystroke timing and contents. The private key is stored encrypted: PGP hashes your passphrase and uses the result as the key that encrypts the private key on the ring.

## Limits

No forward secrecy: if Bob's private key is later stolen, stored messages can be read. Headers and subject are visible. Users must check key fingerprints, or the web of trust gives false confidence.

## Common mistakes

- Encrypting the whole message with the public key.
- Using one key ring for both kinds of key.
- Claiming PGP hides the sender, recipient or subject line.

## Exam notes

**Memorise**

- [ ] Order: sign, compress, encrypt, radix-64
- [ ] Two key rings

**Likely questions**

1. **How does PGP give confidentiality, integrity and authentication?**
   Session key encryption, and a signed hash.
2. **Why a session key?**
   Public key operations are slow.
3. **Why key rings?**
   To store and find multiple keys by ID.
4. **What does radix-64 cost?**
   About 33% more data.
5. **What protects the private key ring?**
   A passphrase derived key.
