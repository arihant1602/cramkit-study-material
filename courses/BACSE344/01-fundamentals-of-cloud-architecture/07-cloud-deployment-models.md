---
title: "Cloud Deployment Models"
summary: "Public, private, community and hybrid clouds, and how to choose between them."
---

# Cloud Deployment Models

## The idea in plain language

A service model says **what** you rent. A deployment model says **who the cloud is for and who controls it**.

A **cloud deployment model** represents a specific type of cloud environment, distinguished by ownership, size and access.

## Public cloud

A publicly accessible cloud owned by a third party provider. Resources are usually offered at a cost or through other business means such as advertising. The provider creates and maintains it.

## Private cloud

Cloud technology used by **one organisation** for its own parts, departments or locations. The same organisation is then both provider and consumer. It may be run in-house or by a third party, on-premise or hosted. What makes it a cloud is self-service, pooling, elasticity and metering, not the location.

## Community cloud

Like a public cloud, but access is limited to a specific community of consumers with shared concerns, such as security requirements or policy. It may be owned jointly or by a provider. Example: a cloud shared by government departments.

## Hybrid cloud

A combination of two or more different deployment models. Example: sensitive data in a private cloud and a public website in a public cloud. It offers flexibility at the price of integration complexity: different environments, management tools and security responsibilities.

```mermaid
flowchart LR
    subgraph P["Private cloud"]
        DB["Patient records"]
    end
    subgraph Q["Public cloud"]
        W["Booking website"]
        AN["Analytics on anonymised data"]
    end
    W <--> DB
    DB --> AN
```

## Other variants

- **Virtual private cloud**: a logically isolated section of a public cloud given to one consumer.
- **Inter-cloud or multi cloud**: use of several clouds from different providers, or clouds connected with each other.

## Comparison

| Point | Public | Private | Community | Hybrid |
|---|---|---|---|---|
| Users | Anyone | One organisation | A group with shared concerns | Mixed |
| Up-front cost | Low | High | Shared | Medium to high |
| Control | Low | High | Shared | Varies by part |
| Scalability | Very high | Limited by own hardware | Limited | High with bursting |
| Compliance control | Provider dependent | Strongest | Designed for the sector | Keep regulated data private |
| Complexity | Low | High | Medium | Highest |

## Worked example 1: choosing

| Case | Choice | Why |
|---|---|---|
| A startup with unpredictable traffic | Public | No capital, elastic |
| A defence laboratory with classified data | Private | Full control and isolation |
| Universities sharing a research platform | Community | Common policy, shared cost |
| A bank with core ledger in-house and seasonal campaigns outside | Hybrid | Control where needed, elasticity elsewhere |

## Worked example 2: when a hybrid saves money

A firm needs 20 servers steadily and 50 servers during 100 hours a year. A private server costs Rs 1,20,000 a year, and a public one Rs 20 per hour.

- **Private for peak:** $50 \times 120000 = 60{,}00{,}000$ rupees a year.
- **Private base of 20 plus public burst of 30:** $20 \times 120000 + 30 \times 100 \times 20 = 24{,}00{,}000 + 60{,}000 = 24{,}60{,}000$ rupees a year.

The hybrid saves Rs 35,40,000, before counting data transfer and integration effort.

## Moving between models

A common path is to start in the public cloud, keep regulated data in a private cloud as the organisation grows, and so arrive at a hybrid. Before joining them, settle these points:

- **Network**: a VPN or dedicated link, with address ranges that do not overlap.
- **Identity**: one set of user accounts across both sides.
- **Data**: which data may leave the private side, and how it is encrypted.
- **Portability**: the same images or containers must run on both.
- **Monitoring and billing**: one view of health and cost.

## Exam style comparison: private versus public

| Question | Private | Public |
|---|---|---|
| Who pays for idle hardware? | The organisation | The provider |
| How fast can capacity double? | Only as fast as hardware is bought | Minutes |
| Who else shares the hardware? | Nobody outside | Other tenants |

## Common mistakes

- Saying private cloud means on-premise. It can be hosted by a third party.
- Saying any company data centre is a private cloud. It needs cloud characteristics.
- Calling two public providers "hybrid". That is usually called multi cloud.

## Exam notes

**Memorise**

- [ ] Public, private, community, hybrid; NIST lists exactly these four
- [ ] One use case each

**Likely questions**

1. **Which model suits organisations with shared compliance needs?**
   Community.
2. **Define hybrid cloud.**
   A composition of two or more different cloud deployment models.
3. **One challenge of hybrid cloud?**
   Integrating and securing environments with different management and responsibility.
