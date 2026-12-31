---
title: "Secure Credentials"
summary: "Password policy, multi-factor authentication, account recovery, and keeping application secrets out of code."
---

# Secure Credentials

## The idea in plain language

Credentials are the keys to everything. Protect the **user's** login and the **application's** own secrets (database passwords, API keys).

## User passwords: current guidance

NIST SP 800-63B and OWASP advise, in summary:

| Do | Do not |
|---|---|
| Require a reasonable minimum length and allow at least 64 characters | Force symbols and digit rules |
| Allow spaces, paste and password managers | Block paste |
| Reject common and breached passwords | Force routine periodic changes |
| Change on evidence of compromise | Use security questions |

## Multi-factor authentication

| Factor method | Phishing resistant? | Note |
|---|---|---|
| SMS code | No | SIM swap risk |
| Authenticator app code (TOTP) | No | Much better than none |
| Push approval | No | Beware of repeated prompt attacks; use number matching |
| Passkey or FIDO2 key | **Yes** | Bound to the site's origin |

### TOTP in brief

The server and app share a secret; code = truncated HMAC of (current time divided by 30 seconds).

## Login protections

- Rate limit by account and by address; add delays or CAPTCHA after repeated failures.
- Same error message for unknown user and wrong password, so accounts cannot be listed.
- Notify users of new device logins.
- Recovery links: random, single use, short lived; never email the old password.

## Application secrets

| Bad | Better |
|---|---|
| Password written in source code | Environment variable injected at deploy, or a secrets manager |
| Same key in test and production | Separate keys per environment |
| Never rotated | Scheduled rotation and revocation |
| `.env` committed to git | Ignored file plus secret scanning |

```python
import os

# Vulnerable: anyone with the source code has the password
DB_PASSWORD_BAD = "admin123"

# Fixed: supplied at run time, and the program refuses to start without it
def db_password():
    value = os.environ.get("DB_PASSWORD")
    if not value:
        raise RuntimeError("DB_PASSWORD is not set")
    return value
```

If a secret reaches a repository, **rotate it**. Deleting the line leaves it in history.

## Worked example 1: online guessing with a rate limit

A 6 digit code, 1,000,000 possibilities.

- With no limit at 100 tries per second the whole space takes $10^6 / 100 = 10^4$ s, about 2.8 hours.
- With 5 attempts per code the chance of success is $5 / 10^6 = 0.0005\%$.

Rate limiting turns a certain break into an unlikely one.

## Worked example 2: credential stuffing

Attackers replay leaked username and password pairs from other sites. If 0.5% of 200,000 leaked pairs work on your site, $200000 \times 0.005 = 1000$ accounts fall. Breached password checks and MFA remove most of this, which no complexity rule would.

## Detection and defence

**Detection**: high failure rates, one address trying many accounts, logins from unusual places, secrets scanner alerts, unexpected API key use.

**Defence**: MFA (passkeys where possible), breached password blocking, rate limiting, secrets manager, least privilege per key, short lived tokens.

## Where credentials leak

| Place | Example | Prevention |
|---|---|---|
| Logs | Request body with a password written to a file | Mask sensitive fields |
| URLs | Token in a query string saved in history | Send in headers or body |
| Error pages | Connection string shown in a stack trace | Generic errors |
| Backups | Unencrypted configuration files | Encrypt and restrict |
| Client code | Key inside JavaScript or an app package | Keep it on the server |

## Recovery flow done well

The reset link carries at least 128 random bits, the server stores only a hash of it, it expires in minutes, it works once, and using it signs out existing sessions. The page shows the same message whether or not the address is registered.

## Common mistakes

- Encrypting passwords instead of hashing them.
- Logging passwords or tokens.
- Saying "user not found" on login.
- Keeping keys in mobile apps or front end JavaScript.

## Exam notes

**Memorise**

- [ ] NIST password advice
- [ ] Factor strength order
- [ ] Credential stuffing and spraying

**Likely questions**

1. **Why are passkeys phishing resistant?**
   The credential is bound to the real site's origin and nothing reusable is typed.
2. **What is credential stuffing?**
   Trying leaked credential pairs on other sites.
3. **What should you do after committing a key?**
   Revoke and replace it.
4. **Why is periodic forced change discouraged?**
   Users pick weaker, predictable variations.
