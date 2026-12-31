---
title: "Password Management"
summary: "Password storage with salt and slow hashing, attacks, selection strategies and Bloom filters."
---

# Password Management

## The idea in plain language

A server should never keep your password. It keeps a scrambled version that is easy to check but hard to reverse, mixed with a random value unique to you.

## UNIX style scheme

**Store:** pick a random salt, compute $h = H(salt, password)$ with a slow function, keep (user ID, salt, $h$).

**Verify:** look up the salt, recompute, compare.

```mermaid
flowchart LR
    P["Password"] --> H["Slow hash"]
    S["Salt"] --> H
    H --> F["Store user, salt, hash"]
```

The original UNIX `crypt` used a modified DES, 25 iterations and a 12 bit salt. Modern systems use **bcrypt**, **scrypt**, **Argon2** or **PBKDF2**.

### Purpose of the salt

1. Equal passwords give different hashes.
2. Precomputed tables (rainbow tables) become useless.
3. An attacker must attack each user separately.

A salt is **not secret**.

```python
import hashlib, os
def store(pw):
    salt = os.urandom(16)
    return salt, hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, 600_000)

def check(pw, salt, h):
    return hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, 600_000) == h

salt, h = store("kitten")
print(check("kitten", salt, h), check("Kitten", salt, h))  # True False
```

## Attacks

| Attack | Defence |
|---|---|
| Online guessing | rate limits, lockout, second factor |
| Offline dictionary or brute force | slow salted hashing, restrict the hash file |
| Credential stuffing | do not reuse passwords, breach checks |
| Shoulder surfing, keyloggers | second factor, device hygiene |
| Phishing | origin bound credentials (passkeys) |

## Strength arithmetic

Search space $= C^L$. Eight lowercase letters: $26^8 \approx 2.1\times10^{11}$, under 5 minutes at $10^9$ guesses per second in the worst case (about 209 s). Twelve characters from 94 symbols: $94^{12}\approx 4.8\times10^{23}$, millions of years at the same rate. **Length** matters most.

## Selection strategies

| Strategy | Note |
|---|---|
| User education | often ignored |
| Computer generated | hard to remember |
| Reactive checking | system tries to crack and notifies |
| Proactive (complex policy) | checks at the moment of choice |

Current NIST guidance: allow long passphrases, block known breached passwords, do not force periodic changes without evidence of compromise, and do not require odd composition rules.

## Proactive checkers

- **Rule enforcement** (length, not the user name).
- **Dictionary of bad passwords** (large storage and time).
- **Markov model** rejects passwords that look like dictionary words.
- **Bloom filter:** a bit array of $N$ bits with $k$ hash functions. Set $k$ bits for each bad word. A candidate with all its bits set is rejected. It can give **false positives** but never false negatives.

False positive rate: $P \approx (1-e^{-kD/N})^k$ for $D$ words. With $N/D = 10$ and $k=7$, $P \approx 0.008$.

## Multi factor authentication

Combine something you **know**, **have** and **are**: password plus one time code or security key.

## Worked example: effect of salt and slow hashing

An attacker steals 1000 hashes and has a list of $10^7$ likely passwords, at $10^{10}$ fast hashes per second.

| Storage | Work | Time |
|---|---|---|
| Unsalted fast hash | $10^7$ hashes, compared with all users | 0.001 s |
| Salted fast hash | $10^{10}$ hashes | 1 s |
| Salted, each hash 600000 times slower | $6\times10^{15}$ equivalent | about 7 days |

Salt multiplies the work by the number of users; slow hashing multiplies each guess.

## Bloom filter by hand

10 bit array, two hash functions. Bad word A sets bits 2 and 7; bad word B sets bits 4 and 7. Candidate with bits (2, 5): bit 5 is 0, so it is **not** in the dictionary. Candidate with bits (2, 4): both set, so it is rejected even though it is neither A nor B: a false positive.

## Common mistakes

- Encrypting passwords instead of hashing.
- Using one fixed salt for all users.
- Using a fast hash such as plain SHA-256.

## Exam notes

**Memorise**

- [ ] Salt purposes; four selection strategies; Bloom filter property

**Likely questions**

1. **Why use slow hashes?**
   Each guess becomes expensive.
2. **Does the salt need to be secret?**
   No.
3. **Can a Bloom filter accept a listed bad password?**
   No.
4. **What is a rainbow table?**
   Precomputed data for reversing unsalted hashes.
5. **Why rate limit logins?**
   To slow online guessing.
