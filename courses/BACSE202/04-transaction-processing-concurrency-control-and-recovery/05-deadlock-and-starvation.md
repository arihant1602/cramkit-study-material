---
title: "Deadlock and Starvation"
summary: "Deadlock conditions, wait-die, wound-wait and other prevention protocols, wait-for graph detection, victim selection, timeouts, avoidance, and starvation with its fixes."
---

# Deadlock and Starvation

A **deadlock** happens when each transaction in a set is waiting for a lock held by another transaction in the same set. None can ever move on without outside help.

---

## 1. A Deadlock Under 2PL

| Step | `T1` | `T2` | State |
| :---: | :--- | :--- | :--- |
| 1 | `X(A)` | | granted |
| 2 | | `X(B)` | granted |
| 3 | `X(B)` | | `T1` waits for `T2` |
| 4 | | `X(A)` | `T2` waits for `T1` |

Both transactions obey 2PL, yet neither can continue.

```mermaid
flowchart LR
    T1["T1 holds A"] -->|"waits for B"| T2["T2 holds B"]
    T2 -->|"waits for A"| T1
```

### The four Coffman conditions

A deadlock can occur only if **all four** hold.

| Condition | Meaning with locks |
| :--- | :--- |
| Mutual exclusion | An X lock cannot be shared |
| Hold and wait | A transaction keeps its locks while asking for more |
| No preemption | A lock is not taken away by force |
| Circular wait | There is a cycle of transactions, each waiting for the next |

Breaking any one condition prevents deadlock.

---

## 2. Three Ways to Handle It

| Approach | Idea | Best when |
| :--- | :--- | :--- |
| **Prevention** | Protocol makes a cycle impossible | Conflicts are frequent |
| **Detection and recovery** | Let it happen, find it, abort a victim | Conflicts are rare |
| **Timeout** | Abort any transaction that waits too long | A simple, cheap rule is enough |

---

## 3. Timestamp-Based Prevention: Wait-Die and Wound-Wait

Each transaction gets a unique **timestamp** `TS(T)` when it starts. A **smaller** timestamp means an **older** transaction.

Suppose `T_i` requests a lock that `T_j` holds in a conflicting mode.

| Scheme | If `T_i` is older than `T_j` | If `T_i` is younger than `T_j` | Preemptive? |
| :--- | :--- | :--- | :---: |
| **Wait-Die** | `T_i` waits | `T_i` dies (aborts) | No |
| **Wound-Wait** | `T_i` wounds `T_j` (`T_j` aborts) | `T_i` waits | Yes |

The name reads as "older requester / younger requester".

An aborted transaction restarts **with its original timestamp**. It eventually becomes the oldest and cannot be aborted again, so it does not starve.

### Why neither can deadlock

- **Wait-Die:** waiting edges only go from older to younger. Timestamps strictly increase along any path, so no cycle can close.

- **Wound-Wait:** waiting edges only go from younger to older. Timestamps strictly decrease along any path.

### Worked comparison

Let `TS(T1) = 10`, `TS(T2) = 20`, `TS(T3) = 30`. `T2` holds `X(A)`.

| Request | Wait-Die | Wound-Wait |
| :--- | :--- | :--- |
| `T1` asks for `A` (requester older) | `T1` waits | `T2` is aborted, `T1` gets `A` |
| `T3` asks for `A` (requester younger) | `T3` dies, restarts with `TS = 30` | `T3` waits |

Now apply both to the deadlock of Section 1, with `TS(T1) < TS(T2)`.

| Step | Wait-Die | Wound-Wait |
| :--- | :--- | :--- |
| `T1` requests `B` held by `T2` | `T1` waits | `T2` is wounded and releases `B`; `T1` proceeds |
| `T2` requests `A` held by `T1` | `T2` dies and releases `B`; `T1` proceeds | Never happens, `T2` was already aborted |

### Trade-offs

- **Wait-Die:** a young transaction may die repeatedly while the older holder is still running.

- **Wound-Wait:** tends to cause fewer restarts, since after restarting, the younger transaction simply waits.

- Both may abort transactions that would never actually have deadlocked.

---

## 4. Other Prevention Protocols

### No waiting

If a lock cannot be granted immediately, **abort** and restart later. No waiting means no deadlock, at the price of many needless restarts.

### Cautious waiting

`T_i` requests an item held by `T_j`:

- if `T_j` is **not itself waiting**, then `T_i` waits;
- otherwise `T_i` aborts.

No chain of waiting transactions can grow into a cycle.

### Conservative 2PL

Take all locks before starting. This removes **hold and wait**.

### Ordering the data items

Require every transaction to lock items in one fixed global order (for example `A` before `B`). This removes **circular wait**, but the programmer must know the items in advance.

### Timeouts

Abort a transaction that has waited longer than a set limit. It is simple and widely used.

- Too short a limit aborts transactions that were merely slow.
- Too long a limit leaves deadlocks in place for a long time.

---

## 5. Detection With a Wait-For Graph

The **wait-for graph (WFG)** has one node per active transaction and an edge `T_i → T_j` when `T_i` is waiting for a lock that `T_j` holds.

- Add the edge when `T_i` blocks.
- Remove it when `T_j` releases the item.

$$\text{Deadlock exists} \iff \text{the wait-for graph has a cycle}$$

### Worked example

| Transaction | Waiting for a lock held by |
| :--- | :--- |
| `T1` | `T2` |
| `T2` | `T3` |
| `T3` | `T4` |
| `T4` | `T2` |
| `T5` | `T1` |

```mermaid
flowchart LR
    T5["T5"] --> T1["T1"]
    T1 --> T2["T2"]
    T2 --> T3["T3"]
    T3 --> T4["T4"]
    T4 --> T2
```

- The cycle is `T2 → T3 → T4 → T2`.

- `T1` and `T5` are **blocked behind** the deadlock but are not part of it.

- Aborting `T4` removes the cycle. `T3` can then finish, followed by `T2`, `T1` and `T5`.

### How often to run detection

- On every blocking request (finds deadlocks at once, costs more).
- Periodically, or when the number of blocked transactions grows.

### WFG versus precedence graph

| | Wait-for graph | Precedence graph |
| :--- | :--- | :--- |
| Edge means | "is waiting for" | "must come before" |
| Built from | Current lock waits | Conflicting operations in a schedule |
| A cycle means | Deadlock | Not conflict serializable |

---

## 6. Victim Selection and Recovery

To break a cycle, the DBMS aborts one transaction, the **victim**. It prefers to abort one that costs least:

- started recently (little work lost);
- has made few updates (little to undo);
- holds locks whose release frees the most waiters;
- has not been chosen as a victim many times before.

After rollback the victim releases its locks and is restarted.

> [!TIP]
> To avoid **cyclic restart** (the same victim aborted again and again), include the number of previous aborts in the cost, or keep the original timestamp.

---

## 7. Deadlock Avoidance

**Avoidance** grants a lock only if the system stays in a safe state, using advance knowledge of what each transaction may request (the banker's algorithm from operating systems).

It is rarely used in databases, because lock needs depend on the data and are not known beforehand.

---

## 8. Starvation and Livelock

**Starvation:** a transaction waits or restarts indefinitely while others keep progressing.

**Livelock:** transactions keep changing state (for example abort and retry in step with each other) but none completes.

| Cause | Fix |
| :--- | :--- |
| Unfair queue: new readers overtake a waiting writer | First-come, first-served lock queue |
| Low priority transaction always passed over | **Aging**: priority rises the longer it waits |
| Same victim chosen repeatedly | Count aborts and raise its priority |
| Restart with a new timestamp | Keep the original timestamp |

### Deadlock versus starvation

| | Deadlock | Starvation |
| :--- | :--- | :--- |
| Who is stuck | Every member of a cycle | Usually one transaction |
| Others progress? | Not those in the cycle | Yes |
| Resolves by itself? | No | Possibly, but no guarantee |
| Detected by | Cycle in the WFG | Long waiting time or many restarts |

---

## 9. Protocol Summary

| Protocol | Aborts whom | Deadlock | Unnecessary aborts |
| :--- | :--- | :--- | :--- |
| Wait-Die | Younger requester | Prevented | Yes |
| Wound-Wait | Younger holder | Prevented | Yes |
| No waiting | Any blocked requester | Prevented | Many |
| Cautious waiting | Requester, if holder is blocked | Prevented | Yes |
| Conservative 2PL | Nobody | Prevented | None |
| WFG detection | A chosen victim | Detected and broken | None |
| Timeout | Long waiter | Broken | Possible |

---

## 10. Common Mistakes

- **Reversing wait-die and wound-wait.** In both, the **older** transaction is favoured: it waits in one and wounds in the other. It never dies.

- **Giving a restarted transaction a new timestamp.** It can then starve.

- **Calling a long wait a deadlock.** Only a cycle is a deadlock.

- **Including blocked outsiders in the cycle.** In the example, aborting `T5` changes nothing.

---

## 11. Exam Notes

### Checklist

- [ ] Four Coffman conditions
- [ ] Wait-die and wound-wait table, and why each is deadlock-free
- [ ] No waiting, cautious waiting, timeouts
- [ ] Draw a WFG and name the cycle
- [ ] Victim selection criteria
- [ ] Starvation causes and fixes

### Likely Questions

1. **`T1` is older than `T2`, and `T2` requests an item held by `T1`. What happens?**
   - Wait-die: `T2` dies. Wound-wait: `T2` waits.

2. **When is detection better than prevention?**
   - When transactions are short and rarely conflict, so deadlocks are rare.

3. **How is starvation avoided in wait-die?**
   - A restarted transaction keeps its timestamp, so it eventually becomes the oldest.

4. **Is wound-wait preemptive?**
   - Yes. The older requester forces the younger holder to abort.
