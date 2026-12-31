---
title: "Real Time Systems: Classification, Issues and Challenges"
summary: "Hard, firm and soft real time, task parameters and states, RTOS services, and challenges such as jitter and priority inversion."
---

# Real Time Systems: Classification, Issues and Challenges

## The idea

In a real time system a correct answer that arrives late can be a wrong answer. An airbag that fires one second after the crash has failed, however correct its calculation.

## Definition

A **real time system** is one whose correctness depends both on the logical result and on the **time** at which it is produced. Real time means **predictable**, not simply fast.

## Classification

| Type | A missed deadline means | Value of a late result | Examples |
| --- | --- | --- | --- |
| Hard | System failure, possibly loss of life | None, or harmful | Airbag, pacemaker, brake control, flight control |
| Firm | Result is useless but no catastrophe; misses must be rare | None | Vision inspection on a belt, quality sampling |
| Soft | Quality degrades | Falls gradually | Video streaming, ATM screen, online navigation |

```text
value                value                value
  |-----+             |-----+              |-----\
  |     |             |     |              |      \
  |     X penalty     |     |_____         |       \_____
        D                   D                    D
      Hard                Firm                 Soft
```

Other classifications: by **periodicity** (periodic, aperiodic with irregular arrivals, sporadic with a minimum gap and a hard deadline) and by **trigger** (event driven or time driven).

Not every embedded system is real time (an electronic photo frame), and not every real time system is embedded (an online trading server).

## Task parameters

| Parameter | Meaning |
| --- | --- |
| Arrival (release) time | When the job becomes ready |
| Execution time $C$ | CPU time needed, normally the worst case |
| Period $T$ | Gap between releases |
| Deadline $D$ | Latest allowed finish, relative or absolute |
| Response time | Finish minus release |
| Laxity (slack) | Time to deadline minus remaining execution |

**Utilisation** $U = \sum C_i / T_i$. More than 1 on a single processor can never be scheduled.

## Task states

```mermaid
stateDiagram-v2
    [*] --> Ready : created
    Ready --> Running : dispatched
    Running --> Ready : preempted
    Running --> Blocked : waits for event or resource
    Blocked --> Ready : event occurs
    Running --> [*] : completes
```

## What an RTOS provides

Priority based preemptive scheduling, short and bounded interrupt and context switch latency, inter task communication (queues, mailboxes), synchronisation (semaphores, mutexes), timers and predictable memory allocation. A desktop OS aims at average throughput and fairness, which is why it cannot guarantee deadlines.

## Issues and challenges

| Issue | Meaning | Remedy |
| --- | --- | --- |
| Meeting deadlines | All tasks in time in the worst case | Schedulability analysis |
| Worst case execution time | Hard to bound with caches and branches | Analysis, measurement with margin |
| Latency and jitter | Delay and its variation | Short critical sections, hardware timers |
| Priority inversion | A high priority task waits for a low one | Priority inheritance or ceiling |
| Deadlock | Tasks wait on each other | Fixed lock order |
| Race conditions | Shared data corrupted | Mutex, disable interrupts briefly |
| Overload | Demand exceeds capacity | Admission control, drop less important jobs |
| Memory | Fragmentation, stack overflow | Static allocation |

## Worked example: priority inversion

Priorities H above M above L. L and H share a lock. L starts at t = 0, locks after 1 unit and needs 4 units inside the lock. H arrives at t = 2, needs the lock at once and then 2 units. M arrives at t = 3 and needs 5 units, no lock.

**Without protection**

| Time | 0 to 2 | 2 to 3 | 3 to 8 | 8 to 10 | 10 to 12 |
| --- | --- | --- | --- | --- | --- |
| Running | L | L (H blocked) | M | L | H |

H finishes at 12: it was delayed by M, which has lower priority and no connection with the lock.

**With priority inheritance** (L temporarily gets H's priority while H waits)

| Time | 0 to 2 | 2 to 5 | 5 to 7 | 7 to 12 |
| --- | --- | --- | --- | --- |
| Running | L | L at H priority | H | M |

H finishes at 7. **Priority ceiling** goes further: a task holding a lock runs at the highest priority of any task that may use it, which also prevents deadlock.

## Cruise control, ATM, pacemaker

Pacemaker: hard. Cruise control: usually classed as hard, since a late control action affects vehicle safety. ATM: soft (some books say firm), since a delay only annoys the user. Always justify by the **consequence of missing the deadline**.

## Common mistakes

- Saying real time means high speed.
- Classifying by the product instead of the consequence of a miss.
- Using average execution time for hard deadlines.
- Believing priority inversion is fixed by raising H's priority.

## Exam notes

**Memorise:** hard, firm, soft with examples; task parameters; states; priority inversion and its cure.

**Likely questions**

1. *Are all embedded systems real time?* No; a calculator has no strict deadline.
2. *Define jitter.* Variation in the timing of a periodic event.
3. *What is preemption?* Suspending a running task to run a higher priority one.
4. *Cure for priority inversion?* Priority inheritance or priority ceiling.
