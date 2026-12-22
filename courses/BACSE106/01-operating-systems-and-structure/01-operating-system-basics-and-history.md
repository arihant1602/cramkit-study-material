---
title: "Operating System Basics and History"
summary: "What an operating system is, the roles it plays, how dual mode protects it, and how operating systems evolved from serial processing to cloud and mobile."
---

# Operating System Basics and History

An **operating system (OS)** is the program that sits between your programs and the hardware. It shares the CPU, memory, disks and devices among programs, and it stops one program from damaging another.

A common definition: the OS is a **resource manager** and a **control program**. The part that is always running is the **kernel**. System programs and applications run on top of it.

```mermaid
flowchart TB
    U["Users"] --> A["Application programs: browser, editor, compiler"]
    A --> S["System programs and libraries: shell, C library"]
    S --> K["Kernel: scheduling, memory, files, devices, protection"]
    K --> H["Hardware: CPU, memory, disk, I/O devices"]
```

---

## 1. Goals and Roles

| Goal | Meaning | Who cares most |
| :--- | :--- | :--- |
| Convenience | Programs are easy to write and run | PC and phone users |
| Efficiency | Hardware is kept busy and shared well | Servers, mainframes |
| Ability to evolve | New hardware and services can be added | Vendors and developers |

| Role | What the OS does | Example |
| :--- | :--- | :--- |
| Resource allocator | Decides who gets what, and when | Two programs want the printer |
| Control program | Prevents errors and misuse | A program writing into kernel memory is killed |
| Extended machine | Hides ugly hardware behind clean abstractions | You write to a **file**, not to disk sectors |

The main abstractions:

| Hardware | Abstraction |
| :--- | :--- |
| CPU | Process and thread |
| Physical memory | Address space (virtual memory) |
| Disk blocks | File and directory |
| Network card | Socket |

---

## 2. Multiprogramming, Multitasking and Modes

**Multiprogramming:** keep several programs in memory. When one waits for I/O, run another.

**Multitasking (time sharing):** switch so often that every user feels they have the machine.

### Worked example: why multiprogramming helps

If each job waits for I/O a fraction $p$ of the time, and $n$ jobs are independent, the CPU is idle only when all of them wait:

$$\text{CPU utilisation} = 1 - p^n$$

This is a simple model (real jobs are not fully independent). With $p = 0.8$:

| Jobs in memory n | Utilisation 1 - 0.8^n |
|:---:|:---:|
| 1 | 20.0% |
| 2 | 36.0% |
| 3 | 48.8% |
| 5 | 67.2% |
| 10 | 89.3% |

One job uses 20% of the CPU. Five jobs use about two thirds of it.

### Dual-mode operation

The CPU has a **mode bit**.

| Mode | Runs | Privileged instructions |
| :--- | :--- | :---: |
| User | Applications | Not allowed |
| Kernel | OS code | Allowed |

- A **system call**, **interrupt** or **exception** switches to kernel mode.
- A return instruction switches back to user mode.
- Privileged instructions include I/O control, setting the timer, changing memory maps and disabling interrupts.

A **timer** interrupt is set before a user program runs, so the kernel always gets the CPU back, even from an infinite loop.

---

## 3. History of Operating Systems

| Stage | How work was run | Problem it solved | Problem left |
| :--- | :--- | :--- | :--- |
| Serial processing (1940s) | One programmer used the bare machine at a time | None, there was no OS | Setup time wasted the machine |
| Simple batch (1950s) | A **resident monitor** ran queued jobs one after another | Less manual setup | CPU idle during I/O |
| Spooling | Slow card and printer I/O buffered on disk | Devices and CPU overlap | Still one job computing |
| Multiprogramming (1960s) | Several jobs in memory, switch on I/O wait | CPU kept busy | No interaction |
| Time sharing (1960s to 1970s) | Time slices for many terminal users (CTSS, Multics, UNIX) | Fast response | Protection and scheduling get complex |
| Personal computers (1970s to 1990s) | One user, GUI (CP/M, MS-DOS, Mac OS, Windows) | Convenience | Early ones had weak protection |
| Distributed and networked | Many machines cooperate | Sharing and reliability | Failures and security |
| Mobile and embedded | Android, iOS, small RTOS kernels | Battery, touch, sensors | Tight resources |
| Cloud and virtualised | Virtual machines and containers on large clusters | Elastic sharing of hardware | Isolation and management |

### Types of operating system

| Type | Key property | Example use |
| :--- | :--- | :--- |
| Batch | No user interaction | Payroll run |
| Time sharing | Low response time | Shared Linux server |
| Distributed | Several computers look like one system | Cluster storage |
| Network OS | Each machine keeps its own identity, shares over a network | File and print server |
| Real time, hard | A missed deadline is a failure | Airbag controller |
| Real time, soft | A missed deadline lowers quality | Video playback |
| Embedded | Built into a device | Washing machine |

---

## 4. Worked Example: Batch Against Multiprogramming

Two jobs. Each needs 4 ms CPU, then 6 ms I/O on its own device, then 4 ms CPU.

**Batch (one after the other):** each job takes $4 + 6 + 4 = 14$ ms, so the total is 28 ms. CPU busy time is 16 ms.

$$\text{Utilisation} = 16/28 = 57.1\%$$

**Multiprogramming:**

| Time (ms) | CPU runs | Job A | Job B |
| :---: | :---: | :--- | :--- |
| 0 to 4 | A | computing | waiting for CPU |
| 4 to 8 | B | I/O (4 to 10) | computing |
| 8 to 10 | idle | I/O | I/O (8 to 14) |
| 10 to 14 | A | computing, then done | I/O |
| 14 to 18 | B | done | computing, then done |

The total is 18 ms. $\text{Utilisation} = 16/18 = 88.9\%$.

---

## Common Mistakes

- **"The OS is the GUI."** The GUI is a system program. The kernel works without it.
- **Mixing up multiprogramming and multiprocessing.** Multiprogramming: many programs in memory, possibly one CPU. Multiprocessing: more than one CPU.
- **Thinking kernel mode means the root user.** Root is a user identity. Kernel mode is a CPU state. A root program still runs in user mode.
- **Calling a real-time system "a fast system".** It is one that meets deadlines predictably.

---

## Exam notes

**Memorise**

- OS = resource allocator + control program + extended machine.
- Kernel = the part always in memory.
- Evolution: serial, batch, spooling, multiprogramming, time sharing, personal, distributed, mobile, cloud.
- Utilisation model: $1 - p^n$.

**Likely questions**

1. **Differentiate multiprogramming and time sharing.**
   - Multiprogramming switches on waits to raise CPU use. Time sharing also switches on a timer to give short response time.

2. **Why is dual mode needed?**
   - So user programs cannot run privileged instructions and harm the system.

3. **What is spooling?**
   - Buffering I/O for a slow device on disk so the CPU and device work in parallel.

4. **Hard against soft real time?**
   - Hard: deadlines must always be met. Soft: occasional misses are tolerated.
