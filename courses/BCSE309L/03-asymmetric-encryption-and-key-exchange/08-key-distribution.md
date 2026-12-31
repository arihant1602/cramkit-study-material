---
title: "Key Distribution and Key Exchange Protocols"
summary: "Delivering symmetric keys with a key distribution centre, hierarchies, and distributing public keys."
---

# Key Distribution and Key Exchange Protocols

## The idea in plain language

Good encryption is useless if the key reaches the wrong person. Key distribution is about getting keys to the right parties safely and replacing them often.

## Ways to deliver a symmetric key

1. A chooses a key and hands it to B physically.
2. A third party picks it and hands it to both physically.
3. A and B already share a key and send the new one encrypted under it.
4. A third party with an encrypted link to each delivers it (**KDC**).

For $N$ hosts, end to end keys need $N(N-1)/2$. With a KDC only $N$ master keys.

## Key hierarchy

| Key | Protects | Lifetime |
|---|---|---|
| Master key | delivery of session keys | long |
| Session key | data of one connection | short |

Short lived session keys limit how much an attacker gets from one key.

## KDC protocol (Needham-Schroeder style)

$K_a$ and $K_b$ are master keys shared with the KDC, $K_s$ the session key, $N_1$, $N_2$ nonces.

```mermaid
sequenceDiagram
    participant A
    participant K as KDC
    participant B
    A->>K: 1. ID A, ID B, N1
    K->>A: 2. E(Ka, Ks, ID B, N1, E(Kb, Ks, ID A))
    A->>B: 3. E(Kb, Ks, ID A)
    B->>A: 4. E(Ks, N2)
    A->>B: 5. E(Ks, f(N2))
```

- Step 2: only A can read it. $N_1$ proves it is fresh.
- Step 3: only B can read it, learns $K_s$ and A's identity.
- Steps 4 and 5 show B that A holds $K_s$ now.

**Weakness:** if an old $K_s$ is stolen, message 3 can be replayed (Denning's attack). Fix: add **timestamps** (needs synchronised clocks) or a nonce from B.

## Hierarchy and decentralisation

Large networks use local KDCs under a global KDC. Without a KDC, every pair needs a master key, practical only in small groups.

## Using public keys to send a session key

```mermaid
sequenceDiagram
    participant A
    participant B
    A->>B: E(PUb, N1, ID A)
    B->>A: E(PUa, N1, N2)
    A->>B: E(PUb, N2)
    A->>B: E(PUb, E(PRa, Ks))
```

This gives secrecy and mutual authentication. The naive version (A sends $PU_a$, B replies $E(PU_a, K_s)$) is broken by a man in the middle.

## Distributing public keys

| Method | How | Problem |
|---|---|---|
| Public announcement | post or email your key | anyone can forge |
| Public directory | trusted entity keeps name and key | directory is a target |
| Public key authority | ask the authority each time, signed reply with timestamp | bottleneck |
| Public key certificates | CA signs identity and key once | need to trust the CA, revocation |

Certificates are the method used on the internet.

## Worked example: key count

For 50 users: pairwise symmetric keys $= 50\cdot49/2 = 1225$; KDC master keys $= 50$; public key pairs $= 50$.

## Trace of the KDC exchange with names

Meera wants to talk to the print server.

1. Meera sends her ID, the server's ID and nonce 41.
2. The KDC returns, under Meera's master key, the session key, the server ID, 41 and a sealed packet for the server. Meera checks 41, so this is not an old reply.
3. Meera forwards the sealed packet. Only the server can open it.
4. The server sends nonce 77 under the session key.
5. Meera returns 76 (the agreed function is subtract one), proving she holds the key now.

An attacker replaying step 3 from last week fails at step 5 unless that old session key has leaked, which is the case timestamps close.

## Key lifetime

Shorter lifetimes expose less data but load the KDC more. For connection oriented traffic use a new key per connection; for long connections rekey periodically.

## Common mistakes

- Omitting the nonce and then being unable to explain freshness.
- Thinking public keys need secrecy. They need **authenticity**.
- Using the master key to encrypt bulk data.

## Exam notes

**Memorise**

- [ ] Five message KDC exchange
- [ ] Four public key distribution methods

**Likely questions**

1. **Why session keys?**
   Limit exposure and data encrypted under one key.
2. **Purpose of nonces?**
   Prove freshness and stop replay.
3. **Which method scales best for public keys?**
   Certificates.
4. **What is a master key?**
   A long term key used only to protect session keys.
5. **Problem with a public directory?**
   Whoever controls or breaks it can substitute keys.
