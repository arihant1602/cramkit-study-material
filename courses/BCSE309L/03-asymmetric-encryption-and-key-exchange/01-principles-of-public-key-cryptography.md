---
title: "Principles of Public Key Cryptography"
summary: "Two keys, trapdoor one way functions, confidentiality against authentication, and requirements."
---

# Principles of Public Key Cryptography

## The idea in plain language

Each user has a **pair** of keys: a **public** key anyone may know and a **private** key kept secret. What one key locks, only the other unlocks. This removes the need to share a secret in advance.

## Why it was needed

Symmetric systems have two problems:

- **Key distribution**: $n$ users need $\frac{n(n-1)}{2}$ keys (4950 for 100 users) sent securely. Public key needs $n$ key pairs.
- **No digital signature**: both sides hold the same key, so neither can prove who wrote a message.

## Three uses

| Use | Operation |
|---|---|
| Confidentiality | $C = E(PU_B, M)$, $M = D(PR_B, C)$ |
| Authentication and signature | $S = E(PR_A, M)$, verified with $PU_A$ |
| Key exchange | parties agree a session key |

For both secrecy and authentication: $C = E(PU_B, E(PR_A, M))$, decrypted with $PR_B$ then $PU_A$.

```mermaid
sequenceDiagram
    participant A as Alice
    participant B as Bob
    B->>A: Bob's public key
    A->>B: Message encrypted with Bob's public key
    Note over B: Bob decrypts with his private key
```

| Algorithm | Encryption | Signature | Key exchange |
|---|---|---|---|
| RSA | yes | yes | yes |
| ElGamal | yes | yes | yes |
| Elliptic curve | yes | yes | yes |
| Diffie-Hellman | no | no | yes |
| DSA | no | yes | no |

## Trapdoor one way function

$Y = f_k(X)$ is easy to compute; $X = f_k^{-1}(Y)$ is infeasible unless the **trapdoor** (private key) is known.

| Hard problem | Used by |
|---|---|
| Integer factorisation | RSA |
| Discrete logarithm | Diffie-Hellman, ElGamal, DSA |
| Elliptic curve discrete logarithm | ECC |

## Requirements (Diffie and Hellman)

1. Easy to generate a key pair.
2. Easy to encrypt with the public key.
3. Easy to decrypt with the private key.
4. Infeasible to find the private key from the public key.
5. Infeasible to recover $M$ from the public key and $C$.
6. (Useful, not required) the two keys can be applied in either order.

## Symmetric against asymmetric

| Point | Symmetric | Asymmetric |
|---|---|---|
| Keys | one shared | public and private pair |
| Speed | fast | roughly hundreds to thousands of times slower |
| Key size for about 128 bit security | 128 | RSA 3072, ECC 256 |
| Main use | bulk data | key exchange and signatures |

### Hybrid encryption

Encrypt the data with a fresh symmetric key, and encrypt that key with the receiver's public key. PGP, TLS and S/MIME all work this way.

## Small worked example

With RSA values $n=33$, $e=3$, $d=7$: Alice encrypts $M=4$ for Bob: $4^3 \bmod 33 = 31$. Bob: $31^7 \bmod 33 = 4$. If Alice instead applies her **private** key to sign, anyone with her public key can check it but nobody else could have produced it.

## Misconceptions

- Public key encryption is not "more secure" than symmetric; strength depends on key size and design.
- It does not remove the key problem entirely: you must still be sure a public key really belongs to its owner (certificates).

## Common mistakes

- Saying you encrypt with your own private key to get secrecy. Anyone can then read it.
- Forgetting that signatures give no confidentiality.

## Exam notes

**Memorise**

- [ ] Three uses and the six requirements
- [ ] Which key does what

**Likely questions**

1. **Which key encrypts for confidentiality?**
   The receiver's public key.
2. **What is a trapdoor function?**
   Easy one way, hard to reverse without secret information.
3. **Why hybrid systems?**
   Public key for key transport, symmetric for speed.
4. **Can DSA encrypt?**
   No, it only signs.
5. **How many keys do 10 users need with public key cryptography?**
   10 pairs.
