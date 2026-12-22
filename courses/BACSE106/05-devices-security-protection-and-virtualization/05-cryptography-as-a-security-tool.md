---
title: "Cryptography as a Security Tool"
summary: "Symmetric and public key encryption, hashing, message authentication codes, digital signatures, certificates and TLS, with small worked RSA and Diffie-Hellman examples."
---

# Cryptography as a Security Tool

Cryptography limits who can **send** or **receive** messages, using **keys**. It lets us trust data that crosses an untrusted network.

| Need | Tool |
| :--- | :--- |
| Confidentiality | encryption |
| Integrity | hash with a key (MAC) or signature |
| Authentication | MAC, signature, certificate |
| Non-repudiation | digital signature |

$$c = E_k(m) \qquad m = D_k(c)$$

---

## 1. Symmetric and Asymmetric

| Point | Symmetric | Public key (asymmetric) |
| :--- | :--- | :--- |
| Keys | one shared key | public and private pair |
| Speed | fast | slow |
| Problem | distributing the key | proving a public key's owner |
| Examples | AES, ChaCha20 (DES is obsolete) | RSA, elliptic curves |

Number of keys for $n$ users to talk pairwise: symmetric $n(n-1)/2$, public key $2n$. For $n = 100$: **4950** against **200**.

```mermaid
flowchart LR
    M["Message"] -->|"encrypt with receiver public key"| C["Ciphertext"]
    C -->|"decrypt with receiver private key"| P["Message"]
```

---

## 2. Worked Example: RSA with small numbers

```text
p = 61, q = 53
n = p × q = 3233
phi(n) = (p-1)(q-1) = 3120
e = 17
d = e^-1 mod phi(n) = 2753     check: 17 × 2753 mod 3120 = 1

message m = 65
encrypt: c = m^e mod n = 2790
decrypt: c^d mod n = 65
```

Real keys are at least 2048 bits, with padding. These numbers only show the arithmetic.

## 3. Worked Example: Diffie-Hellman key exchange

```text
public: p = 23, g = 5
Alice secret a = 6, sends A = g^a mod p = 8
Bob   secret b = 15, sends B = g^b mod p = 19
Alice computes B^a mod p = 2
Bob   computes A^b mod p = 2
```

Both get the same secret without ever sending it. On its own it is open to a man in the middle, so the values must be authenticated.

---

## 4. Hashes, MACs and Signatures

- A **hash** maps any input to a fixed size digest. It should be one way and collision resistant (SHA-256). MD5 and SHA-1 are broken for this.
- A **MAC** is a keyed digest: only holders of the key can make or check it.
- A **digital signature** is made with the **private** key and verified with the **public** key.

### Program

```python
import hashlib, hmac

a = b"pay 100 to ann"
b = b"pay 900 to ann"
print(hashlib.sha256(a).hexdigest()[:32])
print(hashlib.sha256(b).hexdigest()[:32])
tag = hmac.new(b"shared-key", a, hashlib.sha256).digest()
ok = lambda m: hmac.compare_digest(tag, hmac.new(b"shared-key", m, hashlib.sha256).digest())
print(ok(a), ok(b))
```

Output:

```text
49405393a5cf3c045f190d84c7ed3260
7084356df168ca23ebf9edd7ab719c57
True False
```

One changed character gives a completely different digest, and the MAC check fails.

---

## 5. Certificates and TLS

A **certificate** is a public key plus an identity, **signed by a certificate authority** that the client already trusts.

**TLS** in outline: the server presents its certificate, both agree a session key (normally with Diffie-Hellman), then data is protected with fast **symmetric** encryption.

---

## Common Mistakes

- **Encrypting with the private key "for secrecy".** Anyone with the public key can read it.
- **Treating a plain hash as proof of origin.** Anyone can compute it.
- **"Encoding is encryption."** Base64 has no key.

---

## Exam notes

**Memorise**

- Encrypt with receiver's public key. Sign with sender's private key.
- RSA: $n = pq$, $ed \equiv 1 \pmod{\phi(n)}$.

**Likely questions**

1. **Why combine public key and symmetric cryptography?**
   - Public key solves key agreement, symmetric gives speed.

2. **What does a certificate prove?**
   - That a CA vouches for the binding of a public key to a name.

3. **MAC against signature?**
   - A MAC uses a shared key and cannot give non-repudiation.
