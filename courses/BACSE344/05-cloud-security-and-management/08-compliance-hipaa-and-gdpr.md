---
title: "Compliance: HIPAA and GDPR"
summary: "The two main regulations named for cloud systems, who they cover and what they require of a design."
---

# Compliance: HIPAA and GDPR

## The idea in plain language

Some data is protected by law. Moving it to a cloud does not move the responsibility away from you. **Compliance** means meeting the rules and being able to prove it.

## HIPAA

The **Health Insurance Portability and Accountability Act** (United States, 1996) protects **Protected Health Information (PHI)**: individually identifiable health data.

| Who | Meaning |
|---|---|
| Covered entity | Health plans, clearing houses, providers who transmit health information electronically |
| Business associate | A vendor handling PHI for them, including a cloud provider |

A **Business Associate Agreement (BAA)** is required before a cloud stores or processes PHI.

| Rule | Content |
|---|---|
| Privacy Rule | How PHI may be used and disclosed; patient rights |
| Security Rule | **Administrative, physical and technical** safeguards for electronic PHI |
| Breach Notification Rule | Notify affected individuals without unreasonable delay and within 60 days of discovery; larger breaches (500 or more) also need prompt notice to the government and, in cases, the media |

Technical safeguards include access control with unique user IDs, audit controls, integrity protection, authentication and transmission security.

## GDPR

The **General Data Protection Regulation** (European Union, in force since May 2018) protects **personal data** of people in the EU. It applies to organisations outside the EU too when they offer goods or services to, or monitor, people in the EU.

| Term | Meaning |
|---|---|
| Data subject | The person |
| Controller | Decides why and how data is processed |
| Processor | Processes on the controller's behalf (often the cloud provider) |

**Principles**: lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality; accountability.

**Rights**: access, rectification, erasure, restriction, portability, objection, and safeguards on automated decisions.

**Duties**: lawful basis, data protection by design, processor contracts, safeguards for transfers outside the EEA, and notification of a breach to the authority **within 72 hours** where feasible.

**Fines**: up to EUR 20 million or 4% of worldwide annual turnover, whichever is higher (a lower band is EUR 10 million or 2%).

## Comparison

| Point | HIPAA | GDPR |
|---|---|---|
| Region | United States | European Union and EEA |
| Data | Health information (PHI) | All personal data |
| Cloud vendor role | Business associate | Processor |
| Contract | BAA | Data processing agreement |
| Erasure right | Not a general right | Yes, with exceptions |

## Design checklist in the cloud

- Encrypt at rest and in transit; manage keys.
- Least privilege with MFA; audit logs (for example CloudTrail).
- Choose the storage **region** for residency.
- Backups, retention and deletion policies.
- Signed agreements; use only services the provider lists as eligible.

The provider secures the platform; the customer configures it correctly. A certified platform does not make an application compliant.

## Worked example 1: maximum fine

A company with worldwide turnover of EUR 900 million: $4\% = 36$ million, which is more than 20 million, so the upper limit is **EUR 36 million**. With turnover of EUR 100 million, 4% is 4 million, so the limit is **EUR 20 million**.

## Worked example 2: a scenario

*An Indian firm runs a fitness and clinic app used by patients in Germany and clinics in the United States.*

| Obligation | Reason |
|---|---|
| GDPR | Offers services to people in the EU |
| HIPAA business associate duties | Handles PHI for US clinics; BAA needed |
| 72 hour notice (GDPR), 60 day outer limit (HIPAA) | A breach can trigger both |

## Common mistakes

- Saying GDPR applies only to companies located in Europe.
- Saying the cloud provider takes over compliance.
- Calling HIPAA a general privacy law for all data.

## Exam notes

**Memorise**

- [ ] PHI, BAA, three safeguard types
- [ ] Controller, processor, principles, rights, 72 hours, 20 million or 4%

**Likely questions**

1. **What must be signed before storing PHI in a cloud?**
   A Business Associate Agreement.
2. **Who is the processor when a shop stores customer data on AWS?**
   AWS; the shop is the controller.
3. **What is data minimisation?**
   Collect and keep only what the purpose needs.
