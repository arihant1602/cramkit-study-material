---
title: "TLS Handshake and Key Derivation"
summary: "The four phase handshake, key exchange methods, master secret, TLS against SSL and TLS 1.3."
---

# TLS Handshake and Key Derivation

## The idea in plain language

Before any data flows, client and server agree which algorithms to use, check the server's identity and create fresh shared keys.

## The four phases (up to TLS 1.2)

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: ClientHello
    S->>C: ServerHello
    S->>C: Certificate
    S->>C: ServerKeyExchange and optional CertificateRequest
    S->>C: ServerHelloDone
    C->>S: Certificate if requested
    C->>S: ClientKeyExchange
    C->>S: CertificateVerify if certificate sent
    C->>S: ChangeCipherSpec and Finished
    S->>C: ChangeCipherSpec and Finished
```

| Phase | Purpose |
|---|---|
| 1. Hello | version, client and server random, session ID, cipher suites, compression |
| 2. Server authentication and key exchange | certificate, key parameters, hello done |
| 3. Client authentication and key exchange | premaster secret or DH value |
| 4. Finish | switch ciphers, verify the whole handshake |

**Finished** is a keyed hash over all handshake messages, so tampering (such as a downgrade of the cipher list) is detected.

## Cipher suite

Example: `TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256`

| Part | Meaning |
|---|---|
| ECDHE | key exchange |
| RSA | server authentication |
| AES_128_GCM | record encryption |
| SHA256 | hash for key derivation |

## Key exchange methods

| Method | How | Forward secrecy |
|---|---|---|
| RSA | client encrypts premaster with server's public key | no |
| Fixed DH | DH values in certificates | no |
| Ephemeral DH (DHE, ECDHE) | new signed values each time | yes |
| Anonymous DH | unsigned | no, open to man in the middle |

## Keys

premaster secret, then with both randoms:

$$master = PRF(premaster, \text{"master secret"}, client\_random \| server\_random)$$

The master secret (48 bytes) is expanded into a **key block**: client and server MAC keys, encryption keys and IVs. Each direction has its own keys. The TLS 1.2 PRF is built from HMAC:

$$P\_hash(secret, seed) = HMAC(secret, A_1 \| seed)\,\|\,HMAC(secret, A_2 \| seed)\dots$$

with $A_0 = seed$, $A_i = HMAC(secret, A_{i-1})$.

## Session resumption

The client sends an old session ID; if the server agrees, both skip certificates and key exchange and derive new keys from the stored master secret with new randoms.

## SSL 3.0 against TLS

| Point | SSL 3.0 | TLS |
|---|---|---|
| MAC | early HMAC like | standard HMAC |
| Key derivation | MD5 and SHA-1 mix | PRF with HMAC |
| Alerts | fewer | more |
| Padding | minimum needed | variable allowed |

## TLS 1.3

- Handshake takes **one round trip** (0-RTT optional on resumption, but replayable).
- Only ephemeral DH (plus pre shared key); RSA key transport removed, so forward secrecy is standard.
- Only AEAD ciphers; CBC, RC4, MD5, SHA-1 and compression removed.
- Handshake after ServerHello is encrypted.
- Key derivation uses HKDF.

## Downgrade and man in the middle

An attacker in the path may delete strong cipher suites from ClientHello. The server then picks a weak one, but the client's **Finished** value covers the hello it actually sent, so the two values differ and the handshake fails.

A fake server can relay messages but cannot produce a valid signature for the real certificate, and its own certificate will not chain to a trusted root for that name.

## Which keys protect what

| Key | Derived from | Protects |
|---|---|---|
| client write MAC and encryption keys | key block | client to server records |
| server write MAC and encryption keys | key block | server to client records |

Sequence numbers in the MAC stop records being replayed or reordered inside a connection.

## Common mistakes

- Encrypting all data with the server's public key. Public key is only used to set up keys.
- Forgetting the random values' job (freshness).
- Mixing up premaster and master secret.

## Exam notes

**Memorise**

- [ ] Four phases with messages
- [ ] premaster, master, key block

**Likely questions**

1. **How is replay of an old handshake prevented?**
   New randoms give different keys and Finished values.
2. **Which method gives forward secrecy?**
   Ephemeral Diffie-Hellman.
3. **Purpose of Finished?**
   Confirms keys and integrity of the handshake.
4. **What is in ClientHello?**
   Version, random, session ID, cipher suites and compression methods.
5. **What did TLS 1.3 remove?**
   RSA key transport and non AEAD ciphers.
