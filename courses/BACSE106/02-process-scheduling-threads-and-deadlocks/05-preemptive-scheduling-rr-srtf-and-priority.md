---
title: "Preemptive Scheduling: Round Robin, SRTF and Priority"
summary: "Round Robin, shortest remaining time first and preemptive priority scheduling with Gantt charts, the effect of the time quantum, and a C simulator."
---

# Preemptive Scheduling: Round Robin, SRTF and Priority

In **preemptive** scheduling the CPU can be taken away from a running process, on a timer tick or when a better process arrives.

**Rules used here**

- Zero context switch time.
- Equal remaining time or equal priority: the **running process continues**. Otherwise earlier arrival, then lower number.
- Priority: **smaller number is higher**.
- Round Robin: a process that arrives during or exactly at the end of a slice joins the queue **before** the preempted process.

---

## 1. Data

| Process | Arrival | Burst | Priority |
|:---:|:---:|:---:|:---:|
| P1 | 0 | 8 | 3 |
| P2 | 1 | 4 | 2 |
| P3 | 2 | 9 | 1 |
| P4 | 3 | 5 | 4 |

---

## 2. Shortest Remaining Time First (SRTF)

The preemptive form of SJF. On every arrival compare the new burst with the **remaining** time of the running process.

```text
|  P1  |  P2  |  P4  |  P1  |  P3  |
0      1      5      10     17     26
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 8 | 17 | 17 | 9 | 0 |
| P2 | 1 | 4 | 5 | 4 | 0 | 0 |
| P3 | 2 | 9 | 26 | 24 | 15 | 15 |
| P4 | 3 | 5 | 10 | 7 | 2 | 2 |

- Average turnaround time = 52/4 = **13.00**
- Average waiting time = 26/4 = **6.50**
- Average response time = 17/4 = **4.25**

Reasoning:

| Time | Event | Decision |
| :---: | :--- | :--- |
| 0 | P1 arrives (8) | run P1 |
| 1 | P2 (4) against P1 remaining 7 | preempt, run P2 |
| 2 | P3 (9) against P2 remaining 3 | keep P2 |
| 3 | P4 (5) against P2 remaining 2 | keep P2 |
| 5 | P2 ends: P1 7, P3 9, P4 5 | run P4 |
| 10 | P4 ends | run P1 |
| 17 | P1 ends | run P3 |

(SRTF ignores the priority column.)

---

## 3. Preemptive Priority

On every arrival, switch if the newcomer has a **strictly** higher priority.

```text
|  P1  |  P2  |  P3  |  P2  |  P1  |  P4  |
0      1      2      11     14     21     26
```

| Process | AT | BT | Priority | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 8 | 3 | 21 | 21 | 13 | 0 |
| P2 | 1 | 4 | 2 | 14 | 13 | 9 | 0 |
| P3 | 2 | 9 | 1 | 11 | 9 | 0 | 0 |
| P4 | 3 | 5 | 4 | 26 | 23 | 18 | 18 |

- Average turnaround time = 66/4 = **16.50**
- Average waiting time = 40/4 = **10.00**
- Average response time = 18/4 = **4.50**

P3 has the highest priority, so it takes the CPU as soon as it arrives.

---

## 4. Round Robin (RR), quantum 4

The ready queue is FIFO. Each process runs at most $q$ units, then goes to the back.

```text
|  P1  |  P2  |  P3  |  P4  |  P1  |  P3  |  P4  |  P3  |
0      4      8      12     16     20     24     25     26
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 8 | 20 | 20 | 12 | 0 |
| P2 | 1 | 4 | 8 | 7 | 3 | 3 |
| P3 | 2 | 9 | 26 | 24 | 15 | 6 |
| P4 | 3 | 5 | 25 | 22 | 17 | 9 |

- Average turnaround time = 73/4 = **18.25**
- Average waiting time = 47/4 = **11.75**
- Average response time = 18/4 = **4.50**

Queue trace:

| Time | Runs | Queue after the slice |
| :---: | :--- | :--- |
| 0 to 4 | P1 | P2, P3, P4, P1 |
| 4 to 8 | P2 (finishes) | P3, P4, P1 |
| 8 to 12 | P3 | P4, P1, P3 |
| 12 to 16 | P4 | P1, P3, P4 |
| 16 to 20 | P1 (finishes) | P3, P4 |
| 20 to 24 | P3 | P4, P3 |
| 24 to 25 | P4 (finishes) | P3 |
| 25 to 26 | P3 (finishes) | empty |

With $n$ processes and quantum $q$, no process waits more than $(n-1)q$ for its next turn.

---

## 5. Choosing the Quantum

| Quantum | Avg WT | Avg TAT | Avg RT | Switches between processes |
|:---:|:---:|:---:|:---:|:---:|
| 1 | 12.50 | 19.00 | 0.75 | 23 |
| 2 | 12.75 | 19.25 | 2.00 | 12 |
| 4 | 11.75 | 18.25 | 4.50 | 7 |
| 6 | 12.00 | 18.50 | 6.50 | 5 |
| 10 | 8.75 | 15.25 | 8.75 | 3 |

- Very large $q$: RR becomes FCFS.
- Very small $q$: good response but many switches, and overhead dominates when switch time is not zero.
- Rule of thumb: about 80% of CPU bursts should be shorter than $q$.

Turnaround time does **not** always improve as $q$ grows.

---

## 6. Comparison

| Algorithm | Avg WT | Avg TAT | Avg RT | Switches between processes |
|:---:|:---:|:---:|:---:|:---:|
| SRTF | 6.50 | 13.00 | 4.25 | 4 |
| RR q=4 | 11.75 | 18.25 | 4.50 | 7 |
| FCFS | 8.75 | 15.25 | 8.75 | 3 |
| SJF non-preemptive | 7.75 | 14.25 | 7.75 | 3 |

| Algorithm | Starvation | Best for |
| :--- | :--- | :--- |
| SRTF | long jobs can starve | minimum average waiting |
| Preemptive priority | low priority can starve | urgent work |
| RR | none | interactive systems |

---

## 7. C Simulator

Each printed digit is one time unit. SRTF and priority use unit steps, RR uses a queue.

```c
#include <stdio.h>

#define N 4
static const int AT[N] = {0, 1, 2, 3}, BT[N] = {8, 4, 9, 5}, PR[N] = {3, 2, 1, 4};

static void report(const char *name, const int ct[]) {
    double wt = 0, tat = 0;
    for (int i = 0; i < N; i++) {
        tat += ct[i] - AT[i];
        wt += ct[i] - AT[i] - BT[i];
    }
    printf("  | %s: avg WT = %.2f  avg TAT = %.2f\n", name, wt / N, tat / N);
}

/* unit time steps: by remaining time (SRTF) or by priority */
static void preempt(const char *name, int by_priority) {
    int rem[N], ct[N], cur = -1, left = N;
    for (int i = 0; i < N; i++) rem[i] = BT[i];
    for (int t = 0; left; t++) {
        for (int i = 0; i < N; i++) {
            if (AT[i] > t || rem[i] == 0) continue;
            int k = by_priority ? PR[i] : rem[i];
            if (cur < 0 || rem[cur] == 0 || k < (by_priority ? PR[cur] : rem[cur]))
                cur = i;
        }
        printf("%d", cur + 1);
        if (--rem[cur] == 0) { ct[cur] = t + 1; left--; }
    }
    report(name, ct);
}

static void round_robin(int q) {
    int rem[N], ct[N], queue[100], head = 0, tail = 0, next = 0, t = 0, left = N;
    for (int i = 0; i < N; i++) rem[i] = BT[i];
    queue[tail++] = next++;               /* P1 arrives at time 0 */
    while (left) {
        int p = queue[head++];
        for (int s = 0; s < q && rem[p] > 0; s++) {
            printf("%d", p + 1);
            rem[p]--; t++;
            while (next < N && AT[next] <= t) queue[tail++] = next++;
        }
        if (rem[p] > 0) queue[tail++] = p;
        else { ct[p] = t; left--; }
    }
    report("RR q=4", ct);
}

int main(void) {
    puts("each digit = which process ran in that time unit");
    preempt("SRTF", 0);
    preempt("preemptive priority", 1);
    round_robin(4);
    return 0;
}
```

Output:

```text
each digit = which process ran in that time unit
12222444441111111333333333  | SRTF: avg WT = 6.50  avg TAT = 13.00
12333333333222111111144444  | preemptive priority: avg WT = 10.00  avg TAT = 16.50
11112222333344441111333343  | RR q=4: avg WT = 11.75  avg TAT = 18.25
```

Compare the digit strings with the Gantt charts above.

---

## Common Mistakes

- **Comparing with the original burst** in SRTF instead of the remaining time.
- **Putting the preempted process ahead of a new arrival** in RR, against the stated rule.
- **Computing WT as first start minus arrival** for preemptive schedules. That is RT.
- **Missing a merge:** when the same process is chosen again it continues, with no switch.

---

## Exam notes

**Memorise**

- SRTF: optimal average waiting time among preemptive schedules when switching is free.
- RR waiting bound $(n-1)q$.
- Preemptive schemes need a timer or arrival check.

**Likely questions**

1. **Which algorithm suits time sharing and why?**
   - RR, since every process gets a turn quickly.

2. **Effect of a very small quantum?**
   - High context switch overhead.

3. **How does preemptive priority differ from non-preemptive?**
   - A higher priority arrival takes the CPU at once.

4. **Can RR starve a process?**
   - No, the queue is FIFO.
