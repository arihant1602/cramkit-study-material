---
title: "Recovery Concepts: Deferred and Immediate Update"
summary: "Failure types, buffer caching, steal and force policies, write-ahead logging, shadowing, recovery algorithm categories, checkpoints, deferred and immediate update traces, and an ARIES overview."
---

# Recovery Concepts: Deferred and Immediate Update

**Recovery** restores the database to the most recent consistent state after a failure. Committed work must survive (durability) and unfinished work must disappear (atomicity).

---

## 1. Types of Failure

| Failure | Examples | What is lost | Recovery |
| :--- | :--- | :--- | :--- |
| **Transaction failure** | Logic error, constraint violation, deadlock victim | That transaction's work | Undo it using the log |
| **System crash** | Power cut, OS or DBMS crash | Main memory | Undo and redo using the log |
| **Media failure** | Disk head crash | Stored data | Restore a backup, then redo from the archived log |
| **Catastrophe** | Fire, flood | The whole site | Off-site backup |

The log and the backups must be kept on storage that survives the failure.

---

## 2. Buffering and Page Policies

Disk pages are copied into an in-memory **buffer pool**. Each buffer has:

- a **dirty bit**: the page was modified since it was read;
- a **pin count**: the page is in use and must not be evicted.

Writes change the buffer first. The buffer manager writes it to disk later.

### Steal and force

- **Steal:** a page changed by an **uncommitted** transaction may be written to disk. **No-steal** forbids this.

- **Force:** all pages changed by a transaction are written to disk **before it commits**. **No-force** does not require it.

| | Force | No-force |
| :--- | :--- | :--- |
| **No-steal** | No UNDO, no REDO | No UNDO, **REDO** |
| **Steal** | **UNDO**, no REDO | **UNDO** and **REDO** |

- Steal creates the need for **UNDO**: uncommitted data may be on disk.

- No-force creates the need for **REDO**: committed data may be missing from disk.

Most systems use **steal and no-force**. It gives the buffer manager the most freedom, at the cost of the most recovery work.

### In-place updating and shadowing

| | In-place updating | Shadow paging |
| :--- | :--- | :--- |
| Where the new value goes | Overwrites the old page | A new copy; the old page stays |
| Commit | Write the commit log record | Atomically switch the page directory |
| Needs a log | Yes | Not for a single user |
| Drawback | Must log before-images | Fragmentation and garbage collection |

The **before-image (BFIM)** is the old value and the **after-image (AFIM)** is the new one.

---

## 3. Write-Ahead Logging (WAL)

With in-place updating, the log must reach disk **before** the thing it protects.

1. **Undo rule:** before a data page is overwritten on disk, the log records holding its BFIM must be on disk.

2. **Redo (commit) rule:** before a transaction is considered committed, all its log records (with AFIMs) and its commit record must be on disk.

Log records used in this topic:

| Record | Meaning |
| :--- | :--- |
| `[start, T]` | `T` began |
| `[write, T, X, old, new]` | `T` changed `X` |
| `[commit, T]` | `T` committed |
| `[abort, T]` | `T` rolled back |
| `[checkpoint]` | Recovery marker |

---

## 4. Categories of Recovery Algorithms

| Category | Policy behind it | Typical name |
| :--- | :--- | :--- |
| **NO-UNDO / REDO** | No-steal, no-force | **Deferred update** |
| **UNDO / REDO** | Steal, no-force | **Immediate update** |
| **UNDO / NO-REDO** | Steal, force | Immediate update with forced writes |
| **NO-UNDO / NO-REDO** | No-steal, force done atomically | Shadow paging |

Both UNDO and REDO must be **idempotent**: running them twice gives the same result as once. This matters because the system can crash again during recovery.

---

## 5. Checkpoints

Without checkpoints, recovery would have to read the whole log.

### A simple checkpoint

1. Suspend transaction operations.
2. Force the log to disk.
3. Write all modified buffers to disk (under deferred update, only those of committed transactions).
4. Write a `[checkpoint]` record with the list of **active** transactions, and force it.
5. Resume.

Transactions that committed **before** the checkpoint need no redo.

### Fuzzy checkpoint

Pausing everything is too slow for busy systems. A fuzzy checkpoint writes `begin_checkpoint`, records the active transactions and dirty pages, lets work continue while pages are flushed, then writes `end_checkpoint`. The previous checkpoint stays valid until the new one is complete.

### Which transactions need what

| Transaction at the crash | Deferred update | Immediate update (no-force) |
| :--- | :--- | :--- |
| Committed before the checkpoint | Nothing | Nothing |
| Committed after the checkpoint | Redo | Redo |
| Not committed | Nothing on disk to fix; restart | Undo |

---

## 6. Deferred Update (NO-UNDO / REDO)

**Protocol:**

1. A transaction does not change the database on disk until it reaches its commit point.
2. It reaches the commit point only after all its changes are in the log and the log is forced.

Uncommitted data is never on disk, so there is nothing to undo.

**Recovery:** redo the writes of committed transactions, **in log order**. Ignore the rest and resubmit them.

- In a single-user system, at most one transaction is unfinished at the crash.

- In a multi-user system with strict 2PL, write locks are held until commit, so redo in log order gives the right values.

**Drawback:** all uncommitted updates must stay buffered, so it suits only short transactions.

### Worked trace (deferred)

Initially `A = 100`, `B = 200`, `C = 300`, `D = 400`. The `write` records need only the new value.

```text
 1  [start, T1]
 2  [write, T1, A, 150]
 3  [commit, T1]
 4  [checkpoint]
 5  [start, T2]
 6  [write, T2, B, 250]
 7  [start, T3]
 8  [write, T3, C, 350]
 9  [write, T2, D, 450]
10  [commit, T2]
11  [start, T4]
12  [write, T4, B, 500]
13  [write, T3, A, 175]
    ---- CRASH ----
```

| Transaction | Status | Action |
| :--- | :--- | :--- |
| `T1` | Committed before checkpoint | Nothing |
| `T2` | Committed after checkpoint | **Redo** lines 6 and 9 |
| `T3` | Active | Ignore, resubmit |
| `T4` | Active | Ignore, resubmit |

| Item | On disk at crash | After recovery |
| :--- | :---: | :---: |
| `A` | 150 | **150** |
| `B` | 200 | **250** |
| `C` | 300 | **300** |
| `D` | 400 | **450** |

---

## 7. Immediate Update

The disk may be updated **before** commit, so WAL is essential.

- **UNDO / NO-REDO:** all changes are forced to disk before commit. Only uncommitted transactions need undoing.

- **UNDO / REDO:** commit does not wait for data pages. This is the general case.

**UNDO / REDO recovery procedure:**

1. **Analysis:** from the last checkpoint, build the list of committed and active transactions.
2. **Undo:** scan the log **backward** and restore the **BFIM** for every write of an active transaction.
3. **Redo:** scan the log **forward** and apply the **AFIM** for every write of a committed transaction (after the checkpoint).

### Worked trace (immediate)

Initially `A = 30`, `B = 15`, `C = 40`, `D = 20`. Records are `[write, T, X, old, new]`.

```text
 1  [start, T1]
 2  [write, T1, D, 20, 25]
 3  [commit, T1]
 4  [checkpoint]
 5  [start, T2]
 6  [write, T2, B, 15, 12]
 7  [start, T3]
 8  [write, T3, A, 30, 20]
 9  [write, T2, D, 25, 18]
10  [commit, T2]
11  [start, T4]
12  [write, T4, B, 12, 40]
13  [write, T3, A, 20, 7]
14  [write, T3, C, 40, 5]
    ---- CRASH ----
```

Suppose every page had reached disk: `A = 7`, `B = 40`, `C = 5`, `D = 18`.

Active: `T3`, `T4`. Committed after the checkpoint: `T2`.

**Undo (backward):**

| Line | Action |
| :---: | :--- |
| 14 | `C := 40` |
| 13 | `A := 20` |
| 12 | `B := 12` |
| 8 | `A := 30` |

**Redo (forward):**

| Line | Action |
| :---: | :--- |
| 6 | `B := 12` |
| 9 | `D := 18` |

**Final state:** `A = 30`, `B = 12`, `C = 40`, `D = 18`.

### Why the directions matter

- `T3` wrote `A` twice (`30 → 20 → 7`). Backward undo applies 20 and then 30. Forward undo would apply 30 and then 20, leaving the **wrong** value 20.

- Redo must be forward, so that the **latest** committed value is applied last.

---

## 8. Transaction Rollback and Cascading

To roll back `T`, restore its BFIMs in reverse order. If another transaction `T'` read a value written by `T`, then `T'` must also roll back. This is **cascading rollback**.

Strict schedules avoid it, so practical systems do not need to log reads.

---

## 9. ARIES in Brief

**ARIES** is a widely used steal, no-force recovery algorithm.

Three ideas:

- **Write-ahead logging.**
- **Repeating history:** redo everything, including the work of losers, to rebuild the state at the crash.
- **Logging during undo:** each undo writes a **compensation log record (CLR)**, which is never undone again.

Supporting data:

| Structure | Holds |
| :--- | :--- |
| LSN | Sequence number of each log record |
| `pageLSN` | LSN of the latest change to a page |
| Transaction table | Active transactions and their `lastLSN` |
| Dirty page table | Dirty pages and their `recLSN` (first LSN that dirtied them) |

Three phases:

```mermaid
flowchart LR
    A["Analysis: from last checkpoint, rebuild transaction and dirty page tables"] --> R["Redo: forward from smallest recLSN"]
    R --> U["Undo: backward through loser transactions, writing CLRs"]
```

A change is redone only if the page is in the dirty page table, its `recLSN ≤` the record's LSN, and the page's `pageLSN` is smaller than that LSN.

---

## 10. Common Mistakes

- **Redoing uncommitted transactions under deferred update.** They are ignored.

- **Using the AFIM for undo.** Undo restores the BFIM.

- **Skipping undo for work before the checkpoint.** An active transaction is undone all the way to its start, even across a checkpoint.

- **Reversing the scan directions.** Undo backward, redo forward.

- **Using the disk values to decide the action.** The log decides.

---

## 11. Exam Notes

### Checklist

- [ ] Steal/force 2 by 2 table
- [ ] Both WAL rules
- [ ] Four algorithm categories
- [ ] Checkpoint steps
- [ ] Trace deferred and immediate update
- [ ] ARIES three phases and CLR

### Likely Questions

1. **Why does deferred update need no UNDO?**
   - No uncommitted change ever reaches the database on disk.

2. **What does WAL require?**
   - The log record is on stable storage before the data page is overwritten, and before commit is acknowledged.

3. **What is a checkpoint for?**
   - To limit how much of the log recovery must process.

4. **Why must recovery operations be idempotent?**
   - A crash during recovery forces them to be run again.
