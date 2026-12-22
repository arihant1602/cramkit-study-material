---
title: "Process Concepts, States and Scheduling"
summary: "What a process is, its memory layout and control block, the process state diagram, scheduling queues, the schedulers, and context switching."
---

# Process Concepts, States and Scheduling

A **program** is a passive file on disk. A **process** is a program **in execution**: its code plus everything needed to continue it (registers, memory, open files).

Running the same program twice gives two processes.

---

## 1. Process in Memory

```text
high address  +------------------+
              |      stack       |  local variables, return addresses (grows down)
              |        |         |
              |        v         |
              |                  |
              |        ^         |
              |        |         |
              |      heap        |  malloc, new (grows up)
              |      bss         |  uninitialised globals
              |      data        |  initialised globals
              |      text        |  machine code (read only)
low address   +------------------+
```

---

## 2. Process Control Block (PCB)

The kernel keeps one PCB for every process.

| Field | Contains |
| :--- | :--- |
| Process state | new, ready, running and so on |
| Process ID | PID and parent PID |
| Program counter | next instruction |
| CPU registers | saved when not running |
| Scheduling information | priority, queue pointers |
| Memory information | base and limit, or page table pointer |
| Accounting | CPU time used, limits |
| I/O status | open files, devices |

---

## 3. Process States

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Ready: admitted
    Ready --> Running: dispatch
    Running --> Ready: interrupt or preemption
    Running --> Waiting: I/O or event wait
    Waiting --> Ready: I/O or event done
    Running --> Terminated: exit
    Terminated --> [*]
```

| State | Meaning |
| :--- | :--- |
| New | being created |
| Ready | in memory, waiting for a CPU |
| Running | instructions are executing |
| Waiting (blocked) | waiting for an event |
| Terminated | finished |

Some texts add **suspended** states (suspended ready and suspended waiting) for processes swapped out to disk.

There is **no direct arrow from Waiting to Running**: after the event, the process must be chosen again.

### Worked example: trace one process

A process is created, runs, is preempted, runs again, reads a file, then finishes.

| Event | New state |
| :--- | :--- |
| `fork` | New |
| admitted | Ready |
| scheduler picks it | Running |
| timer interrupt | Ready |
| picked again | Running |
| calls `read`, data not in memory | Waiting |
| disk interrupt | Ready |
| picked | Running |
| calls `exit` | Terminated |

---

## 4. Scheduling Queues and Schedulers

- **Job queue:** all processes in the system.
- **Ready queue:** those in memory and ready, usually a linked list of PCBs.
- **Device (wait) queues:** one per device or event.

```mermaid
flowchart LR
    N["New process"] --> R["Ready queue"]
    R --> C["CPU"]
    C --> X["Exit"]
    C -->|"I/O request"| Q["I/O queue"]
    Q --> R
    C -->|"time slice used"| R
    C -->|"wait for child or event"| W["Event queue"]
    W --> R
```

| Scheduler | Chooses | How often | Controls |
| :--- | :--- | :--- | :--- |
| Long term (job) | which jobs enter memory | seldom | degree of multiprogramming |
| Short term (CPU) | which ready process runs | very often | CPU allocation |
| Medium term | which to swap out or in | sometimes | memory pressure |

A good long term choice mixes **I/O bound** processes (short CPU bursts) with **CPU bound** ones (long bursts).

---

## 5. Context Switch

Switching the CPU from process A to B:

1. Interrupt or system call enters the kernel.
2. Save A's registers and program counter into A's PCB.
3. Choose B.
4. Restore B's registers, switch the memory map.
5. Return to user mode in B.

The switch is **pure overhead**. It also cools the caches and TLB.

### Worked example: overhead

With a time slice $q$ and switch time $s$, the useful fraction is $q/(q+s)$. Take $s = 0.1$ ms.

| Time slice q (ms) | Useful CPU fraction |
|:---:|:---:|
| 0.1 | 50.00% |
| 1 | 90.91% |
| 4 | 97.56% |
| 10 | 99.01% |
| 100 | 99.90% |

---

## Common Mistakes

- **"A process is a program."** A program becomes a process when loaded and run.
- **Drawing Waiting to Running.** It must pass through Ready.
- **"Context switch and mode switch are the same."** A system call changes mode without changing process.
- **Swapping the schedulers.** The short term scheduler is the frequent one.

---

## Exam notes

**Memorise**

- Five states and the labelled transitions.
- PCB fields.
- Long, short and medium term schedulers.

**Likely questions**

1. **What is in a PCB?**
   - State, PID, program counter, registers, scheduling, memory, accounting and I/O information.

2. **Why is a context switch overhead?**
   - No user work is done while state is saved and restored.

3. **Difference between ready and waiting?**
   - Ready needs only a CPU. Waiting needs an event first.

4. **Which scheduler controls the degree of multiprogramming?**
   - The long term scheduler (and the medium term one by swapping).
