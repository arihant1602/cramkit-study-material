---
title: "Virtual Server"
summary: "The virtual server mechanism, its images, lifecycle and how it is provisioned."
---

# Virtual Server

## The idea in plain language

A **virtual server** (virtual machine) is a software computer. It has virtual CPUs, memory, disks and network cards, runs its own OS, and can be created in minutes from a template.

## Definition

A virtual server is a form of virtualisation software that **emulates a physical server**. Providers use it to share one physical server among several consumers by giving each an individual instance. It is the most fundamental building block of cloud environments.

## How it is built

A **virtual server image** is a pre-configured template containing an OS and often software. The VIM uses it to create instances.

```mermaid
sequenceDiagram
    participant C as Consumer
    participant P as Self service portal
    participant V as VIM
    participant H as Hypervisor
    C->>P: Choose size and image
    P->>V: Provision request
    V->>H: Create VM from image
    H-->>V: VM running
    V-->>C: Address and credentials
```

## Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Running
    Running --> Stopped
    Stopped --> Running
    Running --> Terminated
    Stopped --> Terminated
    Terminated --> [*]
```

A **stopped** server keeps its disk (you usually still pay for storage) but not its CPU. A **terminated** server is gone, and its temporary (instance) storage is lost.

## AWS names

| Concept | Amazon EC2 |
|---|---|
| Image | AMI (Amazon Machine Image) |
| Size | Instance type, for example general purpose or compute optimised families |
| Persistent disk | EBS volume |
| Temporary disk | Instance store |
| Startup script | User data |
| Purchase options | On-demand, Reserved or Savings Plans, Spot |

## Virtual server versus physical server

| Point | Physical | Virtual |
|---|---|---|
| Provisioning time | Days to weeks | Seconds to minutes |
| Resizing | Swap hardware | Change setting, often with restart |
| Movement | Physical transport | Migration over the network |
| Utilisation | Often low | Higher through sharing |
| Isolation | Complete | Enforced by hypervisor |

## Worked example: cost of purchase options

A server must run for a year (8760 hours). Assume Rs 10 per hour on demand, a 40% discount for a one year commitment, and 70% for spot.

| Option | Hourly | Yearly | Note |
|---|---|---|---|
| On demand | Rs 10 | $10 \times 8760 = 87600$ | No commitment |
| Committed | Rs 6 | $6 \times 8760 = 52560$ | Paid even if unused |
| Spot | Rs 3 | $3 \times 8760 = 26280$ | Can be interrupted |

The commitment beats on demand only if the server would run more than $52560 / 10 = 5256$ hours, which is 60% of the year. A server used 8 hours a day for 250 days (2000 hours) costs Rs 20,000 on demand, far less than committing.

> [!WARNING]
> Discount rates here are example values. Real discounts vary by provider, size and term.

## Sizing and scaling a virtual server

Pick the size from measured use: CPU bound work (encoding) wants compute optimised types, databases and caches want memory optimised types, and small spiky services suit burstable types, which earn CPU credits while idle and spend them under load.

**Snapshot** and **image** differ: a snapshot is a point in time copy of a disk, while an image is a bootable template (which may be built from snapshots) used to launch new servers.

## Worked example 2: replacing rather than repairing

A web server image takes 3 minutes to boot and configure. Instead of logging in to patch 10 servers, build a new image and replace them two at a time. That is 5 batches, about 15 minutes, with 8 servers serving throughout, and every server ends up identical. This is called **immutable infrastructure**.

## Common mistakes

- Thinking stop and terminate are the same.
- Keeping important data on temporary instance storage.
- Using spot instances for work that cannot survive interruption.

## Exam notes

**Memorise**

- [ ] Virtual server emulates a physical server; created from an image by the VIM
- [ ] Image, instance type, persistent and temporary storage

**Likely questions**

1. **What is a virtual server image?**
   A template containing the OS and software used to create virtual servers.
2. **Which purchase option suits fault tolerant batch jobs?**
   Spot.
