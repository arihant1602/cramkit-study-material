---
title: "Logical Network Perimeter"
summary: "Isolating a group of cloud IT resources on the network using virtual networks and firewalls."
---

# Logical Network Perimeter

## The idea in plain language

In your own building, a locked room and your own cables separate your computers from others. In a shared cloud there is no room of your own, so the fence has to be built in software.

## Definition

The **logical network perimeter** mechanism isolates a network environment from the rest of a communications network. It establishes a virtual boundary that can contain and isolate a group of related cloud IT resources that may be physically distributed.

It can be used to:

- isolate IT resources in a cloud from non-authorised users;
- isolate them from non-users;
- isolate them from cloud consumers;
- control the bandwidth available to isolated resources.

## The two core components

| Component | Job |
|---|---|
| **Virtual firewall** | Filters traffic to and from the isolated network and controls its interaction with the internet |
| **Virtual network** | Usually a VLAN, VXLAN or software defined network that isolates traffic inside the data centre |

A typical perimeter also uses network address translation, VPN gateways and a **demilitarised zone (DMZ)**: an outer network for public facing services, separated from the inner network.

```mermaid
flowchart LR
    NET["Internet"] --> FW1["Outer virtual firewall"]
    subgraph DMZ["DMZ (public subnet)"]
        LB["Load balancer"]
    end
    subgraph INT["Private subnets"]
        APP["Application servers"]
        DB["Database"]
    end
    FW1 --> LB
    LB --> FW2["Inner virtual firewall"]
    FW2 --> APP
    APP --> DB
```

## In AWS terms

| Element | AWS |
|---|---|
| Virtual network | VPC and subnets |
| Instance firewall | Security group: **stateful**, allow rules only |
| Subnet firewall | Network ACL: **stateless**, allow and deny rules, checked in rule number order |
| Internet access | Internet gateway (public), NAT gateway (outbound only for private) |

**Stateful** means return traffic of an allowed connection is allowed automatically. **Stateless** means both directions need their own rules.

## CIDR in one minute

A block `a.b.c.d/p` fixes the first $p$ bits, leaving $2^{32-p}$ addresses. In an AWS subnet 5 addresses are reserved.

| Block | Addresses | Usable in an AWS subnet |
|---|---|---|
| /24 | 256 | 251 |
| /26 | 64 | 59 |
| /28 | 16 | 11 |

## Worked example 1: split a network

Divide `10.20.0.0/24` into four equal subnets. Borrow 2 bits, so each is /26 with 64 addresses:

| Subnet | Range | Use |
|---|---|---|
| 10.20.0.0/26 | .0 to .63 | DMZ |
| 10.20.0.64/26 | .64 to .127 | Application |
| 10.20.0.128/26 | .128 to .191 | Database |
| 10.20.0.192/26 | .192 to .255 | Spare |

## Worked example 2: rules for a three tier app

| Firewall on | Allow inbound | From |
|---|---|---|
| Load balancer | TCP 443 | Anywhere |
| App servers | TCP 8080 | Load balancer's group only |
| Database | TCP 5432 | App group only |

A request from the internet straight to port 5432 is dropped. Referring to a group instead of an IP range keeps the rule correct when instances are added.

## Worked example 3: stateless rules

A network ACL protects a web subnet. A browser connects from a random high port to port 443. Because the ACL is stateless it needs:

| Direction | Allow |
|---|---|
| Inbound | TCP destination port 443 |
| Outbound | TCP destination ports 1024 to 65535 (the client's temporary port) |

A security group would need only the inbound rule. Forgetting the outbound rule is a classic cause of connections that time out.

## Common mistakes

- Saying the perimeter is physical. It is logical, spanning many hosts.
- Mixing up security groups (stateful) and network ACLs (stateless).
- Forgetting reserved addresses when sizing subnets.

## Exam notes

**Memorise**

- [ ] Virtual firewall plus virtual network
- [ ] DMZ purpose; stateful versus stateless

**Likely questions**

1. **What does a logical network perimeter isolate?**
   A group of related cloud IT resources from other users and networks.
2. **How many usable hosts in an AWS /28 subnet?**
   11.
3. **Why put only the load balancer in the public subnet?**
   It reduces the attack surface.
