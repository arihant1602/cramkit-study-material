---
title: "Timestamp Ordering Concurrency Control"
summary: "Transaction and item timestamps, basic timestamp ordering, Thomas' write rule, strict timestamp ordering, multiversion concurrency control, and worked traces."
---

# Timestamp Ordering Concurrency Control

**Timestamp ordering (TO)** fixes the serial order **before** execution: the order in which transactions start. Every conflicting pair of operations must then happen in that order. A transaction that arrives too late is aborted.

No locks are used.

---

## 1. Timestamps

`TS(T)` is a unique value given to `T` when it starts. Smaller means older.

| Source | How | Caution |
| :--- | :--- | :--- |
| System clock | Read the current time | Two transactions must not get the same value |
| Logical counter | Increment on each new transaction | The counter has a maximum and must be managed |

Each data item `X` carries two values.

- `read_TS(X)`: the **largest** timestamp of any transaction that has successfully read `X`.

- `write_TS(X)`: the largest timestamp of any transaction that has successfully written `X`.

---

## 2. Basic Timestamp Ordering (BTO)

### When `T` issues `write_item(X)`

1. If `read_TS(X) > TS(T)` or `write_TS(X) > TS(T)`: **abort and roll back `T`**.
2. Otherwise perform the write and set `write_TS(X) = TS(T)`.

### When `T` issues `read_item(X)`

1. If `write_TS(X) > TS(T)`: **abort and roll back `T`**.
2. Otherwise perform the read and set `read_TS(X) = max(read_TS(X), TS(T))`.

An aborted transaction restarts with a **new, larger** timestamp.

### Intuition

| Situation | Problem | Action |
| :--- | :--- | :--- |
| Read, but a younger transaction already wrote | `T` would see a value from its future | Abort |
| Write, but a younger transaction already read | That reader should have seen `T`'s value | Abort |
| Write, but a younger transaction already wrote | `T` would overwrite a newer value | Abort |

A read never conflicts with an earlier read, even from a younger transaction.

### Properties

- **Conflict serializable:** every precedence edge goes from the smaller timestamp to the larger, so no cycle exists.

- **Deadlock-free:** no transaction ever waits.

- **Starvation possible:** a long transaction may be aborted and restarted repeatedly.

- **Not necessarily recoverable or cascadeless:** uncommitted values can be read.

### Cascading rollback under BTO

With `TS(T1) = 10` and `TS(T2) = 20`:

| Step | Operation | Effect |
| :---: | :--- | :--- |
| 1 | `W1(X)` | allowed, `write_TS(X) = 10` |
| 2 | `R2(X)` | allowed since `10 < 20`: a **dirty read** |
| 3 | `T1` aborts | `T2` must also abort |

If `T2` had already committed at step 3, the schedule would be **unrecoverable**.

---

## 3. Worked Trace 1: Basic TO

`TS(T1) = 10`, `TS(T2) = 20`, `TS(T3) = 30`. All item timestamps start at 0.

Schedule: `R1(A), R2(B), R3(C), W2(A), R1(B), W1(B), W3(C), R2(C)`

| Step | Operation | Test | Outcome | Timestamps after |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `R1(A)` | `WTS(A) = 0 ≤ 10` | read | `RTS(A) = 10` |
| 2 | `R2(B)` | `WTS(B) = 0 ≤ 20` | read | `RTS(B) = 20` |
| 3 | `R3(C)` | `WTS(C) = 0 ≤ 30` | read | `RTS(C) = 30` |
| 4 | `W2(A)` | `RTS(A) = 10 ≤ 20`, `WTS(A) = 0` | write | `WTS(A) = 20` |
| 5 | `R1(B)` | `WTS(B) = 0 ≤ 10` | read | `RTS(B)` stays 20 |
| 6 | `W1(B)` | `RTS(B) = 20 > 10` | **abort `T1`** | unchanged |
| 7 | `W3(C)` | `RTS(C) = 30`, not greater than 30 | write | `WTS(C) = 30` |
| 8 | `R2(C)` | `WTS(C) = 30 > 20` | **abort `T2`** | unchanged |

- Only `T3` survives. `T1` and `T2` restart with new timestamps.

- `T2` wrote `A` at step 4, so that write must be undone.

---

## 4. Thomas' Write Rule

Thomas' rule changes only the **write** test.

1. If `read_TS(X) > TS(T)`: abort `T` (a younger transaction needed this value).
2. Else if `write_TS(X) > TS(T)`: **ignore the write** and continue. It is obsolete.
3. Else write and set `write_TS(X) = TS(T)`.

Why ignoring is safe: in timestamp order, the younger write would overwrite `T`'s value anyway, and no transaction read the value in between.

### Worked Trace 2: BTO versus Thomas

`TS(T1) = 10`, `TS(T2) = 20`, `TS(T3) = 30`.

Schedule: `R1(Q), W2(Q), W1(Q), W3(Q)`

| Step | Operation | Basic TO | Thomas' write rule |
| :---: | :--- | :--- | :--- |
| 1 | `R1(Q)` | read, `RTS = 10` | read, `RTS = 10` |
| 2 | `W2(Q)` | write, `WTS = 20` | write, `WTS = 20` |
| 3 | `W1(Q)` | `WTS = 20 > 10`: **abort `T1`** | `RTS = 10` is not greater than 10, `WTS = 20 > 10`: **ignore** |
| 4 | `W3(Q)` | write, `WTS = 30` | write, `WTS = 30` |

### What this shows about serializability

- The original schedule has `T1 → T2` (`R1` before `W2`) and `T2 → T1` (`W2` before `W1`): a **cycle**. It is not conflict serializable.

- It is **view serializable** as `T1, T2, T3`: `T1` reads the initial value and `T3` writes the final value.

So Thomas' rule accepts some view-serializable schedules that basic TO and 2PL reject.

---

## 5. Strict Timestamp Ordering

Strict TO produces schedules that are both **strict** and conflict serializable.

**Rule:** if `T` issues `read_item(X)` or `write_item(X)` with `TS(T) > write_TS(X)`, delay `T` until the transaction that wrote `X` has **committed or aborted**.

- The wait is always for an **older** transaction, so no cycle of waits (no deadlock) can form.

- Cascading rollback disappears, at the cost of some waiting.

Example: `W1(X)` then `R2(X)`. Under strict TO, `R2(X)` is held until `T1` commits.

---

## 6. Multiversion Concurrency Control (MVCC)

Instead of overwriting, keep **several versions** of each item. A reader can be given an older version and does not have to abort.

### Multiversion timestamp ordering

Each version `X_i` has its own `write_TS` and `read_TS`.

- **Read by `T`:** pick the version with the largest `write_TS ≤ TS(T)`. Reads always succeed.

- **Write by `T`:** find that same version. If its `read_TS > TS(T)`, abort `T`. Otherwise create a new version stamped `TS(T)`.

### Example

`X` has version `X0` (value 50, `WTS = 0`). `T2` (`TS = 20`) writes 80, creating `X1`.

- `T1` (`TS = 10`) reads `X` and receives 50 from `X0`. Under BTO it would have aborted.

- `T3` (`TS = 30`) reads `X` and receives 80 from `X1`.

### In real systems

PostgreSQL, Oracle and MySQL InnoDB use MVCC, often with **snapshot isolation**: readers see a consistent snapshot and **do not block writers**. Old versions must be cleaned up later.

> [!NOTE]
> Snapshot isolation by itself is not serializable. It permits an anomaly called **write skew**.

---

## 7. 2PL Versus Timestamp Ordering

| Aspect | Two-phase locking | Timestamp ordering |
| :--- | :--- | :--- |
| Serial order | Order of lock points (decided at run time) | Order of start timestamps (fixed in advance) |
| Conflict handled by | Waiting | Aborting and restarting |
| Deadlock | Possible (except conservative) | None |
| Starvation | Possible | Possible, through repeated restarts |
| Cascadeless | Strict and rigorous variants | Strict TO only |
| Overhead | Lock table | Two timestamps per item |
| Suits | High contention | Low contention, short transactions |

Each accepts some schedules the other rejects.

---

## 8. Common Mistakes

- **Setting `read_TS(X) = TS(T)` on every read.** Use the **maximum**, so an older reader does not lower it.

- **Applying Thomas' rule to the `read_TS` test.** If a younger transaction has read `X`, the writer still aborts.

- **Restarting with the old timestamp.** In TO the transaction would fail again. It needs a new one. (This differs from wait-die.)

- **Saying TO guarantees recoverability.** Basic TO does not.

---

## 9. Exam Notes

### Checklist

- [ ] `TS`, `read_TS`, `write_TS`
- [ ] BTO read and write tests
- [ ] Thomas' write rule
- [ ] Strict TO delay condition
- [ ] MVCC read and write rules
- [ ] 2PL versus TO table

### Likely Questions

1. **Why is timestamp ordering deadlock-free?**
   - Basic TO never makes a transaction wait. Strict TO waits only on older transactions.

2. **`TS(T) = 15`, `read_TS(X) = 12`, `write_TS(X) = 18`, and `T` writes `X`.**
   - BTO: abort. Thomas: ignore the write.

3. **Same values, but `T` reads `X`.**
   - Abort, because `18 > 15`.

4. **What does MVCC gain?**
   - Reads need not abort or block writers, at the cost of storing old versions.
