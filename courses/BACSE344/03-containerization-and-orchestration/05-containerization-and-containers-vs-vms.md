---
title: "Containerization and Containers versus Virtual Machines"
summary: "Operating system level virtualization and how it differs from virtual machines."
---

# Containerization and Containers versus Virtual Machines

## The idea in plain language

A virtual machine is a whole house with its own plumbing. A container is a flat in an apartment block: private rooms, shared foundations. The shared foundation is the host operating system kernel.

## Definition

**Containerisation** is a virtualisation technology used to deploy and run applications and cloud services without needing a virtual server for each one. A **container** is an isolated user space that packages an application with its libraries and dependencies and shares the host's OS kernel.

A **container engine** (runtime) creates containers from **container images**, which are read-only templates built from a definition file.

## How Linux isolates containers

| Kernel feature | Gives |
|---|---|
| **Namespaces** | A private view of processes, network, mounts, users, hostname |
| **Control groups (cgroups)** | Limits on CPU, memory and I/O |
| **Union file systems** | Layered images with a thin writable layer |

## Architecture compared

```mermaid
flowchart TD
    subgraph VMs["Virtual machines"]
        A1["App and libs"] --> G1["Guest OS"]
        A2["App and libs"] --> G2["Guest OS"]
        G1 --> HV["Hypervisor"]
        G2 --> HV
        HV --> H1["Hardware"]
    end
    subgraph CTs["Containers"]
        B1["App and libs"] --> E["Container engine"]
        B2["App and libs"] --> E
        E --> OS["Host OS kernel"]
        OS --> H2["Hardware"]
    end
```

## Comparison

| Point | Virtual machine | Container |
|---|---|---|
| Virtualises | Hardware | Operating system |
| OS | Each has a full guest OS | Shares host kernel |
| Size | Gigabytes | Often megabytes |
| Start | Tens of seconds to minutes | Seconds or less |
| Density | Lower | Higher |
| Isolation | Stronger | Weaker (shared kernel) |
| Different OS kinds | Yes | Must match the host kernel family |
| Portability | Image tied to hypervisor format | Standard images run on any compatible runtime |

The two are often combined: containers run inside VMs, so a provider isolates tenants with VMs and the tenant packs services with containers.

## Benefits and limits

Benefits: fast start and scaling, the same image in development and production, small footprint, good for microservices. Limits: a kernel flaw affects all containers; data in the writable layer is lost with the container, so use volumes.

## Worked example: density

A host has 64 GB RAM. An application needs 0.5 GB.

- As VMs, each with a 2 GB guest OS: $64/2.5 = 25.6$, so **25** instances.
- As containers with 0.02 GB overhead each: $64/0.52 = 123.1$, so **123** instances.

This ignores host overhead and CPU limits, but shows why containers pack more densely.

## A container's life

1. Write a definition file listing the base image, files and start command.
2. **Build** it into an image made of layers.
3. **Push** the image to a registry.
4. On any host, **pull** and **run** it: the engine creates namespaces and cgroups and adds a writable layer.
5. Stop and remove it; to change it, build a new image rather than editing the running one.

## When to prefer a VM

Choose a VM when the software needs a different operating system kernel or its own kernel modules, when tenants do not trust each other, or when a large old application expects a full machine.

## Worked example 2: start-up time and scaling

A spike needs 10 more instances. If a VM takes 60 s to boot and a container 2 s, with all started in parallel the extra capacity arrives 58 s sooner with containers. At 100 requests per second of unmet demand, that is about 5800 requests that would otherwise have waited or failed.

## Common mistakes

- Calling a container a lightweight VM and stopping there. It has no guest kernel.
- Claiming containers are as isolated as VMs.
- Storing database files in the container's writable layer.

## Exam notes

**Memorise**

- [ ] Namespaces, cgroups, layered images
- [ ] At least five points of VM versus container

**Likely questions**

1. **Why do containers start faster?**
   No guest OS has to boot; it is just processes on the running kernel.
2. **Which kernel feature limits memory?**
   Control groups.
3. **Can a Windows container run directly on a Linux kernel?**
   No.
