---
title: "Cloud Characteristics"
summary: "The properties an environment needs before it counts as a cloud, in both Erl's and NIST's lists."
---

# Cloud Characteristics

## The idea in plain language

Renting a server from a hosting company for a year is not automatically cloud computing. A cloud has specific properties: you help yourself, reach it over a network, share a pool with others, grow and shrink quickly and pay by measurement.

## The six characteristics (Erl)

### 1. On-demand usage

A consumer can access resources on its own, without human help from the provider, and can automate their use. Also called **on-demand self-service**.

### 2. Ubiquitous access

A cloud service is widely accessible: different devices, protocols, interfaces and security technologies. A phone, a laptop and another server can all use it.

### 3. Multitenancy and resource pooling

**Multitenancy** is the ability of a software program to serve several consumers (tenants) with one instance while keeping them isolated from each other. **Resource pooling** means the provider groups physical and virtual resources and assigns them dynamically to tenants according to demand.

| Point | Single tenant | Multitenant |
|---|---|---|
| Instances | One per customer | Shared |
| Cost | Higher | Lower |
| Isolation | Physical or VM level | Enforced in software |
| Upgrades | Per customer | Once for all |

### 4. Elasticity

The automated ability of a cloud to scale resources transparently as required by runtime conditions or as set in advance.

### 5. Measured usage

The platform keeps track of how its resources are used. This supports pay-per-use billing, but also monitoring and reporting even when no charge applies.

### 6. Resiliency

Resources are distributed redundantly across physical locations, so that when one fails, processing is handed to another automatically.

## The NIST list

NIST SP 800-145 defines cloud computing as a model for enabling convenient, on-demand network access to a shared pool of configurable computing resources that can be rapidly provisioned and released with minimal management effort or provider interaction. It names **five** essential characteristics:

| NIST | Closest Erl term |
|---|---|
| On-demand self-service | On-demand usage |
| Broad network access | Ubiquitous access |
| Resource pooling | Multitenancy and resource pooling |
| Rapid elasticity | Elasticity |
| Measured service | Measured usage |

Erl adds **resiliency** as a sixth. A common memory line for NIST: "3 service models, 4 deployment models, 5 characteristics".

```mermaid
flowchart TD
    C["Cloud"] --> A["On-demand usage"]
    C --> B["Ubiquitous access"]
    C --> D["Multitenancy and pooling"]
    C --> E["Elasticity"]
    C --> F["Measured usage"]
    C --> G["Resiliency"]
```

## Worked example 1: measuring elasticity against demand

A web tier serves 200 requests per second (rps) per server and must stay at or below 75% load.

Usable capacity per server is $200 \times 0.75 = 150$ rps.

| Time | Demand (rps) | Servers needed, $\lceil d/150 \rceil$ |
|---|---|---|
| 02:00 | 120 | 1 |
| 09:00 | 700 | 5 |
| 13:00 | 1300 | 9 |
| 22:00 | 400 | 3 |

Elastic provisioning runs 1, 5, 9 and 3 servers at those times. A fixed fleet must run 9 all day.

## Worked example 2: pooling

Twenty tenants each need up to 8 GB of RAM at peak, so dedicated hardware needs $20 \times 8 = 160$ GB. Suppose measurement shows the total in use at any one time never exceeds 64 GB. A shared pool of 64 GB serves them all, a saving of a factor of 2.5. The saving depends on tenants not peaking together.

## Worked example 3: measured usage

A consumer runs 2 virtual servers for 5 hours and 1 more for 3 hours. The meter records $2 \times 5 + 1 \times 3 = 13$ server-hours. At Rs 8 per hour the charge is Rs 104. The same records feed capacity reports and show that the third server was needed for only part of the day.

## Checking whether something is a cloud

| Question | Characteristic tested |
|---|---|
| Can I get a server without emailing anyone? | On-demand usage |
| Can I reach it from ordinary devices over the network? | Ubiquitous access |
| Is the hardware shared but my data isolated? | Multitenancy and pooling |
| Can capacity follow load automatically? | Elasticity |
| Is use recorded in fine detail? | Measured usage |
| Does it survive the loss of one location? | Resiliency |

A virtual machine rented on a yearly contract and set up by a technician fails the first and fourth tests. It is hosting, even though it is virtualised.

## Common mistakes

- Listing six items when the question says NIST (it wants five).
- Defining multitenancy as "many users". It is many isolated tenants sharing one instance or platform.
- Saying measured usage only means billing.

## Exam notes

**Memorise**

- [ ] On-demand usage, ubiquitous access, multitenancy, elasticity, measured usage, resiliency
- [ ] NIST five: self-service, broad network access, pooling, rapid elasticity, measured service

**Likely questions**

1. **Which characteristic supports pay-per-use?**
   Measured usage.
2. **What gives resiliency?**
   Redundant implementations across locations with automatic handover.
3. **Explain multitenancy with an example.**
   One webmail application instance serves many companies, each seeing only its own mail.
