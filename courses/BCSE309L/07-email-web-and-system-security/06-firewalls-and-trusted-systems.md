---
title: "Firewalls and Trusted Systems"
summary: "Firewall design principles, types, configurations, the DMZ, access control models, reference monitor and Bell-LaPadula."
---

# Firewalls and Trusted Systems

## The idea in plain language

A **firewall** is a guarded gate between your network and the outside: only traffic allowed by policy passes. A **trusted system** is one you can rely on to enforce who may access what.

## Design goals

1. All traffic in either direction passes through the firewall.
2. Only authorised traffic, as defined by the policy, passes.
3. The firewall itself resists penetration (hardened system).

## Controls

Service control, direction control, user control, behaviour control.

**Default deny** (block unless allowed) is safer than default allow.

**Limits:** cannot stop attacks that bypass it, insiders, infected laptops brought inside, or malware hidden in allowed encrypted traffic.

## Types

| Type | Inspects | Strength | Weakness |
|---|---|---|---|
| Packet filter | addresses, ports, protocol, per packet | fast, simple | no context, spoofing and fragment attacks |
| Stateful inspection | also tracks connections | rejects unsolicited packets | limited content check |
| Application proxy | application data, per service | strong, logs, user authentication | slower, one proxy per service |
| Circuit level gateway | relays TCP connections | hides inside hosts | does not inspect content |

### Sample packet filter rules (inside network 10.0.0.0/8)

| Rule | Action | Source | Dest | Dest port |
|---|---|---|---|---|
| 1 | allow | any | 10.0.0.25 | 25 |
| 2 | allow | 10.0.0.0/8 | any | 443 |
| 3 | deny | any | any | any |

Rules are checked in order; the first match wins. A stateful firewall automatically allows replies to rule 2.

## Configurations

- **Bastion host:** hardened host running proxies, exposed to attack.
- **Screened host:** router plus bastion host.
- **Screened subnet (DMZ):** two firewalls with public servers between them.

```mermaid
flowchart LR
    I["Internet"] --> F1["External firewall"]
    F1 --> D["DMZ: web and mail servers"]
    D --> F2["Internal firewall"]
    F2 --> L["Internal network"]
```

For a bank: DMZ for web front ends, database behind the inner firewall, default deny, stateful filtering plus a web application firewall, rate limiting against denial of service, VPN for remote staff, role based access and logging. This is **defence in depth**.

## Access control

| Model | Who decides |
|---|---|
| DAC | the owner |
| MAC (mandatory) | system wide labels |
| RBAC | permissions attached to roles |

An **access matrix** has subjects as rows and objects as columns. By column it is an **access control list**; by row a **capability list**.

## Trusted systems

A **reference monitor** mediates every access, using a security kernel database. It must give **complete mediation**, **isolation** (tamper proof) and **verifiability**.

### Bell-LaPadula (confidentiality)

| Rule | Meaning |
|---|---|
| Simple security | no read up |
| *-property | no write down |

Example: levels Public < Secret < Top Secret. A Secret user may read Public and Secret, not Top Secret, and may not write into Public.

**Biba** is the dual for integrity: no read down, no write up.

### Trojan horse defence

A Trojan run by a cleared user tries to copy a secret file into a public one. Discretionary control allows it; the *-property blocks the write down.

### Evaluation

**Common Criteria** gives assurance levels EAL1 to EAL7 (it replaced the older TCSEC Orange Book).

## Handling insiders

A perimeter firewall does not see internal traffic. Add **segmentation** with internal firewalls, least privilege, multi factor login, monitoring of large or unusual data transfers and separation of duties. A next generation firewall adds application identification, user based rules and intrusion prevention.

## Common mistakes

- Believing a firewall stops all attacks.
- Ordering a broad allow rule before a specific deny.
- Swapping the Bell-LaPadula rules.

## Exam notes

**Memorise**

- [ ] Three design goals; four types; DMZ; reference monitor properties

**Likely questions**

1. **Packet filter against proxy?**
   Headers only and fast, against content aware and slower.
2. **State the two Bell-LaPadula rules.**
   No read up, no write down.
3. **Why a DMZ?**
   A compromised public server still cannot reach the inside freely.
4. **What is a bastion host?**
   A hardened exposed machine running proxy services.
5. **What does default deny mean?**
   Anything not explicitly allowed is blocked.
