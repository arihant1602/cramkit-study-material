---
title: "Bypassing HTTPS"
summary: "Why attacks on HTTPS target the step before encryption or the user, how SSL stripping works, and how HSTS stops it."
---

# Bypassing HTTPS

## The idea in plain language

Attackers in the middle usually do **not break** TLS. They try to make sure the victim never gets it, or accepts the wrong certificate. So the defence is to make sure the browser **insists** on encryption.

## How TLS protects

| Property | Mechanism |
|---|---|
| Confidentiality | Symmetric encryption with session keys |
| Integrity | Authenticated encryption |
| Server authentication | Certificate chain to a trusted root, name check |
| Key agreement | Ephemeral Diffie-Hellman (forward secrecy) |

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Server
  B->>S: ClientHello with key share
  S->>B: ServerHello, key share, certificate, signature
  B->>B: Verify chain, name, dates
  B->>S: Finished
  S->>B: Encrypted data
```

## Where attacks aim

| Weak point | Idea | Result |
|---|---|---|
| First request over HTTP | **SSL stripping** | Victim stays on HTTP while the attacker speaks HTTPS to the server |
| User ignores warnings | Fake certificate | Attacker can read after the click |
| Rogue trusted root on device | Attacker or malware installs a CA | No warning at all |
| App does not validate certificates | Poor mobile or script code | Silent interception |
| Old protocol versions or ciphers | Downgrade | Weaker protection |
| Look-alike domain with its own valid certificate | Phishing | Padlock shows for the wrong site |

## SSL stripping

A user types `bank.example` without `https`. The browser may first send an HTTP request, and the server replies with a redirect to HTTPS. An attacker in the middle intercepts that redirect, keeps the HTTPS session with the server themselves, and serves the victim plain HTTP, rewriting secure links.

```mermaid
flowchart LR
  V["Victim"] -->|"HTTP"| A["Attacker"]
  A -->|"HTTPS"| S["Server"]
```

The server sees a normal HTTPS client. The victim sees no padlock, which many people miss. No tooling recipe is needed to understand or defend it.

## HSTS: the fix

HTTP Strict Transport Security is a response header telling the browser to use **only HTTPS** for this site.

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

- After the first secure visit, the browser upgrades requests itself and **does not allow clicking through** certificate errors.
- The **preload list** built into browsers protects even the first visit.

## Worked example: HSTS lifetime

`max-age=31536000` seconds is $31536000 / 86400 = 365$ days. A user who visited on 1 March is protected on that site for a year from their latest visit, as each response renews the timer. A brand new user on a site that is not preloaded has an unprotected first request.

## Worked example: auditing a lab site

```bash
curl -sI http://lab.test/ | grep -i -E "^(HTTP|location|strict)"
curl -sI https://lab.test/ | grep -i strict-transport-security
openssl s_client -connect lab.test:443 -servername lab.test </dev/null 2>/dev/null | grep -E "Protocol|Verify return code"
```

| Observation | Finding |
|---|---|
| HTTP returns 200 with content | No redirect: serious |
| Redirect present, no HSTS | Stripping possible on each visit |
| Session cookie without `Secure` | Cookie can leak over HTTP |
| TLS 1.0 or 1.1 accepted | Deprecated protocol |

## Detection and defence

**Detection**

- Users: missing padlock, certificate warnings, unexpected HTTP.
- Server: same session used over both HTTP and HTTPS, unusual client IP changes.
- Certificate Transparency logs reveal certificates issued for your domain that you did not request.

**Defence**

- Redirect all HTTP to HTTPS, send HSTS, submit to preload after testing subdomains.
- Cookies: `Secure; HttpOnly; SameSite`.
- TLS 1.2 or 1.3 only.
- Certificate validation on in all apps; consider pinning.
- Control which root certificates are installed on managed devices.
- Avoid untrusted networks or use a VPN.

## Common mistakes

- Saying SSL stripping decrypts HTTPS.
- Believing the padlock means the site is honest.
- Setting HSTS over HTTP (browsers ignore it there).
- Enabling `includeSubDomains` before every subdomain supports HTTPS.

## Exam notes

**Memorise**

- [ ] SSL stripping steps
- [ ] HSTS header and preload
- [ ] `Secure` cookie flag

**Likely questions**

1. **What is SSL stripping?**
   Keeping the victim on HTTP while relaying over HTTPS to the server.
2. **How does HSTS stop it?**
   The browser converts requests to HTTPS before sending them.
3. **What is the remaining gap?**
   The very first visit to a site that is not preloaded.
4. **Why does a certificate warning matter?**
   It can be the only sign that someone is impersonating the server.
