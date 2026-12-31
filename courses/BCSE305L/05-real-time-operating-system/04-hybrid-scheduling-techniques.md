---
title: "Hybrid Real Time Scheduling"
summary: "Least slack time, cyclic executive, round robin, multi level queues and combined fixed and dynamic schemes."
---

# Hybrid Real Time Scheduling

## The idea

Real systems mix hard periodic tasks, soft jobs and interrupts. One pure rule rarely suits all of them. A **hybrid scheduler** combines rules: for example fixed priority for critical tasks, EDF or slack for others and round robin for background work.

## Requirements of a hybrid scheduler

- Guarantee hard deadlines first.
- Serve aperiodic jobs quickly without breaking that guarantee.
- Preemption, priorities and bounded switching time.
- Priority inheritance for shared resources.
- Overload policy.

## Building blocks

| Technique | Rule |
| --- | --- |
| Cyclic executive | Fixed table of calls, repeated every major cycle |
| Round robin | Equal time slices in turn |
| Fixed priority (RMS) | Shorter period first |
| EDF | Earliest deadline first |
| Least slack time (LST or LLF) | Smallest slack first |
| Multi level queue | Separate queues with their own rules |
| Server (polling, deferrable, sporadic) | A periodic budget reserved for aperiodic jobs |

$$\text{slack} = (\text{absolute deadline} - \text{current time}) - \text{remaining execution}$$

A job with slack 0 must run now. Negative slack means it will miss.

## Worked example 1: least slack time

A: C = 2, T = 6. B: C = 2, T = 8. C: C = 3, T = 12. Deadlines equal periods. $U = 0.333 + 0.25 + 0.25 = 0.833$. Recompute slack every time unit; ties keep the running task.

| Time | 0-2 | 2-4 | 4-6 | 6-8 | 8-9 | 9-11 | 11-12 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Task | A | B | C | A | C | B | idle |

| Time | 12-14 | 14-16 | 16-18 | 18-20 | 20-21 | 21-24 |
| --- | --- | --- | --- | --- | --- | --- |
| Task | A | C | B | A | C | idle |

At t = 0 slacks are A 4, B 6, C 9. At t = 8, C has 1 unit left and deadline 12 (slack 3), while B's new job has slack $16 - 8 - 2 = 6$, so C runs.

LST is also optimal on one processor, but equal slacks can cause frequent switching (**thrashing**) and it needs execution times.

## Worked example 2: two priority queues with LST inside

High priority jobs go first; the low queue runs only when the high queue is empty. Within a queue, least slack wins.

| Job | Queue | Ready at | Run time | Deadline |
| --- | --- | --- | --- | --- |
| H1 | High | 2 | 3 | 10 |
| H2 | High | 5 | 2 | 11 |
| L1 | Low | 0 | 4 | 15 |
| L2 | Low | 1 | 2 | 8 |
| L3 | Low | 4 | 3 | 18 |

| t | Ready jobs (slack) | Runs |
| --- | --- | --- |
| 0 | L1 11 | L1 |
| 1 | L1 11, L2 5 | L2 |
| 2 | H1 5, L1 10, L2 5 | H1 |
| 3 | H1 5, L1 9, L2 4 | H1 |
| 4 | H1 5, L1 8, L2 3, L3 11 | H1, done at 5 |
| 5 | H2 4, L1 7, L2 2, L3 10 | H2 |
| 6 | H2 4, L1 6, L2 1, L3 9 | H2, done at 7 |
| 7 | L1 5, L2 0, L3 8 | L2, done at 8 |
| 8 to 10 | L1 4, L3 falling from 7 to 5 | L1, done at 11 |
| 11 to 13 | L3 4 | L3, done at 14 |

All deadlines are met. L2 finished exactly at its deadline because the high queue held it back.

## Cyclic executive

For tasks with periods 10, 20 and 40 ms: minor cycle 10 ms, major cycle 40 ms.

```c
for (;;) {
    wait_tick(); A(); B();
    wait_tick(); A(); C();
    wait_tick(); A(); B();
    wait_tick(); A();
}
```

A runs every 10 ms, B every 20 ms, C every 40 ms. It is very predictable with no context switching, but hard to change, and a long task must be split by hand.

## Clock driven plus priority driven

A common hybrid: interrupts handle the most urgent work, a preemptive priority kernel runs control tasks, and the idle level runs a round robin of logging and display.

```mermaid
flowchart TD
    I["Interrupt handlers: hard, very short"] --> H["High queue: hard periodic tasks, RMS"]
    H --> M["Middle queue: soft tasks, EDF"]
    M --> L["Low queue: background, round robin"]
```

A level runs only when all levels above are idle.

## Common mistakes

- Computing slack with total instead of remaining execution time.
- Using a relative deadline after time has advanced.
- Letting a low queue job run while a high job is ready.
- Forgetting that low priority jobs can starve.

## Exam notes

**Memorise:** slack formula, cyclic executive, queue rule, server idea.

**Likely questions**

1. *Why use hybrid scheduling?* To give guarantees to hard tasks and still serve soft and aperiodic work well.
2. *Slack of a job with deadline 20, now 12, 5 units left?* 3.
3. *Weakness of cyclic executive?* Rigid; any change means rebuilding the table.
4. *What is starvation?* A ready task never getting the CPU.
