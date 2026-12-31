---
title: "Business Models of Fog and Edge Computing"
summary: "X as a Service, support service and application service, including IndieFog, with examples and a cost comparison."
---

# Business Models of Fog and Edge Computing

## The idea in plain language

Someone has to pay for the nodes and someone has to earn from them. The textbook groups the ways of making money into **three basic models**: rent out resources, sell help with your customer's own equipment, or sell a complete solution.

## The three models

### 1. X as a Service (XaaS)

"X" can be infrastructure, platform, software, networking, cache, storage and so on. The provider **owns** equipment that supports the SCANC mechanisms and clients pay to use it, much like public cloud.

- Providers need not be large. **IndieFog** lets individuals and small businesses offer services from their own customer premises equipment, following a **Consumer as Provider (CaP)** model.
- Examples: the MQL5 Cloud Network sells distributed computing on participants' machines; Fon built a global Wi-Fi network from members' routers.

### 2. Support service

The **client owns the hardware**. The provider installs, configures and updates the software on it, and may charge a monthly or annual fee for maintenance and technical support.

- Example: a customer buys Cisco IOx-enabled equipment and pays for software updates and configuration support.
- In future, support firms may be separate from hardware vendors, as with enterprise software support from companies such as Red Hat or IBM.

### 3. Application service

The provider delivers a **finished application** that processes the client's data, inside or outside the client's premises.

- A **digital twin** service: a live virtual copy of a factory that finds inefficiencies with very low delay.
- Real-time traffic control for a local government.
- An IndieFog owner offering stream-data classification to an assisted-living provider.

```mermaid
flowchart LR
    P["Provider"] -->|"rents resources"| X["XaaS client builds own apps"]
    P -->|"installs and maintains"| S["Support client owns hardware"]
    P -->|"delivers finished solution"| A["Application client consumes results"]
```

## Comparison

| Point | XaaS | Support service | Application service |
|---|---|---|---|
| Who owns hardware | Provider | Client | Usually provider |
| What is sold | Resources | Expertise and software upkeep | Outcomes |
| Client skill needed | High | Medium | Low |
| Revenue | Pay per use or subscription | Fees and contracts | Subscription or per transaction |
| Main risk | Under-used capacity | Vendor lock-in | Liability for results |

## Worked example: is renting fog nodes worth it?

A retail chain sends 5000 GB a month to the cloud. Assume transfer costs \$0.08 per GB and cloud processing costs \$150 a month.

- **Cloud only:** $5000 \times 0.08 + 150 = $ \$550.
- **With XaaS fog:** two fog nodes at \$60 each, only 10% of data goes up (500 GB), cloud processing falls to \$50.
  $2 \times 60 + 500 \times 0.08 + 50 = $ \$210.

Saving: \$340 a month, before counting lower latency. The prices are assumptions for the exercise.

## Matching scenarios to models

| Scenario | Model |
|---|---|
| A startup rents container slots on roadside units to run its own parking app | XaaS |
| A hospital buys gateways and pays a firm to keep them patched | Support service |
| A city pays a monthly fee for a complete smart lighting solution | Application service |
| A household earns by letting others use its router's spare capacity | XaaS in IndieFog form |

## What a provider must get right in each model

**XaaS** providers need multi-tenancy, metering and isolation, because strangers share their nodes. **Support service** providers need remote management tools and service level agreements, because the hardware is scattered on customer sites. **Application service** providers need domain knowledge and must take responsibility for results, for example a late traffic decision.

## Challenges shared by all three

- **Trust**: clients must believe that a node owned by someone else will not read or alter data.
- **Pricing**: usage must be measured on many small nodes.
- **Accountability**: when a service fails, the owner of the node, the network operator and the application provider may all be involved.

In a long answer, give the definition, one example, who pays whom, and one difficulty for each model, then finish with the comparison table.

## Common mistakes

- Listing only IaaS, PaaS and SaaS. Those all belong under XaaS; support and application service are the other two.
- Forgetting IndieFog and Consumer as Provider.
- Giving models without examples when the question asks for them.

## Exam notes

**Memorise**

- [ ] XaaS, support service, application service
- [ ] IndieFog and CaP
- [ ] One example per model

**Likely questions**

1. **Describe the three business models.**
   Rent resources (XaaS), maintain the client's own equipment (support), deliver complete applications (application service).
2. **What is IndieFog?**
   Fog services offered by individuals and small businesses from their own equipment.
3. **Who owns the hardware in the support model?**
   The client.
4. **Which model fits a digital twin offering?**
   Application service.
