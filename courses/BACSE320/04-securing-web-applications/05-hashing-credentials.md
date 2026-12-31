---
title: "Hashing Credentials"
summary: "Why passwords are stored as slow salted hashes, how to verify them, and which algorithms to use."
---

# Hashing Credentials

## The idea in plain language

A server should never be able to read your password. It stores a **one way hash**; at login it hashes what you typed and compares. If the database leaks, the attacker must **guess**, so make each guess expensive.

## Hashing, encryption, encoding

| Operation | Reversible? | Key | Use |
|---|---|---|---|
| Hashing | No | None | Integrity, password storage |
| Encryption | Yes | Needed | Confidentiality |
| Encoding (Base64) | Yes | None | Transport format, **no security** |

A cryptographic hash has preimage resistance, second preimage resistance, collision resistance and the avalanche effect.

## Why plain SHA-256 is not enough

It is designed to be **fast**, so guessing is fast. Without a salt, equal passwords give equal hashes and precomputed tables work.

## Salt, work factor, pepper

| Term | Meaning |
|---|---|
| **Salt** | Unique random value per user, stored with the hash |
| **Work factor** | Iterations or memory that make each guess slow |
| **Pepper** | A secret common to all, kept **outside** the database |

## Recommended algorithms

| Algorithm | Property |
|---|---|
| **Argon2id** | Memory hard; first choice in OWASP guidance |
| **scrypt** | Memory hard |
| **bcrypt** | Long established; uses only the first 72 bytes of input |
| **PBKDF2** | Acceptable where compliance requires it, with a high iteration count |

MD5 and SHA-1 are unsuitable.

## Store and verify

```python
import hashlib, hmac, secrets

def hash_password(password):
    salt = secrets.token_bytes(16)
    key = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=5, dklen=32)
    return f"scrypt$14$8$5${salt.hex()}${key.hex()}"

def verify(password, stored):
    _, logn, r, p, salt, key = stored.split("$")
    new = hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt),
                         n=2**int(logn), r=int(r), p=int(p), dklen=32)
    return hmac.compare_digest(new.hex(), key)

a = hash_password("monsoon-umbrella-42")
b = hash_password("monsoon-umbrella-42")
print(a != b)
print(verify("monsoon-umbrella-42", a))
print(verify("monsoon-umbrella-43", a))
```

Output:

```text
True
True
False
```

The same password gives different records because of the salt. `compare_digest` avoids leaking information through timing. Storing the parameters lets you raise the cost later.

In production prefer a maintained library for Argon2id and follow current OWASP parameters.

## Worked example 1: memory used by scrypt

Memory is about $128 \times r \times N$ bytes. With $N = 2^{14}$ and $r = 8$:

$$128 \times 8 \times 16384 = 16{,}777{,}216 \text{ bytes} = 16 \text{ MiB}$$

An attacker running 1000 guesses in parallel needs about 16 GiB, which limits GPU attacks.

## Worked example 2: effect of speed

Searching $10^9$ candidate passwords:

| Hash | Rate (assumed) | Time |
|---|---|---|
| Fast unsalted | $10^{10}$ per second | 0.1 s |
| Slow, tuned | $10^4$ per second | $10^5$ s, about 1.2 days |

With unique salts the slow cost is paid **again for every user**.

## Migrating a weak store

Wrap existing fast hashes inside the slow function immediately, then replace each with a direct slow hash at the user's next successful login.

## Detection and defence

**Detection**: monitor access to the user table and large exports; plant decoy accounts whose use reveals a stolen database. **Defence**: Argon2id or scrypt, unique salts, pepper in a secrets manager, MFA, forced reset after a breach.

## Choosing parameters

Tune the cost on your own server so one hash takes a fraction of a second or less, as high as the login load allows. Too low helps the attacker; too high lets a flood of login requests exhaust your CPU or memory, so pair slow hashing with rate limiting.

## What a leaked record looks like

```text
asha:scrypt$14$8$5$<32 hex characters of salt>$<64 hex characters of key>
```

The attacker learns the algorithm, parameters and salt, which is expected. Security rests on the password's strength and the cost per guess. A pepper adds a second barrier only if the pepper was not stolen with the database.

## Common mistakes

- Using one salt for everybody.
- Thinking a salt must be secret.
- Encrypting passwords.
- Comparing with `==` or truncating silently with bcrypt.

## Exam notes

**Memorise**

- [ ] Hash versus encryption versus encoding
- [ ] Salt, pepper, work factor
- [ ] Argon2id, scrypt, bcrypt, PBKDF2

**Likely questions**

1. **What does a salt prevent?**
   Precomputed tables and identical hashes for identical passwords.
2. **Why should password hashing be slow?**
   To make each offline guess expensive.
3. **Where is a pepper stored?**
   Outside the password database.
4. **Why not MD5?**
   It is broken for collisions and extremely fast to guess against.
