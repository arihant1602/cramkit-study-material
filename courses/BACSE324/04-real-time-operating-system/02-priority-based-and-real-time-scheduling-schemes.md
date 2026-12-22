---
title: "Priority-Based and Real-Time Scheduling Schemes"
summary: "Covers CPU utilization and hyperperiod, Rate Monotonic (Liu-Layland and exact RTA), Deadline Monotonic, Earliest Deadline First, Least Laxity First, cyclic executives, complete Python-verified RMS vs. EDF hyperperiod traces, and algorithm comparisons."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 4 lecture PDF is present in the course vault; this topic covers Marilyn Wolf's *Computers as Components* (Chapter 6) and classic real-time scheduling theory per the BACSE324 syllabus.

Scheduling decides **which Ready task runs on the CPU at every instant**. Real-time scheduling theory gives us **mathematical proofs**—before flashing a single board—that every task finishes before its deadline!

---

## 1. Key Definitions and Metrics

- **Preemptive vs. Non-preemptive:** Preemptive kernels immediately interrupt a lower-priority task when a higher-priority task arrives; non-preemptive kernels wait until the running task yields or finishes (lower overhead, worse latency).

- **Static vs. Dynamic priority:** Static assigns each task one fixed priority forever (**RMS**, **DMS**); dynamic recomputes priority at runtime based on urgency (**EDF**, **LLF**).

- **CPU Utilization ($U$):** Fraction of CPU time consumed by $n$ periodic tasks:

  $$U = \sum_{i=1}^{n} \frac{C_i}{T_i}$$

  - Necessary condition for **any** single-core schedule: **$U \le 1.0\ (100\%)$**.

- **Hyperperiod ($H$):** Shortest repeating interval of a synchronous periodic task set ($\phi_i = 0$):

  $$H = \operatorname{LCM}(T_1, T_2, \dots, T_n)$$

---

## 2. Rate Monotonic Scheduling (RMS)

**RMS** (Liu & Layland, 1973) is the **optimal static-priority** algorithm for independent, preemptive, periodic tasks with implicit deadlines ($D_i = T_i$).

- **Priority rule:** **Shorter period $T_i$ = HIGHER priority** (runs more frequently → higher priority!).

### 2.1 Liu–Layland (LL) Utilization Bound (*Sufficient, NOT Necessary!*)

$$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le U_{LL}(n) = n\left(2^{1/n} - 1\right)$$

| Tasks ($n$) | `1` | `2` | `3` | `4` | `5` | `∞` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **LL Bound** | `100.00%` | **`82.84%`** | **`77.98%`** | `75.68%` | `74.35%` | **`69.31%` ($\ln 2$)** |

- **Crucial exam caveats:**
  - If **$U \le U_{LL}(n)$** → **GUARANTEED schedulable**!
  - If **$U_{LL}(n) < U \le 1.0$** → **INCONCLUSIVE** (may still pass! Run **exact RTA** below!).
  - **Harmonic periods** (every larger period is an exact integer multiple of smaller ones, e.g., `5, 10, 20 ms`) achieve **`100%` utilization** under RMS!

### 2.2 Exact Response-Time Analysis (RTA — *Necessary & Sufficient!*)

For tasks sorted highest-to-lowest priority ($\tau_1$ highest), compute worst-case response time $R_i$ iteratively from $R_i^{(0)} = C_i$:

$$R_i^{(k+1)} = C_i + \sum_{j \in hp(i)} \left\lceil \frac{R_i^{(k)}}{T_j} \right\rceil C_j$$

- Stop when **$R_i^{(k+1)} = R_i^{(k)}$** (converged!) or when **$R_i^{(k+1)} > D_i$** (**deadline MISS!**).

- Task set is schedulable iff **$R_i \le D_i$ for ALL tasks $i = 1, \dots, n$**.

---

## 3. Deadline Monotonic Scheduling (DMS)

Used when **relative deadlines are shorter than periods ($D_i < T_i$, constrained deadlines)**.

- **Priority rule:** **Shorter relative deadline $D_i$ = HIGHER priority** (reduces to RMS when $D_i = T_i$!).

- **Optimality:** Proven **optimal static-priority** algorithm for constrained-deadline tasks ($D_i \le T_i$). Test schedulability with the exact same **RTA** equation!

### Worked Comparison: DMS Succeeds Where RMS Fails

Task set: $\tau_1 = (C=1, T=6, D=3)$, $\tau_2 = (C=3, T=5, D=5)$ ($U = 1/6 + 3/5 = 0.7667$).

- **RMS priority** ($T_2 = 5 < T_1 = 6 \implies \tau_2 > \tau_1$):
  - $R_2 = 3 \le 5$ ✅
  - $R_1^{(0)} = 1 \implies R_1^{(1)} = 1 + \lceil 1/5 \rceil(3) = 4 \implies R_1^{(2)} = 1 + \lceil 4/5 \rceil(3) = \mathbf{4 > D_1 (=3)}$ → **MISS!**

- **DMS priority** ($D_1 = 3 < D_2 = 5 \implies \tau_1 > \tau_2$):
  - $R_1 = 1 \le 3$ ✅
  - $R_2^{(0)} = 3 \implies R_2^{(1)} = 3 + \lceil 3/6 \rceil(1) = 4 \implies R_2^{(2)} = 3 + \lceil 4/6 \rceil(1) = \mathbf{4 \le D_2 (=5)}$ → **ALL PASS!**

---

## 4. Earliest Deadline First (EDF) & Least Laxity First (LLF)

### 4.1 Earliest Deadline First (EDF) — *Optimal Dynamic Priority*

- **Priority rule:** At every instant, run the Ready job with the **smallest absolute deadline $d_i$** (closest deadline wins!).

- **Schedulability test (preemptive, independent, $D_i = T_i$):**

  $$U = \sum_{i=1}^{n} \frac{C_i}{T_i} \le 1.0 \quad (\textbf{Necessary AND Sufficient!})$$

- **Advantage:** Achieves full **`100%` CPU utilization** with fewer context switches than LLF.

- **Overload flaw (domino effect):** If $U$ briefly exceeds `100%`, EDF fails unpredictably across multiple jobs—whereas RMS guarantees high-priority tasks keep meeting deadlines!

### 4.2 Least Laxity First (LLF / LLF-Slack)

- **Priority rule:** At every instant $t$, compute each job's **laxity (slack time)**:

  $$L_i(t) = d_i - t - c_i^{\text{rem}}$$

  - Run the Ready job with the **smallest $L_i(t)$**! (`L = 0` means zero spare time left—must run NOW!)

- **Major practical pitfall — Thrashing:** Whenever two active jobs share equal laxity, every tick flips who has lower laxity, causing **excessive context-switch ping-pong**!

  - *Worked check* (`T1=(C=2, T=4)`, `T2=(C=3, T=6)`):
    - `t = 0`: `L1 = 4-0-2 = 2`, `L2 = 6-0-3 = 3` → runs **`T1`** (`T1` rem becomes `1`).
    - `t = 1`: `L1 = 4-1-1 = 2`, `L2 = 6-1-3 = 2` → **TIE!** Switches to **`T2`** (`T2` rem becomes `2`).
    - `t = 2`: `L1 = 4-2-1 = 1`, `L2 = 6-2-2 = 2` → switches back to **`T1`**!
    - `t = 3`: only `T2` (`L2 = 1`) → runs **`T2`**.
    - `t = 4`: `T2` (`L2 = 1`), new `T1` (`L1 = 2`) → runs **`T2`**.
    - `t = 5`: `T1` (`L1 = 1`) → runs **`T1`**.

### 4.3 Cyclic Executive & Round Robin (Brief Contrast)

- **Cyclic Executive (Table-Driven / Frame-Based):** Static repeating table divides hyperperiod $H$ into fixed minor **frames**; zero scheduler overhead, super deterministic for safety-critical avionics, hard to modify when adding new tasks.

- **Round Robin (RR):** Equal time slices for same-priority tasks—fair for interactive apps, **poor for hard deadlines** unless combined with priority queues (like `SCHED_RR`).

---

## 5. Complete Worked Hyperperiod Traces (Python-Verified)

### Worked Example A: Fails Liu–Layland, PASSES RMS via Exact RTA!

Task set: **$\tau_1 = (1, 4)$, $\tau_2 = (2, 5)$, $\tau_3 = (2, 10)$** ($D_i = T_i$).

- **Utilization:** $U = \frac{1}{4} + \frac{2}{5} + \frac{2}{10} = 0.25 + 0.40 + 0.20 = \mathbf{0.85\ (85.0\%)}$.

- **LL check ($n=3$):** $0.85 > 0.7798$ → **LL inconclusive!**

- **Hyperperiod:** $H = \operatorname{LCM}(4, 5, 10) = \mathbf{20}$.

- **Exact RTA (RMS order $\tau_1 > \tau_2 > \tau_3$):**
  - $\tau_1$: $R_1 = \mathbf{1 \le 4}$ ✅
  - $\tau_2$: $R_2^{(0)}=2 \to 2 + \lceil 2/4 \rceil(1) = 3 \to 2 + \lceil 3/4 \rceil(1) = \mathbf{3 \le 5}$ ✅
  - $\tau_3$:
    - $R_3^{(0)} = 2$
    - $R_3^{(1)} = 2 + \lceil 2/4 \rceil(1) + \lceil 2/5 \rceil(2) = 2 + 1 + 2 = 5$
    - $R_3^{(2)} = 2 + \lceil 5/4 \rceil(1) + \lceil 5/5 \rceil(2) = 2 + 2 + 2 = 6$
    - $R_3^{(3)} = 2 + \lceil 6/4 \rceil(1) + \lceil 6/5 \rceil(2) = 2 + 2 + 4 = 8$
    - $R_3^{(4)} = 2 + \lceil 8/4 \rceil(1) + \lceil 8/5 \rceil(2) = 2 + 2 + 4 = \mathbf{8 \le 10}$ ✅

- **RMS timeline over `H = 20`** (**zero misses!**):

| Time Slot | `0–1` | `1–3` | `3–4` | `4–5` | `5–7` | `7–8` | `8–9` | `9–10` | `10–12` | `12–13` | `13–15` | `15–16` | `16–17` | `17–18` | `18–20` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task** | `T1` | `T2` | `T3` | `T1` | `T2` | `T3` | `T1` | `IDLE` | `T2` | `T1` | `T3` | `T2` | `T1` | `T2` | `IDLE` |

*(Notice `T3` finishes its first job at `t = 8`, matching our exact RTA prediction $R_3 = 8$!)*

---

### Worked Example B: Classic Task Set Where RMS FAILS and EDF SUCCEEDS!

Task set: **$\tau_1 = (2, 5)$, $\tau_2 = (4, 7)$** ($D_i = T_i$).

- **Utilization:** $U = \frac{2}{5} + \frac{4}{7} = 0.400 + 0.571 = \mathbf{0.9714\ (97.14\%)}$.

- **Hyperperiod:** $H = \operatorname{LCM}(5, 7) = \mathbf{35}$.

- **RMS Check:** $0.9714 > LL(2) = 0.8284$. Exact RTA for $\tau_2$:
  - $R_2^{(0)} = 4 \to R_2^{(1)} = 4 + \lceil 4/5 \rceil(2) = 6 \to R_2^{(2)} = 4 + \lceil 6/5 \rceil(2) = \mathbf{8 > D_2 (=7)}$ → **MISS!**
  - RMS trace (`0–7`): `T1` runs `[0–2]`, `T2` runs `[2–5]` (3 done, 1 left), `T1` preempts `[5–7]` → **`T2` misses deadline at `t = 7` with 1 unit remaining!**

- **EDF Check:** $U = 0.9714 \le 1.0$ → **GUARANTEED schedulable!**

- **Full EDF Timeline over `H = 35` (all 12 jobs meet deadline!):**

| Time Slot | `0–2` | `2–6` | `6–8` | `8–12` | `12–14` | `14–15` | `15–17` | `17–20` | `20–22` | `22–26` | `26–28` | `28–30` | `30–32` | `32–34` | `34–35` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Task** | `T1` | `T2` | `T1` | `T2` | `T1` | `T2` | `T1` | `T2` | `T1` | `T2` | `T1` | `T2` | `T1` | `T2` | `IDLE` |

- **Job-by-job EDF proof (every single job done $\le d_i$):**
  - `T1`: `[0→2 ≤ 5]`, `[5→8 ≤ 10]`, `[10→14 ≤ 15]`, `[15→17 ≤ 20]`, `[20→22 ≤ 25]`, `[25→28 ≤ 30]`, `[30→32 ≤ 35]` ✅
  - `T2`: `[0→6 ≤ 7]`, `[7→12 ≤ 14]`, `[14→20 ≤ 21]` *(preempted `15–17` by `T1` since `d=20 < 21`!)*, `[21→26 ≤ 28]`, `[28→34 ≤ 35]` ✅

---

## 6. Scheduling Algorithms Comparison Table

| Property | **RMS** | **DMS** | **EDF** | **LLF** |
| :--- | :--- | :--- | :--- | :--- |
| **Priority type** | Static | Static | Dynamic | Dynamic |
| **Priority rule** | Smaller $T_i$ | Smaller $D_i$ | Smaller $d_i$ | Smaller $L_i(t)$ |
| **Optimal class** | Static ($D_i = T_i$) | Static ($D_i \le T_i$) | **All single-core** | **All single-core** |
| **Max utilization** | `69.3%` LL (`100%` harmonic) | RTA test | **`100%`** | **`100%`** |
| **Context-switch overhead** | **Low** | **Low** | Medium | **Very high (thrashing)** |
| **Overload behavior** | **Predictable** (high-prio safe) | **Predictable** | **Domino effect** | **Domino effect** |
| **RTOS adoption** | **Very common** | **Very common** | Specialized | Rare |

---

## 7. Common Mistakes and Misconceptions

- **Concluding "unschedulable!" just because $U > 0.693$ (or $U > U_{LL}$).**
  - Liu–Layland is **sufficient, NOT necessary**! Always run **exact RTA** (or check if periods are harmonic!).

- **Thinking `RMS` beats `DMS` when $D_i < T_i$.**
  - Always prioritize by **deadline** ($D_i$) when deadlines are shorter than periods!

- **Using absolute time instead of `ceil(R / T_j)` inside RTA.**
  - Forgetting the **ceiling function** severely underestimates preemptions and falsely declares a broken task set safe.

- **Assuming EDF is always safer than RMS.**
  - Under transient overload ($U > 1$), EDF loses *all* tasks unpredictably; RMS preserves the highest-priority critical tasks!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] **Utilization:** $U = \sum C_i/T_i$; **Hyperperiod:** $H = \operatorname{LCM}(T_1, \dots, T_n)$.
- [ ] **RMS:** static, shorter $T_i$ = higher prio; LL bound `100%`, `82.84%`, `77.98%`, `75.68%`, `74.35%`, `69.31%`; harmonic = `100%`.
- [ ] **RTA:** $R_i^{(k+1)} = C_i + \sum_{j \in hp(i)} \lceil R_i^{(k)}/T_j \rceil C_j$ (exact!).
- [ ] **DMS:** static, shorter $D_i$ = higher prio (optimal for $D_i \le T_i$).
- [ ] **EDF:** dynamic, smallest $d_i$; $U \le 1$ is necessary & sufficient ($D_i = T_i$).
- [ ] **LLF:** dynamic, smallest $L_i = d_i - t - c_i^{\text{rem}}$; suffers tie-thrashing.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Why is the Liu–Layland bound called a *sufficient but not necessary* condition for RMS?**
   **A:** Passing $U \le n(2^{1/n}-1)$ guarantees zero missed deadlines, but failing it does *not* prove failure—many task sets with $U_{LL} < U \le 1$ (e.g., harmonic sets up to `100%`, or `(1,4),(2,5),(2,10)` at `85%`) still pass exact Response-Time Analysis.

2. **Q: Compare RMS and EDF in terms of utilization, overhead, and overload behavior.**
   **A:** **EDF** reaches `100%` utilization vs. RMS's `69.3%` worst-case LL bound. However, **RMS** has lower runtime overhead (static priorities) and degrades **predictably** under overload (high-priority tasks still meet deadlines), whereas **EDF** can suffer a **domino effect**.

3. **Q: For $\tau_1 = (2, 5)$ and $\tau_2 = (4, 7)$, determine schedulability under RMS and EDF.**
   **A:** $U = 0.400 + 0.571 = 0.9714 \le 1$. **EDF** is guaranteed schedulable. **RMS** fails: $R_2 = 4 + \lceil 6/5 \rceil(2) = 8 > 7$ (`T2` misses at `t = 7`).

4. **Q: Define laxity in LLF and explain why LLF causes thrashing.**
   **A:** Laxity is $L_i(t) = d_i - t - c_i^{\text{rem}}$ (spare time before execution must start). When two active jobs tie at equal laxity, running one lowers the other's laxity by 1 on the very next tick—triggering back-and-forth preemptions and heavy context-switch overhead.

5. **Q: When does Deadline Monotonic Scheduling differ from Rate Monotonic Scheduling?**
   **A:** Whenever tasks have **constrained deadlines ($D_i < T_i$)** whose ordering differs from period ordering. DMS prioritizes shorter $D_i$ and is optimal among static-priority policies for such task sets.
