---
title: "Two-Phase Locking Techniques"
summary: "Binary and shared/exclusive locks, the lock manager, the two-phase locking rule and its serializability proof, the Basic, Conservative, Strict and Rigorous variants, and worked schedule checks."
---

# Two-Phase Locking Techniques

A **lock** is a variable attached to a data item that says which operations other transactions may currently perform on it. Locking is how a DBMS forces conflicting operations to happen in a safe order.

Locks alone are not enough. The **order** in which a transaction takes and releases them is what gives serializability, and that order is the two-phase rule.

---

## 1. Binary Locks

A binary lock on `X` has two states: locked (1) or unlocked (0).

- `lock_item(X)`: if `X` is unlocked, set it locked. Otherwise wait in the queue for `X`.

- `unlock_item(X)`: set `X` unlocked and wake a waiting transaction.

- Both operations must be **atomic** (not interleaved with each other).

The drawback: two transactions that only want to **read** `X` still block each other.

---

## 2. Shared and Exclusive (S/X) Locks

- **Shared (S, read lock):** many transactions may hold it together.

- **Exclusive (X, write lock):** only one transaction may hold it, and nobody else may hold any lock on the item.

| Requested \ Held | None | S | X |
| :--- | :---: | :---: | :---: |
| **S** | Grant | Grant | Wait |
| **X** | Grant | Wait | Wait |

### Rules a transaction must follow

1. Take `S(X)` or `X(X)` before `read_item(X)`.
2. Take `X(X)` before `write_item(X)`.
3. Unlock after all its reads and writes on `X` are done.
4. Do not request a lock it already holds in the same mode.
5. Do not unlock an item it has not locked.

### The lock manager

The **lock manager** is the DBMS component that grants and queues requests. It keeps a **lock table**, usually a hash table keyed on the data item.

| Data item | Mode | Holders | Waiting queue |
| :--- | :---: | :--- | :--- |
| `A` | S | `T1`, `T2` | `T3` (wants X) |
| `B` | X | `T4` | `T1` (wants S) |

Unlocked items simply have no entry.

> [!TIP]
> If `T3` is waiting for `X` and new readers keep arriving, a lock manager that grants them all would make `T3` wait forever. Serving requests in FIFO order prevents this (see Topic 05).

### Lock conversion

- **Upgrade** `S → X`: allowed only if no other transaction holds `S` on the item; otherwise wait.

- **Downgrade** `X → S`: always possible, since it only weakens the lock.

---

## 3. The Two-Phase Locking Rule

> A transaction follows **2PL** if all of its lock operations (including upgrades) come **before its first unlock** (or downgrade).

```mermaid
flowchart LR
    G["Growing phase: acquire and upgrade only"] --> LP["Lock point: last lock acquired"]
    LP --> S["Shrinking phase: release and downgrade only"]
```

| Phase | May acquire | May upgrade | May release | May downgrade |
| :--- | :---: | :---: | :---: | :---: |
| Growing | Yes | Yes | No | No |
| Shrinking | No | No | Yes | Yes |

The **lock point** of a transaction is the moment it obtains its final lock.

### Following 2PL or not

| `T_a` (not 2PL) | `T_b` (2PL) |
| :--- | :--- |
| `S(Y)`, `read(Y)` | `S(Y)`, `read(Y)` |
| `unlock(Y)` | `X(X)` |
| `X(X)` (lock after unlock) | `unlock(Y)` |
| `read(X)`, `write(X := X + Y)` | `read(X)`, `write(X := X + Y)` |
| `unlock(X)` | `unlock(X)` |

---

## 4. Why 2PL Guarantees Conflict Serializability

**Claim:** if every transaction obeys 2PL, every schedule produced has an acyclic precedence graph.

**Proof.**

1. Suppose the graph has an edge `T_i → T_j`. Then `T_i` accessed some item `X` first, in a mode that conflicts with the later access by `T_j`.

2. So `T_i` released its lock on `X` before `T_j` obtained its lock on `X`.

3. `T_i` released a lock, so it had already passed its lock point: $LP(T_i) < unlock_i(X)$.

4. `T_j` was still acquiring, so $lock_j(X) \le LP(T_j)$.

5. Chaining these:

$$LP(T_i) < unlock_i(X) < lock_j(X) \le LP(T_j)$$

6. A cycle $T_1 \to T_2 \to \dots \to T_1$ would therefore give $LP(T_1) < LP(T_2) < \dots < LP(T_1)$, which is impossible.

**Conclusion:** the graph is acyclic, and the order of **lock points** is an equivalent serial order.

---

## 5. Worked Schedule: 2PL With Lock Points

`T1` transfers 100 from `A` to `B`. `T2` reports `A + B`. Initially `A = 1000` and `B = 500`.

| Step | `T1` | `T2` | Result |
| :---: | :--- | :--- | :--- |
| 1 | `X(A)`, read, write `A = 900` | | granted |
| 2 | | `S(A)` | `T2` waits |
| 3 | `X(B)` then `unlock(A)` | | **lock point of `T1`** |
| 4 | | `S(A)` granted, read `A = 900` | |
| 5 | | `S(B)` | `T2` waits |
| 6 | read, write `B = 600`, commit, `unlock(B)` | | |
| 7 | | `S(B)` granted, read `B = 600` | **lock point of `T2`** |
| 8 | | sum `= 1500`, unlock both, commit | correct |

- Both transactions obey 2PL.

- `LP(T1)` (step 3) is before `LP(T2)` (step 7), so the schedule is equivalent to `T1 → T2`.

### The same work without 2PL

| Step | `T1` | `T2` |
| :---: | :--- | :--- |
| 1 | `X(A)`, write `A = 900`, `unlock(A)` | |
| 2 | | `S(A)`, `S(B)`, read `A = 900`, `B = 500`, unlock both |
| 3 | `X(B)`, write `B = 600`, `unlock(B)` | |

`T2` reports **1400** instead of 1500. The edges are `T1 → T2` on `A` and `T2 → T1` on `B`: a cycle.

---

## 6. 2PL Is Sufficient, Not Necessary

Some conflict-serializable schedules can **never** be produced by 2PL, wherever the locks are placed.

$$S:\; R_1(X),\; W_2(X),\; W_3(Y),\; R_1(Y)$$

**Serializability check.**

- On `X`: `R1` before `W2`, so `T1 → T2`.
- On `Y`: `W3` before `R1`, so `T3 → T1`.
- Graph `T3 → T1 → T2` is acyclic, so `S` is conflict serializable.

**2PL check.**

- `T2` writes `X` right after `T1` reads it, so `T1` must release `X` before `W2(X)`.
- After releasing, `T1` cannot take new locks. So it would need its lock on `Y` **before** `W2(X)`.
- But then `T1` holds `Y` while `T3` tries to write it at `W3(Y)`. `T3` would be blocked.

So 2PL cannot produce `S`.

---

## 7. The Four Variants of 2PL

### Basic 2PL

Only the two-phase rule. Locks may be released as soon as the shrinking phase starts, even before commit.

### Conservative (static) 2PL

The transaction declares its **read set** and **write set** and locks **everything before it starts**. If any lock is unavailable, it takes none and waits.

- Deadlock-free, because no transaction holds some locks while waiting for others.

- Hard to use, because the items are often not known in advance.

### Strict 2PL

Exclusive locks are held until **commit or abort**. Shared locks may be released earlier (in the shrinking phase).

- Produces **strict** schedules.

- The usual textbook choice for real systems.

### Rigorous 2PL

**All** locks, shared and exclusive, are held until commit or abort.

- Easier to implement than strict 2PL.

- Transactions can be serialized in commit order.

### Comparison

| Variant | When locks are taken | When released | Deadlock-free? | Cascadeless? | Strict? | Concurrency |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| Basic | As needed | Any time after lock point | No | No | No | Highest |
| Conservative | All at start | Any time after start of shrinking | **Yes** | No | No | Low |
| Strict | As needed | X at commit or abort | No | **Yes** | **Yes** | Medium |
| Rigorous | As needed | All at commit or abort | No | **Yes** | **Yes** | Lower than strict |

> [!NOTE]
> "No" in the cascadeless and strict columns means the variant does not **guarantee** the property. Conservative 2PL can be combined with strict 2PL to get both.

### Example: allowed by Basic, rejected by Strict

$$R_1(X),\; R_2(Y),\; W_1(X),\; R_2(X),\; W_2(Y),\; C_2,\; C_1$$

- **Basic 2PL:** allows it. `T1` takes `X(X)`, writes, and releases before commit. `T2` then takes `S(X)`.

- **Strict or Rigorous 2PL:** rejects it. `T1` keeps `X(X)` until `C1`, so `R2(X)` must wait.

- The schedule is **not recoverable**: `T2` read from `T1` and committed first.

---

## 8. Costs of 2PL

- **Reduced concurrency:** a transaction may hold a lock it no longer needs because it still has to acquire others.

- **Deadlock:** two upgrade requests are the classic case. `T1` and `T2` both hold `S(X)` and both ask for `X(X)`; neither can proceed.

- **Starvation:** a transaction can wait indefinitely under unfair queueing.

> [!TIP]
> **Update locks** (`U`) reduce upgrade deadlocks. A transaction that intends to write takes `U`, which is compatible with existing readers but not with another `U`.

---

## 9. Common Mistakes

- **"2PL means two locks or two transactions."** It means two **phases** inside each transaction.

- **"2PL prevents deadlock."** It does not. Only the conservative variant does.

- **"A serializable schedule must follow 2PL."** Section 6 gives a counterexample.

- **Releasing one lock and then upgrading another.** An upgrade is an acquisition, so this breaks 2PL.

- **Confusing strict and rigorous.** Strict holds only X locks to the end; rigorous holds all locks.

---

## 10. Exam Notes

### Checklist

- [ ] S/X compatibility matrix
- [ ] Lock table and lock manager
- [ ] Growing phase, lock point, shrinking phase
- [ ] Upgrade only while growing, downgrade only while shrinking
- [ ] Lock-point proof of serializability
- [ ] Four variants and their properties

### Likely Questions

1. **State the two-phase locking rule.**
   - All lock and upgrade operations of a transaction precede its first unlock or downgrade.

2. **What equivalent serial order does 2PL give?**
   - The order of the transactions' lock points.

3. **Which variant is deadlock-free, and why?**
   - Conservative 2PL. It never holds some locks while waiting for more.

4. **Why is strict 2PL preferred over basic 2PL?**
   - No dirty reads or dirty overwrites, so no cascading rollback and recovery only restores before-images.

5. **Is every conflict-serializable schedule possible under 2PL?**
   - No. `R1(X), W2(X), W3(Y), R1(Y)` is a counterexample.
