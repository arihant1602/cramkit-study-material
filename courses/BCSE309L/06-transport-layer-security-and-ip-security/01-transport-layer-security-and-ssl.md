---
title: "Transport Layer Security and SSL Architecture"
summary: "Where TLS sits, the SSL protocol stack, sessions and connections, the Record, Change Cipher Spec and Alert protocols."
---

# Transport Layer Security and SSL Architecture

## The idea in plain language

TCP delivers bytes reliably but in the clear. **SSL/TLS** adds a secure layer between TCP and the application, so HTTP becomes HTTPS without rewriting the application.

## History

| Version | Status |
|---|---|
| SSL 2.0, 3.0 (Netscape) | broken and prohibited |
| TLS 1.0, 1.1 | deprecated |
| TLS 1.2 (2008) | widely used |
| TLS 1.3 (2018) | current |

## Where security can sit

| Level | Example | Note |
|---|---|---|
| Network | IPsec | transparent to all applications |
| Transport | TLS | application must use it |
| Application | S/MIME, PGP, SET | tailored to one use |

## Protocol stack

SSL is **not one protocol** but a two layer stack.

```mermaid
flowchart TD
    A["Handshake, Change Cipher Spec, Alert, HTTP and other applications"] --> R["SSL Record Protocol"]
    R --> T["TCP"]
    T --> I["IP"]
```

| Protocol | Job |
|---|---|
| Handshake | authenticate, negotiate algorithms, make keys |
| Change Cipher Spec | switch to the new keys |
| Alert | report warnings and errors |
| Record | fragment, protect and send everything |

## Session and connection

- **Session:** an association created by the handshake: session ID, peer certificate, compression, cipher spec, master secret, resumable flag. Shared by several connections.
- **Connection:** one transport link with its own server and client random, MAC keys, encryption keys, IVs and sequence numbers.

## Record Protocol

Gives **confidentiality** and **message integrity**.

```mermaid
flowchart LR
    D["Application data"] --> F["Fragment up to 2 to the 14 bytes"]
    F --> C["Compress, optional"]
    C --> M["Add MAC"]
    M --> E["Encrypt"]
    E --> H["Prepend record header"]
```

Header (5 bytes): content type (1), major and minor version (2), length (2).

MAC in TLS is HMAC over the sequence number, type, version, length and data. SSL 3.0 used an earlier form with padding concatenation instead of XOR. Compression is disabled today (CRIME attack). Modern suites use **AEAD** (AES-GCM, ChaCha20-Poly1305), which does MAC and encryption together.

## Change Cipher Spec Protocol

One message of one byte with value 1. It copies the **pending** state into the **current** state.

## Alert Protocol

Two bytes: level (warning 1 or fatal 2) and description. A fatal alert ends the connection and the session cannot be resumed.

Examples: `unexpected_message`, `bad_record_mac`, `handshake_failure`, `bad_certificate`, `certificate_expired`, `close_notify`.

## Heartbeat

A TLS extension to keep a connection alive. A missing length check caused **Heartbleed** (2014), leaking server memory.

## Threats and features

| Threat | Countering feature |
|---|---|
| Brute force | long keys (128 bits or more) |
| Replay of handshake | fresh client and server randoms |
| Man in the middle | certificates and signed parameters |
| Password sniffing | encryption |
| IP spoofing | MAC with secret keys, bogus data rejected |
| IP hijacking | attacker lacks the session keys |
| SYN flooding | **not** prevented by TLS |

## HTTPS

HTTP over TLS on port 443. The URL, headers, cookies and body are encrypted; IP addresses, ports and usually the server name (SNI) are visible.

## Common mistakes

- Placing SSL inside the network layer.
- Saying one session equals one connection.
- Saying TLS hides who you talk to.

## Exam notes

**Memorise**

- [ ] Four SSL protocols
- [ ] Record steps: fragment, compress, MAC, encrypt, header

**Likely questions**

1. **Two services of the Record Protocol?**
   Confidentiality and integrity.
2. **What does Change Cipher Spec do?**
   Activates the negotiated keys.
3. **Why separate session from connection?**
   To avoid repeating expensive negotiation.
4. **Which port does HTTPS use?**
   443.
5. **What follows a fatal alert?**
   The connection is closed.
