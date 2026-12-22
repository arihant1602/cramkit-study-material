---
title: "Query Trees and Heuristic Optimization"
summary: "DBMS query processing pipeline, canonical query trees, all 12 relational algebra equivalence laws, the 6-step heuristic optimization algorithm, two worked optimizations with Mermaid trees and exact cost reductions, and heuristic vs. cost-based trade-offs."
---

# Query Trees and Heuristic Optimization

Two SQL queries can return the exact same 10 rows—yet one takes **50 milliseconds** while a naive translation tries to build **5 trillion intermediate tuples**!

**Query optimization** bridges declarative SQL and fast physical execution by rewriting the algebraic **query tree** into an equivalent tree that shrinks intermediate tables as early as possible.

---

## 1. The DBMS Query Processing Pipeline

```mermaid
flowchart LR
    SQL["SQL Query"] --> P["1. Parser & Validator (Syntax + Catalog Check)"]
    P --> T["2. Translator (Canonical Query Tree / RA)"]
    T --> O["3. Query Optimizer (Heuristic Rewrites + Cost-Based Plan)"]
    O --> CG["4. Execution Plan / Code Gen (Hash Join, Index Scan)"]
    CG --> E["5. Runtime Execution Engine (Bottom-Up Evaluation)"]
    E --> R["Query Result"]
```

- **Query Tree:** A tree representation of an RA expression:
  - **Leaf nodes:** Base database relations (tables).
  - **Internal nodes:** Relational algebra operators ($\sigma, \pi, \times, \bowtie, \cup, -$).
  - **Execution direction:** **Bottom-up** (data flows from leaves upward to the root).

- **Canonical (Initial) Query Tree:** The naive first translation directly from SQL clauses:
  1. **Bottom:** Cartesian products ($\times$) of **every** table in `FROM`.
  2. **Middle:** One giant Selection ($\sigma$) holding the entire `WHERE` clause.
  3. **Top:** One Projection ($\pi$) holding the `SELECT` list.
  - *Problem:* Materializes gigantic cross-product intermediates with **every unused row and column**!

---

## 2. Twelve Relational Algebra Equivalence Laws

Heuristic rewrites are safe **only** because every transformation preserves exact logical equivalence ($\equiv$):

| # | Equivalence Law | Formula | Condition / Note |
| :--- | :--- | :--- | :--- |
| **1** | **Cascade of $\sigma$** | $\sigma_{c_1 \land c_2 \land \dots \land c_n}(R) \equiv \sigma_{c_1}(\sigma_{c_2}(\dots \sigma_{c_n}(R)\dots))$ | Splits conjunctive predicates |
| **2** | **Commutativity of $\sigma$** | $\sigma_{c_1}(\sigma_{c_2}(R)) \equiv \sigma_{c_2}(\sigma_{c_1}(R))$ | Filter order can swap freely |
| **3** | **Cascade of $\pi$** | $\pi_{L_1}(\pi_{L_2}(\dots \pi_{L_n}(R)\dots)) \equiv \pi_{L_1}(R)$ | Only outermost $\pi$ needed if $L_1 \subseteq L_2 \subseteq \dots \subseteq L_n$ |
| **4** | **Commutativity of $\sigma$ & $\pi$** | $\pi_L(\sigma_c(R)) \equiv \sigma_c(\pi_L(R))$ | Valid **only if** all attrs in $c$ are in $L$ (else keep $L \cup \text{attr}(c)$ inside!) |
| **5** | **Commutativity of $\bowtie$ / $\times$** | $R \bowtie_c S \equiv S \bowtie_c R$ and $R \times S \equiv S \times R$ | Swaps left/right join inputs |
| **6** | **Associativity of $\bowtie$ / $\times$** | $(R \bowtie S) \bowtie T \equiv R \bowtie (S \bowtie T)$ | Reorders join tree shapes (same for $\times$) |
| **7** | **Push $\sigma$ across $\bowtie$ / $\times$ (1-table)** | $\sigma_c(R \times S) \equiv \sigma_c(R) \times S$ | When $c$ references **only** attrs of $R$ |
| **8** | **Push $\sigma$ across $\bowtie$ / $\times$ (both)** | $\sigma_{c_1 \land c_2}(R \times S) \equiv \sigma_{c_1}(R) \times \sigma_{c_2}(S)$ | $c_1$ uses only $R$; $c_2$ uses only $S$ |
| **9** | **Push $\pi$ across $\bowtie$ / $\times$** | $\pi_L(R \bowtie_c S) \equiv \pi_L\big(\pi_{L_1}(R) \bowtie_c \pi_{L_2}(S)\big)$ | $L_1 = (L \cap R) \cup (\text{attr}(c) \cap R)$; same for $L_2$ |
| **10** | **Combine $\sigma$ and $\times$ → $\bowtie$** | $\sigma_\theta(R \times S) \equiv R \bowtie_\theta S$ | Core rule replacing cross products! |
| **11** | **Commutativity of $\cup$ / $\cap$** | $R \cup S \equiv S \cup R$ and $R \cap S \equiv S \cap R$ | *(Set difference `−` is **NOT** commutative!)* |
| **12** | **Distribute $\sigma$ & $\pi$ over Set Ops** | $\sigma_c(R \;\text{op}\; S) \equiv \sigma_c(R) \;\text{op}\; \sigma_c(S)$ | $\sigma$ distributes over $\cup, \cap, -$; $\pi$ distributes over $\cup$ *(NOT safely over $\cap$ or $-$!)* |

> [!WARNING]
> **Dangerous Projection Distribution Trap:** $\pi_A(R - S) \neq \pi_A(R) - \pi_A(S)$! If `R = {(1, x)}` and `S = {(1, y)}`, then `R - S = {(1, x)}` (projects to `{1}`), whereas `π_A(R) - π_A(S) = {1} - {1} = ∅`! Same trap holds for $\cap$!

---

## 3. Elmasri & Navathe's 6-Step Heuristic Optimization Algorithm

Golden Rule: **"Execute Selections ($\sigma$) and Projections ($\pi$) as early as possible, and replace Cartesian Products ($\times$) with Joins ($\bowtie$)."**

1. **Step 1 — Break up conjunctive selections:** Apply **Law 1** to split `AND`-chained `σ` predicates into a chain of single-condition `σ` nodes.
2. **Step 2 — Push selections down as far as possible:** Apply **Laws 2, 7, 8, 12** to move each single-table `σ` directly above its leaf table (and join-condition `σ` just above the product uniting its two tables).
3. **Step 3 — Rearrange leaf nodes (most restrictive first):** Apply **Laws 5 & 6** so the **smallest / most selective** relations join first—minimizing intermediate tuple counts at every higher node!
4. **Step 4 — Combine `σ` + `×` into Joins ($\bowtie$):** Apply **Law 10** to turn every `σ` + `×` pair into an explicit equijoin / theta join (unlocking Hash Join and Index Nested-Loop Join!).
5. **Step 5 — Break down and push projections down:** Apply **Laws 3, 4, 9, 12** to insert early `π` nodes above leaves and intermediate joins, keeping **only** attributes needed by higher joins/filters/final `SELECT`!
6. **Step 6 — Identify subtrees for pipelining / single-pass execution:** Group adjacent operations into pipelined physical operators (avoiding writing temporary results to disk!).

---

## 4. Worked Example 1: 4-Table Enterprise Query + Exact Cost Reduction!

### SQL Query & Catalog Sizes

```sql
SELECT E.ename, D.dname, P.ptitle
FROM Employee E, WorksOn W, Project P, Department D
WHERE E.eid = W.eid
  AND W.pid = P.pid
  AND E.did = D.did
  AND D.location = 'Chennai'
  AND W.hours > 20;
```

**Assume table sizes & selectivity (verified in Python):**
- `Employee (E)`: `10,000` rows, `100 B/row` *(keeps `eid, did, ename` = `28 B`)*
- `WorksOn (W)`: `50,000` rows, `40 B/row` *(avg 5 projects/emp; `W.hours > 20` keeps `10%` = `5,000` rows; keeps `eid, pid` = `8 B`)*
- `Project (P)`: `200` rows, `80 B/row` *(keeps `pid, ptitle` = `28 B`)*
- `Department (D)`: `50` rows, `60 B/row` *(`D.location = 'Chennai'` keeps **`2` rows**; keeps `did, dname` = `24 B`)*

### A. Initial Canonical Query Tree (Unoptimized)

```mermaid
flowchart TD
    Root["π (E.ename, D.dname, P.ptitle)"] --> Sig["σ (E.eid=W.eid ∧ W.pid=P.pid ∧ E.did=D.did ∧ D.location='Chennai' ∧ W.hours>20)"]
    Sig --> X1["× (Cartesian Product)"]
    X1 --> X2["× (Cartesian Product)"]
    X1 --> D["Department (D) — 50 rows"]
    X2 --> X3["× (Cartesian Product)"]
    X2 --> P["Project (P) — 200 rows"]
    X3 --> E["Employee (E) — 10,000 rows"]
    X3 --> W["WorksOn (W) — 50,000 rows"]
```

- **Canonical peak cross product `E × W × P × D`:**
  $$10,000 \times 50,000 \times 200 \times 50 = \mathbf{5,000,000,000,000 \text{ tuples (5 trillion!)}}$$
- **Canonical bytes** (at `100 + 40 + 80 + 60 = 280 B/tuple`): **`1,273.29 TiB`!**

### B. Step-by-Step Heuristic Rewrite

- **Step 1 (Split `σ` — Law 1):** Break into 2 single-table filters (`D.location='Chennai'`, `W.hours>20`) and 3 join conditions (`E.eid=W.eid`, `W.pid=P.pid`, `E.did=D.did`).
- **Step 2 (Push `σ` down — Laws 2, 7, 8):** Move `D.location='Chennai'` above `D`; move `W.hours>20` above `W`.
- **Step 3 (Reorder leaves — Laws 5, 6):** Put most restrictive filtered `D` (`2` rows!) joining `E` first, then filtered `W`, then `P`.
- **Step 4 (Convert `σ + ×` → `⋈` — Law 10):** Replace all 3 cross products with equijoins.
- **Step 5 (Push `π` down — Laws 3, 4, 9):** Trim unused columns at every leaf and intermediate node!

### C. Final Optimized Query Tree

```mermaid
flowchart TD
    Top["π (E.ename, D.dname, P.ptitle)"] --> J3["⋈ (W.pid = P.pid) — 200 rows"]
    J3 --> P2["π (E.ename, D.dname, W.pid) — 200 rows"]
    J3 --> PP["π (P.pid, P.ptitle) — 200 rows"]
    PP --> P["Project (P)"]

    P2 --> J2["⋈ (E.eid = W.eid) — 200 rows"]
    J2 --> P1["π (E.eid, E.ename, D.dname) — 400 rows"]
    J2 --> WP["π (W.eid, W.pid) — 5,000 rows"]
    WP --> SW["σ (W.hours > 20) — 5,000 rows"]
    SW --> W["WorksOn (W)"]

    P1 --> J1["⋈ (D.did = E.did) — 400 rows"]
    J1 --> DP["π (D.did, D.dname) — 2 rows"]
    J1 --> EP["π (E.eid, E.did, E.ename) — 10,000 rows"]
    DP --> SD["σ (D.location = 'Chennai') — 2 rows"]
    SD --> D["Department (D)"]
    EP --> E["Employee (E)"]
```

### D. Exact Intermediate-Result Cost Comparison (Verified in Python!)

| Stage (Optimized) | Intermediate Tuples | Row Width | Stage Bytes |
| :--- | :--- | :--- | :--- |
| Filtered + projected `D` | `2` | `24 B` | `48 B` |
| `D ⋈ E` (2 of 50 depts → 4% of 10k) | `400` | `44 B` | `17,600 B` |
| `(D ⋈ E) ⋈ W_filt` (10% of 400×5 rows) | `200` | `44 B` | `8,800 B` |
| Final `⋈ P` (1 project per `WorksOn`) | `200` | `48 B` | `9,600 B` |
| **Total Optimized Intermediates** | **`802 tuples`** | — | **`36,048 B` (`35.2 KiB`!)** |

- **Tuple Reduction Factor:** $5 \times 10^{12} / 802 \approx \mathbf{6.23 \times 10^9\times}$ fewer intermediate tuples!
- **Memory Drop:** **`1,273 TiB` → `35.2 KiB`** — transforms an impossible query into a sub-millisecond in-RAM pipeline!

---

## 5. Worked Example 2: Compact 2-Table Query Rewrite

```sql
SELECT S.name FROM Student S, Enrollment E
WHERE S.sid = E.sid AND S.age > 22;
```

- **Canonical:** $\pi_{S.\text{name}}\big(\sigma_{S.\text{sid}=E.\text{sid} \land S.\text{age}>22}(S \times E)\big)$
- **Step 1 & 2 (Split + push `S.age > 22` down):** $\pi_{S.\text{name}}\big(\sigma_{S.\text{sid}=E.\text{sid}}(\sigma_{S.\text{age}>22}(S) \times E)\big)$
- **Step 4 (Replace `σ + ×` with `⋈`):** $\pi_{S.\text{name}}\big(\sigma_{S.\text{age}>22}(S) \bowtie_{S.\text{sid}=E.\text{sid}} E\big)$
- **Step 5 (Push `π` down to keep only join keys + output):**
  $$\pi_{S.\text{name}}\Big(\pi_{S.\text{sid}, S.\text{name}}\big(\sigma_{S.\text{age}>22}(S)\big) \;\bowtie_{S.\text{sid}=E.\text{sid}}\; \pi_{E.\text{sid}}(E)\Big)$$

*(Notice: if `Student` has 20 columns and `Enrollment` has 8 columns, trimming to just 2 + 1 columns slashes join buffer memory drastically!)*

---

## 6. Heuristic vs. Cost-Based Optimization

| Feature | Heuristic Optimization | Cost-Based Optimization (CBO) |
| :--- | :--- | :--- |
| **Basis** | Fixed syntactic rewrite rules | Statistical cost model (row counts, histograms, index fan-outs) |
| **Planning Speed** | Very fast (milliseconds / few rules) | Slower (explores join orderings via dynamic programming) |
| **Index & Size Awareness** | **Blind** — ignores table size, skew, indexes | **Aware** — picks Seq Scan over Index Scan for tiny 2-block tables! |
| **Dependency on Stats** | None | Needs up-to-date catalog stats (`ANALYZE`) |
| **Real-World Usage** | **Phase 1:** prune bad canonical trees | **Phase 2:** pick winning physical plan *(hybrid optimizer!)* |

---

## 7. Common Mistakes & Misconceptions

- **Mistake 1: Pushing `π` below a `σ` or `⋈` and accidentally dropping columns needed by `WHERE` or `ON`.**
  - *Fix:* Always project **`L ∪ attr(condition)`** below the filter/join, then project down to **`L`** above it!

- **Mistake 2: Distributing `π` over Set Difference (`−`) or Intersection (`∩`).**
  - *Fix:* `π_A(R - S) ≠ π_A(R) - π_A(S)`! Only **`σ`** distributes safely across all three set ops (`∪, ∩, −`).

- **Mistake 3: Calling heuristic optimization "always globally optimal."**
  - *Fix:* Heuristics ignore physical indexes, data skew, and tiny-table sequential scan advantages—modern RDBMSs run **heuristic + cost-based hybrid** optimizers.

- **Mistake 4: Executing query trees top-down.**
  - *Fix:* **Optimization** rewrites from the tree shape, while **execution** always flows **bottom-up** from base table leaves to the root!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Pipeline: Parse/Validate → Canonical RA Tree → Optimize (Heuristic + Cost) → Plan/Code Gen → Execute
- [ ] All **12 equivalence laws** (+ `π` over `−`/`∩` danger trap!)
- [ ] **6-step Heuristic Algorithm**: split `σ` → push `σ` down → reorder leaves (smallest first) → combine `σ + ×` into `⋈` → push `π` down → pipeline
- [ ] Why pushing `σ` + `π` shrinks intermediate tuples and bytes massively
- [ ] Heuristic vs. Cost-Based comparison + hybrid real-world architecture

### Likely Exam Questions & Crisp Answers

1. **What is a Canonical Query Tree, and why is executing it directly disastrous?**
   - It is the direct naive translation of SQL: Cartesian products (`×`) of all `FROM` tables at the bottom, one giant `σ` in the middle, and `π` at the top. It explodes intermediate tuple counts and bytes by pairing every row before filtering.

2. **State the rule for safely pushing a Projection $\pi_L$ below a Selection $\sigma_c(R)$.**
   - $\pi_L(\sigma_c(R)) \equiv \pi_L\big(\sigma_c(\pi_{L \cup \text{attr}(c)}(R))\big)$ — you must retain every attribute referenced inside `c` until after `σ_c` completes.

3. **List two limitations of purely Heuristic Optimization compared to Cost-Based Optimization.**
   - Heuristics ignore (1) **physical table sizes and data skew/selectivity** (e.g., scanning a tiny 2-block table beats an index), and (2) **available indexes and physical join algorithms** (Hash Join vs. Index Nested-Loop).

4. **Why does pushing Selections down usually save more than pushing Projections down?**
   - Selection eliminates **entire rows** multiplicatively before exponential joins, whereas projection shrinks **column width** additively (still valuable so more tuples fit per RAM buffer page).
