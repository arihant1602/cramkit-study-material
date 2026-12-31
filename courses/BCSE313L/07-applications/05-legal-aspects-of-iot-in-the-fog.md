---
title: "Legal Aspects of Operating IoT Applications in the Fog"
summary: "GDPR concepts applied to fog and IoT: roles, principles, rights, security duties, breaches and fines."
---

# Legal Aspects of Operating IoT Applications in the Fog

## The idea in plain language

Fog applications collect data about people: location, health, faces, habits. The law says what may be done with it, **who is responsible**, and what happens if it goes wrong. The textbook focuses on the European **General Data Protection Regulation (GDPR)**, in force since 25 May 2018.

## Key terms

| Term | Meaning |
|---|---|
| **Personal data** | Any information about an identified or identifiable person |
| **Special categories** | Sensitive data such as health or biometric identification |
| **Data subject** | The person the data is about |
| **Controller** | Decides why and how data is processed |
| **Processor** | Processes on the controller's behalf |
| **Processing** | Any operation: collecting, storing, using, sending, deleting |

GDPR can apply to organisations outside the EU that offer goods or services to, or monitor, people in the EU.

## Principles

Lawfulness, fairness and transparency; purpose limitation; data minimisation; accuracy; storage limitation; integrity and confidentiality; accountability.

## Lawful bases

Consent, contract, legal obligation, vital interests, public task and legitimate interests. At least one is required.

## Rights of the data subject

Information, access, rectification, erasure, restriction, portability, objection, and safeguards on solely automated decisions.

## Duties that affect fog design

| Duty | Fog design response |
|---|---|
| Data protection by design and by default | Anonymise or pseudonymise at the fog node |
| Security of processing | Encryption, access control, patching |
| Breach notification to the authority within 72 hours where required | Logging and monitoring on nodes |
| Data protection impact assessment for high-risk processing | Before large-scale camera or health monitoring |
| Records of processing | Know which node holds what |
| International transfer rules | Control which region data goes to |

## Why fog makes compliance both easier and harder

**Easier:** data can stay local and be minimised. **Harder:** data is scattered over many nodes with different owners, so deciding who is controller or processor, and erasing all copies, is difficult.

## Worked example 1: mapping roles

A hospital uses a vendor's gateways and a cloud provider to monitor patients. The **hospital** decides purpose: controller. The **vendor** and **cloud provider** acting on its instructions: processors, under a written contract. **Patients** are data subjects; heart data is special category.

## Worked example 2: maximum fines

For the most serious infringements the maximum is the **higher** of 20 million euros or 4% of worldwide annual turnover; for the lower tier, the higher of 10 million or 2%. For a firm with turnover of 800 million euros: upper limit $\max(20, 32) = 32$ million; lower $\max(10, 16) = 16$ million.

## Worked example 3: privacy-preserving camera design

Count people at the edge, send only counts, delete frames after processing, show notices, restrict access, and keep any identification feature off unless there is a lawful basis. This applies minimisation and protection by design.

## Other legal questions

Liability when an automated decision causes harm, ownership of data, contracts and service level agreements, and local laws outside the EU (India has the Digital Personal Data Protection Act, 2023).

> [!WARNING]
> Study summary only, not legal advice. Laws and guidance change.

## Questions to ask about a deployment

1. What personal data is collected, and is each item needed?
2. Who is controller and who processes on their behalf?
3. What is the lawful basis, and how are people told?
4. Where is data stored, for how long, and who can access it?
5. How can a person see or erase their data when it is spread over many nodes?
6. What happens, and who reports, if a node is stolen?

## Anonymisation and pseudonymisation

**Pseudonymised** data replaces identity with a code that can be linked back using separate information, so it remains personal data. **Anonymised** data can no longer reasonably be linked to a person and falls outside the regulation. Removing a name alone is often not enough: location traces can identify someone by where they sleep and work.

## Common mistakes

- Thinking pseudonymised data is no longer personal data.
- Treating consent as the only lawful basis.
- Reading the fine as the lower of the two amounts.

## Exam notes

**Memorise**

- [ ] Controller, processor, data subject
- [ ] Principles; 72 hours; 20 million or 4%

**Likely questions**

1. **Who is the controller?**
   The party deciding purposes and means.
2. **How does fog help GDPR?**
   Local processing supports minimisation.
3. **Name three data subject rights.**
   Access, rectification, erasure.
