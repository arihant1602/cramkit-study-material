---
title: "Hashing"
summary: "One way functions for integrity checking and password storage, with salting and HMAC."
---

# Hashing

## The idea in plain language

A hash is a **fingerprint** of data. Change one letter and the fingerprint changes completely, and you cannot rebuild the data from the fingerprint.

## Definition

The hashing mechanism is used when a **one way, non-reversible** form of data protection is required. Once hashing is applied to a message it is locked and no key is provided to unlock it. A common use is storage of passwords and integrity checks: a **message digest** is attached to a message, and the receiver hashes the message again and compares.

## Required properties

| Property | Meaning |
|---|---|
| Deterministic | Same input, same output |
| Fixed length | Any input gives the same size digest |
| Preimage resistant | Cannot find input from digest |
| Second preimage resistant | Cannot find another input with the same digest as a given one |
| Collision resistant | Cannot find any two inputs with the same digest |
| Avalanche effect | A tiny change flips about half the output bits |

SHA-256 and SHA-3 are current choices. MD5 and SHA-1 are broken for collision resistance.

## Hashing, encryption and HMAC

| Point | Hashing | Encryption | HMAC |
|---|---|---|---|
| Reversible | No | Yes, with key | No |
| Key | None | Yes | Shared secret |
| Gives | Integrity check | Confidentiality | Integrity and authenticity |

A plain hash sent with a message does not stop an attacker who changes both. Use an **HMAC** or a digital signature.

## Password storage

Store a **salted, slow** hash. A **salt** is a random value per user, so equal passwords give different digests and precomputed tables fail. Slow functions (PBKDF2, bcrypt, scrypt, Argon2) make guessing expensive.

## Worked example 1: integrity

```python
import hashlib
for msg in ["Pay Rs 100", "Pay Rs 900"]:
    print(msg, hashlib.sha256(msg.encode()).hexdigest()[:16])
```

Output (first 16 hex characters of each digest):

```text
Pay Rs 100 0cfd7383e4b7f099
Pay Rs 900 d6286cf62120414c
```

One changed character gives an unrelated digest.

## Worked example 2: password check

```python
import hashlib, hmac, os

def store(password):
    salt = os.urandom(16)
    return salt, hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)

def verify(password, salt, digest):
    test = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)
    return hmac.compare_digest(test, digest)

salt, digest = store("blue-kettle-42")
print(verify("blue-kettle-42", salt, digest), verify("guess", salt, digest))
```

Output:

```text
True False
```

## Worked example 3: guessing cost

An 8 character lowercase password has $26^8 \approx 2.09 \times 10^{11}$ possibilities. At $10^{10}$ fast hashes per second all are tried in about 21 s. A 12 character password from 62 symbols has $62^{12} \approx 3.2 \times 10^{21}$, about 10,000 years at the same rate. Length and slow hashing both matter.

## Where the cloud uses hashing

- Verifying that a downloaded image or package was not altered.
- Object storage checking that uploaded data arrived intact.
- Signing: the signature is made over the hash of the message.
- Container image digests, which name an image by its content.

The **birthday effect** means a collision in an $n$ bit hash takes about $2^{n/2}$ tries, so SHA-256 gives about $2^{128}$ collision resistance, not $2^{256}$.

## HMAC in an API

A client signs a request body with a shared secret; the server recomputes the HMAC and compares. An attacker who changes the amount cannot produce a matching value without the secret. Cloud APIs use this idea to authenticate requests.

## Common mistakes

- Saying a hash can be decrypted.
- Storing unsalted or fast hashes of passwords.
- Comparing digests of different algorithms.

## Exam notes

**Memorise**

- [ ] One way, fixed length, collision resistant
- [ ] Salt; HMAC; integrity use

**Likely questions**

1. **How does hashing detect tampering?**
   The receiver's digest will not match the original.
2. **Why salt?**
   To defeat precomputed tables and hide equal passwords.
