---
title: "Classification, Issues, and Challenges in Real-Time Systems"
summary: "Covers real-time correctness, GPOS vs. RTOS comparison, hard/firm/soft and static/dynamic classifications, the periodic/aperiodic/sporadic task model, core RTS challenges, and RTOS kernel architecture including task states, TCB, and IPC primitives."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 4 lecture PDF is present in the course vault; this module aligns with the official BACSE324 syllabus, Marilyn Wolf's *Computers as Components* (Chapter 6), and standard real-time systems theory.

In a desktop OS, "fast on average" is good enough. In a **Real-Time System (RTS)**, **correctness = logical correctness + temporal correctness**—a right answer delivered after its deadline is a **wrong answer**.

---

## 1. GPOS vs. RTOS Comparison

| Criterion | **GPOS** (Windows, Desktop Linux) | **RTOS** (FreeRTOS, eCos, VxWorks, QNX) |
| :--- | :--- | :--- |
| **Primary goal** | High **average throughput** & fairness | **Determinism** & meeting deadlines |
| **Scheduling** | Fair time-sharing; dynamic fairness boosts | **Strict priority-based preemptive** |
| **Interrupt latency** | Variable (ms possible) | **Bounded, minimal** (`µs` range) |
| **Memory footprint** | Hundreds of MB to GB | **KB** (e.g., `6–50 KB` Flash) |
| **Virtual memory / MMU** | Always (swap/paging adds jitter!) | Often none (MPU optional) |
| **Kernel blocking** | Non-preemptive critical zones | Very short, bounded kernel locks |
| **Typical failure** | UI lag or slow app | **Missed deadline / safety fault** |

---

## 2. Classification of Real-Time Systems

### 2.1 By Deadline Strictness

| Class | Consequence of Missing a Deadline | Utility After Deadline | Example |
| :--- | :--- | :--- | :--- |
| **Hard RTS** | **Catastrophic failure** (injury/loss) | Negative / unacceptable | Airbag, ABS brakes, pacemaker |
| **Firm RTS** | **No catastrophe**, result discarded | **Zero** (`0`) | Dropped live video frame, radar track |
| **Soft RTS** | Degraded quality of service | **Drops gradually** (`> 0`) | Streaming audio, thermostat LCD |

### 2.2 By Scheduling Time & Adaptability

- **Static (offline) RTS:** Task parameters and schedules are fixed **before runtime** (table-driven cyclic executives, classic aircraft controllers). Highly predictable, inflexible.

- **Dynamic (online) RTS:** Tasks arrive and get scheduled **at runtime** (EDF, dynamic priority systems). Flexible, harder to guarantee under overload.

### 2.3 By Task Arrival Pattern & Formal Task Model

A real-time task $\tau_i$ is described by the 4-tuple **$(C_i, T_i, D_i, \phi_i)$**:

- **$C_i$:** Worst-Case Execution Time (**WCET**).

- **$T_i$:** Period (or **minimum inter-arrival time** for sporadic tasks).

- **$D_i$:** Relative deadline (implicit-deadline tasks assume **$D_i = T_i$**; constrained assume **$D_i \le T_i$**).

- **$\phi_i$:** Phase / first release time (**synchronous** systems assume $\phi_i = 0$ for all tasks!).

| Task Type | Arrival Pattern | Deadline Guarantee | Example |
| :--- | :--- | :--- | :--- |
| **Periodic** | Exact fixed interval $T_i$ | Hard/firm/soft | `1 kHz` IMU control loop |
| **Sporadic** | Irregular, **bounded min gap** $T_i$ | **Can be guaranteed!** | Emergency stop button, CAN fault |
| **Aperiodic** | Completely unpredictable (`min gap = 0`) | Best-effort / soft only | User button tap, random debug log |

---

## 3. Major Issues and Challenges in RTS

- **Determinism & predictability:** Every operation (`malloc`, caches, Flash wait states, loops) must have a **tight, known WCET bound**—avoid dynamic heap fragmentation (`malloc`/`free`) in hard real-time tasks!

- **Jitter:** Variation in periodic release or response time ($\text{Jitter} = R_{\max} - R_{\min}$); breaks audio, servo, and motor control loops.

- **Interrupt latency & dispatch overhead:** Time from hardware IRQ assertion to the first ISR instruction—plus **context-switch time** to save/restore CPU registers and switch tasks.

- **Shared resources & priority inversion:** High-priority tasks blocked indefinitely by lower-priority lock holders (solved via **PIP / PCP** in Topic 03).

- **Multirate interaction:** Fast control loops (`1 ms`) and slow telemetry (`1 s`) share one CPU and bus without starving either.

- **Memory footprint & power vs. deadlines:** Meeting deadlines with minimal SRAM/Flash and dropping straight back into deep sleep between ticks (tickless idle!).

- **Clock synchronization & distributed fault tolerance:** Multi-MCU cars/planes need bounded clock drift across CAN/Ethernet buses and graceful failover when a node dies.

- **Overload handling (domino effect):** Dynamic schedulers like EDF can cascade-miss *multiple* deadlines simultaneously if total utilization briefly exceeds `100%`!

---

## 4. RTOS Kernel Architecture

### 4.1 Software Execution Models Compared

| Model | How Tasks Run | Preemption? | Latency | Complexity |
| :--- | :--- | :--- | :--- | :--- |
| **Bare-metal Superloop** | `while (1)` calls functions in order | **No** (polling) | Poor (longest func) | Lowest |
| **Foreground / Background** | Background `while(1)` + foreground ISRs | ISRs only | Good for ISRs | Low |
| **Cooperative Kernel** | Tasks call `yield()` voluntarily | **No** (between tasks) | Unbounded if hung | Medium |
| **Preemptive RTOS** | Scheduler forces highest-prio Ready task | **Yes (immediate!)** | **Tight & bounded** | Higher (needs locks!) |

### 4.2 Task Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> Ready : Task created
    Ready --> Running : Scheduler dispatch (highest prio)
    Running --> Ready : Preempted or time-slice expired
    Running --> Blocked : Wait for delay, mutex, queue, or ISR
    Blocked --> Ready : Event / resource / timeout arrives
    Running --> Suspended : Explicit suspend call
    Blocked --> Suspended : Explicit suspend call
    Suspended --> Ready : Resume call
    Running --> [*] : Task deleted
```

- **Running:** Currently owns the CPU core (exactly 1 task per single core).

- **Ready:** Eligible to run, waiting behind an equal- or higher-priority task.

- **Blocked (Waiting):** Sleeping on a timer tick, semaphore, mutex, queue, or event flag — consumes **0% CPU**!

- **Suspended:** Explicitly paused; invisible to scheduler until resumed.

### 4.3 Core Kernel Building Blocks

- **Task Control Block (TCB):** Per-task struct storing **saved stack pointer**, **priority**, **state**, **time slice**, blocked-list link, and optional task name.

- **Tick timer (e.g., ARM `SysTick`):** Fires periodically (typically `1 ms` = `1 kHz` tick) to wake sleeping tasks and trigger round-robin slicing.

- **Tickless idle:** Disables periodic tick during long sleeps so battery-powered nodes stay in deep sleep without waking every `1 ms`!

- **IPC & Synchronization Primitives:**
  - **Queue / Mailbox:** Thread-safe FIFO passing fixed-size data/messages between tasks or ISRs.
  - **Semaphore (binary / counting):** Signals events or counts available pooled resources.
  - **Mutex:** Protects shared critical sections with **ownership** and **priority inheritance**.
  - **Event Flags / Groups:** Wait on logical AND/OR combinations of multiple bit flags.

---

## 5. Common Mistakes and Misconceptions

- **Assuming "real-time" means "ultra-fast."**
  - A greenhouse controller checking temperature once every `10 seconds` is real-time if it *guarantees* that deadline; a `5 GHz` gaming PC dropping random frames is **not** hard real-time.

- **Confusing *aperiodic* with *sporadic* tasks.**
  - **Sporadic** tasks have a guaranteed minimum inter-arrival time $T_i$, so schedulability *can* be proven; **aperiodic** tasks have no lower bound and cannot carry hard guarantees.

- **Thinking a bare-metal `while (1)` loop needs mutexes everywhere.**
  - Only **preemption** (ISRs or preemptive RTOS tasks) creates race conditions; cooperative tasks share safely between explicit yields (still protect ISR-shared data!).

- **Using `malloc()` / `free()` inside periodic hard real-time tasks.**
  - Heap fragmentation causes non-deterministic runtime and eventual allocation failure—pre-allocate static buffers or fixed-size memory pools!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] **Real-time correctness** = logical + temporal.
- [ ] **GPOS vs. RTOS:** throughput/fairness vs. determinism/bounded latency.
- [ ] **Hard / Firm / Soft**, **Static / Dynamic**, **Periodic / Sporadic / Aperiodic** (`(C_i, T_i, D_i, φ_i)`).
- [ ] **Issues:** determinism, jitter, interrupt latency, context switch, memory/power, priority inversion, overload domino effect.
- [ ] **Task states:** Ready ↔ Running → Blocked → Ready (+ Suspended), managed via **TCB** + **tick timer** (`SysTick`).
- [ ] **IPC:** Queue, Mailbox, Semaphore, Mutex, Event Flags.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between hard, firm, and soft real-time systems.**
   **A:** Missing a deadline in a **hard** RTS causes catastrophic failure (airbag). In a **firm** RTS, the late result is useless and discarded without catastrophe (dropped video frame). In a **soft** RTS, late results degrade quality gracefully while remaining partially useful (audio glitch).

2. **Q: Why can sporadic tasks be guaranteed to meet hard deadlines while aperiodic tasks cannot?**
   **A:** **Sporadic** tasks specify a known **minimum inter-arrival time** $T_i$, bounding worst-case CPU demand. **Aperiodic** tasks can arrive arbitrarily close together, making worst-case load unbounded.

3. **Q: What information is stored inside a Task Control Block (TCB)?**
   **A:** Saved stack pointer (and CPU context link), task priority, current state (`Ready`/`Running`/`Blocked`/`Suspended`), timer/delay wake tick, pointers for ready/wait queues, and task metadata (ID, stack bounds).

4. **Q: Why is `malloc()` discouraged inside hard real-time firmware?**
   **A:** Dynamic allocation suffers unpredictable search times (breaking WCET bounds) and heap fragmentation over long uptimes, risking sudden allocation failure.

5. **Q: Explain tickless idle and why it matters for battery-powered RTOS devices.**
   **A:** Normally a `1 ms` RTOS tick wakes the CPU 1,000 times/second even when all tasks sleep. **Tickless idle** programs a single wakeup timer for the next real task event, letting the MCU remain in deep sleep longer and slashing energy draw.
