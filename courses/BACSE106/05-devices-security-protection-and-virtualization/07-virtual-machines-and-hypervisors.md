---
title: "Virtualization, Virtual Machines and Hypervisors"
summary: "Why virtualize, virtual machine architectures, type 1 and type 2 hypervisors, trap and emulate, full virtualization, para virtualization and hardware assistance."
---

# Virtualization, Virtual Machines and Hypervisors

**Virtualization** presents software with a virtual copy of hardware, so several operating systems can share one physical machine. Each copy is a **virtual machine (VM)**.

| Term | Meaning |
| :--- | :--- |
| Host | the real machine |
| Guest | OS running inside a VM |
| Hypervisor or VMM | layer that creates and controls VMs |

---

## 1. Why Virtualize

- **Server consolidation:** many light servers on one machine.
- **Isolation:** a crash or attack stays in its VM.
- **Snapshots, cloning, live migration.**
- **Testing** several OSs, running old software.
- **Cloud computing** rents VMs.

### Worked example: consolidation

Ten servers each use 8% of an identical CPU: total demand $80\%$ of one machine. Keeping the peak under 70% per host needs $\lceil 80 / 70 \rceil = 2$ hosts instead of 10 (memory and peaks must also fit).

---

## 2. Types of Hypervisor

```mermaid
flowchart TB
    subgraph T1["Type 1: bare metal"]
        V1["VMs"] --> H1["Hypervisor"] --> W1["Hardware"]
    end
    subgraph T2["Type 2: hosted"]
        V2["VMs"] --> H2["Hypervisor application"] --> O2["Host OS"] --> W2["Hardware"]
    end
```

| Point | Type 1 | Type 2 |
| :--- | :--- | :--- |
| Runs on | hardware | a host OS |
| Performance | higher | lower |
| Use | data centres | desktops |
| Examples | VMware ESXi, Xen, Hyper-V | VirtualBox, VMware Workstation |

Linux **KVM** turns the Linux kernel into a hypervisor and is usually classed as type 1, though it runs inside a general OS.

Other forms: **programming language VMs** (JVM) and **emulators** (run code for another CPU, slower).

---

## 3. Trap and Emulate

The guest OS runs in a less privileged mode. A **privileged instruction** traps to the VMM, which performs it on the **virtual** state and returns.

**Problem:** classic x86 had **sensitive instructions that did not trap** (for example `POPF`), so plain trap and emulate did not work.

| Technique | How it solves it |
| :--- | :--- |
| Binary translation | VMM rewrites guest kernel code on the fly |
| Para virtualization | guest is modified to call the VMM |
| Hardware assistance (Intel VT-x, AMD-V) | a new guest mode where sensitive operations exit to the VMM |

---

## 4. Full Against Para Virtualization

| Point | Full virtualization | Para virtualization |
| :--- | :--- | :--- |
| Guest OS | unmodified | modified, uses **hypercalls** |
| Aware of VM? | no | yes |
| Performance | good with hardware help | good, especially for I/O |
| Portability | runs any OS for that CPU | needs ported guest |
| Examples | VMware, KVM, VirtualBox | Xen PV, virtio drivers in an HVM guest |

A **hypercall** is to a hypervisor what a system call is to a kernel.

---

## 5. Resource Management in the VMM

| Resource | Technique |
| :--- | :--- |
| CPU | virtual CPUs scheduled on real cores, possibly overcommitted |
| Memory | shadow or nested page tables, **ballooning**, page sharing |
| I/O | emulated devices, para virtual drivers, direct device assignment |

### Worked example: address translation with nested paging

Guest virtual to guest physical (guest page table), then guest physical to host physical (nested table).

With 4 KB pages: guest page table maps virtual page 3 to guest frame 7, and the nested table maps guest frame 7 to host frame 20. Virtual address $3 \times 4096 + 100 = 12388$ becomes host address $20 \times 4096 + 100 = 82020$.

### Worked example: overcommit

A host with 16 cores runs 10 VMs with 4 virtual CPUs each: $40/16 = 2.5$ virtual CPUs per core. It works while the VMs are mostly idle.

---

## Common Mistakes

- **Mixing up emulation and virtualization.**
- **"Type 2 runs directly on hardware."** Type 1 does.
- **"Para virtualization needs no change to the guest."** It does.

---

## Exam notes

**Memorise**

- Type 1 and type 2 with examples.
- Full against para.
- Trap and emulate.

**Likely questions**

1. **What is a hypervisor?**
   - Software that creates and manages virtual machines.

2. **What is a hypercall?**
   - A request from a para virtualized guest to the hypervisor.

3. **Why is hardware support useful?**
   - Sensitive operations exit to the VMM without rewriting code.

4. **Give two benefits of VMs.**
   - Consolidation and isolation.
