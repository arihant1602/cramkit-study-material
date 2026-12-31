---
title: "X.509 Authentication Service and PKI"
summary: "Certificate format, chains of trust, revocation, X.509 authentication procedures and PKI components."
---

# X.509 Authentication Service and PKI

## The idea in plain language

How do you know a public key belongs to your bank? A **certificate** is a statement, signed by an authority you already trust, saying "this key belongs to this name". X.509 is the standard format; **PKI** is the whole system that issues and manages certificates.

## Certificate fields (version 3)

| Field | Meaning |
|---|---|
| Version | 1, 2 or 3 |
| Serial number | unique per issuer |
| Signature algorithm | used by the CA |
| Issuer name | the CA |
| Validity | not before, not after |
| Subject name | owner |
| Subject public key info | algorithm and key |
| Issuer and subject unique ID | optional (v2) |
| Extensions | v3: key usage, alternative names, basic constraints, CRL location |
| Signature | CA's signature over all the above |

Notation: $CA \langle\langle A \rangle\rangle$ is A's certificate signed by CA. Anyone with CA's public key can verify it. Nobody else can change it, so certificates can sit in a public directory.

## Chain of trust

```mermaid
flowchart TD
    R["Root CA, self signed, preinstalled"] --> I["Intermediate CA"]
    I --> S["Server certificate"]
```

To verify: check each signature with the public key above it, check validity dates, revocation, names and key usage, ending at a trusted root.

If A's CA is $X_1$ and B's is $X_2$, the authorities **cross certify**, giving A the chain $X_1\langle\langle X_2\rangle\rangle\, X_2\langle\langle B\rangle\rangle$.

## Revocation

A certificate may need to be cancelled before expiry: key compromised, owner left, CA compromised.

- **CRL:** signed list of revoked serial numbers, published periodically.
- **OCSP:** ask a responder about one certificate, live.

## X.509 authentication procedures

| Procedure | Messages | Proves |
|---|---|---|
| One way | A to B | A's identity, message fresh and meant for B |
| Two way | plus B to A | also B's identity |
| Three way | plus A to B returning B's nonce | replay checking without synchronised clocks |

A's message: $A\{t_A, r_A, ID_B, data, E(PU_B, K_{ab})\}$ where $\{\}$ means signed by A, $t_A$ a timestamp and $r_A$ a nonce.

```mermaid
sequenceDiagram
    participant A
    participant B
    A->>B: signed tA, rA, ID B
    B->>A: signed tB, rB, ID A, rA
    A->>B: signed rB
```

## Public key infrastructure

The set of hardware, software, people and policies to create, manage, distribute and revoke certificates.

| Component | Role |
|---|---|
| End entity | user or device holding a certificate |
| CA | signs certificates and CRLs |
| RA | verifies identity on the CA's behalf |
| Repository | stores certificates and CRLs |
| CRL issuer | publishes revocation lists |

**PKIX management functions:** registration, initialisation, certification, key pair recovery, key pair update, revocation request, cross certification.

**Trust models:** single CA, hierarchy, mesh (cross certification), bridge CA, browser root list, web of trust (PGP, no CA).

## Worked example: a browser check

A browser receives a certificate for `shop.example`. It checks: signature by the intermediate CA verifies; intermediate is signed by a root in its store; today is within validity; `shop.example` is in the alternative names; the serial is not revoked. Any failure gives a warning.

## Revocation example

A laptop with a server's private key is stolen on day 40 of a 365 day certificate. The owner asks the CA to revoke it. The CA adds the serial number to its next CRL and its OCSP responder starts answering "revoked". Clients that check will reject the certificate; a client that skips checking still accepts it, which is why short lived certificates are increasingly used.

## Common mistakes

- Thinking the certificate contains the private key.
- Thinking a certificate encrypts anything. It binds name to key.
- Forgetting revocation.

## Exam notes

**Memorise**

- [ ] Certificate fields
- [ ] PKI components

**Likely questions**

1. **Who signs a certificate and with what?**
   The CA, with its private key.
2. **CRL against OCSP?**
   Periodic list against live single query.
3. **Why three way authentication?**
   To avoid relying on synchronised clocks.
4. **What is an RA?**
   The body that checks identity before the CA signs.
5. **What is cross certification?**
   Two CAs issuing certificates for each other.
