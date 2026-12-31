---
title: "NIST Cloud Computing Reference Architecture"
summary: "The five actors of NIST SP 500-292 and the activities each performs."
---

# NIST Cloud Computing Reference Architecture

## The idea in plain language

The National Institute of Standards and Technology drew a neutral map of cloud computing so that people from different vendors can talk about the same things. A **reference architecture** is not a product design. It shows the actors, their activities and how they relate.

NIST SP 800-145 gives the definition of cloud computing; **NIST SP 500-292** gives the reference architecture.

## The five actors

```mermaid
flowchart LR
    CON["Cloud consumer"] --- CAR["Cloud carrier"]
    CAR --- PRO["Cloud provider"]
    CON --- BRO["Cloud broker"]
    BRO --- PRO
    AUD["Cloud auditor"] --- CON
    AUD --- PRO
```

| Actor | Definition |
|---|---|
| **Cloud consumer** | A person or organisation that has a business relationship with, and uses service from, providers |
| **Cloud provider** | The entity responsible for making a service available |
| **Cloud auditor** | A party that can independently assess cloud services, operations, performance and security |
| **Cloud broker** | An entity that manages use, performance and delivery of services, and negotiates relationships |
| **Cloud carrier** | An intermediary that provides connectivity and transport |

## Provider activities

NIST groups what a provider does into five areas.

### 1. Service deployment
Public, private, community or hybrid.

### 2. Service orchestration
The composition of system components to support the provider's arrangement. It is a three layer stack:

| Layer | Contents |
|---|---|
| Service layer | SaaS, PaaS, IaaS interfaces |
| Resource abstraction and control layer | Hypervisors, virtual machines, virtual storage, software that allocates and controls access |
| Physical resource layer | Hardware and facility: servers, networks, power, cooling |

### 3. Cloud service management
- **Business support**: customers, contracts, accounts, billing, pricing, reporting.
- **Provisioning and configuration**: provisioning, resource changes, monitoring, metering, SLA management.
- **Portability and interoperability**: data transfer, service interoperability, system migration.

### 4. Security
### 5. Privacy

Security and privacy cut across every layer and involve every actor.

## Auditor

An auditor performs a **security audit**, a **privacy impact audit** and a **performance audit**.

## Broker: three kinds of service

| Service | What it does | Example |
|---|---|---|
| **Intermediation** | Adds value to one service | Adds identity management or usage reports on top |
| **Aggregation** | Combines several services into new ones, integrating data | One platform joining storage and CRM from two vendors |
| **Arbitrage** | Like aggregation, but the mix is not fixed; the broker picks the best provider each time | Choosing the cheapest storage by current price |

## Relationship to service models

The consumer's scope of control changes by model: in SaaS only limited application settings; in PaaS the deployed applications and hosting configuration; in IaaS operating systems, storage, deployed applications and some network components.

## Worked example: mapping a scenario

*A hospital buys a records service through an agency that compares three providers every month and moves backups to whichever is cheapest. Data travels over a leased line. A yearly audit checks patient data handling.*

| Party | NIST actor | Detail |
|---|---|---|
| Hospital | Consumer | Uses the service |
| Agency | Broker | Arbitrage |
| Three vendors | Providers | Service orchestration and management |
| Leased line operator | Carrier | Transport |
| Yearly checker | Auditor | Privacy impact and security audit |

## Worked example 2: broker arbitrage

A broker stores 2 TB (2000 GB) of backups. This month the three providers quote Rs 1.90, Rs 1.60 and Rs 2.10 per GB. The broker places the data with the second: $2000 \times 1.60 = 3200$ rupees, against Rs 4,200 at the highest price. Before switching next month it must also count the transfer charge for moving the data. If moving costs Rs 1,000 and the new price is Rs 1.45, the monthly saving is $2000 \times 0.15 = 300$ rupees, so the move pays back only after about 3.3 months.

## Why a reference architecture helps

It lets a buyer write requirements without naming a product, shows which actor is responsible for each activity, and gives auditors a common checklist. It does not say how to build anything.

## Common mistakes

- Writing four actors and leaving out the carrier or broker.
- Confusing arbitrage (provider choice changes) with aggregation (fixed combination).
- Treating the reference architecture as a specific vendor's implementation.

## Exam notes

**Memorise**

- [ ] Five actors: consumer, provider, auditor, broker, carrier
- [ ] Three broker services: intermediation, aggregation, arbitrage
- [ ] Three audits; three orchestration layers

**Likely questions**

1. **Which actor provides connectivity?**
   Cloud carrier.
2. **What is service orchestration?**
   Composing physical resources, abstraction and service layers to deliver cloud services.
3. **Which NIST document gives the reference architecture?**
   SP 500-292.
