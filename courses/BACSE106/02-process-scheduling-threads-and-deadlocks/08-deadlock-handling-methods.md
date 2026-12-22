---
title: "Deadlock Handling Methods"
summary: "Ignoring deadlocks, preventing them by breaking a necessary condition, avoiding them, detecting them with an algorithm, and recovering."
---

# Deadlock Handling Methods

| Method | Idea | Used where |
| :--- | :--- | :--- |
| Ignore (ostrich algorithm) | assume it is rare, restart if needed | most general purpose OSs for application resources |
| Prevention | make one necessary condition impossible | critical systems, lock ordering in kernels |
| Avoidance | grant only if the state stays safe | when maximum needs are known |
| Detection and recovery | allow it, then find and fix it | database systems |

---

## 1. Prevention: break a condition

| Condition | Technique | Cost |
| :--- | :--- | :--- |
| Mutual exclusion | make resources sharable (read only files) | not possible for printers or locks |
| Hold and wait | request everything at once, or release all before asking again | low utilisation, starvation |
| No preemption | if a request fails, give up what you hold | only for resources whose state can be saved |
| Circular wait | number all resources, request in **increasing** order | programmers must follow the order |

### Proof that ordering prevents circular wait

Suppose $P_0, P_1, \dots, P_{n-1}$ form a circular wait, with $P_i$ holding $R_i$ and requesting $R_{i+1}$ (indices mod $n$). The rule forces $f(R_i) < f(R_{i+1})$ for every $i$. Then

$$f(R_0) < f(R_1) < \dots < f(R_{n-1}) < f(R_0)$$

which is impossible.

### Worked example: fixing a lock order

`transfer(a, b)` locks account `a` then `b`. A simultaneous `transfer(b, a)` can deadlock. Fix: always lock the account with the **smaller ID first**.

| Call | Before | After |
| :--- | :--- | :--- |
| `transfer(7, 3)` | 7 then 3 | 3 then 7 |
| `transfer(3, 7)` | 3 then 7 | 3 then 7 |

Both now take account 3 first, so one of them simply waits.

---

## 2. Avoidance

The system needs advance information: each process declares its **maximum** need.

A state is **safe** if there is an order in which every process can get its maximum and finish.

| State | Meaning |
| :--- | :--- |
| Safe | no deadlock possible if the OS grants carefully |
| Unsafe | deadlock **may** happen |
| Deadlock | a subset of unsafe |

### Worked example: single resource type

12 tape drives. Allocation and maximum: P0 (5, 10), P1 (2, 4), P2 (2, 9). Free is $12 - 9 = 3$.

- P1 needs 2, take them, it finishes, free becomes $3 + 2 = 5$.
- P0 needs 5, finishes, free becomes $5 + 5 = 10$.
- P2 needs 7, finishes, free becomes 12.

Safe sequence: P1, P0, P2. If P2 were given 1 more drive (free 2), P1 could still finish (free 4), but P0 needs 5 and P2 needs 6: **unsafe**. So the request is refused.

For single instance resources, use **claim edges** in the RAG: grant a request only if turning it into an assignment creates no cycle. For several instances use the Banker's algorithm (next topic).

---

## 3. Detection

### Single instance

Find a cycle in the wait-for graph.

### Several instances

Like the safety algorithm, but it uses the **current request** instead of the maximum need.

1. `Work = Available`. `Finish[i] = true` if `Allocation[i]` is all zero, else false.
2. Find $i$ with `Finish[i] = false` and `Request[i] <= Work`.
3. `Work = Work + Allocation[i]`, `Finish[i] = true`, repeat.
4. Any `Finish[i] = false` means $P_i$ is deadlocked.

Cost: $O(m \times n^2)$ for $m$ resource types and $n$ processes.

### Worked example

Totals are A = 7, B = 2, C = 6.

| Process | Allocation (A,B,C) | Request (A,B,C) |
|:---:|:---:|:---:|
| P0 | (0, 1, 0) | (0, 0, 0) |
| P1 | (2, 0, 0) | (2, 0, 2) |
| P2 | (3, 0, 3) | (0, 0, 0) |
| P3 | (2, 1, 1) | (1, 0, 0) |
| P4 | (0, 0, 2) | (0, 0, 2) |

Available = (0, 0, 0).

| Process chosen | Request | Work before | Work after |
|:---:|:---:|:---:|:---:|
| P0 | (0, 0, 0) | (0, 0, 0) | (0, 1, 0) |
| P2 | (0, 0, 0) | (0, 1, 0) | (3, 1, 3) |
| P3 | (1, 0, 0) | (3, 1, 3) | (5, 2, 4) |
| P4 | (0, 0, 2) | (5, 2, 4) | (5, 2, 6) |
| P1 | (2, 0, 2) | (5, 2, 6) | (7, 2, 6) |

**No deadlock.** All can finish in the order P0, P2, P3, P4, P1.

Now P2 asks for one more C, so its request is (0, 0, 1):

| Process chosen | Request | Work before | Work after |
|:---:|:---:|:---:|:---:|
| P0 | (0, 0, 0) | (0, 0, 0) | (0, 1, 0) |

**Deadlocked:** P1, P2, P3, P4.

One extra request caused four processes to deadlock.

### Program

It runs the algorithm on both request matrices.

```python
alloc = [[0,1,0], [2,0,0], [3,0,3], [2,1,1], [0,0,2]]

def deadlocked(request, available):
    work = available[:]
    finish = [not any(a) for a in alloc]
    progress = True
    while progress:
        progress = False
        for i, a in enumerate(alloc):
            if not finish[i] and all(r <= w for r, w in zip(request[i], work)):
                work = [w + x for w, x in zip(work, a)]
                finish[i] = progress = True
    return [f"P{i}" for i, f in enumerate(finish) if not f]

req = [[0,0,0], [2,0,2], [0,0,0], [1,0,0], [0,0,2]]
print("original request:", deadlocked(req, [0,0,0]) or "no deadlock")
req[2] = [0,0,1]
print("P2 asks for one C:", deadlocked(req, [0,0,0]) or "no deadlock")
```

Output:

```text
original request: no deadlock
P2 asks for one C: ['P1', 'P2', 'P3', 'P4']
```

**How often to run it?** On every blocked request (finds the culprit, costly), or periodically, or when CPU utilisation drops.

---

## 4. Recovery

| Option | Variants | Problem |
| :--- | :--- | :--- |
| Terminate processes | all deadlocked, or one at a time until the cycle breaks | lost work, repeated detection |
| Preempt resources | take from a **victim**, **roll back** the victim | need checkpoints, possible **starvation** |

**Choosing a victim:** priority, time already used and remaining, resources held, resources still needed, number of processes affected. Count the number of rollbacks in the cost to avoid starvation.

---

## Common Mistakes

- **Confusing prevention and avoidance.** Prevention restricts how requests are made. Avoidance examines each request using future claims.
- **"Unsafe means deadlocked."** It only means deadlock cannot be ruled out.
- **Using Need in the detection algorithm.** Detection uses the current Request.
- **Forgetting the zero allocation rule** in step 1.

---

## Exam notes

**Memorise**

- Four approaches: ignore, prevent, avoid, detect and recover.
- One technique per condition.

**Likely questions**

1. **How is circular wait prevented?**
   - A total order on resources, requests only in increasing order.

2. **What is a safe state?**
   - One with at least one safe sequence.

3. **Name two recovery methods.**
   - Process termination and resource preemption with rollback.

4. **Why do many systems ignore deadlocks?**
   - They are rare and prevention or detection has a constant cost.
