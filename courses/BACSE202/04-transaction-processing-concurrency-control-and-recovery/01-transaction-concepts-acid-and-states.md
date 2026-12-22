---
title: "Transaction Concepts, ACID Properties, and Transaction States"
summary: "Single- vs. multi-user execution, read/write granularity, all five concurrency anomalies with step-by-step traces, ACID properties and responsible DBMS subsystems, transaction state diagram, and system log records."
---

# Transaction Concepts, ACID Properties, and Transaction States

A **transaction** is a single logical unit of database work—such as transferring `₹500` from Account `A` to Account `B`—bounded by `BEGIN_TRANSACTION` and `END_TRANSACTION`.

Even though intermediate steps temporarily leave balances inconsistent, the DBMS guarantees that the transaction executes **all-or-nothing** and moves the database cleanly from one valid state to another.

> [!NOTE]
> The provided Module 4 lecture PDF covers this introductory topic (transactions, operations, ACID, and transaction states). Subsequent topics in Module 4 (schedules, 2PL, deadlock, timestamp ordering, MGL, and recovery) follow standard Elmasri & Navathe and Silberschatz–Korth conventions aligned with the BACSE202 syllabus.

---

## 1. Execution Models & Basic Operations

### Single-User vs. Multi-User DBMS

- **Single-User DBMS:** At most one user session accesses the database at a time (e.g., embedded SQLite).
- **Multi-User DBMS:** Hundreds or thousands of users operate simultaneously through:
  - **Interleaved Processing (single CPU):** OS switches rapidly between active transactions, overlapping one transaction's disk I/O wait with another's CPU work.
  - **Parallel Processing (multiple CPUs/cores):** Operations execute genuinely simultaneously across separate cores or nodes.

### Low-Level Database Operations

- **`read_item(X)`:** Locates the disk block containing item `X`, loads it into a main-memory buffer (if absent), and copies `X`'s value into a local program variable.
- **`write_item(X)`:** Copies a local variable's updated value into item `X`'s location in the RAM buffer (flushed to disk later by the buffer manager).
- **`COMMIT`:** Signals successful completion—all updates become **permanent**.
- **`ROLLBACK` / `ABORT`:** Discards or undoes all partial changes made so far after an error or failure.

- **Data-Item Granularity:** `X` may be a **record (tuple)**, a **disk block (page)**, a **field**, or an entire **table**—chosen to balance concurrency vs. overhead (deep dive in Topic 07).

---

## 2. All Five Concurrency Anomalies (Initial State: `X = 100, Y = 50`)

Uncontrolled interleaved execution causes **five classic problems**. Assume Account/Stock invariant: **`X + Y = 150`**.

### 2.1 Lost Update Problem

Two transactions read the same initial `X`, modify it locally, and overwrite each other—silently destroying one update!

- $T_1$: `X := X - 10` | $T_2$: `X := X + 25` | **Correct final value:** `100 - 10 + 25 = 115`.

| Time | $T_1$ | $T_2$ | Value of `X` |
| :---: | :--- | :--- | :---: |
| $t_1$ | `read_item(X)` *(gets 100)* | — | `100` |
| $t_2$ | `X := 100 - 10` *(local 90)* | `read_item(X)` *(gets 100)* | `100` |
| $t_3$ | `write_item(X)` *(writes 90)* | `X := 100 + 25` *(local 125)* | `90` |
| $t_4$ | `COMMIT` | `write_item(X)` *(overwrites 90!)* | **`125` (LOST -10!)** |

### 2.2 Temporary Update (Dirty Read) Problem

$T_2$ reads an **uncommitted** value written by $T_1$; then $T_1$ fails and rolls back—leaving $T_2$ acting on a **ghost value that never existed**!

| Time | $T_1$ | $T_2$ | Value of `X` |
| :---: | :--- | :--- | :---: |
| $t_1$ | `read_item(X)` *(100)*; `X := 90`; `write_item(X)` | — | `90` *(dirty!)* |
| $t_2$ | — | `read_item(X)` *(reads 90!)* | `90` |
| $t_3$ | — | `X := 90 + 25`; `write_item(X)`; `COMMIT` | `115` |
| $t_4$ | **ERROR → `ROLLBACK`** *(reverts `X` to 100)* | *(already committed 115!)* | **`115` (CORRUPTED!)** |

### 2.3 Incorrect Summary Problem

An aggregate query ($T_2$, summing `X + Y`) reads `X` *after* $T_1$ subtracts `10`, and reads `Y` *before* $T_1$ adds `10`!

| Time | $T_1$ *(transfer 10: X → Y)* | $T_2$ *(sum := X + Y)* | DB State |
| :---: | :--- | :--- | :---: |
| $t_1$ | `read_item(X)`; `write_item(X = 90)` | — | `X=90, Y=50` |
| $t_2$ | — | `read_item(X)` *(90)*; `read_item(Y)` *(50)* | `X=90, Y=50` |
| $t_3$ | `read_item(Y)`; `write_item(Y = 60)`; `COMMIT` | — | `X=90, Y=60` |
| $t_4$ | — | `sum = 90 + 50 = 140` | **`140 ≠ 150`!** |

### 2.4 Unrepeatable (Non-Repeatable / Fuzzy) Read Problem

$T_1$ reads the **exact same row/item `X` twice** within one transaction and gets **two different values** because $T_2$ modified and committed `X` in between!

| Time | $T_1$ | $T_2$ | Value of `X` |
| :---: | :--- | :--- | :---: |
| $t_1$ | `read_item(X)` *(reads **100**)* | — | `100` |
| $t_2$ | — | `write_item(X = 125)`; `COMMIT` | `125` |
| $t_3$ | `read_item(X)` *(reads **125**!)* | — | `125` |

### 2.5 Phantom Read Problem

$T_1$ runs the **same range/predicate query** twice (e.g., `SELECT COUNT(*) FROM EMP WHERE Dept = 'CSE'`) and sees a **brand-new ("phantom") row appear** (or vanish) because $T_2$ executed `INSERT` or `DELETE` and committed in between!

- *Difference from Unrepeatable Read:* Unrepeatable read = an *existing row's value* changed (`UPDATE`). Phantom read = the *set of matching rows* changed (`INSERT` / `DELETE`).

---

## 3. The Four ACID Properties & Responsible DBMS Subsystems

| Property | Plain-Language Rule | Formal Meaning (Transfer `₹500` from `A=2000` to `B=3000`) | Responsible Component |
| :--- | :--- | :--- | :--- |
| **A — Atomicity** | All or nothing | Either both `A=1500` and `B=3500` apply, or **neither** applies (rollback on mid-crash) | **Transaction Manager / Recovery Manager** |
| **C — Consistency** | Valid state → valid state | Preserves all invariants (`A + B = ₹5000`, `A >= ₹100`, PK/FK/`CHECK`) when run alone | **Application Programmer** + DBMS Integrity Checker |
| **I — Isolation** | Appear to run solo | Concurrent readers never observe `A + B = ₹4500` mid-transfer | **Concurrency Control Manager** |
| **D — Durability** | Committed = permanent | Once `COMMIT` returns, `A=1500, B=3500` survive power loss via disk logs | **Recovery Manager** |

---

## 4. Transaction State Transition Diagram

```mermaid
stateDiagram-v2
    [*] --> Active: "BEGIN_TRANSACTION"
    Active --> Active: "read_item / write_item"
    Active --> PartiallyCommitted: "Final operation executed"
    Active --> Failed: "Error / constraint fail / abort"
    PartiallyCommitted --> Committed: "Log flushed & commit confirmed"
    PartiallyCommitted --> Failed: "Crash before commit flush"
    Failed --> Aborted: "ROLLBACK / UNDO complete"
    Committed --> Terminated: "Release locks & resources"
    Aborted --> Terminated: "Kill transaction"
    Aborted --> Active: "Auto-restart (fresh/same TS)"
    Terminated --> [*]
```

### State-by-State Walkthrough

- **Active:** Initial state; executing `read_item` / `write_item` inside RAM buffers.
- **Partially Committed:** Final statement has executed, **but** commit log/changes are still volatile (a power cut here still rolls back!).
- **Committed:** Commit log record is force-written to stable storage; updates are **guaranteed durable** and irreversible.
- **Failed:** Error, constraint violation, deadlock abort, or crash interrupted Active/Partially Committed execution.
- **Aborted:** All partial writes have been **rolled back** (undo complete). The DBMS either **kills** the transaction or **restarts** it.
- **Terminated:** Transaction exits the system and releases all control structures and locks.

---

## 5. The System Log (Transaction Log)

To support Atomicity and Durability, the DBMS appends records sequentially to a **system log** on non-volatile disk (typically never overwritten):

| Log Record Format | Meaning |
| :--- | :--- |
| `[start_transaction, T]` | Transaction `T` began execution |
| `[write_item, T, X, old_val, new_val]` | `T` modified `X` from **Before-Image (`BFIM`)** to **After-Image (`AFIM`)** |
| `[read_item, T, X]` | `T` read `X` *(optional; rarely logged in modern engines)* |
| `[commit, T]` | `T` completed successfully and is durable once flushed |
| `[abort, T]` | `T` failed and was aborted |
| `[checkpoint]` | Recovery marker recording active transactions & flushed buffers |

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Confusing `Partially Committed` with `Committed`.**
  - *Fix:* A power outage during **`Partially Committed`** still **rolls back** the transaction because the commit record has not yet reached non-volatile disk!

- **Mistake 2: Treating `Unrepeatable Read` and `Phantom Read` as identical.**
  - *Fix:* *Unrepeatable Read* = same row **updated**; *Phantom Read* = rows **inserted/deleted** matching a `WHERE` predicate.

- **Mistake 3: Attributing Consistency entirely to the Concurrency Control Manager.**
  - *Fix:* The **application programmer** ensures a single transaction's logic preserves business invariants (like debiting *and* crediting the same amount); the DBMS enforces declared constraints and guarantees Isolation/Atomicity.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Single-user vs. multi-user (interleaved vs. parallel) + `read_item` / `write_item` / `COMMIT` / `ROLLBACK`
- [ ] All **5 concurrency problems** with traces (Lost Update, Dirty Read, Incorrect Summary, Unrepeatable Read, Phantom Read)
- [ ] **ACID** definitions + exact enforcing DBMS subsystem for each
- [ ] All **6 transaction states** + transitions (Active, Partially Committed, Committed, Failed, Aborted, Terminated)
- [ ] **System log** record formats (`start`, `write` with `BFIM`/`AFIM`, `commit`, `abort`, `checkpoint`)

### Likely Exam Questions & Crisp Answers

1. **Distinguish between Interleaved Processing and Parallel Processing.**
   - *Interleaved* switches one CPU rapidly among concurrent transactions (overlapping I/O wait with CPU work). *Parallel* executes operations genuinely simultaneously across multiple CPUs or nodes.

2. **Why is a transaction allowed to enter the `Failed` state from `Partially Committed`?**
   - Even after the final operation finishes, modified pages and commit records may still sit in volatile RAM; a power outage or I/O error before flushing to disk moves the transaction to `Failed` and triggers rollback.

3. **Contrast Dirty Read, Unrepeatable Read, and Phantom Read.**
   - *Dirty Read:* reading uncommitted data from an aborted transaction.
   - *Unrepeatable Read:* re-reading the same row yields a new value after another transaction commits an `UPDATE`.
   - *Phantom Read:* re-running a range query sees newly inserted or deleted rows after another transaction commits `INSERT`/`DELETE`.

4. **Name the DBMS component responsible for each ACID property.**
   - **A:** Transaction / Recovery Manager. **C:** Application programmer + Integrity Checker. **I:** Concurrency Control Manager. **D:** Recovery Manager.
