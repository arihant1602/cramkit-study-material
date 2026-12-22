---
title: "Bankers Algorithm"
summary: "Data structures, the safety algorithm and the resource-request algorithm, with full traces of granted, delayed, denied and invalid requests, and a C program."
---

# Bankers Algorithm

The **Banker's algorithm** (Dijkstra) avoids deadlock for resources with **several instances**. A banker lends only when every customer can still be satisfied in some order.

Requirement: every process declares its **maximum** demand in advance.

---

## 1. Data Structures

$n$ processes, $m$ resource types.

| Name | Size | Meaning |
| :--- | :--- | :--- |
| `Available` | $m$ | free instances |
| `Max` | $n \times m$ | maximum demand |
| `Allocation` | $n \times m$ | currently held |
| `Need` | $n \times m$ | `Max - Allocation` |

$X \le Y$ for vectors means **every** component of $X$ is at most that of $Y$.

---

## 2. Safety Algorithm

1. `Work = Available`, `Finish[i] = false` for all $i$.
2. Find $i$ with `Finish[i] = false` and `Need[i] <= Work`.
3. `Work = Work + Allocation[i]`, `Finish[i] = true`, go to 2.
4. Safe if all `Finish[i]` are true.

Cost $O(m n^2)$.

**Scan rule used here:** check P0, P1, P2 and so on cyclically. A safe sequence is usually not unique.

## 3. Resource-Request Algorithm

For a request vector from $P_i$:

1. If `Request > Need[i]`: **error**.
2. Else if `Request > Available`: $P_i$ **waits**.
3. Else pretend to allocate: `Available -= Request`, `Allocation[i] += Request`, `Need[i] -= Request`.
4. Run the safety algorithm. If safe, grant. If not, undo and make $P_i$ wait.

```mermaid
flowchart TB
    R["Request from Pi"] --> A{"Request within Need?"}
    A -->|"No"| E["Error"]
    A -->|"Yes"| B{"Request within Available?"}
    B -->|"No"| W["Pi waits"]
    B -->|"Yes"| S{"Trial state safe?"}
    S -->|"Yes"| G["Grant"]
    S -->|"No"| U["Undo, Pi waits"]
```

---

## 4. Worked Example: the State

| Process | Allocation (A,B,C) | Max (A,B,C) | Need = Max - Allocation |
|:---:|:---:|:---:|:---:|
| P0 | (1, 0, 1) | (5, 3, 3) | (4, 3, 2) |
| P1 | (2, 1, 1) | (3, 2, 2) | (1, 1, 1) |
| P2 | (2, 1, 2) | (7, 1, 4) | (5, 0, 2) |
| P3 | (0, 1, 1) | (2, 2, 2) | (2, 1, 1) |
| P4 | (1, 0, 0) | (4, 3, 3) | (3, 3, 3) |

Total instances = (9, 5, 7). Available = Total - sum of Allocation = (9, 5, 7) - (6, 3, 5) = **(3, 2, 2)**.

## 5. Is the State Safe?

| Check | Process | Need | Work | Need ≤ Work? | Work after |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | P0 | (4, 3, 2) | (3, 2, 2) | No, wait | unchanged |
| 2 | P1 | (1, 1, 1) | (3, 2, 2) | Yes | (5, 3, 3) |
| 3 | P2 | (5, 0, 2) | (5, 3, 3) | Yes | (7, 4, 5) |
| 4 | P3 | (2, 1, 1) | (7, 4, 5) | Yes | (7, 5, 6) |
| 5 | P4 | (3, 3, 3) | (7, 5, 6) | Yes | (8, 5, 6) |
| 6 | P0 | (4, 3, 2) | (8, 5, 6) | Yes | (9, 5, 7) |

**Safe.** Safe sequence: $\langle P_1, P_2, P_3, P_4, P_0 \rangle$.

---

## 6. Request 1: granted

**Request by P1 = (1, 0, 1)**

1. Request ≤ Need1 = (1, 1, 1)? Yes.
2. Request ≤ Available = (3, 2, 2)? Yes.
3. Pretend to allocate: Available = (2, 2, 1), Allocation1 = (3, 1, 2), Need1 = (0, 1, 0).
4. Run the safety algorithm on the new state:

| Check | Process | Need | Work | Need ≤ Work? | Work after |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | P0 | (4, 3, 2) | (2, 2, 1) | No, wait | unchanged |
| 2 | P1 | (0, 1, 0) | (2, 2, 1) | Yes | (5, 3, 3) |
| 3 | P2 | (5, 0, 2) | (5, 3, 3) | Yes | (7, 4, 5) |
| 4 | P3 | (2, 1, 1) | (7, 4, 5) | Yes | (7, 5, 6) |
| 5 | P4 | (3, 3, 3) | (7, 5, 6) | Yes | (8, 5, 6) |
| 6 | P0 | (4, 3, 2) | (8, 5, 6) | Yes | (9, 5, 7) |

**Safe.** Safe sequence: $\langle P_1, P_2, P_3, P_4, P_0 \rangle$.

**Decision: grant the request.**

## 7. Request 2: available but unsafe

**Request by P0 = (2, 2, 0)**

1. Request ≤ Need0 = (4, 3, 2)? Yes.
2. Request ≤ Available = (3, 2, 2)? Yes.
3. Pretend to allocate: Available = (1, 0, 2), Allocation0 = (3, 2, 1), Need0 = (2, 1, 2).
4. Run the safety algorithm on the new state:

| Check | Process | Need | Work | Need ≤ Work? | Work after |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | P0 | (2, 1, 2) | (1, 0, 2) | No, wait | unchanged |
| 2 | P1 | (1, 1, 1) | (1, 0, 2) | No, wait | unchanged |
| 3 | P2 | (5, 0, 2) | (1, 0, 2) | No, wait | unchanged |
| 4 | P3 | (2, 1, 1) | (1, 0, 2) | No, wait | unchanged |
| 5 | P4 | (3, 3, 3) | (1, 0, 2) | No, wait | unchanged |

**Unsafe.** Processes that cannot be shown to finish: P0, P1, P2, P3, P4.

**Decision: deny for now. P0 waits and the old state is restored.**

The resources are free, yet granting them is refused. This is the point of avoidance.

## 8. Request 3: not available

**Request by P2 = (4, 0, 0)**

1. Request ≤ Need2 = (5, 0, 2)? Yes.
2. Request ≤ Available = (3, 2, 2)? **No.** P2 must wait. No safety check is needed.

## 9. Request 4: exceeds the claim

**Request by P4 = (4, 0, 0)**

1. Request ≤ Need4 = (3, 3, 3)? **No.** The process exceeds its declared maximum: error.

Each request above is tested against the **original** state.

---

## 10. C Program

```c
#include <stdio.h>
#include <string.h>

#define P 5
#define R 3

static int alloc[P][R] = {{1,0,1},{2,1,1},{2,1,2},{0,1,1},{1,0,0}};
static int max_[P][R]  = {{5,3,3},{3,2,2},{7,1,4},{2,2,2},{4,3,3}};
static int avail[R]    = {3,2,2};

static int safe(int seq[P]) {
    int work[R], fin[P] = {0}, count = 0;
    memcpy(work, avail, sizeof work);
    for (int progress = 1; progress; ) {
        progress = 0;
        for (int i = 0; i < P; i++) {
            if (fin[i]) continue;
            int ok = 1;
            for (int j = 0; j < R; j++)
                if (max_[i][j] - alloc[i][j] > work[j]) ok = 0;
            if (!ok) continue;
            for (int j = 0; j < R; j++) work[j] += alloc[i][j];
            fin[i] = 1; seq[count++] = i; progress = 1;
        }
    }
    return count == P;
}

static void request(int p, int a, int b, int c) {
    int req[R] = {a, b, c}, seq[P];
    printf("P%d requests (%d,%d,%d): ", p, a, b, c);
    for (int j = 0; j < R; j++)
        if (req[j] > max_[p][j] - alloc[p][j]) { puts("error, exceeds need"); return; }
    for (int j = 0; j < R; j++)
        if (req[j] > avail[j]) { puts("wait, not available"); return; }
    for (int j = 0; j < R; j++) { avail[j] -= req[j]; alloc[p][j] += req[j]; }
    if (safe(seq)) { puts("granted"); return; }
    for (int j = 0; j < R; j++) { avail[j] += req[j]; alloc[p][j] -= req[j]; }
    puts("denied, state would be unsafe");
}

int main(void) {
    int seq[P];
    if (safe(seq)) {
        printf("safe, sequence:");
        for (int i = 0; i < P; i++) printf(" P%d", seq[i]);
        puts("");
    } else puts("unsafe");
    request(0, 2, 2, 0);
    request(2, 4, 0, 0);
    request(4, 4, 0, 0);
    request(1, 1, 0, 1);
    return 0;
}
```

Output:

```text
safe, sequence: P1 P2 P3 P4 P0
P0 requests (2,2,0): denied, state would be unsafe
P2 requests (4,0,0): wait, not available
P4 requests (4,0,0): error, exceeds need
P1 requests (1,0,1): granted
```

The first three requests leave the state unchanged, so the output matches the traces.

---

## Limitations

- Maximum needs must be known.
- The number of processes and resources is fixed.
- It is conservative: a refused request might never have caused deadlock.
- The check costs time on every request.

---

## Common Mistakes

- **Adding Max instead of Allocation** to Work when a process finishes. Add only what it holds.
- **Comparing only one resource type.** All components must fit.
- **Skipping the request checks** and going straight to the safety algorithm.
- **Not restoring the state** after a denial.
- **"Unsafe means deadlock now."** No.

---

## Exam notes

**Memorise**

- `Need = Max - Allocation`.
- Order of checks: Need, Available, safety.
- Check: Available plus all Allocation equals Total.

**Likely questions**

1. **What is a safe sequence?**
   - An order in which each process's Need can be met by Available plus the allocations of those before it.

2. **Can an unsafe state still avoid deadlock?**
   - Yes, if processes never ask for their maximum.

3. **Why is it called Banker's?**
   - A bank never lends so that it cannot satisfy all customers.

4. **Difference from deadlock detection?**
   - Banker's uses future Need to avoid. Detection uses current Request after the fact.
