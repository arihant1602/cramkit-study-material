---
title: "Resource Replication"
summary: "Creating multiple instances of an IT resource for availability and performance."
---

# Resource Replication

## The idea in plain language

If one copy of something fails, users are stuck. If there are three copies, the other two carry on. **Replication** is making those copies, and virtualisation makes it easy.

## Definition

**Resource replication** is the creation of multiple instances of the same IT resource, typically performed when its availability and performance need to be enhanced. Virtualisation technology implements it for cloud IT resources.

The hypervisor uses a virtual server image to replicate servers; storage systems replicate volumes and data between devices and sites.

## Synchronous and asynchronous

| Point | Synchronous | Asynchronous |
|---|---|---|
| Write acknowledged | After all replicas confirm | After the primary writes |
| Data loss on failure | None for acknowledged writes | Recent writes can be lost |
| Latency | Higher | Lower |
| Distance | Short (same region) | Long (cross region) |
| Read consistency | Replicas current | Replicas may lag |

Two recovery measures go with this:

- **RPO** (Recovery Point Objective): how much data, measured in time, you can afford to lose.
- **RTO** (Recovery Time Objective): how long you can afford to be down.

## Topologies

```mermaid
flowchart LR
    subgraph PR["Primary and replicas"]
        W["Writes"] --> P["Primary"]
        P --> R1["Read replica 1"]
        P --> R2["Read replica 2"]
    end
```

- **Primary-replica**: one node takes writes.
- **Multi primary**: several take writes, so conflicts must be resolved.
- **Quorum**: with $N$ copies, writing to $W$ and reading from $R$ gives an overlap when $R + W > N$.

## Availability of replicas

If each replica is available with probability $p$, failures are independent and any one is enough:

$$A = 1 - (1-p)^n$$

## Worked example 1: how many replicas

Each instance is 99% available.

| Replicas | Availability | Expected downtime per year |
|---|---|---|
| 1 | 99% | 87.6 h |
| 2 | 99.99% | 0.876 h (53 min) |
| 3 | 99.9999% | about 32 s |

If two copies share one rack, a rack failure takes both and the formula no longer applies. Spread them across Availability Zones.

## Worked example 2: quorum

With $N = 3$, $W = 2$, $R = 2$: $R + W = 4 > 3$, so every read meets at least one up-to-date copy. The system needs 2 of 3 up:

$$A = 3p^2(1-p) + p^3 = 3(0.99)^2(0.01) + (0.99)^3 = 0.999702$$

## Worked example 3: recovery point

Data is replicated asynchronously with a lag of 5 seconds, at 200 transactions per second. If the primary site is lost, up to $5 \times 200 = 1000$ transactions can be lost. An RPO of zero would need synchronous replication.

## Replication across locations

| Spread | Protects against | Typical replication |
|---|---|---|
| Two hosts, one rack | Server failure | Synchronous |
| Two Availability Zones | Building failure | Synchronous or near synchronous |
| Two regions | Regional disaster | Usually asynchronous |

In AWS, RDS Multi-AZ is used for failover, while **read replicas** (asynchronous) spread read traffic and may return slightly old data. A consumer who has just written and then reads from a replica may not see the change yet; this is **replication lag**.

## Cost of copies

Each replica adds storage and, across regions, transfer charges. Choose the number from the availability target, not by habit.

## Worked example 4: recovery time

A database is 200 GB. Restoring it from backup at 100 MB/s (decimal units) takes $200000/100 = 2000$ s, about 33 minutes, so a backup alone cannot meet an RTO of 5 minutes. A running replica that can be promoted in under a minute can.

## Common mistakes

- Treating replication as backup. A deletion is replicated too.
- Claiming independence for replicas in the same failure domain.
- Mixing up RPO (data) and RTO (time to restore).

## Exam notes

**Memorise**

- [ ] Multiple instances for availability and performance
- [ ] Sync versus async; RPO, RTO; $1-(1-p)^n$; $R+W>N$

**Likely questions**

1. **Which replication gives RPO of zero?**
   Synchronous.
2. **Which mechanisms depend on replication?**
   Failover systems, dynamic scaling and cloud bursting.
