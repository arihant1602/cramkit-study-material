---
title: "Resource Cluster"
summary: "Grouping IT resources so they operate as one: server, database and dataset clusters."
---

# Resource Cluster

## The idea in plain language

Instead of managing ten separate servers, treat them as one bigger, tougher server.

## Definition

The resource cluster mechanism groups multiple IT resource instances so that they can be operated as a **single IT resource**. This increases their combined computing capacity, load balancing and availability.

Cluster nodes are joined by dedicated high speed networks and communicate about workload distribution, task scheduling, data sharing and synchronisation. A **cluster management platform** runs as distributed middleware on all nodes. Nodes in a cluster usually have **almost identical** capacity and characteristics.

## Common cluster types

| Cluster | Purpose |
|---|---|
| **Server cluster** | Physical or virtual servers. Virtualised ones support live migration between nodes, using shared storage |
| **Database cluster** | Improves data availability; has synchronisation to keep storage consistent, often with shared or replicated storage |
| **Large dataset cluster** | Data is partitioned and distributed so each node processes part of it with little inter-node communication |

## Two common goals

| Goal | How |
|---|---|
| **Load balanced cluster** | Distributes workload among nodes to raise capacity while keeping management central |
| **High availability (HA) cluster** | Keeps redundant implementations and fails over when a node fails, with heartbeat monitoring |

```mermaid
flowchart TD
    CM["Cluster management"] --> N1["Node 1"]
    CM --> N2["Node 2"]
    CM --> N3["Node 3"]
    N1 --- ST["Shared storage"]
    N2 --- ST
    N3 --- ST
```

## Worked example 1: N+1 capacity

Four identical nodes each run at 60%. Total work is $4 \times 60 = 240$ node-percent. If one fails, three carry it: $240/3 = 80\%$. The cluster survives.

At 80% normal load the same failure gives $320/3 = 107\%$, so it would be overloaded. For $n$ nodes to survive one failure at a maximum of $u_{max}$:

$$u_{normal} \le u_{max} \times \frac{n-1}{n}$$

With $u_{max} = 90\%$ and $n = 4$, normal load must be at most 67.5%.

## Worked example 2: partitioned dataset

1 TB of logs is split across 8 nodes, 125 GB each (decimal). If one node scans at 500 MB/s, a full scan takes $125000/500 = 250$ s in parallel, against 2000 s on one node, ignoring the merge step.

## Cluster versus load balancer versus failover

A cluster is the grouping. Load balancing and failover are behaviours that a cluster commonly provides.

## Cluster mechanics

- **Heartbeat**: regular messages showing each node is alive.
- **Quorum**: only the side with a majority of votes continues after a network split.
- **Shared nothing**: each node owns its own data partition.
- **Shared disk**: all nodes reach the same storage and coordinate locks.

A 5 node cluster needs 3 votes, so a split of 3 and 2 leaves the 3 node side running and the other stops, which prevents two halves writing different data.

## Load balanced database cluster

In a common design one node accepts writes and the others serve reads. If 80% of 5000 queries per second are reads and there are 4 read nodes, each handles $4000/4 = 1000$ reads per second and the writer handles 1000 writes. Adding read nodes helps reads only; more write capacity needs partitioning (**sharding**).

## Common mistakes

- Saying clusters and grids are the same. A cluster is tightly coupled and similar hardware.
- Assuming two nodes can safely vote. With two, a network split gives a tie; use a third vote.

## Exam notes

**Memorise**

- [ ] Multiple instances operated as one
- [ ] Server, database, large dataset clusters; load balanced and HA

**Likely questions**

1. **What keeps cluster nodes aware of one another?**
   Cluster management middleware and heartbeats.
2. **Which cluster type suits parallel data processing?**
   Large dataset cluster.
