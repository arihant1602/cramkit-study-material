---
title: "Multilevel Queue and Multilevel Feedback Queue"
summary: "Scheduling with several ready queues, fixed assignment against movement between queues, worked timelines, and the parameters of a feedback queue."
---

# Multilevel Queue and Multilevel Feedback Queue

Different kinds of work want different treatment. So the ready queue is split into several queues.

---

## 1. Multilevel Queue (MLQ)

- Each process is assigned to **one queue for life**.
- Each queue has its own algorithm.
- The queues themselves are scheduled, by **fixed priority** (can starve lower ones) or by **time slicing** among queues (for example 80% to foreground, 20% to background).

```mermaid
flowchart TB
    H["System processes: highest"] --> I["Interactive: RR"]
    I --> B["Batch: FCFS, lowest"]
```

**Rules used here:** zero switch time, FIFO order inside each queue, and a process arriving at the end of a slice joins its queue before the process that used the slice is put back.

### Worked example

Queue 1 (interactive) is RR with $q = 2$. Queue 2 (batch) is FCFS. Queue 1 has **absolute priority** and preempts queue 2 at once. A preempted batch process keeps its place at the head.

| Process | Arrival | Burst | Queue |
| :---: | :---: | :---: | :---: |
| P1 | 0 | 6 | 2 |
| P2 | 1 | 4 | 1 |
| P3 | 2 | 3 | 1 |
| P4 | 9 | 2 | 1 |

```text
|  P1  |  P2  |  P3  |  P2  |  P3  |  P1  |  P4  |  P1  |
0      1      3      5      7      8      9      11     15
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 6 | 15 | 15 | 9 | 0 |
| P2 | 1 | 4 | 7 | 6 | 2 | 0 |
| P3 | 2 | 3 | 8 | 6 | 3 | 1 |
| P4 | 9 | 2 | 11 | 2 | 0 | 0 |

- Average turnaround time = 29/4 = **7.25**
- Average waiting time = 14/4 = **3.50**
- Average response time = 1/4 = **0.25**

- P1 runs from 0 to 1, then is preempted by P2.
- P1 resumes only when queue 1 is empty, and is preempted again by P4.

---

## 2. Multilevel Feedback Queue (MLFQ)

A process can **move between queues**, so the scheduler learns its behaviour.

- New processes enter the top queue.
- A process that uses its whole quantum is **demoted** (it looks CPU bound).
- A process that blocks early stays high (it looks I/O bound).
- **Aging** can promote long waiting processes.

It is defined by: the number of queues, the algorithm in each, when to demote, when to promote, and which queue a process enters.

### Worked example

| Queue | Policy |
| :--- | :--- |
| Q0 | RR, quantum 4 |
| Q1 | RR, quantum 8 |
| Q2 | FCFS |

A higher queue always preempts a lower one. A preempted process returns to the **head** of its queue and gets a **fresh quantum** when it next runs.

| Process | Arrival | Burst |
| :---: | :---: | :---: |
| P1 | 0 | 17 |
| P2 | 2 | 3 |
| P3 | 6 | 9 |
| P4 | 22 | 2 |

```text
t=  0: P1 arrives, joins Q0
t=  2: P2 arrives, joins Q0
t=  4: P1 used its full quantum, moves Q0 to Q1 (13 left)
t=  6: P3 arrives, joins Q0
t=  7: P2 finishes in Q0
t= 11: P3 used its full quantum, moves Q0 to Q1 (5 left)
t= 19: P1 used its full quantum, moves Q1 to Q2 (5 left)
t= 22: P4 arrives, joins Q0
t= 22: P3 preempted by a Q0 arrival, stays at head of Q1
t= 24: P4 finishes in Q0
t= 26: P3 finishes in Q1
t= 31: P1 finishes in Q2
```

```text
|  P1  |  P2  |  P3  |  P1  |  P3  |  P4  |  P3  |  P1  |
0      4      7      11     19     22     24     26     31
```

| Process | AT | BT | CT | TAT = CT - AT | WT = TAT - BT | RT |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| P1 | 0 | 17 | 31 | 31 | 14 | 0 |
| P2 | 2 | 3 | 7 | 5 | 2 | 2 |
| P3 | 6 | 9 | 26 | 20 | 11 | 1 |
| P4 | 22 | 2 | 24 | 2 | 0 | 0 |

- Average turnaround time = 58/4 = **14.50**
- Average waiting time = 27/4 = **6.75**
- Average response time = 3/4 = **0.75**

Short processes (P2, P4) finish quickly without the scheduler knowing their length in advance.

---

### Simulator

One time unit per step, for the same four processes.

```python
procs = {"P1": (0, 17), "P2": (2, 3), "P3": (6, 9), "P4": (22, 2)}  # arrival, burst
quantum = [4, 8, None]                                             # None = FCFS
left = {p: b for p, (a, b) in procs.items()}
queues, done, line = [[], [], []], {}, ""
cur, level, used, t = None, 0, 0, 0

def admit():
    for p, (a, _) in procs.items():
        if a == t:
            queues[0].append(p)

admit()
while len(done) < len(procs):
    if cur and level > 0 and queues[0]:          # higher queue preempts
        queues[level].insert(0, cur)
        cur = None
    if cur is None:
        for i, q in enumerate(queues):
            if q:
                cur, level, used = q.pop(0), i, 0
                break
    t += 1
    line += cur[1] if cur else "-"
    admit()
    if cur:
        left[cur] -= 1
        used += 1
        if left[cur] == 0:
            done[cur], cur = t, None
        elif used == quantum[level]:             # demote
            queues[level + 1].append(cur)
            cur = None

print(line)
for p, (a, b) in procs.items():
    print(p, "completion", done[p], "waiting", done[p] - a - b)
```

Output:

```text
1111222333311111111333443311111
P1 completion 31 waiting 14
P2 completion 7 waiting 2
P3 completion 26 waiting 11
P4 completion 24 waiting 0
```

The digit string matches the Gantt chart above.

---

## 3. Comparison

| Point | MLQ | MLFQ |
| :--- | :--- | :--- |
| Queue assignment | permanent | changes with behaviour |
| Flexibility | low | high |
| Overhead | low | higher |
| Starvation | possible | prevented with aging |
| Needs to know process type | yes | no |

---

## 4. Designing an MLFQ: a second case

To favour interactive work:

| Level | Quantum | Demote when |
| :--- | :--- | :--- |
| Q0 | 2 ms | the whole 2 ms is used |
| Q1 | 8 ms | the whole 8 ms is used |
| Q2 | FCFS | never |

A process with CPU bursts of 1 ms stays in Q0. A process with a 30 ms burst uses 2 ms in Q0, 8 ms in Q1 and the remaining 20 ms in Q2.

> [!NOTE]
> A process can cheat by blocking just before its quantum ends. Schedulers counter this by counting the total time used at each level.

---

## Common Mistakes

- **Letting processes move in an MLQ.** They do not.
- **Ignoring preemption by a higher queue** in the middle of a lower slice.
- **Not stating what happens to the unused quantum** after preemption.
- **"Higher queues have longer quanta."** Usually the opposite: the top queue has the shortest.

---

## Exam notes

**Memorise**

- MLQ: fixed queues. MLFQ: processes move.
- Five parameters of MLFQ: number of queues, algorithms, upgrade rule, demote rule, entry queue.

**Likely questions**

1. **Why does MLFQ approximate SJF?**
   - Short jobs finish in high queues, long jobs sink.

2. **How is starvation prevented?**
   - By aging or a periodic boost of all processes to the top queue.

3. **Two ways to schedule between queues?**
   - Fixed priority, or time slicing.

4. **Why give lower queues longer quanta?**
   - CPU bound jobs then switch less often.
