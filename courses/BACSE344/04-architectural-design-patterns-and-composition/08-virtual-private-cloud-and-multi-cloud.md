---
title: "Virtual Private Cloud and Multi Cloud Architectures"
summary: "Designing an isolated network in a public cloud, connecting it and using several providers."
---

# Virtual Private Cloud and Multi Cloud Architectures

## The idea in plain language

A **VPC** is your own fenced plot inside a public cloud. **Multi cloud** means renting from more than one landlord.

## Virtual Private Cloud

A VPC is a logically isolated virtual network within a public cloud in which you choose the IP address range, subnets, route tables and gateways. It is a logical network perimeter offered as a service.

| Element (AWS) | Purpose |
|---|---|
| CIDR block | Address range, between /16 and /28 |
| Subnet | A slice of the range inside one Availability Zone |
| Route table | Where traffic goes |
| Internet gateway | Makes a subnet public when routed to it |
| NAT gateway | Outbound internet for private subnets |
| Security group and NACL | Stateful instance filter, stateless subnet filter |
| VPN or Direct Connect | Link to on-premise |
| Peering or Transit Gateway | Link between VPCs |
| VPC endpoint | Private access to services without the internet |

```mermaid
flowchart TD
    I["Internet gateway"] --> PUB1["Public subnet AZ a: balancer"]
    I --> PUB2["Public subnet AZ b: balancer"]
    PUB1 --> PR1["Private subnet AZ a: app and database primary"]
    PUB2 --> PR2["Private subnet AZ b: app and database standby"]
```

Peering is not transitive: if A peers with B and B with C, A cannot reach C through B. Overlapping CIDR blocks cannot be peered.

## Multi cloud architecture

Using services from **two or more cloud providers**.

| Reason | Drawback |
|---|---|
| Avoid lock-in | More skills and tools needed |
| Survive a provider-wide outage | Data replication across providers is costly |
| Use each provider's strength | Different security models |
| Meet data residency rules | Data transfer (egress) charges |

Common patterns: **active-passive disaster recovery** on a second provider; **partitioned** (different applications on different clouds); **active-active** across both (hardest). Portability tools: containers, Kubernetes, infrastructure as code such as Terraform.

**Hybrid** combines different deployment models (private and public). **Multi cloud** is multiple providers. A design can be both.

## Worked example 1: peering count

To connect $n$ VPCs fully by peering you need $n(n-1)/2$ links. For 5 VPCs that is 10; for 10 it is 45. A transit hub needs one attachment each: 5 and 10.

## Worked example 2: availability of two providers

Each deployment is 99.9% available and failures are independent:

$$A = 1 - (0.001)^2 = 0.999999$$

The real figure is lower: the DNS or traffic manager switching between them, and data lag, are extra points of failure. A switch-over component at 99.99% in series gives $0.9999 \times 0.999999 \approx 99.99\%$, so it becomes the limit.

## Worked example 3: planning subnets

A VPC `10.0.0.0/16` holds 65,536 addresses. Splitting it into /24 subnets gives $2^{24-16} = 256$ subnets with 251 usable addresses each. A design with two zones and three tiers uses only 6, leaving room to grow. Keeping a second VPC on `10.1.0.0/16` avoids overlap so the two can be peered later.

## Common mistakes

- Calling a subnet public because instances have it in their name. It is public when its route table points to an internet gateway.
- Choosing overlapping address ranges.
- Assuming multi cloud automatically improves availability.

## Exam notes

**Memorise**

- [ ] VPC elements; public versus private subnet
- [ ] Multi cloud versus hybrid; $n(n-1)/2$

**Likely questions**

1. **How does a private instance download updates?**
   Through a NAT gateway in a public subnet.
2. **One advantage and one cost of multi cloud?**
   Less lock-in; more operational complexity.
