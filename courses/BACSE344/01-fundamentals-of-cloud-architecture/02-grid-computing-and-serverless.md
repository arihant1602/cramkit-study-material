---
title: "Grid Computing and Serverless"
summary: "Two ideas behind the cloud: pooling distributed machines for big jobs, and running code without managing servers."
---

# Grid Computing and Serverless

## Grid computing

### The idea

A university has hundreds of lab PCs idle at night. **Grid computing** joins many such computers, often in different places and owned by different groups, so that they work on one large job together.

### Definition

A computing grid is a platform in which computing resources are organised into one or more logical pools and collectively coordinated to provide a high performance distributed grid, sometimes called a "super virtual computer". Grid nodes are usually **heterogeneous** and **geographically dispersed**, and are **loosely coupled**.

### How it works

A **middleware** layer on the nodes does the coordination:

1. The job is split into independent tasks.
2. A scheduler finds nodes with spare capacity.
3. Input data is sent to them and tasks run.
4. Results are collected and combined; failed tasks are rescheduled.

```mermaid
flowchart LR
    U["User submits job"] --> S["Grid middleware and scheduler"]
    S --> A["Node A (lab PC)"]
    S --> B["Node B (department server)"]
    S --> C["Node C (partner site)"]
    A --> R["Combined result"]
    B --> R
    C --> R
```

### Grid versus cluster versus cloud

| Point | Cluster | Grid | Cloud |
|---|---|---|---|
| Coupling | Tight | Loose | Loose, service based |
| Location | Usually one site | Distributed | Provider data centres |
| Hardware | Similar | Mixed | Virtualised pools |
| Ownership | One organisation | Often several | Provider, rented by consumers |
| Access | Internal | Job submission | On demand self-service |
| Typical use | HA, parallel apps | Large scientific batch jobs | General purpose services |

Grid ideas that the cloud reused: network access, resource pooling, scalability and resiliency.

## Serverless

### The idea

**Serverless** does not mean there are no servers. It means the consumer never provisions or manages them. You upload a function; the provider runs it when an event arrives and charges for what it used.

### Definition and features

A serverless environment deploys application logic whose servers are provisioned, scaled and maintained by the provider. Function as a Service (FaaS), such as AWS Lambda, is the best known form. Features:

- **Event driven**: an HTTP request, file upload or queue message triggers it.
- **Stateless**: keep state in a database or object store.
- **Automatic scaling**, including to zero.
- **Pay per use**: requests and execution time times memory.

Limits: execution time caps (AWS Lambda allows up to 15 minutes), **cold starts** (delay while a new execution environment starts), and vendor lock-in.

## Worked example 1: grid speed-up

A rendering job has 1200 frames of 3 minutes each. One PC needs $1200 \times 3 = 3600$ minutes (60 hours). A grid of 50 PCs running at 80% efficiency (the rest lost to data transfer and scheduling) needs

$$T = \frac{3600}{50 \times 0.8} = 90 \text{ minutes}$$

so the speed-up is $3600/90 = 40$, not 50.

## Worked example 2: a serverless bill

A thumbnail function runs 3,000,000 times a month, 0.2 s each, with 0.5 GB of memory. Assume \$0.20 per million requests and \$0.0000166667 per GB-second (ignoring any free tier).

- GB-seconds: $3000000 \times 0.2 \times 0.5 = 300000$
- Compute: $300000 \times 0.0000166667 = 5.00$ dollars
- Requests: $3 \times 0.20 = 0.60$ dollars
- **Total: \$5.60**

Compare a small always-on VM at \$0.0416 per hour: $0.0416 \times 730 = 30.37$ dollars. One invocation costs about \$0.00000187, so the two are equal near $30.37/0.00000187 \approx 16.3$ million invocations a month (about 6 per second on average). Below that the function is cheaper; far above it the VM may be, if one VM can carry the load.

> [!WARNING]
> Cloud prices vary by region and change over time. Use the figures given in a question.

## Why grid did not replace the cloud

Grids suit jobs that can be queued and split. A web shop needs a server that answers now, for one owner, with a bill and a guarantee. The cloud added these: self-service, isolation between paying tenants, metering and SLAs. Grid middleware also had to cope with many different machines, while cloud providers standardise their hardware and virtualise it.

## Common mistakes

- Saying serverless has no servers.
- Treating grid and cloud as identical. Grid is mainly about running big jobs across shared resources; cloud is about rented, on-demand, metered services.
- Storing session data in a function's local memory and expecting it to persist.

## Exam notes

**Memorise**

- [ ] Grid: heterogeneous, dispersed, loosely coupled, middleware
- [ ] Serverless: event driven, stateless, auto scaling, pay per use, cold start

**Likely questions**

1. **What layer makes a grid work?**
   Middleware, which schedules, coordinates and manages nodes.
2. **What is a cold start?**
   The extra delay when a new execution environment must be created for a function.
3. **When is serverless a poor choice?**
   Long running, steady, heavy workloads, or ones that need local state or full OS control.
