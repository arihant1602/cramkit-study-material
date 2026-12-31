---
title: "Workload Distribution Architecture"
summary: "Scaling a resource horizontally with identical copies behind a load balancer."
---

# Workload Distribution Architecture

## The idea in plain language

One server is not enough, so add identical ones and share the work between them.

A **cloud architecture** is a repeatable arrangement of mechanisms that solves a common problem.

## Definition

In the workload distribution architecture, IT resources are **horizontally scaled** by adding one or more identical IT resources, and a **load balancer** provides runtime logic that evenly distributes the workload among them.

It reduces both **over-utilisation** and **under-utilisation**. The extent depends on how good the balancing algorithm and runtime logic are. It can be applied to any IT resource, commonly virtual servers, cloud storage devices and cloud services.

```mermaid
flowchart LR
    C["Consumers"] --> LB["Load balancer"]
    LB --> A["Virtual server A: service copy 1"]
    LB --> B["Virtual server B: service copy 2"]
    A --> S[("Shared cloud storage")]
    B --> S
```

## Mechanisms used

| Mechanism | Part played |
|---|---|
| Load balancer | Distributes requests |
| Resource replication | Creates the identical instances |
| Cloud usage monitor | Tracks load at runtime |
| Logical network perimeter | Isolates the consumer's network |
| Resource cluster | Active-active clustered instances |
| Audit monitor | Tracks which physical server handled data, if regulations require |
| Hypervisor, virtual server | Run and host the copies |

## Specialised variations

- **Service load balancing**: copies of a cloud service.
- **Load balanced virtual server instances**: VMs spread across physical hosts.
- **Load balanced virtual switches**: traffic across several physical uplinks.

## Requirements for it to work

- Instances must be interchangeable, so keep sessions and files in shared storage or a shared cache.
- The balancer must check health.
- The balancer itself needs redundancy.

## Worked example: sizing the group

Peak demand is 2000 requests per second. A server manages 400, and should run at no more than 70%.

- Usable per server: $400 \times 0.7 = 280$ rps.
- Servers: $\lceil 2000/280 \rceil = \lceil 7.14 \rceil = 8$.
- With one spare for failure: **9 servers**.

With 9 healthy, each gets $2000/9 \approx 222$ rps (56% load). With one down, 250 rps (62.5%).

## Flow of a request

1. The consumer sends a request to the single address of the service.
2. The load balancer checks which instances are healthy.
3. Its algorithm picks one and forwards the request.
4. The instance reads any state it needs from shared storage and replies.
5. The usage monitor records load; if every instance is busy, more can be added.

## Without and with distribution

| Measure | One large server | Three small servers and a balancer |
|---|---|---|
| Failure of a server | Total outage | Capacity drops by a third |
| Growth | Replace the machine | Add a fourth |
| Extra parts | None | Balancer, shared state |

## Worked example 2: uneven sharing

Three equal servers, each rated 300 rps, receive 600 rps. An even split gives 200 each (67%). If sticky sessions send 360 to one and 120 to each of the others, the first is at 120% and failing requests while the group as a whole is only two thirds busy. Balancing quality matters as much as the number of servers.

## Common mistakes

- Calling it vertical scaling.
- Leaving state on individual servers.
- Describing only the load balancer and forgetting replication and monitoring.

## Exam notes

**Memorise**

- [ ] Horizontal scaling plus load balancer with identical resources
- [ ] Supporting mechanisms

**Likely questions**

1. **What problem does it solve?**
   Over-utilisation of some resources while others sit idle.
2. **Why is shared storage needed?**
   So any instance can serve any request.
