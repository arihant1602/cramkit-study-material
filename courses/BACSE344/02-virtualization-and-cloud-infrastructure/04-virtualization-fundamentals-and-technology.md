---
title: "Virtualization: Fundamentals and Technology"
summary: "How physical resources become virtual ones, and the types of virtualization."
---

# Virtualization: Fundamentals and Technology

## The idea in plain language

A powerful server running one application is mostly idle. **Virtualisation** lets one physical machine pretend to be several independent computers, each with its own operating system.

## Definition

**Virtualisation** is the process of converting a physical IT resource into a virtual IT resource. Servers, storage, networks and power can all be virtualised.

The software layer that does it for servers is the **hypervisor** (virtualisation software). The physical machine is the **host**; each virtual machine is a **guest**.

## Key properties

| Property | Meaning |
|---|---|
| **Hardware independence** | The guest sees standard virtual hardware, so it can move between different physical hosts |
| **Server consolidation** | Many virtual servers share one physical server, raising utilisation |
| **Resource replication** | A virtual server is stored as files (a disk image), so it can be copied and cloned |
| **Isolation** | A crash or compromise in one VM should not affect others |

## Two ways to run it

| Point | Operating system based | Hardware based |
|---|---|---|
| Where the VM software sits | On a host OS | Directly on the hardware |
| Path to hardware | Through the host OS | Direct |
| Overhead | Higher | Lower |
| Example | VirtualBox, VMware Workstation | VMware ESXi, Xen |

## Virtualisation techniques

- **Full virtualisation**: the guest OS is unmodified and believes it has real hardware. Privileged instructions are trapped or translated.
- **Para-virtualisation**: the guest OS is modified to call the hypervisor directly (hypercalls). Faster, but needs a ported OS.
- **Hardware assisted virtualisation**: CPU extensions (Intel VT-x, AMD-V) let the hardware trap sensitive instructions.
- **OS level virtualisation**: containers share one kernel.

## Other resources

| Type | What is virtualised | Example |
|---|---|---|
| Storage | Many disks shown as one logical pool | SAN virtualisation, LVM |
| Network | Networks, switches and firewalls in software | VLAN, VXLAN, SDN |
| Desktop | A user desktop hosted centrally | VDI |

## Limits to plan for

- **Performance overhead**: the hypervisor uses CPU and memory.
- **Hardware compatibility** of the virtualisation software.
- **Portability** between different virtualisation platforms can be limited.
- **Management** complexity; a **Virtualised Infrastructure Manager** (VIM) coordinates many hosts.

## Worked example 1: consolidation

Twelve old servers, each 16 cores, average 12% CPU use. New hosts have 32 cores and should stay below 70% use.

- Demand: $12 \times 16 \times 0.12 = 23.04$ cores.
- Capacity per new host: $32 \times 0.70 = 22.4$ cores.
- Hosts needed: $\lceil 23.04/22.4 \rceil = 2$. Add one spare for failure (N+1): **3 hosts**.

If an old server draws 250 W and a new one 400 W, power falls from $12 \times 250 = 3000$ W to $3 \times 400 = 1200$ W.

## Worked example 2: overcommit

A host has 64 logical CPUs and 512 GB RAM, with 16 GB kept for the hypervisor. Each VM has 4 vCPUs and 16 GB. CPU may be overcommitted 4:1; memory not at all.

- CPU limit: $64 \times 4 / 4 = 64$ VMs.
- RAM limit: $\lfloor (512-16)/16 \rfloor = 31$ VMs.

The host takes **31** VMs: memory is the bottleneck.

## Hardware based virtualisation in the cloud

Public providers use hardware based virtualisation because it gives better performance and a smaller attack surface. Some run many functions on dedicated offload cards (for example the AWS Nitro system) so that almost all CPU and memory go to guests.

## Before virtualising, ask

- Does the workload need special hardware such as a GPU or a dongle?
- Is it very sensitive to disk or network latency?
- Do the software licences allow running in a VM?
- Will hosts have enough spare capacity to take over if one fails?

## Common mistakes

- Saying para-virtualisation runs an unmodified guest OS.
- Sizing hosts on average CPU alone and ignoring memory and peaks.
- Forgetting that consolidation puts many services behind one point of failure.

## Exam notes

**Memorise**

- [ ] Hardware independence, consolidation, replication, isolation
- [ ] Full, para, hardware assisted, OS level

**Likely questions**

1. **Which property allows live movement of a VM?**
   Hardware independence.
2. **One drawback of OS based virtualisation?**
   Overhead from passing through the host OS.
3. **What is server consolidation?**
   Running several virtual servers on one physical server to raise utilisation.
