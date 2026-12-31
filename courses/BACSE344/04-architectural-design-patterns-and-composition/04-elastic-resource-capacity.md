---
title: "Elastic Resource Capacity Architecture"
summary: "Dynamically adding and reclaiming CPU and RAM for virtual servers."
---

# Elastic Resource Capacity Architecture

## The idea in plain language

Instead of adding more servers, make the running one bigger while it is busy, then take the extra back.

## Definition

The elastic resource capacity architecture is primarily about the **dynamic provisioning of virtual servers**, using a system that **allocates and reclaims CPUs and RAM** in immediate response to the fluctuating processing needs of hosted IT resources.

## How it works

1. Resource pools are used by scaling technology that interacts with the hypervisor or VIM to get and return CPU and RAM.
2. Runtime processing of the virtual server is monitored, so capacity is added **before** capacity thresholds are reached.
3. An **intelligent automation engine** (script or workflow) holds the scaling logic and sends requests to the VIM.
4. When demand drops, the resources go back to the pool.

```mermaid
flowchart LR
    VS["Virtual server"] --> M["Usage monitor"]
    M --> E["Intelligent automation engine"]
    E --> V["VIM"]
    V --> P[("CPU and RAM pools")]
    P --> VS
```

Other mechanisms: cloud usage monitor, pay-per-use monitor, resource replication (some allocation changes need the VM to be restarted or copied).

**Ballooning** is one way a hypervisor reclaims memory from a guest: a driver inside the guest claims pages, which the hypervisor can then use elsewhere.

## Worked example: vCPU allocation by hour

Rule: allocate $\lceil \text{busy cores}/0.75 \rceil$ vCPUs.

| Hour | Busy cores | vCPUs allocated |
|---|---|---|
| 1 | 1.0 | 2 |
| 2 | 1.8 | 3 |
| 3 | 2.7 | 4 |
| 4 | 3.9 | 6 |
| 5 | 1.1 | 2 |

Elastic use is $2+3+4+6+2 = 17$ vCPU-hours. A fixed 6 vCPU server uses 30. At Rs 3 per vCPU-hour that is Rs 51 against Rs 90, a saving of about 43%.

## Elastic capacity versus dynamic horizontal scaling

| Point | Elastic resource capacity | Horizontal scaling |
|---|---|---|
| Unit added | CPU and RAM | Whole instances |
| Ceiling | One host | Many hosts |
| Application change | None | Must be distributable |

## Worked example 2: how early to add CPU

A server has 4 vCPUs and demand grows by 0.5 busy cores per minute. Adding a vCPU takes 2 minutes, so demand rises by 1 core while waiting. To stay within 4 cores, the engine must request more capacity when busy cores reach $4 - 1 = 3$, which is 75% utilisation.

## Advantages and limits

It needs no change to the application and no load balancer, so it suits databases and older software. It cannot protect against failure of the server, so combine it with a failover design when availability matters.

## Flow as a sequence

```mermaid
sequenceDiagram
    participant S as Virtual server
    participant E as Automation engine
    participant V as VIM
    S->>E: Usage at 75 percent
    E->>V: Add 1 vCPU
    V->>S: Hot add vCPU
    S->>E: Usage low for a while
    E->>V: Remove 1 vCPU
    V->>S: Reclaim
```

## Common mistakes

- Saying it adds servers behind a load balancer.
- Ignoring that not every OS or app uses hot-added CPU or memory.

## Exam notes

**Memorise**

- [ ] Allocates and reclaims CPU and RAM
- [ ] Intelligent automation engine; VIM and pools

**Likely questions**

1. **What is the engine's role?**
   Applies scaling rules and instructs the VIM.
2. **One limit of this approach?**
   Capped by the physical host's capacity.
