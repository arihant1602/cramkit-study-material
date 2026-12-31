---
title: "Incident Response"
summary: "Events versus incidents, the response lifecycle, evidence handling, reporting duties and response metrics."
---

# Incident Response

## The idea in plain language

Something will eventually go wrong. Incident response is the **prepared plan** for noticing it, stopping it spreading, removing it, recovering and learning from it, without destroying the evidence.

## Definitions

- **Event**: any observable occurrence (a login, a blocked packet).
- **Alert**: an event a tool considers worth attention.
- **Incident**: an event that violates, or threatens to violate, security policy.
- **Breach**: an incident where data is exposed to unauthorised parties.
- **CSIRT**: the team that handles incidents. **SOC**: the team that monitors.

## The lifecycle

The widely taught NIST SP 800-61 (Revision 2) lifecycle:

```mermaid
flowchart LR
  A["Preparation"] --> B["Detection and analysis"]
  B --> C["Containment, eradication, recovery"]
  C --> D["Post-incident activity"]
  D --> A
  C --> B
```

SANS uses six steps, remembered as **PICERL**: preparation, identification, containment, eradication, recovery, lessons learned.

> [!WARNING]
> NIST published Revision 3 of SP 800-61 in 2025, which maps response onto the Cybersecurity Framework 2.0 functions. Courses still commonly teach the four phase cycle above; follow your syllabus or faculty.

| Phase | Actions |
|---|---|
| Preparation | Policy, contacts, logging, backups, jump kit, drills |
| Identification | Confirm it is real, decide scope and severity |
| Containment | Short term (isolate the host); long term (block accounts, segment) |
| Eradication | Remove malware, close the entry point, reset credentials |
| Recovery | Restore from known good backups, monitor closely |
| Lessons learned | Blameless review, update rules and the plan |

## Indicators

| Type | Meaning | Example |
|---|---|---|
| IoC (indicator of compromise) | Evidence something happened | Known bad file hash, unexpected admin account |
| IoA (indicator of attack) | Behaviour showing an attack in progress | A document program starting a command shell |

## Evidence handling

1. Follow **order of volatility**: CPU registers and cache, memory, network connections and processes, disk, then backups and archives.
2. Take forensic **images**; analyse copies.
3. Hash evidence (SHA-256) when collected and verify later.
4. Keep a **chain of custody**: who held what, when, why.

```bash
sha256sum disk-image.dd > disk-image.dd.sha256   # record at collection
sha256sum -c disk-image.dd.sha256                # verify before analysis
```

Indian courts have specific requirements for electronic evidence (formerly section 65B of the Evidence Act, now in the Bharatiya Sakshya Adhiniyam, 2023), so involve legal staff early.

## Reporting duty in India

The CERT-In directions of April 2022 require covered organisations to **report specified cyber incidents within 6 hours** of noticing them and to keep system logs for 180 days.

## Worked example: a phishing compromise

| Time | Event | Phase |
|---|---|---|
| 09:00 | Staff member enters password on a fake page | (incident begins) |
| 09:40 | Alert: login from a new country | Identification |
| 09:55 | Sessions revoked, password reset, account disabled briefly | Containment |
| 10:30 | Malicious mail rule that forwarded messages removed, phishing mail purged from all inboxes | Eradication |
| 11:00 | Account restored with MFA | Recovery |
| Next day | Blocked the sender domain, added a forwarding rule alert | Lessons learned |

**Metrics** from this timeline:

- Time to detect $= 09{:}40 - 09{:}00 = 40$ minutes.
- Time to contain $= 09{:}55 - 09{:}40 = 15$ minutes.
- Time to recover from detection $= 11{:}00 - 09{:}40 = 80$ minutes.

Averaged over many incidents these become MTTD, MTTC and MTTR.

## Severity levels (example scheme)

| Level | Meaning | Response |
|---|---|---|
| P1 | Critical service down or data exfiltration | Immediately, leadership informed |
| P2 | Significant compromise, limited scope | Within an hour |
| P3 | Contained or low impact | Same day |

## Where penetration testers fit

Testing gives the blue team practice: compare the tester's timeline with what the SOC saw. Every action with no alert is a detection gap. A tester who finds signs of a **real** intruder must stop and tell the client immediately.

## Common mistakes

- Switching a machine off at once and losing memory evidence.
- Restoring a backup without closing the hole that was used.
- Communicating on a system the attacker may be reading.
- Skipping the lessons learned review.

## Exam notes

**Memorise**

- [ ] PICERL and the NIST four phases
- [ ] Order of volatility; chain of custody
- [ ] CERT-In 6 hour reporting

**Likely questions**

1. **Differentiate event and incident.**
   An event is anything observable; an incident violates or threatens security policy.
2. **Why contain before eradicating?**
   To stop the spread and damage while the cause is being removed.
3. **What is chain of custody?**
   A documented record of who handled evidence and when, showing it was not tampered with.
4. **Which is more volatile, memory or disk?**
   Memory, so capture it first.
