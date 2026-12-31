---
title: "Penetration Testing Methodology and the Law"
summary: "What a penetration test is, the written authorisation it needs, its standard phases and how findings are reported."
---

# Penetration Testing Methodology and the Law

## The idea in plain language

A penetration test is a **permitted, planned attack** on a system to find weaknesses before a real attacker does. The method is what separates it from random poking: agree the rules, collect information, look for flaws, prove which ones matter, then report how to fix them.

## Authorisation comes first

> [!IMPORTANT]
> Test only systems you own, or systems whose owner has given you **written authorisation** that names the targets, dates and permitted actions. A verbal yes from a friend or a classmate is not enough. Without authorisation, the same commands are a crime.

In India the main law is the **Information Technology Act, 2000** (amended 2008).

| Section | Covers | Consequence |
|---|---|---|
| 43 | Unauthorised access, downloading data, introducing contaminants, causing disruption or damage | Compensation to the affected party |
| 66 | Doing an act in section 43 dishonestly or fraudulently | Imprisonment up to 3 years, fine up to ₹5 lakh, or both |
| 66C | Identity theft, such as using another person's password | Imprisonment up to 3 years and fine up to ₹1 lakh |
| 66F | Cyber terrorism | Up to life imprisonment |
| 70 | Unauthorised access to a declared protected system | Imprisonment up to 10 years and fine |
| 70B | Establishes CERT-In, the national incident response agency | Directions on incident reporting |

Personal data met during a test is also covered by data protection law (the Digital Personal Data Protection Act, 2023). Collect as little as possible and never keep it longer than needed.

### Documents agreed before testing

| Document | What it says |
|---|---|
| Non-disclosure agreement | Findings and data stay confidential |
| Scope | Exact IP ranges, domains, applications, and what is excluded |
| Rules of engagement | Time windows, permitted techniques, contacts, stop conditions |
| Authorisation letter | Signed permission from someone with the authority to give it |

If a target is hosted by a third party (cloud, shared hosting, SaaS), the owner's permission may not be enough: the provider's testing policy also applies.

## Standard methodologies

| Methodology | Focus |
|---|---|
| PTES (Penetration Testing Execution Standard) | Seven phases for a full engagement |
| NIST SP 800-115 | Planning, discovery, attack, reporting |
| OSSTMM | Measurable operational security testing |
| OWASP Web Security Testing Guide | Web application test cases |

### The PTES phases

```mermaid
flowchart LR
  A["1. Pre-engagement"] --> B["2. Intelligence gathering"]
  B --> C["3. Threat modelling"]
  C --> D["4. Vulnerability analysis"]
  D --> E["5. Exploitation"]
  E --> F["6. Post exploitation"]
  F --> G["7. Reporting"]
```

1. **Pre-engagement**: scope, rules, authorisation.
2. **Intelligence gathering (reconnaissance)**: **passive** uses public sources such as DNS records, job adverts and search engines without touching the target. **Active** sends packets to the target, for example a port scan.
3. **Threat modelling**: which assets matter and who would attack them.
4. **Vulnerability analysis**: match services and versions to known weaknesses and test for unknown ones.
5. **Exploitation**: safely prove that a weakness can be used.
6. **Post exploitation**: judge the real impact (what data or systems are now reachable), then clean up.
7. **Reporting**: the deliverable the client pays for.

## Worked example: a lab engagement

Target: your own vulnerable virtual machine at `192.168.56.101` on a host-only network. Attacker: Kali Linux in a second virtual machine.

```bash
ip -4 addr show                      # confirm your own lab address
sudo nmap -sn 192.168.56.0/24        # which hosts are up
sudo nmap -sV -p- 192.168.56.101     # open TCP ports and service versions
```

| Phase | What you write down |
|---|---|
| Scope | Only 192.168.56.101; no denial of service |
| Recon | Ports 22, 80 and 3306 open, with versions |
| Threat model | The database holds user records, so it is the key asset |
| Analysis | Database port is reachable from the network |
| Exploitation | Confirm with a read-only query using the lab's known test account |
| Report | Bind the database to localhost, add a firewall rule, retest |

The port list here is an illustrative result, not something every machine will show.

## The report

| Part | Audience | Content |
|---|---|---|
| Executive summary | Management | Overall risk in plain words, top actions |
| Scope and method | Auditors | What was and was not tested, dates, tools |
| Findings | Engineers | Title, severity (CVSS), affected asset, evidence, steps to reproduce, fix |
| Appendix | Engineers | Raw output, cleanup notes |

A finding without a fix is half a finding. After fixes, a **retest** confirms closure.

## Ethics

Stay inside scope, minimise harm, report serious issues immediately without waiting for the final report, protect the evidence, remove every account or file you created, and never use what you learn for yourself.

## Common mistakes

- Starting a scan before the authorisation is signed.
- Treating a scanner printout as a penetration test.
- Testing a shared or cloud service that the client does not control.
- Writing a report with severities but no reproduction steps or remediation.

## Exam notes

**Memorise**

- [ ] Seven PTES phases in order
- [ ] Passive versus active reconnaissance
- [ ] IT Act sections 43 and 66; scope and rules of engagement

**Likely questions**

1. **What makes a penetration test legal?**
   Written authorisation from the owner, with a defined scope and rules of engagement.
2. **Name the phases of PTES.**
   Pre-engagement, intelligence gathering, threat modelling, vulnerability analysis, exploitation, post exploitation, reporting.
3. **What is the difference between sections 43 and 66 of the IT Act?**
   43 gives civil compensation for unauthorised acts; 66 makes them punishable when done dishonestly or fraudulently.
4. **Why is threat modelling done before exploitation?**
   It directs effort to the assets and attack paths that matter most.
