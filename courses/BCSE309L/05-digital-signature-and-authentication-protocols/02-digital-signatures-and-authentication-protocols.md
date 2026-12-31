---
title: "Digital Signatures and Authentication Protocols"
summary: "Signature requirements and types, mutual and one way authentication, replay attacks and nonces."
---

# Digital Signatures and Authentication Protocols

## The idea in plain language

A digital signature is like a handwritten one that also covers the whole document: only the owner can make it, anyone can check it, and it breaks if the document changes. Authentication protocols use keys and signatures to prove identity over a network.

## Digital signature requirements

- Depends on the message.
- Uses information unique to the sender.
- Easy to produce and verify.
- Infeasible to forge, either a new message for a signature or a signature for a message.
- Practical to store.

## Properties and attacks

It must verify author, date and time, verify content at signing time, and be checkable by third parties.

Attacks by increasing power: key only, known message, generic chosen message, directed chosen message, adaptive chosen message. Forgery levels: total break, universal, selective, existential.

## Generic model

$$S = Sign(PR_A, H(M)),\qquad Verify(PU_A, H(M), S) \to \text{true or false}$$

Sign the hash: it is short, fast and prevents some algebraic forgeries.

**Order:** sign first, then encrypt, so a third party can later check the signature without your decryption key.

## Direct and arbitrated signatures

| Type | How | Weakness |
|---|---|---|
| Direct | only sender and receiver; sender's private key | sender may claim the key was stolen |
| Arbitrated | a trusted arbiter checks, timestamps and forwards | must trust the arbiter |

## Authentication protocols

### Mutual authentication

Both sides prove identity and usually agree a session key. Concerns: **confidentiality** of identities and keys, and **timeliness** against replay.

Replay types: simple replay, repetition within the time window, the original delayed or suppressed, and reflection back to the sender.

| Freshness method | How | Needs |
|---|---|---|
| Sequence numbers | reject old numbers | per partner state |
| Timestamps | reject old times | synchronised clocks |
| Challenge and response | send a nonce, expect it back | an extra round trip |

### Challenge and response with a shared key

```mermaid
sequenceDiagram
    participant A
    participant B
    A->>B: ID A, Na
    B->>A: Nb, E(K, Na, ID B)
    A->>B: E(K, Nb)
```

A knows B holds $K$ because $N_a$ came back; B learns the same from $N_b$. Including the identity stops **reflection attacks**.

### Public key version

```mermaid
sequenceDiagram
    participant A
    participant B
    A->>B: E(PUb, Na, ID A)
    B->>A: E(PUa, Na, Nb, ID B)
    A->>B: E(PUb, Nb)
```

This is Needham-Schroeder-Lowe. The original omitted $ID_B$ in message 2 and allowed a man in the middle (Lowe, 1995).

### One way authentication

Used for email, where the receiver is offline:

- Symmetric: a KDC ticket plus $E(K_s, M)$.
- Public key: $M \| E(PR_A, H(M))$, with the certificate attached.

## Worked example

A server issues nonce `8812`. The client returns $HMAC(K, 8812)$. An eavesdropper records it. At the next login the server issues `5403`; replaying the old value fails because the expected HMAC is different.

## Common mistakes

- Treating a signature as encryption for secrecy.
- Using timestamps without saying clocks must be synchronised.
- Using the same message format in both directions, which invites reflection.

## Exam notes

**Memorise**

- [ ] Signature requirements
- [ ] Three freshness methods

**Likely questions**

1. **Direct against arbitrated signature?**
   Arbitrated adds a trusted party to settle disputes.
2. **How do nonces stop replay?**
   Each run needs a response to a new value.
3. **Why sign the hash?**
   Speed and security.
4. **What is a replay attack?**
   Sending an earlier valid message again.
5. **Why is a reflection attack possible?**
   The same key and format are used in both directions.
