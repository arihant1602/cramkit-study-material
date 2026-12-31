---
title: "Service Load Balancing and Load Balanced Virtual Server Instances"
summary: "Balancing copies of a cloud service, and balancing virtual servers across physical hosts."
---

# Service Load Balancing and Load Balanced Virtual Server Instances

## Service load balancing architecture

### The idea in plain language

Do not copy the whole server if only one busy service needs more. Run several copies of that **service** and share the requests among them.

### Definition

The service load balancing architecture is a specialised variation of workload distribution, **geared to scaling cloud service implementations**. Redundant deployments of cloud services are created, with a load balancing system to distribute the workload dynamically.

The duplicate implementations are organised into a **resource pool**, and the load balancer is placed either as an external component or built into the hosts.

### Two placements

| Placement | How it works |
|---|---|
| **Independent load balancer** | A separate component in front, intercepting messages and forwarding them |
| **Built in** | One instance holds the primary balancing logic and redistributes to neighbours |

```mermaid
flowchart LR
    C["Consumers"] --> LB["Load balancer"]
    LB --> S1["Service copy on VM 1"]
    LB --> S2["Service copy on VM 2"]
    LB --> S3["Service copy on VM 3"]
    M["Usage monitor"] -.-> LB
```

Other mechanisms: cloud usage monitor (load and response times), resource cluster (active-active), resource replication.

### Worked example: surviving a failure

A service gets 1200 rps. Each copy can handle 500.

| Copies | Load each | After one fails |
|---|---|---|
| 3 | 400 | 600 (over the limit) |
| 4 | 300 | 400 (fine) |

Four copies are needed for N+1.

### In Kubernetes

A Deployment gives the replicated copies and a **Service** of type ClusterIP or LoadBalancer distributes connections across the ready pods.

## Load balanced virtual server instances architecture

### The idea in plain language

If virtual machines are started wherever it was convenient, one physical host gets crowded while its neighbour is empty. This architecture keeps the hosts evenly loaded.

### Definition

The load balanced virtual server instances architecture establishes a **capacity watchdog system** that dynamically calculates virtual server instances and their associated workloads before distributing the processing across the available **physical server hosts**.

The balancing is between physical servers, not between service copies.

### Components of the capacity watchdog system

| Component | Role |
|---|---|
| **Capacity watchdog cloud usage monitor** | Tracks physical and virtual server usage and reports significant fluctuations to the capacity planner |
| **Live VM migration program** | Moves a running virtual server between hosts |
| **Capacity planner** | Decides dynamically where servers should go and triggers migration |

The monitor works with a resource management system; shared storage holds VM disks so migration is possible.

```mermaid
sequenceDiagram
    participant M as Watchdog monitor
    participant P as Capacity planner
    participant G as Live migration program
    participant H as Hosts
    H-->>M: Usage data
    M->>P: Host A is overloaded
    P->>G: Move VM to host B
    G->>H: Live migrate
```

### Worked example: rebalancing

Three hosts have 16 cores each. The threshold is 80% (12.8 cores).

| Host | VM loads (cores) | Total | Use |
|---|---|---|---|
| A | 6, 5, 4 | 15 | 94% |
| B | 3, 2 | 5 | 31% |
| C | 4, 4 | 8 | 50% |

A is over the threshold. The planner moves the 4 core VM from A to B:

| Host | Total | Use |
|---|---|---|
| A | 11 | 69% |
| B | 9 | 56% |
| C | 8 | 50% |

All are under 80%. In AWS or VMware the equivalent idea appears as automated placement, for example VMware DRS.

## Common mistakes

- Confusing it with balancing virtual servers across physical hosts, which is a separate architecture.
- Not removing unhealthy copies.
- Mixing this up with service load balancing.
- Forgetting shared storage and live migration.
- Migrating on every small fluctuation, which costs bandwidth.

## Exam notes

**Memorise**

- [ ] Redundant service deployments plus balancing
- [ ] External versus built in balancer
- [ ] Capacity watchdog: monitor, live migration program, capacity planner

**Likely questions**

1. **What is scaled here?**
   Cloud service implementations.
2. **Which monitor supports it?**
   A cloud usage monitor tracking load and response time.
3. **What is balanced here?**
   Virtual server instances across physical hosts.
4. **What enables moving a running VM?**
   Live migration with shared storage and hardware independence.
