---
title: "Service Models: IaaS, PaaS and SaaS"
summary: "The three cloud delivery models, what each side manages, and how to choose."
---

# Service Models: IaaS, PaaS and SaaS

## The idea in plain language

A food comparison helps. IaaS gives you a kitchen and you cook. PaaS gives you a kitchen with ingredients prepared and you only assemble your dish. SaaS serves you the finished meal.

A **cloud delivery model** (service model) is a specific, pre-packaged combination of IT resources offered by a provider.

## Infrastructure as a Service (IaaS)

The provider offers raw infrastructure: virtual servers, storage, networks and operating system images. The consumer configures and manages the OS, runtime, applications and data. It gives the **most control** and the **most work**.

Examples: Amazon EC2 and EBS, Azure Virtual Machines, Google Compute Engine.

## Platform as a Service (PaaS)

The provider offers a ready-to-use environment with OS, runtime, databases and tools already deployed. The consumer deploys its own code and data. Used when a consumer wants to avoid administering bare infrastructure, to extend on-premise environments, or to build its own SaaS.

Examples: AWS Elastic Beanstalk, Google App Engine, Azure App Service, Heroku.

## Software as a Service (SaaS)

A finished software program offered as a shared, multitenant cloud service. The consumer only uses it and sets limited configuration.

Examples: Gmail, Microsoft 365, Salesforce, Zoom.

## Who manages what

| Layer | On-premise | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Application | You | You | You | Provider |
| Data | You | You | You | You (content) and provider (storage) |
| Runtime and middleware | You | You | Provider | Provider |
| Operating system | You | You | Provider | Provider |
| Virtualisation | You | Provider | Provider | Provider |
| Servers, storage, network | You | Provider | Provider | Provider |

## Comparison

| Point | IaaS | PaaS | SaaS |
|---|---|---|---|
| Consumer control | High | Limited | Usage and settings only |
| Typical consumer | System administrator, DevOps | Developer | End user |
| Consumer effort | High | Moderate | Very low |
| Lock-in | Lowest | Higher (platform APIs) | Data export can be hard |
| Customisation | Full OS level | Application level | Configuration |

## Combining models

Delivery models stack. A SaaS vendor may run on a PaaS, which runs on IaaS. Other named variants (Storage as a Service, Database as a Service, Function as a Service, Containers as a Service) are specialisations of the three.

```mermaid
flowchart TD
    S["SaaS: finished application"] --> P["PaaS: runtime and tools"]
    P --> I["IaaS: virtual servers, storage, network"]
    I --> H["Physical data centre"]
```

## Worked example 1: choosing a model

| Requirement | Model | Reason |
|---|---|---|
| Company email for 200 staff | SaaS | No reason to build or run a mail server |
| Developers want to push Python code and get a URL | PaaS | No OS work wanted |
| Legacy app needing a custom kernel module | IaaS | Needs OS level control |

## Worked example 2: comparing yearly effort

A team runs one web application. Assume these monthly figures (illustrative):

| Option | Platform bill | Admin hours | Cost at Rs 1,000 per hour |
|---|---|---|---|
| IaaS | Rs 12,000 | 30 | Rs 30,000 |
| PaaS | Rs 22,000 | 6 | Rs 6,000 |

Total per month: IaaS $12000 + 30000 = 42000$; PaaS $22000 + 6000 = 28000$. The PaaS bill is higher but the total is lower by Rs 14,000 a month, or Rs 1,68,000 a year. Compare total cost, not the invoice.

## Where the risk sits in each model

| Risk | IaaS | PaaS | SaaS |
|---|---|---|---|
| Unpatched guest OS | Consumer | Provider | Provider |
| Weak user passwords | Consumer | Consumer | Consumer |
| Bug in application code | Consumer | Consumer | Provider |
| Failed physical disk | Provider | Provider | Provider |

Identity and data stay the consumer's concern in every model, which is why exam answers about SaaS security should mention user accounts and access rights.

## Worked example 3: SaaS pricing

A mail service charges Rs 600 per user per month. For 200 users the bill is $200 \times 600 = 1{,}20{,}000$ rupees a month. Running it in-house costs a fixed Rs 90,000 a month plus Rs 100 per user: $90000 + 200 \times 100 = 1{,}10{,}000$. The two are equal when $600n = 90000 + 100n$, so $n = 180$ users. Below 180 SaaS is cheaper; above it in-house is cheaper on these assumed figures, before counting risk and staff skills.

## Common mistakes

- Saying SaaS users manage the application. They only use and configure it.
- Putting the OS under consumer control in PaaS.
- Thinking a model must be exclusive. Organisations use all three together.

## Exam notes

**Memorise**

- [ ] The responsibility table
- [ ] One example of each
- [ ] Control decreases and convenience increases from IaaS to SaaS

**Likely questions**

1. **In which model does the consumer patch the guest OS?**
   IaaS.
2. **Why would a consumer pick PaaS?**
   To develop and deploy without administering infrastructure.
3. **Is Gmail SaaS or PaaS?**
   SaaS.
