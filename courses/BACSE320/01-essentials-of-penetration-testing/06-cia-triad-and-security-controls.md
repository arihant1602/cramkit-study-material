---
title: "CIA Triad and Security Controls"
summary: "Confidentiality, integrity and availability, the types of controls, and simple risk and availability calculations."
---

# CIA Triad and Security Controls

## The idea in plain language

Security protects three things: **secrets stay secret**, **data stays correct**, and **services stay usable**. A **control** is anything that reduces the risk to one of these.

## The CIA triad

| Property | Meaning | Attack example | Typical controls |
|---|---|---|---|
| **Confidentiality** | Only authorised parties can read | Packet sniffing, stolen database | Encryption, access control |
| **Integrity** | Data is changed only in authorised ways, and changes are detectable | Altering a mark in transit | Hashes, MACs, digital signatures, permissions |
| **Availability** | Authorised users can use it when needed | Denial of service, ransomware | Redundancy, backups, rate limiting |

Related goals: **authentication** (who are you), **authorisation** (what may you do), **accountability** (who did it) and **non-repudiation** (you cannot deny it). The reverse of CIA is sometimes called DAD: disclosure, alteration, destruction.

## Security controls

### By nature

| Category | Examples |
|---|---|
| **Administrative** | Policy, training, background checks, incident plan |
| **Technical (logical)** | Firewall, encryption, MFA, antivirus |
| **Physical** | Locks, guards, cameras, fire suppression |

### By function

| Function | Purpose | Example |
|---|---|---|
| Preventive | Stop the event | Firewall rule |
| Detective | Notice it | Intrusion detection system, log review |
| Corrective | Fix after | Restore from backup, patching |
| Deterrent | Discourage | Warning banner |
| Recovery | Return to normal | Disaster recovery site |
| Compensating | Substitute when the ideal control is not possible | Network isolation for an unpatchable machine |

A good design uses **defence in depth**: several different layers, so one failure is not the end.

```mermaid
flowchart LR
  A["Policy and training"] --> B["Perimeter firewall"]
  B --> C["Network segmentation"]
  C --> D["Host hardening"]
  D --> E["Application checks"]
  E --> F["Data encryption"]
```

## Risk calculations

- **SLE** (single loss expectancy) = asset value $\times$ exposure factor.
- **ARO** (annual rate of occurrence) = expected events per year.
- **ALE** (annual loss expectancy) = SLE $\times$ ARO.
- Value of a control = ALE before $-$ ALE after $-$ yearly cost of the control.

### Worked example 1

A records server is worth ₹2,00,000. A ransomware event destroys 40% of its value. Without controls it is expected once every two years.

- SLE $= 200000 \times 0.4 = 80000$.
- ARO $= 0.5$.
- ALE $= 80000 \times 0.5 = 40000$ per year.

Offline backups and email filtering cost ₹15,000 per year and reduce ARO to 0.05.

- ALE after $= 80000 \times 0.05 = 4000$.
- Value $= 40000 - 4000 - 15000 = 21000$ per year.

The value is positive, so the control is worth it.

## Availability

$$A = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}$$

where MTBF is mean time between failures and MTTR is mean time to repair.

### Worked example 2: allowed downtime

For a 365 day year of 8760 hours:

| Availability | Downtime per year |
|---|---|
| 99% | 87.6 hours |
| 99.9% | 8.76 hours |
| 99.99% | 52.56 minutes |

## Choosing controls in a test report

For each finding, name a control in the form "what, where, which function". Example: database exposed to the network. Preventive: bind to localhost and add a firewall deny rule. Detective: alert on connection attempts to port 3306. Corrective: rotate database passwords.

## Common mistakes

- Treating confidentiality as the only goal.
- Calling a hash encryption; a plain hash gives integrity checking only against accidental change, and needs a MAC or signature against an attacker.
- Mixing the two classifications (a camera is physical and also detective).
- Forgetting the control's own cost when judging its value.

## Exam notes

**Memorise**

- [ ] CIA with one attack and one control each
- [ ] Administrative, technical, physical; preventive, detective, corrective
- [ ] SLE, ARO, ALE formulas

**Likely questions**

1. **Which property does a DoS attack harm?**
   Availability.
2. **Give a compensating control for an old system that cannot be patched.**
   Isolate it in its own network segment with strict firewall rules and monitoring.
3. **Define defence in depth.**
   Multiple independent layers of control so that failure of one does not expose the asset.
4. **Asset ₹10,000, exposure 30%, ARO 2. Find ALE.**
   SLE is ₹3,000 and ALE is ₹6,000.
