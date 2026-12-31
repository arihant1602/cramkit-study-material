---
title: "Cloud Roles and Boundaries"
summary: "Who does what in a cloud arrangement, and where organisational and trust boundaries lie."
---

# Cloud Roles and Boundaries

## The idea in plain language

A cloud service involves more than a buyer and a seller. Someone builds it, someone rents it, someone owns the software inside it and someone administers it. **Roles** name these responsibilities. **Boundaries** mark where one organisation's control or trust ends.

One organisation or person can hold several roles at once.

## Basic terms

- **Cloud**: a distinct IT environment designed to remotely provision scalable and measured IT resources.
- **IT resource**: anything physical or virtual related to IT, such as a server, virtual server, software program, service, storage device or network device.
- **On-premise**: hosted in an organisation's own IT environment, not in a cloud.
- **Cloud service**: any IT resource made remotely accessible through a cloud.

## The roles

| Role | Definition | Example |
|---|---|---|
| **Cloud provider** | Organisation that provides cloud-based IT resources and is responsible for making them available under agreed SLAs | AWS, Microsoft Azure |
| **Cloud consumer** | Organisation or person with a formal contract to use a provider's resources | A startup renting virtual servers |
| **Cloud service consumer** | The software or user that actually accesses a cloud service at run time | A mobile app calling an API |
| **Cloud service owner** | Legally owns a particular cloud service; can be the consumer or the provider | A firm that deploys its own SaaS on a provider |
| **Cloud resource administrator** | Administers cloud IT resources; may work for the consumer, the provider or a third party | A DevOps engineer |
| **Cloud auditor** | Third party that independently assesses security, privacy and performance | A certification body |
| **Cloud broker** | Manages and negotiates use of cloud services between consumers and providers | A reseller who combines several providers |
| **Cloud carrier** | Provides the connectivity between consumer and provider | A telecom or ISP |

Note the difference: the **cloud consumer** is the party to the contract; the **cloud service consumer** is the program or person using a service at that moment.

## The boundaries

### Organisational boundary

The physical perimeter that surrounds a set of IT resources owned and governed by one organisation. It does not mean the boundary of the company as a legal body, only of its IT assets. The consumer and the provider each have their own.

### Trust boundary

A logical perimeter that usually spans beyond physical boundaries and represents the extent to which IT resources are **trusted**. When a consumer uses a provider's resources, its trust boundary stretches to include them.

```mermaid
flowchart LR
    subgraph TB["Trust boundary of the consumer"]
        subgraph OA["Organisational boundary A (consumer)"]
            U["Users and on-premise apps"]
        end
        subgraph OB["Part of organisational boundary B (provider)"]
            V["Leased virtual servers"]
            D["Leased storage"]
        end
    end
    U --> V
    V --> D
```

A related mechanism, the logical network perimeter, is how such a boundary is enforced on the network.

## Worked example: assigning roles

*A college buys a learning platform built by EduSoft. EduSoft runs it on rented AWS servers. Students use it through a browser over a mobile network. An outside firm certifies EduSoft's data protection every year.*

| Party | Role |
|---|---|
| AWS | Cloud provider (to EduSoft) |
| EduSoft | Cloud consumer of AWS; cloud service owner of the platform; cloud provider to the college |
| College | Cloud consumer of EduSoft |
| Student's browser | Cloud service consumer |
| Mobile network | Cloud carrier |
| Outside firm | Cloud auditor |
| EduSoft operations engineer | Cloud resource administrator |

EduSoft holds three roles. This is normal when SaaS is built on IaaS.

## Shared responsibility

Roles also split security work. The provider secures what runs the cloud (buildings, hardware, hypervisor). The consumer secures what it puts in the cloud (data, identities, configuration, and for IaaS the guest OS). The split line moves with the service model.

## Common mistakes

- Saying the provider always owns the service. The service owner can be the consumer.
- Confusing broker (intermediary business) with carrier (network connectivity).
- Treating the trust boundary as the same as the organisational boundary.

## Exam notes

**Memorise**

- [ ] Provider, consumer, service consumer, service owner, resource administrator, auditor, broker, carrier
- [ ] Organisational boundary is about ownership; trust boundary is about trust

**Likely questions**

1. **Can a cloud consumer also be a cloud provider?**
   Yes, for example a SaaS company renting IaaS.
2. **Define trust boundary.**
   The logical perimeter of the IT resources that are trusted, usually extending beyond one organisation's physical boundary.
3. **Who checks SLA and security claims independently?**
   The cloud auditor.
