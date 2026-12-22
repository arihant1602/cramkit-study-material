---
title: "Multiple Granularity Locking"
summary: "Data item granularity, the lock hierarchy, intention locks (IS, IX, SIX), the compatibility matrix, the MGL protocol rules, and worked multi-transaction scenarios."
---

# Multiple Granularity Locking

**Granularity** is the size of the data item that one lock covers. **Multiple granularity locking (MGL)** lets different transactions lock at different sizes in the same database, safely.

---

## 1. Choosing a Granularity

Possible items: a field, a record, a disk block (page), a file (table), or the whole database.

| | Coarse (table, database) | Fine (record, field) |
| :--- | :--- | :--- |
| Concurrency | Low | High |
| Number of locks | Few | Many |
| Lock table overhead | Small | Large |
| Suits | Transactions touching much of a table | Transactions touching a few rows |

No single size is best. A report that scans a table and a payment that updates one row need different ones.

---

## 2. The Hierarchy

```mermaid
flowchart TD
    DB["Database"] --> A1["Area"]
    A1 --> F1["File f1"]
    A1 --> F2["File f2"]
    F1 --> P11["Page p11"]
    F1 --> P12["Page p12"]
    F2 --> P21["Page p21"]
    P11 --> R111["Record r111"]
    P11 --> R112["Record r112"]
    P12 --> R121["Record r121"]
    P21 --> R211["Record r211"]
    R111 --> FLD["Field"]
```

Locking a node in `S` or `X` **implicitly locks all its descendants** in the same mode.

The examples below leave out the area and field levels to stay short.

---

## 3. Why Plain S and X Are Not Enough

Suppose `T1` holds `X` on record `r111`, and `T2` asks for `S` on file `f1`.

- There is no lock on `f1` itself, so a simple check would grant `T2`.

- That is wrong: `T2` would read `r111` while `T1` is changing it.

- Searching every descendant of `f1` for locks would be far too slow.

**Solution:** before locking `r111`, `T1` leaves an **intention lock** on every ancestor, announcing "I am working somewhere below".

---

## 4. Intention Locks

| Mode | Name | Meaning |
| :--- | :--- | :--- |
| `IS` | Intention shared | Will request `S` on some descendants |
| `IX` | Intention exclusive | Will request `X` (or `S`) on some descendants |
| `S` | Shared | Reads this whole subtree |
| `SIX` | Shared and intention exclusive | Reads the whole subtree **and** will write some descendants |
| `X` | Exclusive | Reads and writes this whole subtree |

`SIX` is for "scan the table, update a few rows". Without it, the transaction would need `X` on the whole table.

---

## 5. Compatibility Matrix

Rows are the requested mode, columns the mode another transaction already holds **on the same node**.

| Request \ Held | IS | IX | S | SIX | X |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **IS** | Yes | Yes | Yes | Yes | No |
| **IX** | Yes | Yes | No | No | No |
| **S** | Yes | No | Yes | No | No |
| **SIX** | Yes | No | No | No | No |
| **X** | No | No | No | No | No |

The matrix is symmetric.

### Reading it

- `IX` with `IX` is compatible: the two may work on different rows. Any real clash shows up lower in the tree.

- `IX` with `S` is not: `S` covers the whole subtree, and `IX` means someone will write inside it.

- `SIX` is compatible only with `IS`.

---

## 6. MGL Protocol Rules

1. Obey the compatibility matrix.
2. Lock the **root first**, in any mode.
3. To lock node `N` in `S` or `IS`, the transaction must hold `IS` or `IX` on the parent of `N`.
4. To lock `N` in `X`, `IX` or `SIX`, it must hold `IX` or `SIX` on the parent of `N`.
5. Obey two-phase locking: no new lock after any unlock.
6. Unlock `N` only when it holds no locks on any child of `N`.

So locks are **acquired root to leaf** and **released leaf to root**.

| To get on a node | Parent must be held in |
| :--- | :--- |
| `S`, `IS` | `IS` or `IX` |
| `X`, `IX`, `SIX` | `IX` or `SIX` |

> [!NOTE]
> A transaction holding `SIX` or `S` on a node already reads everything below it, so it does not need separate `S` locks on the descendants.

---

## 7. Scenario 1: Writer, Reader and Table Scan

- `T1` updates `r111`.
- `T2` reads `r112`.
- `T3` reads the whole of `f1`.

| Order | Transaction | Locks requested | Result |
| :---: | :--- | :--- | :--- |
| 1 | `T1` | `IX(DB)`, `IX(f1)`, `IX(p11)`, `X(r111)` | all granted |
| 2 | `T2` | `IS(DB)`, `IS(f1)`, `IS(p11)`, `S(r112)` | all granted |
| 3 | `T3` | `IS(DB)` | granted |
| 4 | `T3` | `S(f1)` | **waits**: `T1` holds `IX(f1)` |

`T1` and `T2` share page `p11` because `IX` and `IS` are compatible and they touch different records.

---

## 8. Scenario 2: SIX for Scan and Update

- `T1` scans `f1` and updates `r111`.
- `T2` reads `r121`.
- `T3` wants to update `r121`.
- `T4` updates `r211` in `f2`.

| Order | Transaction | Locks requested | Result |
| :---: | :--- | :--- | :--- |
| 1 | `T1` | `IX(DB)`, `SIX(f1)`, `IX(p11)`, `X(r111)` | all granted |
| 2 | `T2` | `IS(DB)`, `IS(f1)`, `IS(p12)`, `S(r121)` | all granted |
| 3 | `T3` | `IX(DB)`, then `IX(f1)` | `IX(f1)` **waits** on `T1`'s `SIX` |
| 4 | `T4` | `IX(DB)`, `IX(f2)`, `IX(p21)`, `X(r211)` | all granted |

---

## 9. Scenario 3: Deadlock Is Still Possible

| Order | Transaction | Locks requested | Result |
| :---: | :--- | :--- | :--- |
| 1 | `T1` | `IX(DB)`, `IX(f1)`, `IX(p11)`, `X(r111)` | granted |
| 2 | `T2` | `IX(DB)`, `IX(f2)`, `IX(p21)`, `X(r211)` | granted |
| 3 | `T1` | `IX(f2)`, `IX(p21)`, then `X(r211)` | `X(r211)` waits on `T2` |
| 4 | `T2` | `IS(DB)` (already covered by `IX`), then `S(f1)` | waits on `T1`'s `IX(f1)` |

```mermaid
flowchart LR
    T1["T1"] -->|"r211"| T2["T2"]
    T2 -->|"f1"| T1
```

MGL does **not** prevent deadlock. The methods of Topic 05 are still needed.

---

## 10. Lock Escalation

If one transaction holds very many row locks on a table, the DBMS may replace them with a single table lock. This is **lock escalation**.

- It saves lock table memory.
- It reduces concurrency and can itself cause deadlocks.

---

### Worked lock count

A file has 100 pages with 100 records each. A transaction updates 5,000 records that fill 50 whole pages.

| Lock level chosen | Locks held | Total |
| :--- | :--- | :---: |
| Record | `IX(DB)`, `IX(f)`, 50 page `IX`, 5,000 record `X` | 5,052 |
| Page | `IX(DB)`, `IX(f)`, 50 page `X` | 52 |
| File | `IX(DB)`, `X(f)` | 2 |

- Page locking blocks nobody extra here, because every record on those pages is being updated.

- File locking also blocks readers of the other 50 pages.

So **page level** is the best choice for this transaction.

---

## 11. Common Mistakes

- **Thinking `IX` means the node itself is being written.** It only announces writes lower down.

- **Marking `IX` and `IX` incompatible.** They are compatible.

- **Locking a record without ancestor intention locks.** This breaks rules 3 and 4.

- **Releasing the table lock before the row lock.** Release is leaf to root.

- **Reading `SIX` as "S or IX".** It is both at once.

---

## 12. Exam Notes

### Checklist

- [ ] Coarse versus fine trade-off
- [ ] Meaning of `IS`, `IX`, `SIX`
- [ ] Reproduce the 5 by 5 matrix
- [ ] Six protocol rules
- [ ] Parent mode needed for each child mode

### Likely Questions

1. **Why are intention locks needed?**
   - So a lock request high in the tree can detect conflicting locks below without searching the subtree.

2. **Which mode is compatible with `SIX`?**
   - Only `IS`.

3. **A transaction wants `X` on a record. What must it hold above?**
   - `IX` (or `SIX`) on every ancestor, taken from the root down.

4. **One transaction holds `S` on a table. Can another take `IX` on it?**
   - No.
