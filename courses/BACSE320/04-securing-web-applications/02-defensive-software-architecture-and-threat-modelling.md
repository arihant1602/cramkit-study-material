---
title: "Defensive Software Architecture and Threat Modelling"
summary: "Threat modelling with data flow diagrams and STRIDE, ranking risks, and architectural patterns that contain damage."
---

# Defensive Software Architecture and Threat Modelling

## The idea in plain language

**Defensive** design assumes something will go wrong: input will be hostile, a component will be compromised. **Threat modelling** is the structured way of asking "what can go wrong here?" before writing code.

## Four questions

1. What are we building?
2. What can go wrong?
3. What will we do about it?
4. Did we do a good job?

## Data flow diagram

```mermaid
flowchart LR
  U["User"] -->|"credentials"| P1["Login service"]
  P1 -->|"query"| DS["User store"]
  P1 -->|"token"| U
  U -->|"token and request"| P2["Marks service"]
  P2 --> DS2["Marks store"]
```

Elements: external entities, processes, data stores, data flows and trust boundaries.

## STRIDE

| Threat | Violates | Example | Mitigation |
|---|---|---|---|
| **S**poofing | Authentication | Logging in as another user | MFA, strong sessions |
| **T**ampering | Integrity | Editing marks in transit | TLS, signatures, access control |
| **R**epudiation | Non-repudiation | "I did not change it" | Audit logs |
| **I**nformation disclosure | Confidentiality | Error reveals data | Encryption, generic errors |
| **D**enial of service | Availability | Flood of logins | Rate limiting |
| **E**levation of privilege | Authorisation | Student becomes admin | Server side checks |

## Ranking threats

$$\text{Risk} = \text{Likelihood} \times \text{Impact}$$

DREAD (damage, reproducibility, exploitability, affected users, discoverability) is an older scoring scheme, often criticised as subjective.

### Worked example

Rate 1 to 5.

| Threat | Likelihood | Impact | Risk | Order |
|---|---|---|---|---|
| Password guessing on login | 5 | 3 | 15 | 2 |
| Student changes own marks via API | 3 | 5 | 15 | 2 |
| Stolen database backup | 2 | 5 | 10 | 4 |
| IDOR on marks page | 4 | 5 | 20 | 1 |

For ties prefer the higher impact: the marks change comes before guessing.

## Defensive patterns

| Pattern | Protects against |
|---|---|
| Input validation at boundaries (allow list) | Injection |
| Output encoding | XSS |
| Parameterised queries, ORM used safely | SQL injection |
| Central authorisation layer | Broken access control |
| Sandboxing and containers with no root | Spread of compromise |
| Service accounts per component | Lateral movement |
| Rate limits and quotas, circuit breakers | DoS and cascading failure |
| Immutable audit log | Repudiation, covering tracks |
| Secrets rotation | Long lived theft |

**Blast radius** is how much is lost when one part falls. Separation of services and accounts keeps it small.

## Validation example

```python
import re

ROLL = re.compile(r"[0-9]{2}[A-Z]{3}[0-9]{4}")

def valid_roll(value):
    return isinstance(value, str) and ROLL.fullmatch(value) is not None

for v in ("25BCE1234", "25BCE1234\n", "1 OR 1=1"):
    print(repr(v), valid_roll(v))
```

Output:

```text
'25BCE1234' True
'25BCE1234\n' False
'1 OR 1=1' False
```

`fullmatch` rejects a trailing newline, which `$` with `match` would allow. Validation reduces the attack surface but does not replace parameterised queries.

## Detection and defence

**Detection**: every mitigation should have a signal, for example a log when validation rejects input or a rate limit triggers. **Defence**: implement the patterns, then verify each threat with a test.

## Worked walk through: the login flow

| Element | STRIDE question | Threat found | Mitigation |
|---|---|---|---|
| User | Spoofing | Stolen password reused | MFA |
| Credentials in transit | Tampering, disclosure | Read on open Wi-Fi | TLS and HSTS |
| Login service | Denial of service | Request flood | Rate limit |
| Login service | Repudiation | No record of attempts | Log success and failure |
| User store | Disclosure | Database dump | Slow salted hashes |
| Issued token | Elevation of privilege | Role edited by the client | Keep the role server side or verify a signature |

Work element by element across the diagram, so that nothing is skipped because it seemed obvious.

## Common mistakes

- Threat modelling once and never updating.
- Listing threats without mitigations or owners.
- Using a block list of bad characters.
- Forgetting insiders and compromised internal services.

## Exam notes

**Memorise**

- [ ] STRIDE with the property each violates
- [ ] DFD elements
- [ ] Risk as likelihood times impact

**Likely questions**

1. **What does the T in STRIDE stand for?**
   Tampering, a violation of integrity.
2. **When should threat modelling happen?**
   During design, and again when the design changes.
3. **What is blast radius?**
   The extent of damage from one compromised component.
4. **Allow list or block list?**
   Allow list, since unexpected input is rejected by default.
