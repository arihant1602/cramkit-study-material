---
title: "Threat Agents and Common Cloud Threats"
summary: "Who attacks a cloud, how, and which countermeasure answers each threat."
---

# Threat Agents and Common Cloud Threats

## The idea in plain language

First ask **who** might attack, then **how**, then what stops them.

## Basic security terms

| Term | Meaning |
|---|---|
| Confidentiality, integrity, availability | Secret, unaltered, usable when needed |
| Authenticity | Really from an authorised source |
| Threat | A potential violation of security |
| Vulnerability | A weakness that can be exploited |
| Risk | Possibility of loss from a threat using a vulnerability |
| Security control | A countermeasure |
| Security policy | Rules that define how security is enforced |

## Threat agents

A **threat agent** is an entity capable of carrying out an attack.

| Agent | Description |
|---|---|
| **Anonymous attacker** | Untrusted outsider with no permissions, usually attacking over public networks |
| **Malicious service agent** | A service agent or program that intercepts and forwards network traffic with malicious intent |
| **Trusted attacker** | A malicious **cloud consumer** who uses legitimate credentials to attack the provider or other tenants sharing resources |
| **Malicious insider** | A person working for the provider or with access to its premises (employee or third party) who abuses that access |

The trusted attacker attacks from **inside the trust boundary**; the malicious insider is a human on the provider's side.

## Common threats

| Threat | What happens | Affects | Countermeasures |
|---|---|---|---|
| **Traffic eavesdropping** | Data in transit is passively read | Confidentiality | Encryption (TLS), VPN |
| **Malicious intermediary** | Messages are intercepted and altered (man in the middle) | Integrity, confidentiality | Signatures, TLS with certificate checks |
| **Denial of service** | Resources are overloaded until unusable | Availability | Rate limits, firewalls, DDoS protection, autoscaling with caps |
| **Insufficient authorisation** | Access is granted wrongly or too broadly; includes **weak authentication** from guessable passwords | All | Least privilege, IAM, MFA |
| **Virtualisation attack** | A consumer with admin rights on its VM exploits the virtualisation platform to reach the host or other VMs | All | Patched hypervisor, hardening, isolation |
| **Overlapping trust boundaries** | A tenant on shared hardware attacks others who share it | All | Isolation, dedicated hosts for sensitive work |
| **Containerisation attack** | A shared kernel lets one container reach others or the host | All | Minimal images, no privileged containers, updates, VM separation |
| **Malware** | Malicious code runs in consumer or provider systems | All | Scanning, hardened images, patching |

```mermaid
sequenceDiagram
    participant C as Consumer
    participant M as Malicious intermediary
    participant S as Cloud service
    C->>M: Transfer 100 to Asha
    M->>S: Transfer 900 to Mallory
    S-->>M: Done
    M-->>C: Done
```

## Worked example: analyse a design

*A shop's database has a public IP, a shared admin password and plain HTTP to the web server.*

| Weakness | Threat | Fix |
|---|---|---|
| Public database | Anonymous attacker, brute force | Private subnet, security group |
| Shared admin password | Insufficient authorisation; no accountability | Individual accounts, MFA, least privilege |
| Plain HTTP | Eavesdropping, malicious intermediary | TLS |

## Common mistakes

- Mixing up threat agent (who) and threat (what).
- Calling a malicious insider and a trusted attacker the same.
- Saying encryption stops denial of service. It does not.

## Exam notes

**Memorise**

- [ ] Four agents
- [ ] Threats and one control each

**Likely questions**

1. **Which agent is a tenant misusing valid credentials?**
   Trusted attacker.
2. **Which threat targets availability?**
   Denial of service.
3. **What is a virtualisation attack?**
   Exploiting the virtualisation platform from a guest to harm the host or other tenants.
