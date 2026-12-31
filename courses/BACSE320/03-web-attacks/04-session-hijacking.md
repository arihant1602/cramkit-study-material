---
title: "Session Hijacking"
summary: "Session identifiers, the ways they are stolen or fixed, entropy of tokens and secure cookie handling."
---

# Session Hijacking

## The idea in plain language

HTTP forgets everything between requests, so after login the server hands the browser a **session ID**, usually in a cookie. Whoever presents that ID **is** the user. Session hijacking is getting hold of, or choosing, a valid ID.

## Session life cycle

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: POST login
  S->>S: Verify, create session
  S->>B: Set-Cookie session=random
  B->>S: Later requests with cookie
  S->>S: Look up session
  B->>S: Logout
  S->>S: Destroy session
```

## Attack types

| Attack | How the attacker gets the ID | Main defence |
|---|---|---|
| Sniffing | Reads it from unencrypted traffic | HTTPS and `Secure` cookie |
| XSS theft | Script reads the cookie | `HttpOnly`, fix XSS |
| Session fixation | Makes the victim log in with an ID the attacker already knows | New ID at login |
| Prediction | Guesses a weak sequence | Random IDs |
| Malware on the device | Copies the browser's cookie store | Endpoint security, short lifetime |
| Leak in URL | ID appears in history, logs, Referer | Cookies, never URLs |
| TCP hijacking | Guesses sequence numbers to inject into a connection | Encryption, random sequence numbers |

Related but different: **CSRF** does not steal the ID; it makes the victim's browser use it.

### Session fixation

1. Attacker obtains a session ID from the site.
2. Victim is led to use that ID.
3. Victim logs in; a careless server keeps the same ID.
4. Attacker uses the ID, now authenticated.

## Secure cookie

```http
Set-Cookie: __Host-session=Zm9vYmFy; Path=/; Secure; HttpOnly; SameSite=Lax
```

| Attribute | Effect |
|---|---|
| `Secure` | Sent only over HTTPS |
| `HttpOnly` | Not readable by JavaScript |
| `SameSite` | Limits sending on cross-site requests |
| `Path`, `Domain`, `Max-Age` | Scope and lifetime |
| `__Host-` prefix | Requires Secure, Path=/ and no Domain |

## Creating a good session ID

```python
import secrets

def new_session_id():
    return secrets.token_urlsafe(32)      # 32 random bytes from the OS

sid = new_session_id()
print(len(sid))
```

Output: `43`.

## Worked example: guessing difficulty

A site issues 128 bit random IDs and has 100,000 active sessions. An attacker tries 10,000 guesses per second.

- Chance one guess hits any session $= 10^5 / 2^{128}$.
- Expected guesses $= 2^{128} / 10^5 \approx 3.4 \times 10^{33}$.
- Time $\approx 3.4 \times 10^{29}$ seconds, about $10^{22}$ years.

Now suppose IDs are a 6 digit number: $10^6$ possibilities with the same sessions means one guess in 10 succeeds. The attack is immediate.

## Testing in your own lab

- Log in and note the cookie flags in the browser developer tools.
- Compare the ID before and after login; it must change.
- Log out and replay the old cookie with `curl -b`; it must be rejected.
- Collect several IDs and look for patterns.

## Detection and defence

**Detection**

- The same session used from two distant addresses or different user agents.
- Many requests with invalid session IDs (guessing).
- Sensitive changes right after a location change.

**Defence**

- HTTPS everywhere with HSTS.
- Long random IDs; regenerate on login and privilege change.
- Idle and absolute timeouts; server side logout that really destroys the session.
- Ask for the password again for sensitive actions; notify users of new logins.
- Do not rely only on IP binding, since mobile users change address often.

## Tokens instead of server sessions

A signed token such as a JWT carries its own claims. The server must verify the signature with an expected algorithm and check expiry. Because it is not looked up, it is hard to revoke before expiry, so keep lifetimes short. A stolen token hijacks the session just as a stolen cookie does.

## Common mistakes

- Treating logout as just deleting the cookie in the browser.
- Keeping the same ID after login.
- Thinking `HttpOnly` stops XSS; it only stops reading the cookie.
- Using timestamps or counters in the ID.

## Exam notes

**Memorise**

- [ ] Sidejacking, fixation, prediction, XSS theft
- [ ] `Secure`, `HttpOnly`, `SameSite`
- [ ] Regenerate the ID after login

**Likely questions**

1. **What is session fixation?**
   Forcing a victim to authenticate using a session ID chosen by the attacker.
2. **How do you prevent it?**
   Issue a new session ID at login.
3. **Why is `HttpOnly` useful?**
   Injected script cannot read the cookie.
4. **Hijacking versus CSRF?**
   Hijacking takes the identifier; CSRF abuses it from the victim's own browser.
