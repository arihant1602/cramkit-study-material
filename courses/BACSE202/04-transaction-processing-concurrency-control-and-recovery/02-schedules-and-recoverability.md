---
title: "Schedules and Recoverability"
summary: "Complete vs. incomplete schedules, serial vs. non-serial interleaving counts, the strictly nested recoverability hierarchy (Recoverable, Cascadeless/ACA, Strict), six Python-verified schedule classifications, and why strictness simplifies recovery."
---

# Schedules and Recoverability

When multiple transactions run concurrently, their operations interleave into an ordered execution sequence called a **schedule (history)** $S$.

Choosing *safe* schedules rests on two separate pillars: **(1) Serializability** (produces correct final results — Topic 03) and **(2) Recoverability** (never gets trapped if a transaction aborts mid-way — this topic!).

---

## 1. Schedules: Complete, Serial, and Counting Interleavings

- **Schedule ($S$):** A chronological ordering of operations (`R`, `W`, `C`, `A`) from transactions $T_1, T_2, \dots, T_n$ that **preserves the internal order** of operations inside each individual $T_i$.

- **Complete Schedule:** Contains **every** operation of every transaction in $S$, ending each transaction with either **`COMMIT` (`C`)** or **`ABORT` (`A`)**.

- **Serial Schedule:** Operations of every transaction run **consecutively with zero interleaving** (all of $T_1$, then all of $T_2$, etc.).
  - Every serial schedule is **guaranteed consistent** — yet offers zero concurrency!

- **Non-Serial Schedule:** Operations of two or more transactions are **interleaved** (improves CPU/disk utilization).

### Exact Counting Formulas (Verified in Python!)

For **$n$ transactions** having **$k_1, k_2, \dots, k_n$** operations respectively:

- **Number of distinct Serial schedules:**

$$n!$$

- **Total possible schedules (serial + non-serial):**

$$\frac{(k_1 + k_2 + \dots + k_n)!}{k_1! \cdot k_2! \cdots k_n!}$$

- **Worked Example ($n = 3$, with $k_1 = 3, k_2 = 2, k_3 = 2$):**
  - Serial schedules $= 3! = \mathbf{6}$.
  - Total schedules $= \dfrac{7!}{3!\,2!\,2!} = \dfrac{5040}{6 \times 2 \times 2} = \mathbf{210}$.
  - Non-serial interleaved schedules $= 210 - 6 = \mathbf{204}$.

---

## 2. The Recoverability Hierarchy

When a transaction fails and aborts, *can the DBMS cleanly undo it without breaking already-committed transactions?*

```mermaid
flowchart TD
    ALL["All Possible Schedules"]
    ALL --> REC["Recoverable: Commit ONLY after every writer you read-from commits"]
    REC --> ACA["Cascadeless (ACA): Read ONLY committed values (no dirty reads!)"]
    ACA --> STR["Strict: Neither READ nor OVERWRITE uncommitted values"]
```

**Strict subset chain:**

$$\text{Serial} \;\subset\; \text{Strict} \;\subset\; \text{Cascadeless (ACA)} \;\subset\; \text{Recoverable} \;\subset\; \text{All Schedules}$$

### Exact Definitions & Rules

| Class | Formal Rule (Whenever $T_j$ Acts After Uncommitted $W_i(X)$) | Prevents Dirty Read? | Prevents Cascading Rollback? | Prevents Dirty Overwrite? |
| :--- | :--- | :---: | :---: | :---: |
| **Non-Recoverable** | $T_j$ reads $X$ from $T_i$, and **`C_j` occurs BEFORE `C_i`** | No | No | No |
| **Recoverable** | $T_j$ reads $X$ from $T_i$ $\implies$ **`C_i` occurs BEFORE `C_j`** *(Wait to commit!)* | No | No | No |
| **Cascadeless (ACA)** | $T_j$ may **read** $X$ **ONLY after `C_i` or `A_i`** | **Yes** | **Yes** | No |
| **Strict** | $T_j$ may **read OR write** $X$ **ONLY after `C_i` or `A_i`** | **Yes** | **Yes** | **Yes** |

- **Why a Dirty Read + Early Commit Breaks Durability:** If `W1(X) → R2(X) → C2 → A1`, the DBMS promised durability to `T2` at `C2`, yet `T2` read a phantom value from aborted `T1`—an **impossible paradox**!

- **Why Cascading Rollback Hurts (`Recoverable` but NOT `ACA`):** If `W1(X) → R2(X) → W2(Y) → R3(Y) → A1`, aborting `T1` forces rolling back `T2`, which forces rolling back `T3`—a **domino abort chain** wasting massive work!

- **Why Strict Schedules Rule Real DBMSs:**
  - Suppose `W1(X = 10)` → `W2(X = 20)` → `A1` (allowed in `ACA` because `T2` only *wrote*, never *read* `X`!).
  - Simply restoring `T1`'s before-image `BFIM` (`X := 0`) **accidentally wipes out `T2`'s committed update `20`**!
  - **Strictness eliminates this completely:** recovering any aborted transaction simply restores every modified item's **`BFIM`** safely in one pass! *(Strict 2PL guarantees strict schedules.)*

---

## 3. Worked Classification of 6 Schedules (All Verified in Python!)

| # | Schedule | Reads-From / Overwrite Check | Recoverable? | Cascadeless (ACA)? | Strict? | Classification |
| :-: | :--- | :--- | :-: | :-: | :-: | :--- |
| **S1** | `R1(X), W1(X), R2(X), W2(X), R2(Y), W2(Y), C2, R1(Y), W1(Y), C1` | `T2` reads `X` from `W1(X)`, commits `C2` **before** `C1`! | **No** | No | No | **Non-recoverable** |
| **S2** | `R1(X), W1(X), R2(X), R3(Y), W2(X), C1, W3(Y), C2, C3` | `T2` reads uncommitted `W1(X)` (dirty read), but waits (`C1 < C2`)! | **Yes** | **No** | No | **Recoverable only** |
| **S3** | `R1(X), W1(X), C1, R2(X), W2(X), C2, R3(X), W3(Y), C3` | Every read/write on `X` waits until prior writer commits (`C1 < R2, W2`; `C2 < R3`)! | **Yes** | **Yes** | **Yes** | **Strict** *(also ACA & Rec)* |
| **S4** | `R1(X), W1(X), R2(Y), W2(Y), R1(Y), C1, R2(X), W2(X), C2` | `T1` reads uncommitted `W2(Y)` and commits `C1` **before** `C2`! | **No** | No | No | **Non-recoverable** |
| **S5** | `W1(X), W2(X), C1, R2(X), C2` | `T2` overwrites `X` *before* `C1`; its later read returns its own value, so there is no dirty read | **Yes** | **Yes** | **No** | **Cascadeless (ACA), NOT Strict** |
| **S6** | `W1(X), W2(X), C1, C2` | Zero reads-from (pure blind writes); `W2(X)` overwrites uncommitted `W1(X)`! | **Yes** | **Yes** | **No** | **Cascadeless (ACA), NOT Strict** |

> [!WARNING]
> **Subtle Exam Trap in `S3`-Style Schedules!**
> Compare `R1(X), W1(X), C1, R2(X), W2(X), R3(X), C2, W3(Y), C3` (notice `R3(X)` sits **before** `C2`!). Even though `C1 < R2` looks strict at first glance, `T3` dirty-reads `W2(X)` before `C2`—dropping that schedule all the way down to **Recoverable only** (neither ACA nor Strict)! Always check **every** `(W_i(X), R_j(X))` and `(W_i(X), W_j(X))` pair in order!

---

## 4. Recoverability vs. Serializability (Independent Properties!)

- **Recoverable $\neq$ Serializable!** A schedule can be **Strict** yet **NOT serializable**. For example, `R1(X), R2(X), W1(X), C1, W2(X), C2` is **Strict**, because nobody reads or overwrites an uncommitted write, **yet NOT conflict serializable**, because `R2(X)` before `W1(X)` gives $T_2 \to T_1$ and `W1(X)` before `W2(X)` gives $T_1 \to T_2$: a cycle.
- **Serializable $\neq$ Recoverable!** `R1(X), W1(X), R2(X), W2(X), C2, C1` is **conflict-serializable** ($T_1 \to T_2$), **yet non-recoverable** (`C2 < C1`)!

---

## 5. Common Mistakes & Misconceptions

- **Mistake 1: Assuming a schedule with a cycle in the precedence graph is automatically *non-recoverable*.**
  - *Fix:* Serializability and recoverability are **orthogonal**. Check `reads-from` / `overwrites` against `C_i` positions separately from conflict cycles!

- **Mistake 2: Treating `W1(X), W2(X), C1, C2` as *Strict*.**
  - *Fix:* It is **ACA** (no dirty reads!), **NOT Strict** (`W2(X)` overwrote uncommitted `W1(X)`!).

- **Mistake 3: Forgetting `T2` reading from `T1` when `T3` writes in between.**
  - *Fix:* `T2` only reads-from the **most recent** uncommitted/committed write on `X` immediately preceding `R2(X)`—not earlier overwritten writes!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Serial count = $n!$; total schedules = $\dfrac{(k_1 + \dots + k_n)!}{k_1!\cdots k_n!}$
- [ ] Hierarchy: **Strict $\subset$ Cascadeless (ACA) $\subset$ Recoverable**
- [ ] Exact rule for each:
  - **Recoverable:** $C_i < C_j$ on dirty read
  - **ACA:** $C_i < R_j(X)$
  - **Strict:** $C_i < R_j(X)$ **AND** $C_i < W_j(X)$ (also $A_i$)
- [ ] Why strictness enables single-pass `BFIM` undo during crash recovery
- [ ] Independence of **Serializability** vs. **Recoverability**

### Likely Exam Questions & Crisp Answers

1. **Give a schedule that is Conflict-Serializable yet Non-Recoverable.**
   - `W1(X), R2(X), C2, C1` — precedence graph is acyclic ($T_1 \to T_2$), so it is conflict-serializable, yet `T2` commits before `T1` after reading `T1`'s dirty write.

2. **Give a schedule that is Cascadeless (ACA) yet NOT Strict.**
   - `W1(X), W2(X), C1, C2` — no dirty read occurs (ACA), yet `T2` overwrites uncommitted `W1(X)` (violates strictness).

3. **Why do commercial DBMSs enforce Strict schedules rather than merely Recoverable schedules?**
   - Strict schedules eliminate both cascading rollbacks (saving wasted work) and blind-overwrite undo hazards (so aborting `T_i` simply restores its saved `BFIM` without corrupting another transaction's committed write).
