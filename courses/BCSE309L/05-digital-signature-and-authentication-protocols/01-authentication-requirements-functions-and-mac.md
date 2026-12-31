---
title: "Authentication Requirements, Functions and MACs"
summary: "Attacks that authentication stops, the three authentication functions and message authentication codes."
---

# Authentication Requirements, Functions and MACs

## The idea in plain language

Encryption hides a message. **Authentication** tells the receiver that the message really came from the claimed sender and was not changed on the way. You often need authentication even when the content is public.

## Attacks to consider

| Attack | Description | Countered by |
|---|---|---|
| Disclosure | content revealed | encryption |
| Traffic analysis | pattern of who talks to whom | padding, link encryption |
| Masquerade | message from a false source | message authentication |
| Content modification | data altered | message authentication |
| Sequence modification | reordered, inserted, deleted | sequence numbers |
| Timing modification | delay or replay | timestamps, nonces |
| Source repudiation | sender denies sending | digital signature |
| Destination repudiation | receiver denies receipt | signature protocols |

## Authentication functions

Something produces an **authenticator**, and a higher protocol checks it.

| Function | Authenticator |
|---|---|
| Message encryption | the ciphertext itself |
| Message authentication code (MAC) | keyed fixed length tag |
| Hash function | digest, which must then be protected |

### Encryption as authentication

- **Symmetric:** only A and B know $K$, so a sensible decryption suggests the sender is A. But random bits also "decrypt" to something, so add an error detecting code **before** encrypting (internal error control).
- **Public key, encrypt with $PU_B$:** secrecy, no authentication.
- **Encrypt with $PR_A$:** authentication and signature, no secrecy.

## Message authentication code

$$T = C(K, M)$$

The sender sends $M \| T$. The receiver recomputes the tag and compares.

```mermaid
flowchart LR
    M["Message"] --> C["MAC with K"]
    C --> S["Send message and tag"]
    S --> V["Recompute with K"]
    V --> E{"Tags equal?"}
    E -- yes --> OK["Accept"]
    E -- no --> R["Reject"]
```

A MAC need not be reversible. It is many to one: an $n$ bit tag over longer messages has collisions.

### Forms with confidentiality

| Form | Sent | Note |
|---|---|---|
| Authentication only | $M \Vert  C(K,M)$ | plaintext visible |
| MAC then encrypt | $E(K_2, M \Vert  C(K_1,M))$ | tag tied to plaintext (old TLS) |
| Encrypt then MAC | $E(K_2,M) \Vert  C(K_1, E(K_2,M))$ | generally preferred (IPsec ESP) |

### Requirements on a MAC

1. Given $M$ and $C(K,M)$, infeasible to find $M' \ne M$ with the same tag.
2. Tags are uniformly distributed over messages.
3. A change to the message, even one chosen by the attacker, changes the tag unpredictably.

### Security measure: computation resistance

Given several (message, tag) pairs, it must be infeasible to produce a valid tag for a **new** message.

Brute force on a $k$ bit key needs about $\lceil k/n \rceil$ pairs and $2^k$ work; guessing a tag succeeds with probability $2^{-n}$.

## Kinds of MAC

| Type | Built from | Example |
|---|---|---|
| Hash based | hash function | HMAC |
| Cipher based | block cipher | CBC-MAC (fixed length only), CMAC |
| Authenticated encryption | cipher mode | GCM, CCM |

**CBC-MAC:** run CBC with a zero IV and take the last block. **CMAC** XORs a derived subkey into the last block to make variable length messages safe.

Toy CBC-MAC with the 4 bit cipher $E(x) = (5x+3) \bmod 16$ and blocks 2, 9: $O_1 = E(2) = 13$, $O_2 = E(9 \oplus 13) = E(4) = 7$. Tag = 7.

## MAC against hash against signature

| | Hash | MAC | Signature |
|---|---|---|---|
| Key | none | shared | private and public |
| Integrity | only if protected | yes | yes |
| Authentication | no | yes | yes |
| Non repudiation | no | no | yes |

## Common mistakes

- Saying a MAC gives confidentiality or non repudiation.
- Using a plain hash as a MAC.
- Believing encryption alone proves integrity.

## Exam notes

**Memorise**

- [ ] Attack list and three functions
- [ ] MAC requirements

**Likely questions**

1. **Why no non repudiation with a MAC?**
   The receiver holds the same key and could have made the tag.
2. **When use authentication without encryption?**
   Public broadcasts, software files, high load servers.
3. **Difference between MAC and encryption?**
   A MAC need not be reversible.
4. **What is masquerade?**
   A message sent under a false identity.
5. **Name a cipher based MAC.**
   CMAC.
