---
title: "Rate Monotonic Scheduling"
summary: "Fixed priority by period, utilisation bound test, response time analysis, timelines, failures and remedies."
---

# Rate Monotonic Scheduling

## The idea

Tasks that repeat often have little time before their next release, so give them higher priority. **Rate monotonic scheduling (RMS)**: the shorter the period, the higher the priority. Priorities are fixed before the system runs.

## Assumptions

Periodic, independent tasks; deadline equal to period; known worst case execution time; full preemption; switching overhead ignored.

RMS is **optimal among fixed priority schemes** under these assumptions.

## Utilisation test

$$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le n\left(2^{1/n} - 1\right)$$

| n | 1 | 2 | 3 | 4 | 5 | very large |
| --- | --- | --- | --- | --- | --- | --- |
| Bound | 1.000 | 0.828 | 0.780 | 0.757 | 0.743 | 0.693 |

- $U \le$ bound: **schedulable** (guaranteed).
- $U > 1$: **not schedulable**.
- Between the two: **the test says nothing**. Draw the timeline or compute response times.

## Response time analysis (exact test)

$$R_i = C_i + \sum_{j \in hp(i)} \left\lceil \frac{R_i}{T_j} \right\rceil C_j$$

Start with $R_i = C_i$ and repeat until it stops changing. Schedulable if $R_i \le D_i$ for every task.

## How to draw the timeline

1. Order tasks by period.
2. Hyperperiod $=$ LCM of periods; draw that far.
3. At each unit of time, run the highest priority task that has work left.
4. A release can preempt a lower priority task.
5. Check each job finishes before its next release.

## Worked example 1: success

| Task | C | T | Priority |
| --- | --- | --- | --- |
| A | 1 | 4 | High |
| B | 2 | 6 | Middle |
| C | 3 | 12 | Low |

$U = 0.25 + 0.333 + 0.25 = 0.833 > 0.780$. The bound test is inconclusive.

**Response times:** $R_A = 1$. $R_B = 2 + \lceil R_B/4 \rceil = 3$. $R_C$: 3, 6, 7, 9, 10, 10. So $R_C = 10 \le 12$. **Schedulable.**

**Timeline** (hyperperiod 12)

| Time | 0-1 | 1-3 | 3-4 | 4-5 | 5-6 | 6-8 | 8-9 | 9-10 | 10-12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Task | A | B | C | A | C | B | A | C | idle |

## Worked example 2: failure

A: C = 2, T = 5. B: C = 4, T = 7. $U = 0.4 + 0.571 = 0.971 > 0.828$.

| Time | 0-2 | 2-5 | 5-7 | 7-8 |
| --- | --- | --- | --- | --- |
| Task | A | B | A | B |

B needs 4 units by t = 7 but has only 3 (from 2 to 5). **B misses its deadline at 7.** The cause: A's second release preempts B.

**Remedies:** lengthen a period (B with T = 10 gives $U = 0.8$ and all deadlines are met), shorten an execution time by optimisation, use a faster processor, or switch to EDF.

With B's period 10:

| Time | 0-2 | 2-5 | 5-7 | 7-8 | 8-10 |
| --- | --- | --- | --- | --- | --- |
| Task | A | B | A | B | idle |

## Worked example 3: finding the largest execution time

T1: C = 3, T = 10. T2: C = 4, T = 15. T3: C = x, T = 30. Find the largest x schedulable by RMS.

The bound test allows only $x \le (0.780 - 0.567) \times 30 = 6.4$, but that test is only sufficient. Use the exact condition for T3 at t = 30:

$$x + \lceil 30/10 \rceil \times 3 + \lceil 30/15 \rceil \times 4 \le 30 \Rightarrow x + 9 + 8 \le 30 \Rightarrow x \le 13$$

So **x = 13**, with $U = 1.0$. This works because the periods are nearly harmonic.

| Time | 0-3 | 3-7 | 7-10 | 10-13 | 13-15 | 15-19 | 19-20 | 20-23 | 23-30 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Task | T1 | T2 | T3 | T1 | T3 | T2 | T3 | T1 | T3 |

T3 gets $3 + 2 + 1 + 7 = 13$ units.

> [!TIP]
> If every period divides the next (harmonic periods), RMS can use up to 100 percent of the processor.

## Priority inversion in RMS

If tasks share data through locks, a short period task can be blocked by a long period one while a middle task runs. Add **priority inheritance** or **priority ceiling**, and include the blocking time $B_i$ in the response time formula.

## Deadline monotonic

When $D < T$, assign priority by shortest **deadline** instead. It is the optimal fixed priority rule in that case.

## Advantages and limits

Simple, low overhead, predictable under overload (the lowest priority tasks miss first). But it cannot always use the whole processor.

## Common mistakes

- Declaring a set unschedulable because it fails the bound.
- Giving priority by execution time.
- Drawing less than one hyperperiod.
- Forgetting to preempt at a release.

## Exam notes

**Memorise:** bound formula and values, response time formula, steps for the timeline.

**Likely questions**

1. *Is the utilisation test necessary and sufficient?* Only sufficient.
2. *Priority rule?* Shorter period, higher priority.
3. *Two tasks, bound?* 0.828.
4. *Static or dynamic priority?* Static.
