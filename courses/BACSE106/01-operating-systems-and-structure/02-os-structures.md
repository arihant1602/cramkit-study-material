---
title: "OS Structures"
summary: "Simple, monolithic, layered, microkernel, modular and hybrid kernel designs, with their trade-offs and examples."
---

# OS Structures

An OS is very large. Its **structure** decides how it is split into parts, which parts run in kernel mode, and how the parts talk to each other.

The central trade-off: **speed** (parts call each other directly) against **isolation** (a fault in one part cannot break the others).

---

## 1. Simple Structure

MS-DOS was written to give the most function in little memory.

- Interfaces and levels were not well separated.
- Applications could reach the hardware directly.
- One faulty program could crash the whole machine.

---

## 2. Monolithic

All core services (scheduler, memory manager, file systems, drivers, network stack) live in **one kernel program** in **one address space**, all in kernel mode.

```mermaid
flowchart TB
    APP["User programs"] --> SCI["System call interface"]
    SCI --> K["One kernel: scheduler, memory, file systems, drivers, network"]
    K --> HW["Hardware"]
```

- **Good:** very fast. A file system calling the memory manager is just a function call.
- **Bad:** a bug in any driver can crash everything. Large and hard to maintain.
- **Examples:** traditional UNIX, Linux (with modules).

---

## 3. Layered

The OS is divided into layers. Layer $k$ uses only the services of layers below it. Layer 0 is hardware and the top layer is the user interface.

```mermaid
flowchart TB
    L5["Layer 5: user programs"] --> L4["Layer 4: I/O buffering"]
    L4 --> L3["Layer 3: operator console"]
    L3 --> L2["Layer 2: memory management"]
    L2 --> L1["Layer 1: CPU scheduling"]
    L1 --> L0["Layer 0: hardware"]
```

The layer order above follows the classic THE system.

- **Good:** easy to debug bottom up. If layers below $k$ are verified, a new error lies in layer $k$.
- **Bad:** hard to decide the order (disk driver and memory manager may need each other). Each layer adds call overhead.

---

## 4. Microkernel

Keep only the essentials in the kernel: **address spaces, threads and scheduling, and inter-process communication (IPC)**. File systems, drivers and network stacks run as **user-mode servers**.

```mermaid
flowchart TB
    APP["Application"] -->|"request message"| IPC["Microkernel: IPC, scheduling, basic memory"]
    IPC --> FS["File server, user mode"]
    IPC --> DRV["Device driver, user mode"]
    IPC --> NET["Network server, user mode"]
    IPC --> HW["Hardware"]
```

- **Good:** reliable (a crashed server can be restarted), secure (little code in kernel mode), easy to extend and port.
- **Bad:** slower, since a request needs messages and mode switches.
- **Examples:** Mach, MINIX 3, QNX, L4 family.

### Worked example: counting mode switches for one file read

| Step | Monolithic | Microkernel |
| :---: | :--- | :--- |
| 1 | App traps into kernel | App sends message (trap into kernel) |
| 2 | File system code calls driver code directly | Kernel switches to file server (to user mode) |
| 3 | Return to app | File server sends message to driver (trap) |
| 4 | | Kernel switches to driver (to user mode) |
| 5 | | Driver replies (trap), kernel resumes file server |
| 6 | | File server replies (trap), kernel resumes app |
| **User to kernel crossings** | **1** | **4** |

This simplified path ignores the hardware interrupt. It shows where the overhead comes from.

---

## 5. Modular (Loadable Kernel Modules)

The kernel has a core, and extra parts are **loaded and removed at run time**: drivers, file systems, protocols.

- Modules run in kernel mode, so calls are direct and fast.
- Any module may call any exported function, which is more flexible than layers.
- A faulty module can still crash the system.
- **Examples:** Linux, Solaris.

### A minimal Linux module

This is shown to explain the idea. It needs the kernel headers and is not built here.

```c
/* not runnable as a normal program: a Linux kernel module */
#include <linux/init.h>
#include <linux/module.h>

static int __init hello_init(void) { pr_info("hello: loaded\n"); return 0; }
static void __exit hello_exit(void) { pr_info("hello: removed\n"); }

module_init(hello_init);
module_exit(hello_exit);
MODULE_LICENSE("GPL");
```

It would be loaded with `insmod`, listed with `lsmod` and removed with `rmmod`.

---

## 6. Hybrid Systems

Real systems mix designs.

| System | Mix |
| :--- | :--- |
| Linux | Monolithic, plus loadable modules |
| Windows | Mostly monolithic for speed, with microkernel ideas such as user-mode subsystems |
| macOS and iOS (XNU) | Mach (scheduling, memory, IPC) plus BSD (files, networking) in one address space, plus I/O Kit drivers |
| Android | Linux kernel, then native libraries, runtime and framework layers above |

---

## 7. Comparison

| Property | Monolithic | Layered | Microkernel | Modular |
| :--- | :---: | :---: | :---: | :---: |
| Speed | High | Lower | Lowest | High |
| Fault isolation | Poor | Poor to fair | Good | Poor |
| Ease of extension | Poor | Fair | Good | Good |
| Ease of debugging | Hard | Easy | Fairly easy | Fair |
| Code in kernel mode | Large | Large | Small | Large |

### Worked example: choose a structure

| Need | Choice | Reason |
| :--- | :--- | :--- |
| Medical device where a driver crash must not stop the system | Microkernel | The driver is a restartable user process |
| High throughput web server | Monolithic with modules | Lowest call overhead |
| Teaching OS to be verified step by step | Layered | Each layer is tested on verified lower layers |

---

## Common Mistakes

- **"Modular means microkernel."** Modules run inside the kernel. Microkernel servers run outside it.
- **"Linux is a microkernel because it has modules."** Linux is monolithic.
- **"Layered systems allow calls both ways."** A layer calls only downward.
- **"Microkernels do nothing but IPC."** They also handle scheduling and basic memory management.

---

## Exam notes

**Memorise**

- Monolithic: fast, fragile. Layered: easy to debug, overhead. Microkernel: reliable, slower. Modular: flexible and fast.
- Microkernel essentials: IPC, scheduling, address spaces.

**Likely questions**

1. **Why is a microkernel more reliable?**
   - Most services run in user mode, so their failure does not crash the kernel.

2. **Main drawback of the layered approach?**
   - Defining layer order is difficult and every layer adds overhead.

3. **How do loadable modules differ from layers?**
   - Modules are loaded on demand and may call each other freely.

4. **Draw the microkernel structure.**
   - Applications and servers in user mode, a small kernel providing IPC below them, hardware at the bottom.
