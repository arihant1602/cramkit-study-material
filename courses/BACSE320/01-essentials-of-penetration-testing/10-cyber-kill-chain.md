---
title: "The Cyber Kill Chain"
summary: "The seven stages of the Lockheed Martin kill chain, the defender's action at each, and how it compares with MITRE ATT&CK."
---

# The Cyber Kill Chain

## The idea in plain language

An intrusion is a sequence of steps. If the defender **breaks any one link**, the attack fails. The kill chain, published by Lockheed Martin, names those links so you can plan a detection or block for each.

## The seven stages

```mermaid
flowchart TD
  A["1. Reconnaissance"] --> B["2. Weaponisation"]
  B --> C["3. Delivery"]
  C --> D["4. Exploitation"]
  D --> E["5. Installation"]
  E --> F["6. Command and control"]
  F --> G["7. Actions on objectives"]
```

| Stage | Attacker does | Detect | Defend |
|---|---|---|---|
| 1. Reconnaissance | Gathers emails, hosts, technologies | Web logs, scan alerts | Limit public information |
| 2. Weaponisation | Pairs an exploit with a payload, such as a booby trapped document | Mostly invisible; threat intelligence | Patch the flaws weapons use |
| 3. Delivery | Sends by mail, web or USB | Mail and proxy filters | Filtering, user training, USB control |
| 4. Exploitation | Code runs through a flaw or user action | Endpoint alerts, crashes | Patching, hardening, least privilege |
| 5. Installation | Establishes persistence | New services, autoruns, file changes | Application allow listing, EDR |
| 6. Command and control | Implant calls home | Unusual DNS and beacons | Egress filtering, proxy |
| 7. Actions on objectives | Steals, encrypts, destroys | Data loss alerts, mass file changes | Segmentation, backups, encryption |

Stages 1 and 2 happen largely outside the victim's view.

## Courses of action

Defenders list, for each stage, how they can **detect, deny, disrupt, degrade, deceive** or **destroy**. In practice most organisations concentrate on the first five.

## Worked example: mapping an incident

"A recruiter receives a CV, opens it, enables macros; a program installs itself to start at login, contacts a server every 10 minutes, and later copies the HR folder out."

| Fact | Stage |
|---|---|
| Attacker found the recruiter's address on the careers page | Reconnaissance |
| Macro document prepared | Weaponisation |
| Email with the CV arrives | Delivery |
| User enables macros and code runs | Exploitation |
| Start-at-login entry created | Installation |
| Contact every 10 minutes | Command and control |
| HR folder uploaded | Actions on objectives |

**Where could it be broken?** Block internet macros (stage 4), alert on new autorun entries (5), block unknown outbound destinations (6). Any one is enough to prevent the data loss.

A beacon every 10 minutes means $24 \times 60 / 10 = 144$ connections a day from one host to one destination, a regular pattern that monitoring can pick out.

## Kill chain, ATT&CK and the unified kill chain

| Point | Lockheed kill chain | MITRE ATT&CK |
|---|---|---|
| Shape | Seven linear stages | Matrix of tactics, each with many techniques |
| Detail | High level | Very detailed |
| Strength | Explaining and planning defence layers | Mapping detections and emulating adversaries |
| Weakness | Says little about movement inside the network; assumes malware delivery | Large; no strict order |

The **Unified Kill Chain** combines both ideas and adds internal movement.

## Limits of the model

- Insider threats and stolen valid credentials may skip weaponisation and installation entirely.
- Web attacks such as SQL injection go straight from discovery to action.
- Real attackers loop back and repeat stages.

## Using it in a penetration test

Structure the report narrative by stage and record, for each step the tester took, whether the client **saw** it. The result is a list of detection gaps, not only a list of flaws.

## Common mistakes

- Listing the stages out of order, especially delivery before weaponisation.
- Naming stages without giving a defence for each when asked.
- Treating the model as mandatory: not every attack uses all seven.

## Exam notes

**Memorise**

- [ ] Recon, weaponise, deliver, exploit, install, C2, actions
- [ ] One detection and one defence per stage
- [ ] Difference from ATT&CK

**Likely questions**

1. **What is weaponisation?**
   Combining an exploit with a payload into a deliverable object before sending it.
2. **Why is breaking the chain early preferred?**
   Less damage has occurred and clean up is cheaper.
3. **At which stage does egress filtering help most?**
   Command and control, and it also hinders exfiltration.
4. **State one limitation.**
   It is centred on external malware intrusions and models insider or web attacks poorly.
