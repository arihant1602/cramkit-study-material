---
title: "Data Analytics in the Fog Architecture"
summary: "Layered architecture for fog big data analytics, functions of a fog node, the processing pipeline and sizing it."
---

# Data Analytics in the Fog Architecture

## The idea in plain language

This topic is about **where each analytics job sits** in the architecture and what is inside a fog node so it can do the job.

## Layered architecture

```mermaid
flowchart TB
    subgraph IoT["IoT layer"]
        S["Sensors, cameras, meters"]
    end
    subgraph Fog["Fog layer"]
        G["Ingest: protocol adapters and message broker"]
        P["Stream engine: filter, aggregate, detect"]
        DB["Short-term store"]
        M["Model inference"]
    end
    subgraph Cloud["Cloud layer"]
        B["Batch processing and data lake"]
        T["Model training"]
        V["Dashboards"]
    end
    S --> G --> P
    P --> DB
    P --> M
    P --> B
    B --> T
    T --> M
    B --> V
```

## Functions of a fog node

| Function | Purpose |
|---|---|
| Communication and protocol translation | Talk to many devices |
| Data processing | Clean, filter, aggregate |
| Analytics | Rules and ML inference |
| Storage | Buffer and cache |
| Management | Deploy and monitor services |
| Security | Authentication, encryption |

## The pipeline

1. **Ingest** messages.
2. **Validate and clean**.
3. **Process** windows and join streams.
4. **Act** on urgent events.
5. **Forward** summaries.
6. **Learn** in the cloud and push models back.

A small prototype typically uses devices such as Raspberry Pi boards as fog nodes and a distributed framework such as Hadoop or Spark, which shows both the promise and the limits of small hardware: performance improves with more nodes, but memory and network become bottlenecks.

## Sizing: can the node keep up?

A node is stable only if the arrival rate is below its service rate. **Utilisation** $\rho = \lambda / \mu$ must be less than 1.

**Example.** 200 sensors send 5 messages per second: $\lambda = 1000$ per second. One message takes 0.6 ms of CPU: $\mu = 1667$ per second per core. $\rho = 0.6$ on one core, fine. If processing grows to 1.5 ms, $\rho = 1.5$, so at least two cores are needed (ρ = 0.75 each, assuming the load splits evenly).

## Sizing: storage

At 1000 messages per second of 100 bytes, one day is $1000 \times 100 \times 86400 = 8.64$ GB. A node with 16 GB free for data can hold under two days, so set a retention rule.

## Worked example: bandwidth after analytics

A node receives 800 kbps and forwards only events: 2% of messages plus a 4 kbps summary stream.

$$0.02 \times 800 + 4 = 20 \text{ kbps}, \quad \text{a reduction of } 97.5\%$$

## Design trade-offs

| Choice | Gain | Cost |
|---|---|---|
| Larger window | More stable statistics | Slower detection |
| More fog processing | Less traffic | More node hardware |
| Longer local retention | Works through long outages | Storage and privacy risk |

## Scaling out across nodes

When one node is not enough, a stream engine partitions the data by key, for example by sensor number, so that each node handles a share and keeps the state for its own keys. Doubling the nodes does not exactly double the throughput, because coordination and data shuffling cost something.

**Speedup example:** a job takes 60 s on one small board and 20 s on four. The speedup is $60/20 = 3$ and the efficiency is $3/4 = 75\%$.

## Failure handling in the pipeline

Buffer incoming messages in the broker until they are processed, checkpoint window state periodically, and queue outgoing summaries while the cloud is unreachable. Without this, a restart silently loses data.

## Worked example: end-to-end alert time

An event must be detected within a 1 s window. Ingest takes 20 ms, the window closes on average 500 ms after the event (at most 1000 ms), processing takes 30 ms and the command takes 20 ms. The average delay is $20 + 500 + 30 + 20 = 570$ ms and the worst case 1070 ms. The window dominates, so shrinking it to 200 ms gives a worst case of 270 ms. A rule that acts on single readings avoids the window altogether but is noisier.

## Common mistakes

- Drawing cloud-only analytics and calling it fog.
- Forgetting the feedback path that updates models.
- Ignoring utilisation: an overloaded node adds unbounded delay.

## Exam notes

**Memorise**

- [ ] IoT, fog, cloud layers and their jobs
- [ ] Pipeline stages; $\rho = \lambda/\mu < 1$

**Likely questions**

1. **Draw the fog analytics architecture.**
   As above, with ingest, stream processing, storage and inference in the fog.
2. **What goes to the cloud?**
   Events, summaries and training samples.
3. **Is a node stable with 400 arrivals and 500 service rate?**
   Yes, utilisation 0.8.
