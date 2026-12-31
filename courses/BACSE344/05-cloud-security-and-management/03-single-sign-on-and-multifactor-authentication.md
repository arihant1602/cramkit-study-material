---
title: "Single Sign On and Multifactor Authentication"
summary: "One login for many services, security tokens, and requiring more than one factor."
---

# Single Sign On and Multifactor Authentication

## The idea in plain language

**SSO**: log in once, use many services. **MFA**: prove who you are in more than one way, so a stolen password is not enough.

## Single sign on

The single sign-on mechanism enables a cloud service consumer to be authenticated by a **security broker**, which establishes a **security context** that persists while the consumer accesses other cloud services. Otherwise the consumer would authenticate again for each service.

```mermaid
sequenceDiagram
    participant U as User
    participant A as Application
    participant I as Identity provider (broker)
    U->>A: Request page
    A->>U: Redirect to identity provider
    U->>I: Log in (password and second factor)
    I->>U: Signed token
    U->>A: Present token
    A->>A: Verify signature and expiry
    A-->>U: Access granted
```

| Standard | Use |
|---|---|
| **SAML** | XML assertions, common in enterprises |
| **OpenID Connect** | Identity layer on OAuth 2.0, issues an ID token (usually a JWT) |
| **OAuth 2.0** | Delegated **authorisation**, not authentication by itself |

**Benefit**: fewer passwords, central control and quick removal of access. **Risk**: the identity provider is a single point of failure and a high value target, so protect it with MFA.

Related mechanism: **Identity and Access Management (IAM)** covers authentication, authorisation, user management and credential management.

## Multifactor authentication

MFA requires **two or more factors of different types**.

| Factor | Examples |
|---|---|
| Something you **know** | Password, PIN |
| Something you **have** | Phone, hardware security key, smart card |
| Something you **are** | Fingerprint, face |

A password plus a PIN is **not** MFA: both are knowledge.

| Method | Strength |
|---|---|
| SMS code | Weakest (SIM swap, interception) |
| Authenticator app (TOTP) | Good, but can be phished |
| Security key (FIDO2 / WebAuthn) | Phishing resistant |

## How TOTP works

The server and phone share a secret. Both compute an HMAC of the current 30 second time step and cut it to 6 digits, so no network is needed on the phone.

## Worked example: compute a TOTP

```python
import hashlib, hmac, struct

def totp(secret, unix_time, step=30, digits=6):
    counter = struct.pack(">Q", unix_time // step)
    mac = hmac.new(secret, counter, hashlib.sha1).digest()
    offset = mac[-1] & 0x0F
    number = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFFFFFF
    return str(number % 10 ** digits).zfill(digits)

key = b"12345678901234567890"      # test key from RFC 6238
for t in (59, 1111111109):
    print(t, totp(key, t, digits=8), totp(key, t))
```

Output (time, 8 digit code, 6 digit code):

```text
59 94287082 287082
1111111109 07081804 081804
```

The 8 digit values match the published RFC 6238 test vectors. At time 59 the counter is $\lfloor 59/30 \rfloor = 1$.

## Why MFA works

If an attacker has a 1 in 100 chance of getting a password and, separately, a 1 in 1000 chance of getting the phone, needing both gives about 1 in 100,000 under the assumption that the two are independent. The figures are only illustrative, and a phishing page that relays codes breaks the independence, which is why security keys are stronger.

## Common mistakes

- Saying OAuth is a login protocol.
- Counting two passwords as two factors.
- Ignoring clock drift: servers usually accept a neighbouring time step.

## Exam notes

**Memorise**

- [ ] SSO: security broker and persistent security context
- [ ] Three factor types; SAML, OpenID Connect, OAuth

**Likely questions**

1. **What does the security broker do?**
   Authenticates the consumer and passes the security context to other services.
2. **Is fingerprint plus password MFA?**
   Yes: inherence and knowledge.
3. **One disadvantage of SSO?**
   A compromised identity account exposes every connected service.
