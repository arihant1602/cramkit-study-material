---
title: "Goals and Benefits of Cloud Computing"
summary: "Proportional costs, scalability, availability and reliability, plus the matching risks."
---

# Goals and Benefits of Cloud Computing

## The idea in plain language

People adopt cloud for three things: pay only for what you use, grow and shrink when you need to, and keep services running. Each benefit comes with a matching challenge that exam questions often ask you to pair with it.

## Benefit 1: reduced investments and proportional costs

Providers buy IT in bulk and rent it out in small slices. The consumer replaces large up-front **capital expenditure (CapEx)** with ongoing **operational expenditure (OpEx)** that is **proportional** to use. Specific gains:

- Pay-as-you-go access over short periods (for example, processors by the hour).
- The impression of unlimited resources, so less need to prepare for peaks far in advance.
- Add or remove resources at a fine grain, such as one gigabyte of storage.
- Infrastructure is abstracted, so applications are not tied to particular hardware.

Providers can do this cheaply because of **economies of scale**: shared staff, power and purchasing.

## Benefit 2: increased scalability

Consumers can scale IT resources quickly, either on demand or automatically, to meet processing fluctuations and peaks. This avoids both over-provisioning and under-provisioning.

| Scaling | Meaning | Example |
|---|---|---|
| **Horizontal** (out / in) | Add or remove instances of the same type | 2 web servers to 6 |
| **Vertical** (up / down) | Replace with a bigger or smaller instance | 4 vCPUs to 16 vCPUs |

| Point | Horizontal | Vertical |
|---|---|---|
| Downtime | Usually none | Often needs a restart |
| Cost | Commodity instances | Large machines cost more per unit at the top end |
| Limit | Very high, if the app allows | Capped by the biggest machine |
| Application | Must be distributable | No change needed |

## Benefit 3: increased availability and reliability

- **Availability**: the fraction of time a resource is usable.
- **Reliability**: the ability to keep working correctly, with fewer and shorter failures.

A provider offers redundant hardware and failover, so an outage of one server does not have to stop the service. The guaranteed level is written in the **Service Level Agreement**.

$$A = \frac{\text{MTBF}}{\text{MTBF} + \text{MTTR}}$$

where MTBF is mean time between failures and MTTR is mean time to repair.

## Risks and challenges

| Risk | What it means |
|---|---|
| Increased security vulnerabilities | Trust boundary now includes an external party and shared hardware |
| Reduced operational governance control | Consumer controls less, and depends on the network to the provider |
| Limited portability | Proprietary features make moving providers hard (lock-in) |
| Multi-regional compliance and legal issues | Data may be stored in countries with different laws |

## Worked example 1: proportional cost and time

A data job needs 1000 server-hours. At \$0.10 per server-hour:

- 1 server for 1000 hours (about 42 days): $1 \times 1000 \times 0.10 = 100$ dollars.
- 1000 servers for 1 hour: $1000 \times 1 \times 0.10 = 100$ dollars.

Same cost, result 1000 times sooner, provided the job splits into independent parts. This is sometimes called **cost associativity** and has no real equivalent when you own one server.

## Worked example 2: availability

A server fails on average every 1998 hours and takes 2 hours to repair.

$$A = \frac{1998}{1998+2} = 0.999 = 99.9\%$$

With two such servers in parallel, assuming independent failures and instant failover, the service is down only when both are:

$$A = 1 - (1 - 0.999)^2 = 0.999999$$

Real systems do worse than this because failures can be correlated (same power, same bug) and failover takes time.

| Availability | Downtime per year | Downtime per 30 days |
|---|---|---|
| 99% | 87.6 hours | 432 minutes |
| 99.9% | 8.76 hours | 43.2 minutes |
| 99.95% | 4.38 hours | 21.6 minutes |
| 99.99% | 52.56 minutes | 4.32 minutes |
| 99.999% | 5.26 minutes | 26 seconds |

## Common mistakes

- Using scalability and elasticity as exact synonyms. Scalability is the ability to grow; elasticity is doing it automatically and in both directions as demand changes.
- Listing benefits with no matching risk when the question asks to evaluate.
- Forgetting that data transfer and idle resources still cost money.

## Exam notes

**Memorise**

- [ ] Three benefits and four risks
- [ ] Horizontal versus vertical scaling
- [ ] $A = \text{MTBF}/(\text{MTBF}+\text{MTTR})$; 99.9% is 8.76 hours a year

**Likely questions**

1. **What are proportional costs?**
   Costs that rise and fall with actual usage, replacing large up-front investment.
2. **Which scaling needs the application to be distributable?**
   Horizontal.
3. **Name one business risk of adoption.**
   Vendor lock-in due to limited portability.
