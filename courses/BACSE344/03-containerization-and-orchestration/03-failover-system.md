---
title: "Failover System"
summary: "Switching automatically to a redundant resource: active-active and active-passive."
---

# Failover System

## The idea in plain language

A hospital has a standby generator that starts when the mains fail. A **failover system** does the same for IT resources.

## Definition

The failover system mechanism increases the reliability and availability of IT resources by using established clustering technology to provide redundant implementations. It is configured to **automatically switch over to a redundant or standby instance** whenever the active resource becomes unavailable.

It is used for mission critical programs and reusable services that can be a single point of failure, and can span more than one geographical region, each location hosting redundant implementations. A monitor, often a service agent or the load balancer, detects failure.

## Two configurations

### Active-active

Redundant implementations **all serve the workload** at the same time, with load balancing between them. When one fails it is removed from the schedule and the rest take over.

### Active-passive

A **standby** implementation is activated only when the active one fails, and takes over its processing. Some designs run one active plus one standby; others have many active resources sharing fewer standbys.

```mermaid
flowchart LR
    subgraph AA["Active-active"]
        LB1["Balancer"] --> X1["Node 1 active"]
        LB1 --> X2["Node 2 active"]
    end
    subgraph AP["Active-passive"]
        M["Monitor"] --> Y1["Node 1 active"]
        M -.-> Y2["Node 2 standby"]
    end
```

| Point | Active-active | Active-passive |
|---|---|---|
| Resource use | All earn their keep | Standby is idle |
| Switch time | Very short | Longer (detect and activate) |
| Capacity after a failure | Reduced | Unchanged if standby matches |
| Complexity | State sharing needed | Simpler |

### Standby warmth

| Standby | State | Takeover |
|---|---|---|
| Cold | Off, needs start and restore | Minutes to hours |
| Warm | Running, data partly current | Minutes |
| Hot | Running and synchronised | Seconds |

**Stateful** failover keeps session state across the switch; **stateless** failover does not.

## Worked example 1: failover time

The monitor sends a heartbeat every 10 s and declares failure after 3 misses. Promoting the standby takes 20 s.

$$\text{outage} \approx 3 \times 10 + 20 = 50 \text{ s}$$

With 6 failures a year the outage is 300 s, so availability is $1 - 300/31536000 = 99.999\%$.

## Worked example 2: cold standby

The same 6 failures with a cold standby taking 30 minutes each give 180 minutes a year:

$$A = 1 - \frac{180}{525600} = 99.966\%$$

The hot standby costs more but cuts downtime by a factor of 36.

## In AWS terms

RDS Multi-AZ keeps a synchronous standby in another Availability Zone; Route 53 health checks can move DNS to a backup site.

## The steps of a failover

1. The monitor detects that heartbeats or health checks have stopped.
2. It confirms the failure, to avoid reacting to a single lost packet.
3. The failed node is **fenced** so it cannot write any more.
4. The standby takes over the address or DNS name and the data.
5. Administrators are told, and the failed node is repaired and rejoins, often as the new standby.

Making detection faster shortens outages but raises the chance of a false failover, which is itself disruptive. Test failover on purpose; an untested standby often fails when needed.

## Worked example 3: sizing an active-active pair

Two nodes can each handle 1000 rps. Total demand is 1400 rps, so each normally carries 700 (70%). If one fails the survivor receives 1400, which is 140% of its capacity. To be safe with two nodes, demand must not exceed 1000 rps, or 50% each. Three such nodes can carry $2 \times 1000 = 2000$ rps and still survive one failure.

## Common mistakes

- Saying both nodes serve traffic in active-passive.
- Sizing an active-active pair so each runs at 80%. After one fails the other cannot carry 160%.
- **Split brain**: both nodes think they are primary. Use quorum or fencing.

## Exam notes

**Memorise**

- [ ] Automatic switch to redundant instance
- [ ] Active-active and active-passive; cold, warm, hot

**Likely questions**

1. **Which configuration uses a load balancer to share work?**
   Active-active.
2. **What detects the failure?**
   A monitoring agent using heartbeats or health checks.
