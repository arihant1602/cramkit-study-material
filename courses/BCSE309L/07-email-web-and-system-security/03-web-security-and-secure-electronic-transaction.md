---
title: "Web Security and Secure Electronic Transaction"
summary: "Web threats and countermeasures, SET participants, dual signature and the purchase flow."
---

# Web Security and Secure Electronic Transaction

## The idea in plain language

The web puts servers in front of everyone, running complex software, used by people who are not security experts. **SET** was a protocol designed to protect card payments so that the merchant never sees your card number and the bank never sees your shopping list.

## Web security considerations

| Threat | Examples | Consequence | Countermeasure |
|---|---|---|---|
| Integrity | modifying data or memory, Trojans | loss of information | checksums, MACs |
| Confidentiality | eavesdropping, theft from server | privacy loss | encryption, web proxies |
| Denial of service | request floods, filling disk | service unusable | rate limits, filtering |
| Authentication | impersonation, forged data | wrong trust | cryptographic authentication |

Attacks may be **passive** (eavesdropping) or **active** (modification, impersonation), and may target the server, the browser or the traffic.

Application level flaws to know: SQL injection, cross site scripting and cross site request forgery. TLS does not fix these.

## SET overview

Developed by Visa and MasterCard (1996). It is **not a payment system** but a set of protocols and formats. It never became widely used; card payments today rely on TLS plus schemes such as 3-D Secure.

**Services:** confidentiality of payment data, integrity, cardholder authentication, merchant authentication.

| Participant | Role |
|---|---|
| Cardholder | buys |
| Merchant | sells |
| Issuer | cardholder's bank |
| Acquirer | merchant's bank |
| Payment gateway | processes payment messages for the acquirer |
| Certification authority | issues X.509 certificates |

## Dual signature

The customer has Order Information (OI, for the merchant) and Payment Information (PI, for the bank). Link them without revealing each to the wrong party:

$$DS = E\big(PR_c,\; H\big[H(PI)\,\|\,H(OI)\big]\big)$$

- Merchant receives OI, $H(PI)$ and DS. Computes $H[H(PI)\|H(OI)]$ and checks DS. Cannot read PI.
- Bank receives PI, $H(OI)$ and DS. Does the same check. Cannot read OI.
- Neither side can swap in a different order or payment, and the customer cannot deny the link.

```mermaid
flowchart TD
    PI["PI"] --> H1["Hash PI"]
    OI["OI"] --> H2["Hash OI"]
    H1 --> C["Concatenate and hash"]
    H2 --> C
    C --> S["Sign with cardholder private key"]
```

## Transaction flow

1. Customer opens a card account and receives a certificate.
2. Merchant has its own certificates.
3. Customer places an order.
4. Merchant sends its certificate.
5. Customer sends OI and PI with the dual signature; PI is encrypted for the gateway.
6. Merchant requests payment **authorisation** through the gateway.
7. Merchant confirms the order.
8. Merchant ships.
9. Merchant requests payment (**capture**).

The three core transaction types: purchase request, payment authorisation, payment capture. PI is protected by a **digital envelope**: encrypted with a session key which is encrypted with the gateway's public key.

## Where to secure web traffic

| Level | Example |
|---|---|
| Network | IPsec |
| Transport | TLS |
| Application | SET, S/MIME, Kerberos |

## Verifying the dual signature, step by step

1. The bank receives PI, $H(OI)$, DS and the cardholder certificate.
2. It computes $H(PI)$ itself.
3. It hashes $H(PI)\|H(OI)$ to get value $X$.
4. It applies the cardholder's public key to DS to get value $Y$.
5. If $X=Y$, this payment belongs to exactly that order.

A balanced modern design keeps the same ideas with less overhead: TLS 1.3 for transport, the card number replaced by a **token** so the merchant never stores it, a signed one time authorisation from the customer's device, and risk based extra checks only for unusual payments.

## Common mistakes

- Saying the merchant sees the card number in SET.
- Signing OI and PI separately, which loses the link.
- Calling SET the same as SSL: SSL secures a channel, SET secures a three party transaction.

## Exam notes

**Memorise**

- [ ] Participants, dual signature formula

**Likely questions**

1. **Purpose of the dual signature?**
   Links order and payment while keeping each private.
2. **SET against TLS?**
   TLS protects the link to the merchant only; SET hides card data from the merchant.
3. **Who processes authorisation?**
   The payment gateway with the issuer.
4. **What does the merchant receive?**
   OI, the hash of PI, the dual signature and the encrypted PI to forward.
5. **Name two web attacks TLS does not stop.**
   SQL injection and cross site scripting.
