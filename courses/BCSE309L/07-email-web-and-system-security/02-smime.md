---
title: "S/MIME"
summary: "RFC 822, MIME headers and content types, S/MIME functions, algorithms, certificates and comparison with PGP."
---

# S/MIME

## The idea in plain language

The original email format carries only 7 bit text. **MIME** lets email carry other content; **S/MIME** adds signing and encryption on top of MIME, using X.509 certificates.

## RFC 822 and its limits

Headers (From, To, Subject, Date), a blank line, then ASCII text. It cannot carry binary files, non English characters or long lines reliably.

## MIME header fields

| Header | Meaning |
|---|---|
| MIME-Version | 1.0 |
| Content-Type | type and subtype of the body |
| Content-Transfer-Encoding | how the bytes are encoded |
| Content-ID | identifier |
| Content-Description | text description |

Types: `text`, `multipart` (mixed, alternative, parallel, digest), `message`, `image`, `audio`, `video`, `application`. Encodings: `7bit`, `8bit`, `binary`, `quoted-printable`, `base64`.

## S/MIME functions

| Function | Content type | What the recipient gets |
|---|---|---|
| Enveloped data | `application/pkcs7-mime; smime-type=enveloped-data` | encrypted content and encrypted session key |
| Signed data | `application/pkcs7-mime; smime-type=signed-data` | content plus signature, encoded; needs S/MIME to read |
| Clear signed | `multipart/signed` | readable text plus separate signature |
| Signed and enveloped | nested | both |

## Algorithms (current practice)

| Purpose | Algorithm |
|---|---|
| Digest | SHA-256 |
| Signature | RSA or ECDSA |
| Session key transport | RSA (OAEP) or ECDH |
| Content encryption | AES |

## Processing

```mermaid
flowchart TD
    M["MIME entity"] --> C["Canonical form"]
    C --> S["Hash and sign with sender private key"]
    S --> E["Encrypt with random session key"]
    E --> K["Encrypt session key with recipient public key"]
    K --> B["Base64 and wrap in PKCS object"]
```

**Canonical form** matters: line endings must be identical at both ends or the signature fails.

## Certificates

S/MIME uses **X.509 v3** certificates from CAs. The user agent must generate keys, register for a certificate and keep certificates and revocation lists.

**Enhanced services:** signed receipts, security labels, secure mailing lists, signing certificate attribute.

## PGP against S/MIME

| Point | PGP | S/MIME |
|---|---|---|
| Trust | web of trust | CA hierarchy |
| Certificates | PGP format | X.509 |
| Typical users | individuals | enterprises |
| Message format | own | CMS (PKCS #7) |
| Built into mail clients | usually add on | commonly built in |

## Worked walk through: signed and encrypted mail

Asha sends a confidential, signed report to Ravi.

1. The mail client builds the MIME entity (text plus attachment) and converts it to canonical form.
2. It hashes the entity with SHA-256 and signs the hash with **Asha's private key**, producing a signed data object that carries Asha's certificate.
3. It generates a random AES session key and encrypts the signed object.
4. It encrypts the session key with **Ravi's public key**, taken from Ravi's certificate. With several recipients, the same content is sent once and the session key is wrapped once per recipient.
5. The result is base64 encoded as `application/pkcs7-mime`.

Ravi reverses the steps: unwrap the session key with his private key, decrypt, check Asha's certificate chain and revocation status, then verify the signature.

| Goal | Achieved by |
|---|---|
| Confidentiality | session key encryption |
| Integrity | hash inside the signature |
| Authentication | signature checked with a certified key |
| Non repudiation of origin | only Asha holds the signing key |
| Binary attachments | MIME with base64 |

## Limitations

- You must obtain the recipient's certificate before encrypting to them.
- Gateway virus scanners cannot inspect end to end encrypted content.
- Losing the private key means old encrypted mail cannot be read, so organisations often escrow decryption keys (but not signing keys).
- Traffic data such as sender, recipient, time and usually subject stays visible.

## Securing mail in transit

S/MIME and PGP protect the message itself from end to end. **STARTTLS** protects only one hop between mail servers, so each server still sees plaintext. Related server side checks are SPF, DKIM (a domain signature on headers and body) and DMARC.

## Common mistakes

- Saying MIME provides security. Only S/MIME does.
- Confusing clear signing with encryption.
- Forgetting that headers such as Subject are normally not protected.

## Exam notes

**Memorise**

- [ ] Five MIME headers, S/MIME functions

**Likely questions**

1. **Why clear signing?**
   Recipients without S/MIME can still read the text.
2. **What does enveloped data contain?**
   Ciphertext and the session key encrypted for each recipient.
3. **Which certificates?**
   X.509 v3.
4. **What does MIME add to email?**
   Content types and encodings for non text data.
5. **What is a signed receipt?**
   Proof that the recipient got and processed the message.
