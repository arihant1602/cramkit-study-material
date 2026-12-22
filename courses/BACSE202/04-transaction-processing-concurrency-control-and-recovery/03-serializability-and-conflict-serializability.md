---
title: "Serializability and Conflict Serializability"
summary: "Conflicting operations, conflict equivalence and precedence-graph testing with topological sorting, view equivalence and blind-write counterexamples, SQL isolation-level anomaly matrix, and four Python-verified schedules."
---

# Serializability and Conflict Serializability

A **serial schedule** is always correct yet painfully slow. A **serializable schedule** achieves the best of both worlds: it **interleaves** transactions concurrently while producing the **exact same database state** as *some* valid serial schedule!

---

## 1. Conflicting Operations & Conflict Equivalence

Two operations $O_i$ and $O_j$ in a schedule **conflict** iff **all three** conditions hold:

1. They belong to **different transactions** ($T_i \neq T_j$).
2. They access the **exact same data item** (`X`).
3. **At least one** of them is a **`Write`**.

| Operation Pair (Different Txns, Same Item `X`) | Conflict? | Why? |
| :--- | :-: | :--- |
| **`R_i(X)` — `R_j(X)`** | **No** | Order of two reads never changes values read or DB state |
| **`R_i(X)` — `W_j(X)`** *(RW)* | **Yes** | Swapping changes what `T_i` reads |
| **`W_i(X)` — `R_j(X)`** *(WR)* | **Yes** | Swapping changes what `T_j` reads |
| **`W_i(X)` — `W_j(X)`** *(WW)* | **Yes** | Swapping changes the final stored value of `X` |

- **Conflict Equivalent ($S_1 \equiv_c S_2$):** $S_1$ can be transformed into $S_2$ strictly by **swapping adjacent non-conflicting operations**—equivalently, every conflicting pair appears in the **same relative order** in both schedules.

- **Conflict Serializable:** Schedule $S$ is conflict-equivalent to **some serial schedule**.

---

## 2. Precedence (Serialization) Graph Algorithm

Testing conflict serializability takes polynomial time using a directed graph **$G = (V, E)$**:

1. **Nodes ($V$):** One node per committed transaction $T_i$ in $S$.
2. **Edges ($E$):** Draw a directed edge **`T_i → T_j`** whenever an operation of $T_i$ **precedes and conflicts with** an operation of $T_j$ on some item `X` *(RW, WR, or WW)*.
3. **Cycle Test:**
   - **$G$ is ACYCLIC (no directed cycle)** $\iff$ **$S$ IS Conflict Serializable!**
   - **$G$ contains a cycle** $\iff$ **$S$ is NOT Conflict Serializable!**
4. **Equivalent Serial Order(s):** Every valid **topological sort** of $G$ gives a conflict-equivalent serial schedule!

---

## 3. View Equivalence & View Serializability

**Conflict serializability is sufficient, NOT necessary!** A schedule can still match a serial schedule's exact reads and final writes using **blind writes** (writing `X` without reading `X` first).

### Three Conditions for View Equivalence ($S_1 \equiv_v S_2$)

Over the same set of transactions and items, for **every data item `X`**:

1. **Initial Read:** If $T_i$ reads the **initial database value** of `X` in $S_1$, then $T_i$ must also read the initial value of `X` in $S_2$.
2. **Reads-From (`WR`):** If $T_j$ reads `X` written by $T_i$ in $S_1$, then $T_j$ must also read `X` written by $T_i$ in $S_2$.
3. **Final Write:** Whichever transaction performs the **final `write_item(X)`** in $S_1$ must also perform the final `write_item(X)` in $S_2$.

- **View Serializable:** $S$ is view-equivalent to some serial schedule.
- **Exact hierarchy:** $\text{Conflict Serializable} \;\subset\; \text{View Serializable}$.
  - **Without blind writes**, View Serializability = Conflict Serializability!
  - Testing View Serializability in general is **NP-complete** (why DBMSs test Conflict Serializability in practice!).

### Classic Blind-Write Counterexample (Verified in Python!)

$$S_{\text{blind}}:\; R_1(X),\; W_2(X),\; C_2,\; W_1(X),\; C_1,\; W_3(X),\; C_3$$

- **Precedence Graph:**
  - `R1(X) < W2(X)` $\implies T_1 \to T_2$
  - `W2(X) < W1(X)` $\implies T_2 \to T_1$ *(**CYCLE!**)*
  - Plus $T_1 \to T_3, T_2 \to T_3$.
  - **Result:** **NOT Conflict Serializable!**

- **View-Equivalence Check vs. Serial Order `(T1, T2, T3)`:**
  - *Initial read of `X`:* `T1` in both! ✓
  - *Reads-from:* None in both! ✓
  - *Final write of `X`:* `T3` in both! ✓
  - **Result:** **View Serializable** (equivalent to **`T1 → T2 → T3`**)!

- *(Bonus check: Is `S_blind` recoverable/strict? Every write executes after the prior writer commits → **YES, Strict!**)*

---

## 4. SQL Isolation Levels vs. Concurrency Anomalies

Because full `SERIALIZABLE` reduces throughput, SQL-92 defines **four standard isolation levels** trading safety for speed:

| SQL Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Typical Mechanism |
| :--- | :---: | :---: | :---: | :--- |
| **`READ UNCOMMITTED`** | Possible | Possible | Possible | No read locks |
| **`READ COMMITTED`** *(PG / Oracle default)* | **Prevented** | Possible | Possible | Short S-locks (or MVCC statement snapshot) |
| **`REPEATABLE READ`** *(MySQL InnoDB default)* | **Prevented** | **Prevented** | Possible *(note!)* | Long S-locks (or MVCC txn snapshot) |
| **`SERIALIZABLE`** | **Prevented** | **Prevented** | **Prevented** | Strict/Rigorous 2PL + range/predicate locks (or SSI) |

> [!NOTE]
> Under **PostgreSQL** and **MySQL InnoDB** (which use **MVCC** + gap locks), `REPEATABLE READ` also blocks most or all phantom reads in practice, even though the ANSI SQL-92 standard table allows them at that level.

---

## 5. Worked Precedence-Graph Examples (All Verified in Python!)

### Worked Example 1: `S1` (Cycle — NOT Conflict Serializable)

`S1: R1(X), W1(X), R2(X), W2(X), R2(Y), W2(Y), C2, R1(Y), W1(Y), C1`

- On `X`: `R1(X) < W2(X)`, `W1(X) < R2(X)`, `W1(X) < W2(X)` → **`T1 → T2`**.
- On `Y`: `R2(Y) < W1(Y)`, `W2(Y) < R1(Y)`, `W2(Y) < W1(Y)` → **`T2 → T1`**.

```mermaid
flowchart LR
    T1["T1"] -->|"X (RW, WR, WW)"| T2["T2"]
    T2 -->|"Y (RW, WR, WW)"| T1
```

- **Verdict:** **Cycle `T1 → T2 → T1`** → **NOT Conflict Serializable** (no blind writes → also **NOT View Serializable**!).

### Worked Example 2: `S2` (Acyclic, 3 Topological Orders!)

`S2: R1(X), W1(X), R2(X), R3(Y), W2(X), C1, W3(Y), C2, C3`

- On `X`: **`T1 → T2`**. On `Y`: touched **only** by `T3` (isolated node!).

```mermaid
flowchart LR
    T1["T1"] -->|"X (RW, WR, WW)"| T2["T2"]
    T3["T3 (isolated — Y only)"]
```

- **Verdict:** **Acyclic → Conflict Serializable!**
- **All 3 equivalent serial schedules:** **`T1 → T2 → T3`**, **`T1 → T3 → T2`**, **`T3 → T1 → T2`**.

### Worked Example 3: `S3` (Linear Chain, Unique Serial Order)

`S3: R1(X), W1(X), C1, R2(X), W2(X), C2, R3(X), W3(Y), C3`

- Edges: **`T1 → T2`**, **`T1 → T3`**, **`T2 → T3`**.

```mermaid
flowchart LR
    T1["T1"] -->|"X"| T2["T2"]
    T2 -->|"X"| T3["T3"]
    T1 -->|"X"| T3
```

- **Verdict:** **Acyclic → Conflict Serializable!** Unique serial order: **`T1 → T2 → T3`**.

### Worked Example 4: `S4` (Mixed Reads — Cycle)

`S4: R1(X), W1(X), R2(Y), W2(Y), R1(Y), C1, R2(X), W2(X), C2`

- On `X`: **`T1 → T2`**. On `Y`: `W2(Y) < R1(Y)` → **`T2 → T1`**.
- **Verdict:** **Cycle `T1 ↔ T2` → NOT Conflict Serializable!**

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Drawing an edge for `R_i(X)` followed by `R_j(X)`.**
  - *Fix:* Two reads **never** conflict — zero edge!

- **Mistake 2: Missing one of multiple valid topological sorts.**
  - *Fix:* Any node with **in-degree 0** (including isolated nodes like `T3` in `S2`!) can be placed in any order respecting the arrows!

- **Mistake 3: Declaring a schedule with a cycle "NOT Serializable at all" without checking blind writes.**
  - *Fix:* A cycle proves **NOT *Conflict* Serializable** — always check **View Serializability** if blind writes exist!

- **Mistake 4: Reversing arrow direction.**
  - *Fix:* If `T1` executes its conflicting op **first**, the arrow points **`T1 → T2`** (read *"T1 must come before T2"*).

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] 3 conditions for conflict (`different txn`, `same item`, `>= 1 write`) — RW, WR, WW
- [ ] Precedence graph acyclic $\iff$ conflict serializable; topological sort = equivalent serial order(s)
- [ ] **View equivalence**: (1) initial read, (2) reads-from, (3) final write
- [ ] Blind-write counterexample: **`R1(X), W2(X), W1(X), W3(X)`** (View-serializable, NOT conflict-serializable!)
- [ ] **SQL-92 4 isolation levels** vs. Dirty / Non-Repeatable / Phantom reads

### Likely Exam Questions & Crisp Answers

1. **When do two operations in a schedule conflict?**
   - When they belong to **different transactions**, touch the **same data item**, and **at least one is a `Write`** (RW, WR, or WW).

2. **Why do DBMSs enforce Conflict Serializability rather than View Serializability?**
   - Checking Conflict Serializability via cycle detection takes **polynomial time** ($O(V + E)$), whereas checking View Serializability in general is **NP-complete**.

3. **What feature makes a View-Serializable schedule fail Conflict Serializability?**
   - **Blind writes** (writing an item without having read it first). Without blind writes, the two classes are identical.
