---
title: "Single-Level and Multi-Level Indexing"
summary: "Ordered single-level indexes (primary sparse, clustering, secondary dense with indirection), dense vs. sparse comparison, multi-level fan-out and level formulas, dynamic multilevel intro, and four Python-verified I/O numericals."
---

# Single-Level and Multi-Level Indexing

An **index** is a small, sorted auxiliary file—just like the index at the back of a textbook—storing **`(SearchKey, Pointer)`** pairs so the DBMS jumps straight to the target disk block instead of scanning millions of rows.

---

## 1. Anatomy of an Index Entry

- **Index Entry Size ($R_i$):**

$$R_i = V + P$$

  - **$V$:** size of the **indexing (search key) field** in bytes.
  - **$P$:** size of the **block pointer** (or record pointer) in bytes.

- **Index Blocking Factor ($bfr_i$):**

$$bfr_i = \left\lfloor \frac{B}{R_i} \right\rfloor = \left\lfloor \frac{B}{V + P} \right\rfloor \text{ entries/block}$$

- **Index Blocks Required ($b_i$):**

$$b_i = \left\lceil \frac{r_i}{bfr_i} \right\rceil \text{ blocks}$$

  *(where $r_i$ = total number of index entries!)*

---

## 2. Single-Level Ordered Indexes

Classified by **two independent yes/no questions**: *(1) Is the data file physically sorted on this field?* and *(2) Is this field unique (a key)?*

### 2.1 Primary Index (Ordering Key → Sparse)

- Built on the **ordering key** field of a physically sorted data file (e.g., `EmpID` sorted on disk).
- **Sparse index:** Stores **only ONE entry per data block**—pointing to that block's **block anchor** (first record's key value).
- **Entry count:** $r_i = b$ (number of **data blocks**, *NOT* records!).
- **Lookup rule:** Binary-search the index for the **largest anchor key $\le K$**, then read that 1 data block.
- **Worst-case I/O:** $\lceil \log_2 b_i \rceil + 1$.

### 2.2 Clustering Index (Ordering Non-Key → Sparse)

- Built on a **non-key ordering field** (duplicates allowed, e.g., employees physically grouped by `DeptID`).
- **Sparse index:** Stores **exactly ONE entry per DISTINCT value** of the clustering field.
- Pointer targets the **first data block** holding records with that value (chained with extra blocks if one department spans multiple blocks).
- **Entry count:** $r_i = d$ (number of **distinct values**!).
- **Note:** A physical file can have **at most one** ordering field—so at most one Primary **OR** one Clustering index!

### 2.3 Secondary Index (Non-Ordering Field → ALWAYS Dense)

- Built on **any non-ordering field** (data file is unsorted relative to this field, e.g., `SSN` or `Age` when file is sorted by `EmpID`).
- **MUST be dense** — neighboring records inside a block have unrelated key values, so block anchors cannot help!
- **Case A — Secondary index on a *Key* (unique):**
  - **1 entry per record** ($r_i = r$).
  - Worst-case I/O: $\lceil \log_2 b_i \rceil + 1$.
- **Case B — Secondary index on a *Non-Key* (duplicates allowed):**
  - Either 1 entry per record pointing directly to records, **OR** 1 entry per distinct value pointing to a **block of record pointers** (level of **indirection** — saves index space for repeated values, adds `+1` pointer-block I/O).
- **Multiple allowed:** A table may have **many** secondary indexes simultaneously.

### Complete Comparison Table

| Index Type | Data File Sorted on Field? | Field Unique (Key)? | Dense or Sparse? | Number of Index Entries ($r_i$) | Max Per Table |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Index** | **Yes** | **Yes** | **Sparse** *(block anchors)* | $b$ *(data blocks)* | 1 *(mutually exclusive with clustering)* |
| **Clustering Index** | **Yes** | **No** | **Sparse** *(distinct values)* | $d$ *(distinct values)* | 1 *(mutually exclusive with primary)* |
| **Secondary (Key)** | **No** | **Yes** | **Dense** | $r$ *(total records)* | Many |
| **Secondary (Non-Key)** | **No** | **No** | **Dense** *(or distinct + pointer block)* | $r$ *(or $d$ + indirection blocks)* | Many |

### Dense vs. Sparse Indexes

| Property | Dense Index | Sparse Index |
| :--- | :--- | :--- |
| **Entries** | One per search-key value / record | Only selected anchors (1 per block or 1 per distinct group) |
| **Space Footprint** | Large | **Much smaller** |
| **Lookup Speed** | Direct hit to record/absence check | Slight intra-block scan after loading 1 block |
| **Update Cost** | Higher (every insert/delete updates index) | Lower (only updates when block anchor changes) |
| **Requires File Ordered?** | **No** | **Yes** (mandatory!) |

---

## 3. Static Multi-Level Indexing

Even a sparse single-level index on a huge table can span hundreds or thousands of blocks—making $\lceil \log_2 b_1 \rceil$ binary search reads too slow!

**Idea:** Treat the first-level index ($b_1$ blocks) as an **ordered data file**, and build a **sparse primary index ($b_2$)** on top of it—repeating until the **topmost (root) level fits in 1 block**!

```mermaid
flowchart TD
    L3["Level 3 (Root): 1 Block (often pinned in RAM)"] --> L2["Level 2 (Outer Index): ceil(b1 / fo^2) Blocks"]
    L2 --> L1["Level 1 (Base Index): b1 = ceil(ri / fo) Blocks"]
    L1 --> DB["Data File: b Blocks on Disk"]
```

### Exact Fan-Out & Level Formulas

- **Fan-out ($fo$):** equals the index blocking factor $bfr_i = \lfloor B / (V + P_{\text{block}}) \rfloor$.
- **Blocks at each level:**
  - $b_1 = \lceil r_1 / bfr_1 \rceil$
  - $b_2 = \lceil b_1 / fo \rceil$, $b_3 = \lceil b_2 / fo \rceil$, up to $b_t = 1$
- **Total Index Levels ($t$):**

$$t = \lceil \log_{fo}(b_1) \rceil + 1 \quad \text{(counting base Level 1)}$$

  *(Watch indexing convention: if $b_1 = 1$, $t = 1$; if $b_1 = 184$ and $fo = 102$, $b_2 = 2, b_3 = 1 \implies t = 3$ levels! Always compute level by level until reaching `1` block—zero off-by-one risk!)*

- **Total Index Blocks:** $b_{\text{total}} = b_1 + b_2 + \dots + b_t$.
- **Worst-Case Search I/Os:** **$t + 1$** *(1 read per index level + 1 data block read; drops to **$t$** if the single root block stays pinned in RAM!)*.

---

## 4. Intro to Dynamic Multi-Level Indexing (Why ISAM Falls Short)

- **Static Multi-Level Index (ISAM):** Fast for reads, **fixed** block layout—new inserts overflow into linked overflow chains that degrade search speed over time and eventually force full rebuilds.
- **Dynamic Multi-Level Index (Search Trees, B-Trees, B+-Trees):**
  - **Self-balancing $p$-way search trees** where every node fills one disk block ($p = $ **order**, max child pointers per node).
  - **Why beat Binary Search Trees (BSTs)?** A BST puts **1 key** per 8 KB block (depth $\log_2 N \approx 24$ disk reads for 16 million rows!). A disk-resident **B-tree / B+-tree** packs **100–500 keys** per node—shrinking height to **3–4 disk reads**!
  - Handles inserts and deletes **dynamically via splits and merges**—zero overflow chains! *(Deep dive in Topic 04.)*

---

## 5. Four Fully Worked Numericals (All Verified in Python!)

### Numerical 1: Primary vs. Secondary vs. Multi-Level (Large File)

**Given:** $r = 300,000$ records, $R = 128$ B, $B = 2,048$ B (unspanned), $V = 12$ B, $P = 8$ B.

- **Data file:** $bfr = \lfloor 2048 / 128 \rfloor = \mathbf{16}$; $b = \lceil 300,000 / 16 \rceil = \mathbf{18,750}$ blocks.
  - Baseline binary search (no index): $\lceil \log_2 18,750 \rceil = \mathbf{15}$ I/Os.
- **Index entry & fan-out:** $R_i = 12 + 8 = \mathbf{20}$ B; $fo = bfr_i = \lfloor 2048 / 20 \rfloor = \mathbf{102}$.
- **Sparse Primary Index (1-level):**
  - $r_{i1} = b = 18,750$ → $b_1 = \lceil 18,750 / 102 \rceil = \mathbf{184}$ blocks.
  - I/O $= \lceil \log_2 184 \rceil + 1 = 8 + 1 = \mathbf{9}$ I/Os.
- **Multi-Level over Primary Index:**
  - $b_1 = 184$ → $b_2 = \lceil 184 / 102 \rceil = 2$ → $b_3 = \lceil 2 / 102 \rceil = 1$ (**$t = 3$ levels**).
  - Total blocks $= 184 + 2 + 1 = \mathbf{187}$ blocks.
  - Search I/O $= 3 + 1 = \mathbf{4}$ I/Os *(3 if root pinned in RAM!)*.
- **Dense Secondary Index (1-level on `SSN`):**
  - $r_s = r = 300,000$ → $b_{s1} = \lceil 300,000 / 102 \rceil = \mathbf{2,942}$ blocks.
  - I/O $= \lceil \log_2 2,942 \rceil + 1 = 12 + 1 = \mathbf{13}$ I/Os.

### Numerical 2: Multi-Level over Dense Secondary Index (Different $P_{\text{rec}}$ vs. $P_{\text{blk}}$!)

**Given:** Same $r = 300,000$, $B = 2,048$ B, $V = 12$ B, $P = 8$ B.
- Level 1: $b_1 = 2,942$ blocks.
- Level 2: $b_2 = \lceil 2,942 / 102 \rceil = \mathbf{29}$ blocks.
- Level 3: $b_3 = \lceil 29 / 102 \rceil = \mathbf{1}$ block.
- Total blocks $= 2,942 + 29 + 1 = \mathbf{2,972}$ blocks.
- Search I/O $= 3 + 1 = \mathbf{4}$ I/Os *(notice 16× larger index than primary, yet identical **4 I/Os**!)*.

### Numerical 3: Classic Elmasri-Style Distinct Pointer Sizes

**Given:** $r = 30,000$, $R = 100$ B, $B = 1,024$ B, $V = 9$ B, block pointer $P_{\text{blk}} = 6$ B, record pointer $P_{\text{rec}} = 7$ B.

- **Data file:** $bfr = \lfloor 1024 / 100 \rfloor = \mathbf{10}$; $b = \lceil 30,000 / 10 \rceil = \mathbf{3,000}$ blocks.
- **Primary (sparse, uses $P_{\text{blk}} = 6$ B):**
  - $R_i = 9 + 6 = 15$ B; $bfr_i = \lfloor 1024 / 15 \rfloor = \mathbf{68}$.
  - $b_1 = \lceil 3,000 / 68 \rceil = \mathbf{45}$ blocks; 1-level I/O $= \lceil \log_2 45 \rceil + 1 = 6 + 1 = \mathbf{7}$ I/Os.
  - Multi-level: $b_2 = \lceil 45 / 68 \rceil = \mathbf{1}$ block → total **46 blocks**, **3 I/Os** ($t=2$ + data)!
- **Secondary (dense, uses $P_{\text{rec}} = 7$ B at L1, $P_{\text{blk}} = 6$ B at L2+!):**
  - L1: $R_s = 9 + 7 = 16$ B; $bfr_s = \lfloor 1024 / 16 \rfloor = \mathbf{64}$ → $b_1 = \lceil 30,000 / 64 \rceil = \mathbf{469}$ blocks (1-level I/O $= \lceil \log_2 469 \rceil + 1 = 9 + 1 = \mathbf{10}$).
  - L2+ (fan-out uses block ptr $fo = \mathbf{68}$!): $b_2 = \lceil 469 / 68 \rceil = \mathbf{7}$ → $b_3 = \lceil 7 / 68 \rceil = \mathbf{1}$.
  - Total $= 469 + 7 + 1 = \mathbf{477}$ blocks; **4 I/Os**!

### Numerical 4: Clustering Index Sizing

**Given:** Same $r = 300,000$ rows, $B = 2,048$ B, sorted by non-key `DeptID` ($V = 10$ B, $P = 8$ B) having **$d = 600$ distinct departments**.

- $R_c = 10 + 8 = 18$ B; $bfr_c = \lfloor 2048 / 18 \rfloor = \mathbf{113}$ entries/block.
- Index blocks $= \lceil 600 / 113 \rceil = \mathbf{6}$ blocks!
- 1-level search I/O to first block of a department $= \lceil \log_2 6 \rceil + 1 = 3 + 1 = \mathbf{4}$ I/Os *(plus sequential reads for extra blocks of that department)*.

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Using total records $r$ instead of data blocks $b$ for a sparse Primary Index.**
  - *Fix:* Sparse Primary = **$b$ entries** (1 per block); Dense Secondary = **$r$ entries** (1 per record); Clustering = **$d$ entries** (1 per distinct value).

- **Mistake 2: Using $P_{\text{rec}}$ when computing upper-level fan-out ($fo$) of a multi-level secondary index.**
  - *Fix:* Upper levels point to **index blocks**, so always use **$P_{\text{blk}}$** for $fo$ at Level 2 and above!

- **Mistake 3: Forgetting the final `+1` disk read for the actual data block.**
  - *Fix:* Traversing $t$ index levels only gives you the **address** of the data block—you still pay **`+1`** to fetch it!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Primary (ordered, key, sparse, $b$ entries), Clustering (ordered, non-key, sparse, $d$ entries), Secondary (unordered, dense, $r$ entries + indirection)
- [ ] Dense vs. sparse trade-offs
- [ ] Multi-level iterative formula ($b_1 \to b_2 \to \dots \to 1$), total blocks, $t + 1$ I/Os
- [ ] Why dynamic trees (B / B+) replace static ISAM

### Likely Exam Questions & Crisp Answers

1. **Why must a Secondary Index always be dense while a Primary Index can be sparse?**
   - In a Primary Index, records are physically sorted by the key, so knowing one block anchor locates every key in that block. In a Secondary Index, records are unsorted on disk with respect to that field, so every record value must have an explicit index entry.

2. **How many primary indexes and secondary indexes can exist on a single table?**
   - At most **one** primary *or* clustering index (a file has only one physical sort order), and **many** secondary indexes.

3. **Why does static multi-level indexing (ISAM) degrade over time?**
   - Fixed bucket layouts cannot split dynamically, so insertions spill into **overflow chains** that add extra disk reads until the entire index is rebuilt offline.
