---
title: "SLA Management System"
summary: "Service level agreements, quality metrics, measuring compliance and computing service credits."
---

# SLA Management System

## The idea in plain language

The provider promises a level of service. Something has to measure whether the promise was kept, and say what happens if not.

## Definitions

A **Service Level Agreement (SLA)** is the human readable document describing quality of service features, guarantees and limitations of cloud services. An **SLA management system** is a range of commercially available products for **administration, collection, storage, reporting and runtime notification of SLA data**.

## How it works

- An **SLA monitor** (usage monitor) polls services, or a monitoring agent observes them.
- Measurements go to the **SLA management database**.
- The system compares them with targets, alerts, and reports for penalties.

```mermaid
flowchart LR
    S["Cloud service"] --> M["SLA monitor"] --> D[("SLA database")] --> R["Reports, alerts, credits"]
```

## Quality metrics

A good metric is **quantifiable, repeatable, comparable and easy to obtain**.

| Group | Metrics |
|---|---|
| Availability | Availability rate, outage duration |
| Reliability | MTBF, reliability rate |
| Performance | Network capacity, storage capacity, response time, completion time |
| Scalability | Storage and server scalability (horizontal and vertical) |
| Resiliency | Mean time to switch over, mean time to system recovery |

Formulas:

$$\text{Availability} = \frac{\text{total uptime}}{\text{total time}} \qquad \text{Reliability rate} = \frac{\text{successful responses}}{\text{total requests}}$$

Related terms: **SLI** is the measured indicator, **SLO** the internal or agreed target, **SLA** the contract with consequences.

## What to check in an SLA

Scope and exclusions (planned maintenance), measurement window and method, remedy (usually a **service credit**, not damages), and the need for the consumer to claim.

## Worked example: availability and credit

Promise: 99.95% over a 30 day month. Credit: 10% of the bill if below 99.95% but at least 99.0%; 25% if below 99.0%. The monthly bill is Rs 1,00,000.

- Minutes in month: $30 \times 24 \times 60 = 43200$.
- Allowed downtime: $43200 \times 0.0005 = 21.6$ minutes.
- Actual outages total 90 minutes.

$$A = \frac{43200 - 90}{43200} = 99.79\%$$

That is below 99.95% but above 99.0%, so the credit is **Rs 10,000**. If 30 of the 90 minutes were announced maintenance excluded by the contract, 60 minutes count: $A = 99.86\%$, still a 10% credit.

## Worked example: chained services

A web tier at 99.95% depends on a database at 99.9%: $0.9995 \times 0.999 = 99.85\%$. An application's promise cannot safely exceed what its dependencies deliver unless it adds redundancy.

## Measuring reliability

In one month a service received 2,000,000 requests and 1,600 failed. Reliability rate:

$$\frac{2000000 - 1600}{2000000} = 99.92\%$$

If the objective is 99.9%, the **error budget** is $2000000 \times 0.001 = 2000$ failures; 1600 used means 80% of the budget is spent, a signal to slow risky releases.

A service can be available by the SLA definition and still slow, so response time targets (often as a percentile such as p95) should be written in too.

## The consumer's side

Measure the service yourself as well, since a provider's monitor may not see problems on the network between you. Keep timestamps of outages: many SLAs give credit only when it is claimed within a stated period.

## Common mistakes

- Treating a service credit as compensation for lost business.
- Forgetting exclusions and the measurement period.
- Adding instead of multiplying availabilities.

## Exam notes

**Memorise**

- [ ] SLA; monitor and database
- [ ] Availability and reliability formulas

**Likely questions**

1. **What are the parts of an SLA management system?**
   SLA monitor and SLA management database, with reporting and notification.
2. **Downtime allowed by 99.9% in 30 days?**
   43.2 minutes.
