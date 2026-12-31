---
title: "Secure Application Architecture"
summary: "Trust boundaries, layered web architecture and the design decisions that make security part of the structure."
---

# Secure Application Architecture

## The idea in plain language

Security fixed late is expensive and patchy. A secure architecture decides early **what trusts what**, **where data is checked** and **what happens when a part is compromised**.

## A typical layered design

```mermaid
flowchart LR
  B["Browser (untrusted)"] --> W["WAF and load balancer"]
  W --> A["Application server"]
  A --> D["Database (private network)"]
  A --> S["Secrets manager"]
  A --> L["Central logging"]
```

## Trust boundaries

A **trust boundary** is where data moves from a less trusted to a more trusted zone. Validate, authenticate and authorise at each one. The browser is **always** untrusted, including hidden fields, cookies and client side checks.

## Design principles (Saltzer and Schroeder, and later practice)

| Principle | Meaning in a web app |
|---|---|
| Least privilege | App database account cannot drop tables |
| Fail-safe defaults | Deny unless a rule allows |
| Complete mediation | Check every request |
| Economy of mechanism | Simple designs have fewer holes |
| Open design | Security must not depend on secret code |
| Separation of privilege | Two approvals for money transfer |
| Least common mechanism | Do not share state between users unnecessarily |
| Psychological acceptability | Secure path must be easy to use |
| Defence in depth | Several layers |

## Decisions to make early

| Question | Secure choice |
|---|---|
| How are users authenticated? | A proven identity library or provider, with MFA |
| Where is authorisation decided? | One central server side component |
| How is data protected? | TLS in transit, encryption at rest, minimal collection |
| How are secrets stored? | Secret manager, never in code |
| How does it fail? | Closed, with a generic message to users and detail in logs |
| How is it observed? | Structured logs for authentication and sensitive actions |

## Secure development lifecycle

| Phase | Security activity |
|---|---|
| Requirements | Abuse cases, compliance, data classification |
| Design | Threat model, review |
| Implementation | Coding standards, peer review, SAST |
| Testing | DAST, penetration test |
| Release | Hardened configuration, secrets check |
| Operation | Monitoring, patching, incident response |

## Worked example: a college fee portal

| Asset | Boundary | Control |
|---|---|---|
| Student record | Browser to app | Session, per student ownership check |
| Payment | App to payment gateway | Verify the gateway's signed callback; never trust a browser "paid" flag |
| Database | App to DB | Parameterised queries, private subnet, limited account |
| Admin page | Staff to app | Separate role, MFA, audit log |

A flawed design sends the amount from the browser: a user edits it to ₹1. The fix is that the server looks up the amount for the invoice itself.

## Failing securely

```python
def can_download_vulnerable(user, check):
    try:
        return check(user)
    except Exception:
        return True            # fails open

def can_download_fixed(user, check):
    try:
        return check(user) is True
    except Exception:
        return False           # fails closed

def broken_check(user):
    raise TimeoutError("auth service down")

print(can_download_vulnerable("asha", broken_check))
print(can_download_fixed("asha", broken_check))
```

Output:

```text
True
False
```

## Useful response headers

| Header | Purpose |
|---|---|
| `Content-Security-Policy` | Restrict script and resource sources |
| `Strict-Transport-Security` | Force HTTPS |
| `X-Content-Type-Options: nosniff` | Stop type guessing |
| `frame-ancestors` (in CSP) | Stop clickjacking |

## Detection and defence

**Detection**: log authentication results, authorisation denials, input validation failures and administrative actions with a request ID; alert on spikes. **Defence**: the principles above, reviewed at each design change.

## Common mistakes

- Trusting the client for prices, roles or identifiers.
- Treating a web application firewall as the security design.
- Verbose errors showing stack traces and versions.
- One powerful database account for everything.

## Exam notes

**Memorise**

- [ ] Trust boundary
- [ ] Least privilege, fail-safe defaults, complete mediation, defence in depth
- [ ] Security activity at each lifecycle phase

**Likely questions**

1. **What is a trust boundary?**
   The point where data crosses between zones of different trust and must be checked.
2. **Explain fail securely.**
   On error the system denies access rather than allowing it.
3. **Why is security by obscurity insufficient?**
   Once the secret design is learned there is no other protection.
4. **Where should authorisation be enforced?**
   On the server, for every request.
