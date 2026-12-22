---
title: "Shared Resources and Synchronization in RTOS"
summary: "Covers critical sections, mutex vs. binary/counting semaphores, deadlock (Coffman conditions) and livelock, unbounded priority inversion (Mars Pathfinder 1997), Priority Inheritance (PIP) and Priority Ceiling (PCP) protocols, worked blocking-time RTA numerical, and ISR synchronization rules."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 4 lecture PDF is present in the course vault; this topic covers Marilyn Wolf's *Computers as Components* (Chapter 6) and classic real-time synchronization protocols per the BACSE324 syllabus.

Real-time tasks rarely run in isolation—they share SPI buses, UART logs, motor commands, and sensor structs. Unprotected sharing causes **data corruption**, while naive locking causes **deadlocks** and **unbounded priority inversion**!

---

## 1. Critical Sections, Mutexes, and Semaphores

- **Critical section:** Code segment accessing a shared non-reentrant resource; requires **mutual exclusion** (at most one task inside at a time).

| Primitive | Initial Value / Purpose | **Ownership?** | Priority Inheritance? | Safe in ISR? |
| :--- | :--- | :--- | :--- | :--- |
| **Mutex** | Mutual exclusion lock (`1` lock) | **Yes!** *(locker must unlock)* | **Yes** (typical RTOS) | **NO** (never block/lock in ISR) |
| **Binary Semaphore** | Event signaling (`0` or `1`) | **No!** *(ISR gives, task takes)* | Usually **No** | **`Give()` YES** / `Take()` NO |
| **Counting Semaphore** | Resource pool count (`0..N`) | **No** | No | **`Give()` YES** / `Take()` NO |

- **Key rule:** Use a **mutex** to *protect shared data* (`lock` → edit → `unlock`); use a **binary semaphore** to *signal an event* (e.g., UART ISR wakes parser task!).

---

## 2. Deadlock and Livelock

### 2.1 Four Necessary Coffman Conditions for Deadlock

Deadlock (two+ tasks permanently frozen waiting for each other) happens **only if ALL four hold simultaneously** — break **any one** to prevent deadlock:

1. **Mutual exclusion:** At least one resource cannot be shared.
2. **Hold and wait:** A task holds one lock while requesting another.
3. **No preemption:** Locks cannot be forcibly stripped from a holder.
4. **Circular wait:** Task `A` waits on `B`'s lock while `B` waits on `A`'s lock *(easiest to break via strict **lock ordering**!)*.

- **Livelock:** Tasks are **not blocked** — they keep actively running and retrying/yielding in response to each other, yet make **zero forward progress**!

---

## 3. Unbounded Priority Inversion (Mars Pathfinder, 1997)

When **three priorities** collide (`H > M > L`) and **`H` shares a mutex with `L`**:

```text
Time:    0   1   2   3   4   5   6   7   8   9  10  11  12
H (hi):          [X--blocked waiting on L's lock!--X][H runs]
M (md):              [M preempts L and hogs CPU!]
L (lo):  [lock][L]                                [L unlocks]
```

*(Legend: `L` grabs mutex at `t=0`, `H` arrives at `t=2` and blocks on `L`'s lock, `M` arrives at `t=3` and preempts `L`! Because `M` does NOT need the mutex, `M` delays **`H` indirectly for an UNBOUNDED time**!)*

```mermaid
sequenceDiagram
    participant L as "Low Task (L)"
    participant M as "Medium Task (M)"
    participant H as "High Task (H)"
    L->>L: "t=0: Locks shared Mutex"
    H->>L: "t=2: Preempts L, requests Mutex -> BLOCKED!"
    M->>L: "t=3: Preempts L (no Mutex needed!)"
    Note over M,H: "M delays H indirectly (UNBOUNDED inversion!)"
    M-->>L: "M finishes, L finally resumes & unlocks"
    L-->>H: "H acquires Mutex & finishes LATE!"
```

- **Famous Real-World Case — Mars Pathfinder (1997):** On Mars, a low-priority meteorological task held a shared **information-bus mutex** needed by a high-priority bus-management task, while a medium-priority communications task preempted it—causing watchdog resets! Ground engineers fixed it remotely by enabling **priority inheritance** on VxWorks mutexes!

---

## 4. Solutions: Priority Inheritance (PIP) & Priority Ceiling (PCP)

### 4.1 Priority Inheritance Protocol (PIP)

- **Mechanism:** The moment high-priority task **`H`** blocks waiting on a mutex held by low-priority **`L`**, the kernel **temporarily boosts `L`'s priority up to `prio(H)`**!

- **Effect:** Medium task **`M`** can no longer preempt `L`! `L` finishes its critical section quickly, releases the mutex, drops back to its base priority, and immediately hands the lock to **`H`**.

- **Remaining weaknesses of PIP:**
  - **Chained blocking:** If `H` needs `m` different locks held by lower tasks, `H` can still be blocked up to **`m` separate critical sections**!
  - **Does NOT prevent deadlock** if tasks lock two mutexes in opposite orders.

### 4.2 Priority Ceiling Protocol (PCP) & Immediate PCP (SRP)

- **Resource ceiling:** Every mutex `S` is assigned a static **ceiling priority** equal to the **highest priority of any task that ever locks `S`**.

- **Basic PCP rule:** A task may lock a free mutex `S` **only if its priority is strictly higher than the ceilings of ALL mutexes currently held by OTHER tasks**; otherwise it blocks immediately (and the holder inherits its priority).

- **Immediate PCP (IPCP / Highest Locker / Stack Resource Policy):** The instant a task acquires mutex `S`, its priority immediately jumps to **`ceiling(S)`**—simpler to implement in real RTOSs (`PTHREAD_PRIO_PROTECT` in POSIX!).

- **Two powerhouse theorems of PCP / IPCP:**
  1. **Single-blocking bound:** Any task `H` can be blocked for **at most ONE critical section** (never chained!).
  2. **Guaranteed deadlock-free** (no circular wait can ever form!).

### 4.3 Protocol Comparison Table

| Property | **Plain Mutex** | **PIP** | **PCP / IPCP** |
| :--- | :--- | :--- | :--- |
| **Unbounded inversion?** | **Yes (catastrophic!)** | **No (bounded)** | **No (bounded)** |
| **Max critical sections blocking `H`** | Unbounded | Up to $\min(n_{\text{low}}, m_{\text{shared}})$ (**chained!**) | **At most `1`!** |
| **Deadlock-free?** | No | No | **Yes!** |
| **POSIX attribute** | `PTHREAD_PRIO_NONE` | `PTHREAD_PRIO_INHERIT` | `PTHREAD_PRIO_PROTECT` |
| **Setup requirement** | None | None (dynamic) | Must know ceilings up front |

---

## 5. Worked Blocking-Time + RTA Numerical (PIP vs. PCP)

Augment exact RTA with worst-case blocking time **$B_i$**:

$$R_i^{(k+1)} = C_i + B_i + \sum_{j \in hp(i)} \left\lceil \frac{R_i^{(k)}}{T_j} \right\rceil C_j$$

- **Task set:** $\tau_1 = (C=2, T=7, D=7)$, $\tau_2 = (C=2, T=10, D=10)$, $\tau_3 = (C=6, T=25, D=25)$ ($U = 0.7257$).

- **Shared locks held by $\tau_3$:** Two nested critical sections `S1` (length `3`, shared with $\tau_1$) and `S2` (length `3`, shared with $\tau_2$).

### Case 1: Under PIP (Chained Blocking Possible)

- Worst-case blocking for $\tau_1$: **`B1 = 3 + 3 = 6`** (both critical sections!); **`B2 = 3`**.

- $\tau_1$: $R_1^{(0)} = 2 + 6 = \mathbf{8 > D_1 (=7)}$ → **DEADLINE MISS!**

- $\tau_2$: $R_2^{(0)} = 2 + 3 = 5 \to 5 + \lceil 5/7 \rceil(2) = 7 \to 5 + \lceil 7/7 \rceil(2) = \mathbf{7 \le 10}$ ✅

- $\tau_3$: $R_3 = 6 \to 10 \to 12 \to 14 \to \mathbf{14 \le 25}$ ✅

### Case 2: Under PCP (At Most ONE Critical Section!)

- Worst-case blocking for $\tau_1$: **`B1 = max(3, 3) = 3`**; **`B2 = 3`**.

- $\tau_1$: $R_1^{(0)} = 2 + 3 = \mathbf{5 \le D_1 (=7)}$ → **PASS!**

- $\tau_2$: **`R2 = 7 ≤ 10`** ✅

- $\tau_3$: **`R3 = 14 ≤ 25`** ✅

*(Exact same tasks, exact same CPU utilization—switching from **PIP** to **PCP** turns a failing system into a provably safe one!)*

---

## 6. ISR-Safe Synchronization Rules

- **Never block inside an ISR:** An interrupt has no thread stack to put to sleep—never call `lock()`, `take(timeout > 0)`, or `delay()` inside an ISR!

- **Use `FromISR` non-blocking variants** (e.g., FreeRTOS `xSemaphoreGiveFromISR()`, `xQueueSendFromISR()`) to defer heavy work to a high-priority handler task!

- **Keep critical sections ultra-short:** Disable interrupts only for a few instructions around tiny flag updates—never across UART prints or `delay()` calls!

---

## 7. Common Mistakes and Misconceptions

- **Using a binary semaphore instead of a mutex to guard shared RAM.**
  - Binary semaphores usually lack **ownership** and **priority inheritance**, exposing you to unbounded priority inversion!

- **Thinking Priority Inheritance prevents deadlocks.**
  - PIP only fixes unbounded priority inversion—two tasks locking `A→B` and `B→A` still deadlock under PIP!

- **Forgetting `B_i` when running RTA on systems with shared locks.**
  - Ignoring blocking time falsely proves schedulability for task sets that miss deadlines under lock contention!

- **Calling blocking mutex APIs inside an interrupt handler.**
  - Crashes the RTOS kernel or hangs the CPU immediately.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] **Mutex (ownership, PIP/PCP) vs. Binary Sem (signaling, no ownership) vs. Counting Sem (pool).**
- [ ] **4 Coffman conditions:** Mutual exclusion, Hold & wait, No preemption, Circular wait.
- [ ] **Unbounded priority inversion:** `H` waits on `L`, `M` preempts `L` indefinitely (Mars Pathfinder 1997!).
- [ ] **PIP:** boosts holder to `prio(H)` (still allows chained blocking & deadlock!).
- [ ] **PCP / IPCP:** ceiling = highest user prio; **max 1 blocking CS**, **deadlock-free**!
- [ ] **RTA w/ blocking:** $R_i^{(k+1)} = C_i + B_i + \sum_{j \in hp(i)} \lceil R_i^{(k)}/T_j \rceil C_j$.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between a mutex and a binary semaphore in an RTOS.**
   **A:** A **mutex** enforces **ownership** (only the locking task may unlock it) and typically supports **priority inheritance/ceiling** to prevent unbounded inversion. A **binary semaphore** has no ownership—an ISR or another task may signal it—making it suited for **event signaling**, not mutual exclusion.

2. **Q: Explain unbounded priority inversion using three tasks `H`, `M`, and `L`.**
   **A:** `L` locks a shared mutex, then `H` arrives and blocks on it. Before `L` releases the mutex, `M` (which needs no mutex) preempts `L` and runs indefinitely—indirectly delaying `H` despite `H` having higher priority than `M`.

3. **Q: How does Priority Ceiling Protocol (PCP) improve upon Priority Inheritance Protocol (PIP)?**
   **A:** Under PIP, a high-priority task can still suffer **chained blocking** across multiple locks and **deadlocks**. PCP guarantees a task is blocked for **at most one critical section** and is **provably deadlock-free**.

4. **Q: List the four Coffman conditions for deadlock and the easiest one to break in firmware.**
   **A:** Mutual exclusion, hold and wait, no preemption, and circular wait. **Circular wait** is easiest to break by imposing a **strict global lock-acquisition order** (always lock `M1` before `M2`).

5. **Q: Why can you never call a blocking `mutex_lock()` inside an ISR?**
   **A:** ISRs do not execute in a schedulable task context and cannot sleep waiting for a lock—blocking stalls the interrupt controller and can deadlock the entire system.
