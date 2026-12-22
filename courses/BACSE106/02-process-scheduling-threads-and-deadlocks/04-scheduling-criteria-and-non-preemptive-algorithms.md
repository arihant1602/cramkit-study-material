---
title: "Scheduling Criteria and Non-preemptive Scheduling"
summary: "CPU burst behaviour, the dispatcher, scheduling criteria, and FCFS, SJF and priority scheduling with Gantt charts, tables and a C program."
---

# Scheduling Criteria and Non-preemptive Scheduling

The **CPU scheduler** picks which ready process gets the CPU. Processes alternate **CPU bursts** and **I/O bursts**. Most bursts are short, a few are long.

---

## 1. When Scheduling Happens

A decision can be made when a process:

1. goes from running to waiting,
2. goes from running to ready,
3. goes from waiting to ready,
4. terminates.

**Non-preemptive** scheduling acts only in cases 1 and 4: a running process keeps the CPU until it blocks or ends. **Preemptive** scheduling also acts in 2 and 3.

The **dispatcher** performs the switch: context switch, switch to user mode, jump to the right instruction. Its delay is **dispatch latency**.

---

## 2. Criteria

| Criterion | Definition | Aim |
| :--- | :--- | :--- |
| CPU utilisation | fraction of time CPU is busy | maximise |
| Throughput | processes completed per unit time | maximise |
| Turnaround time (TAT) | completion minus arrival | minimise |
| Waiting time (WT) | time spent in the ready queue | minimise |
| Response time (RT) | first run minus arrival | minimise |

$$TAT = CT - AT \qquad WT = TAT - BT \qquad RT = \text{first start} - AT$$

The formula for WT assumes one CPU burst and no I/O.

**Tie-breaking rule in all examples here:** equal key, choose the earlier arrival, then the lower process number. **Priority:** a **smaller number means higher priority**. Context switch time is zero.

---

## 3. Data for the Examples

| Process | Arrival | Burst | Priority |
|:---:|:---:|:---:|:---:|
| P1 | 0 | 7 | 3 |
| P2 | 2 | 4 | 1 |
| P3 | 4 | 1 | 4 |
| P4 | 5 | 4 | 2 |

---

## 4. First Come First Served (FCFS)

Run in arrival order, using a FIFO queue.

```text
|  P1  |  P2  |  P3  |  P4  |
0      7      11     12     16
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 7 | 7 | 7 | 0 | 0 |
| P2 | 2 | 4 | 11 | 9 | 5 | 5 |
| P3 | 4 | 1 | 12 | 8 | 7 | 7 |
| P4 | 5 | 4 | 16 | 11 | 7 | 7 |

- Average turnaround time = 35/4 = **8.75**
- Average waiting time = 19/4 = **4.75**
- Average response time = 19/4 = **4.75**

- Simple and fair in order.
- **Convoy effect:** short processes wait behind a long one.

---

## 5. Shortest Job First (SJF)

Among processes that have arrived, pick the smallest burst.

```text
|  P1  |  P3  |  P2  |  P4  |
0      7      8      12     16
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 7 | 7 | 7 | 0 | 0 |
| P2 | 2 | 4 | 12 | 10 | 6 | 6 |
| P3 | 4 | 1 | 8 | 4 | 3 | 3 |
| P4 | 5 | 4 | 16 | 11 | 7 | 7 |

- Average turnaround time = 32/4 = **8.00**
- Average waiting time = 16/4 = **4.00**
- Average response time = 16/4 = **4.00**

- At time 0 only P1 exists, so it runs even though it is long.
- SJF gives the **minimum average waiting time** when all processes are available together.
- Problem: burst length is not known, and long jobs may **starve**.

### Predicting the next burst

$$\tau_{n+1} = \alpha t_n + (1 - \alpha)\tau_n$$

With $\alpha = 0.5$, $\tau_1 = 10$:

| n | Actual burst t(n) | Predicted τ(n) | Next prediction τ(n+1) |
|:---:|:---:|:---:|:---:|
| 1 | 6 | 10 | 0.5 × 6 + 0.5 × 10 = 8 |
| 2 | 4 | 8 | 0.5 × 4 + 0.5 × 8 = 6 |
| 3 | 6 | 6 | 0.5 × 6 + 0.5 × 6 = 6 |
| 4 | 4 | 6 | 0.5 × 4 + 0.5 × 6 = 5 |
| 5 | 13 | 5 | 0.5 × 13 + 0.5 × 5 = 9 |
| 6 | 13 | 9 | 0.5 × 13 + 0.5 × 9 = 11 |

$\alpha = 0$ ignores recent history. $\alpha = 1$ uses only the last burst.

---

## 6. Priority (Non-preemptive)

Each process has a priority. Pick the highest priority among those arrived.

```text
|  P1  |  P2  |  P4  |  P3  |
0      7      11     15     16
```

| Process | AT | BT | Priority | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 7 | 3 | 7 | 7 | 0 | 0 |
| P2 | 2 | 4 | 1 | 11 | 9 | 5 | 5 |
| P3 | 4 | 1 | 4 | 16 | 12 | 11 | 11 |
| P4 | 5 | 4 | 2 | 15 | 10 | 6 | 6 |

- Average turnaround time = 38/4 = **9.50**
- Average waiting time = 22/4 = **5.50**
- Average response time = 22/4 = **5.50**

- SJF is a priority algorithm where priority is the burst length.
- **Starvation:** low priority processes may wait for ever. **Aging** (raising priority as a process waits) fixes it.

---

## 7. Comparison on the Same Data

| Algorithm | Avg WT | Avg TAT | Avg RT | Switches between processes |
|:---:|:---:|:---:|:---:|:---:|
| FCFS | 4.75 | 8.75 | 4.75 | 3 |
| SJF | 4.00 | 8.00 | 4.00 | 3 |
| Priority | 5.50 | 9.50 | 5.50 | 3 |

---

## 8. Second Example: All Arrive at Time 0

| Process | Arrival | Burst | Priority |
|:---:|:---:|:---:|:---:|
| P1 | 0 | 6 | 3 |
| P2 | 0 | 8 | 1 |
| P3 | 0 | 7 | 4 |
| P4 | 0 | 3 | 2 |

**FCFS**

```text
|  P1  |  P2  |  P3  |  P4  |
0      6      14     21     24
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 6 | 6 | 6 | 0 | 0 |
| P2 | 0 | 8 | 14 | 14 | 6 | 6 |
| P3 | 0 | 7 | 21 | 21 | 14 | 14 |
| P4 | 0 | 3 | 24 | 24 | 21 | 21 |

- Average turnaround time = 65/4 = **16.25**
- Average waiting time = 41/4 = **10.25**
- Average response time = 41/4 = **10.25**

**SJF**

```text
|  P4  |  P1  |  P3  |  P2  |
0      3      9      16     24
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 6 | 9 | 9 | 3 | 3 |
| P2 | 0 | 8 | 24 | 24 | 16 | 16 |
| P3 | 0 | 7 | 16 | 16 | 9 | 9 |
| P4 | 0 | 3 | 3 | 3 | 0 | 0 |

- Average turnaround time = 52/4 = **13.00**
- Average waiting time = 28/4 = **7.00**
- Average response time = 28/4 = **7.00**

**Priority**

```text
|  P2  |  P4  |  P1  |  P3  |
0      8      11     17     24
```

| Process | AT | BT | Priority | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 6 | 3 | 17 | 17 | 11 | 11 |
| P2 | 0 | 8 | 1 | 8 | 8 | 0 | 0 |
| P3 | 0 | 7 | 4 | 24 | 24 | 17 | 17 |
| P4 | 0 | 3 | 2 | 11 | 11 | 8 | 8 |

- Average turnaround time = 60/4 = **15.00**
- Average waiting time = 36/4 = **9.00**
- Average response time = 36/4 = **9.00**

---

## 9. C Program

It runs all three on the first data set.

```c
#include <stdio.h>

struct p { int at, bt, pr, ct, done; };

/* mode: 0 = FCFS, 1 = SJF, 2 = priority (lower number = higher priority) */
static void run(const char *name, int mode) {
    struct p a[] = {
        {0,7,3,0,0}, {2,4,1,0,0}, {4,1,4,0,0}, {5,4,2,0,0} };
    int n = 4, t = 0, left = 4;
    double wt = 0, tat = 0;
    printf("%-8s order:", name);
    while (left) {
        int best = -1, bk = 0;
        for (int i = 0; i < n; i++) {
            if (a[i].done || a[i].at > t) continue;
            int k = mode == 0 ? a[i].at : mode == 1 ? a[i].bt : a[i].pr;
            if (best < 0 || k < bk || (k == bk && a[i].at < a[best].at)) {
                best = i; bk = k;
            }
        }
        if (best < 0) { t++; continue; }
        t += a[best].bt;
        a[best].ct = t; a[best].done = 1; left--;
        printf(" P%d", best + 1);
    }
    for (int i = 0; i < n; i++) {
        tat += a[i].ct - a[i].at;
        wt += a[i].ct - a[i].at - a[i].bt;
    }
    printf("  avg WT = %.2f  avg TAT = %.2f\n", wt / n, tat / n);
}

int main(void) {
    run("FCFS", 0);
    run("SJF", 1);
    run("Priority", 2);
    return 0;
}
```

Output:

```text
FCFS     order: P1 P2 P3 P4  avg WT = 4.75  avg TAT = 8.75
SJF      order: P1 P3 P2 P4  avg WT = 4.00  avg TAT = 8.00
Priority order: P1 P2 P4 P3  avg WT = 5.50  avg TAT = 9.50
```

The averages agree with the tables above.

---

## Common Mistakes

- **Picking a process that has not arrived.**
- **Forgetting idle time** when the ready queue is empty.
- **Using CT as TAT** when arrival is not 0.
- **Not stating the priority convention.** Some questions treat a larger number as higher.

---

## Exam notes

**Memorise**

- Three formulas: TAT, WT, RT.
- FCFS: convoy effect. SJF: optimal average wait, needs prediction. Priority: starvation, cured by aging.

**Likely questions**

1. **Why is SJF optimal?**
   - Moving a short job ahead of a long one reduces the short job's wait more than it increases the long one's.

2. **What is dispatch latency?**
   - Time to stop one process and start another.

3. **What is aging?**
   - Gradually raising the priority of waiting processes.

4. **For non-preemptive algorithms, how are WT and RT related?**
   - They are equal for a single CPU burst.
