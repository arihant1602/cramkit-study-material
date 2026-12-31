---
title: "Earliest Deadline First Scheduling"
summary: "Dynamic priority by absolute deadline, the utilisation and demand tests, timelines with arrival times, and comparison with RMS."
---

# Earliest Deadline First Scheduling

## The idea

Always work on whatever is due soonest. **EDF** gives the highest priority to the ready job with the nearest **absolute deadline**. Priorities change while the system runs.

$$\text{absolute deadline} = \text{release time} + \text{relative deadline}$$

## Schedulability

For periodic independent tasks with $D = T$ on one processor:

$$U = \sum \frac{C_i}{T_i} \le 1$$

is **necessary and sufficient**. EDF is optimal: if any schedule meets all deadlines, EDF does too.

If some $D < T$, $U \le 1$ is no longer enough. Check the timeline, or use the density test $\sum C_i / \min(D_i, T_i) \le 1$ (sufficient only).

## Method

1. At every release and completion, list ready jobs with their absolute deadlines.
2. Run the earliest one. On a tie keep the running job (fewer switches).
3. Preempt when a newly released job has an earlier deadline.

## Worked example 1: a set where RMS fails

A: C = 2, T = 5. B: C = 4, T = 7. $U = 0.971 \le 1$, so EDF succeeds.

| Time | 0-2 | 2-6 | 6-8 | 8-12 | 12-14 | 14-15 | 15-17 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Task | A | B | A | B | A | B | A |

| Time | 17-20 | 20-22 | 22-26 | 26-28 | 28-32 | 32-34 | 34-35 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Task | B | A | B | A | B | A | idle |

At t = 5, A's new deadline is 10 while B's is 7, so B continues. That is the difference from RMS.

## Worked example 2: arrival times

| Task | Arrival | C | Period (= deadline) |
| --- | --- | --- | --- |
| A | 0 | 2 | 6 |
| B | 2 | 2 | 8 |
| C | 1 | 3 | 12 |

Releases: A at 0, 6, 12, 18; B at 2, 10, 18; C at 1, 13.

| Time | 0-2 | 2-4 | 4-6 | 6-8 | 8-9 | 9-10 | 10-12 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Task | A | B | C | A | C | idle | B |

| Time | 12-14 | 14-17 | 17-18 | 18-20 | 20-22 | 22-24 |
| --- | --- | --- | --- | --- | --- | --- |
| Task | A | C | idle | B | A | idle |

At t = 2, B (deadline 10) beats C (deadline 13). At t = 6, A's deadline 12 is earlier than C's 13, so A preempts C. All deadlines are met.

## Worked example 3: deadlines shorter than periods

| Task | C | D | T |
| --- | --- | --- | --- |
| A | 3 | 7 | 20 |
| B | 2 | 4 | 5 |
| C | 2 | 9 | 10 |

**EDF** over 20:

| Time | 0-2 | 2-5 | 5-7 | 7-9 | 9-10 | 10-12 | 12-14 | 14-15 | 15-17 | 17-20 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Task | B | A | B | C | idle | B | C | idle | B | idle |

All met. **RMS** (priority B, C, A by period) runs B 0-2, C 2-4, A 4-5, B 5-7, A 7-9, so A finishes at 9 and **misses its deadline of 7**.

Now change the set to A (C 3, D 8, T 20), B (2, 4, 5), C (4, 10, 10). $U = 0.95$, yet EDF misses C at t = 10. This shows that $U \le 1$ is not enough when $D < T$.

## Overload behaviour

A: C = 2, T = 4. B: C = 3, T = 6. C: C = 1, T = 8. $U = 1.125$.

- Under EDF, misses spread: B misses at 12 and 18, then A at 20, then B and C at 24. One late job delays the rest (**domino effect**).
- Under RMS, the highest priority task A never misses; only B and C do.

## RMS versus EDF

| Point | RMS | EDF |
| --- | --- | --- |
| Priority | Fixed, by period | Dynamic, by absolute deadline |
| Bound ($D = T$) | $n(2^{1/n}-1)$, sufficient | 1, exact |
| CPU use | Lower guarantee | Up to 100 percent |
| Run time overhead | Small | Higher (compare deadlines) |
| Overload | Predictable | Unpredictable |
| Preemptions | Often more | Often fewer |
| Use | Most commercial RTOSs | Where utilisation is high |

## Common mistakes

- Using relative deadlines to compare jobs released at different times.
- Applying the RMS bound to EDF.
- Ignoring arrival offsets.
- Stopping the chart before the pattern repeats. With offsets, draw at least one hyperperiod after all tasks have arrived.

## Exam notes

**Memorise:** EDF rule, $U \le 1$ condition and when it applies, comparison table.

**Likely questions**

1. *Which is better for utilisation?* EDF.
2. *Which behaves better in overload?* RMS.
3. *Is EDF static?* No, priorities are assigned per job at run time.
4. *Absolute deadline of a job released at 14 with D = 6?* 20.
