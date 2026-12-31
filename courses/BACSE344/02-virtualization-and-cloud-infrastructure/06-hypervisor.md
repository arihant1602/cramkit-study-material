---
title: "Hypervisor"
summary: "The software that creates and runs virtual machines, its two types and the VIM."
---

# Hypervisor

## The idea in plain language

The **hypervisor** is the referee between virtual machines and the real hardware. It hands out CPU time and memory and stops one VM from touching another.

## Definition

The hypervisor mechanism is a fundamental part of virtualisation infrastructure, mainly used to **generate virtual server instances of a physical server**. A hypervisor is generally limited to one physical server and can therefore create virtual images only of that server. It can assign them only from resource pools on the same underlying host.

It can increase and decrease a virtual server's capacity, and shut it down. It is also called a **Virtual Machine Monitor (VMM)**.

## The two types

```mermaid
flowchart TD
    subgraph T1["Type 1 (bare metal)"]
        A1["Guest VMs"] --> H1["Hypervisor"]
        H1 --> HW1["Hardware"]
    end
    subgraph T2["Type 2 (hosted)"]
        A2["Guest VMs"] --> H2["Hypervisor application"]
        H2 --> OS2["Host operating system"]
        OS2 --> HW2["Hardware"]
    end
```

| Point | Type 1 | Type 2 |
|---|---|---|
| Runs on | Hardware | A host OS |
| Performance | Better | More overhead |
| Attack surface | Smaller | Includes the host OS |
| Use | Data centres and clouds | Desktops, testing |
| Examples | VMware ESXi, Xen, Microsoft Hyper-V | VirtualBox, VMware Workstation |

KVM is a Linux kernel module that turns Linux itself into a hypervisor; it is usually classed as type 1.

## How CPU virtualisation works

Guest code runs directly on the CPU for normal instructions. When it issues a **sensitive** instruction (changing page tables, talking to devices), control passes to the hypervisor (**trap and emulate**), which performs it safely and returns. VT-x and AMD-V add a mode for this in hardware.

Memory has two translations: guest virtual to guest physical, then guest physical to host physical. Hardware support (EPT, NPT) speeds this.

## The VIM

Because one hypervisor manages one host, a **Virtualised Infrastructure Manager** controls a range of hypervisors across hosts: placing VMs, migrating them and reporting capacity.

## Worked example 1: CPU time sharing

Four vCPUs from different VMs are runnable on one physical core. The hypervisor gives weights 4, 2, 1 and 1. In one second the shares are proportional to weight (total 8):

| VM | Weight | CPU time |
|---|---|---|
| A | 4 | 500 ms |
| B | 2 | 250 ms |
| C | 1 | 125 ms |
| D | 1 | 125 ms |

If C and D are idle, A and B split the whole second 4:2, giving about 667 ms and 333 ms. Unused shares are not wasted (unless a hard cap is set).

## Worked example 2: overhead

A task takes 100 s on bare metal. Under a hypervisor with 5% extra execution time it takes $100 \times 1.05 = 105$ s. A host that does 1000 such tasks in a period on bare metal does about $1000 / 1.05 \approx 952$ when virtualised.

## What the hypervisor shares out

| Resource | Technique |
|---|---|
| CPU | Time slicing with weights, reservations and limits |
| Memory | Allocation per VM; ballooning and page sharing to reclaim |
| Disk | Virtual disk files or volumes |
| Network | Virtual switch connecting virtual network cards |

## Security of the hypervisor

It controls every guest, so a flaw in it affects all of them. Keep it patched, keep its management network separate, turn off unused virtual devices and restrict who can use the VIM. A guest breaking out to the hypervisor is called **VM escape**.

## Common mistakes

- Saying a single hypervisor can build a VM from the resources of two hosts.
- Calling VirtualBox type 1.
- Confusing the hypervisor (one host) with the VIM (many hosts).

## Exam notes

**Memorise**

- [ ] Creates VMs on one physical server
- [ ] Type 1 and type 2 with examples
- [ ] Trap and emulate; role of VIM

**Likely questions**

1. **Which hypervisor type is used in public clouds?**
   Type 1.
2. **What is the other name for a hypervisor?**
   Virtual machine monitor.
3. **What happens on a privileged guest instruction?**
   It traps to the hypervisor, which emulates it.
