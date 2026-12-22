---
title: "File Structures and Record Organization"
summary: "Storage hierarchy, disk blocks and blocking factors, fixed- vs. variable-length and spanned vs. unspanned records, file operations, and complete I/O cost analysis of unordered (heap) vs. ordered (sequential) files."
---

# File Structures and Record Organization

Logical schemas decide *what* tables exist; **physical database design** decides *how* those rows actually sit on SSDs and HDDs.

Because fetching one block from disk is thousands of times slower than reading RAM, **every file structure exists to minimize disk block I/O operations**.

---

## 1. Storage Hierarchy, Blocks, Records, and Files

- **Storage Hierarchy (fastest → slowest; smallest → largest):**
  1. **CPU Registers & L1/L2/L3 Cache** *(nanoseconds, volatile)*
  2. **Main Memory / RAM** *(tens of nanoseconds, volatile — holds DBMS buffer pool)*
  3. **Solid-State Drives (NVMe SSD / Flash)** *(tens of microseconds, persistent)*
  4. **Magnetic Hard Disk Drives (HDD)** *(milliseconds due to seek + rotational latency, persistent)*
  5. **Tape / Cloud Cold Object Storage** *(seconds+, archival backups)*

- **Core Physical Units:**
  - **Field (Data Item):** One single attribute value (e.g., `Salary = 95000`).
  - **Record:** A group of related fields representing one row/tuple.
  - **Block (Page):** The **fixed-size atomic unit of transfer** between disk and RAM (commonly `4 KB`, `8 KB`, or `16 KB`). The DBMS never reads one row alone—it loads the entire block containing it.
  - **File:** A named sequence of disk blocks storing all records of a table.

---

## 2. Record Formats and Block Allocation

### 2.1 Fixed-Length vs. Variable-Length Records

| Aspect | Fixed-Length Records | Variable-Length Records |
| :--- | :--- | :--- |
| **Size** | Every record has identical byte width $R$ | Record size varies (e.g., `VARCHAR`, optional fields, repeating groups) |
| **Field Offset** | Computed directly in $O(1)$ math | Requires field delimiters, length headers, or offset pointers |
| **Free-Space Reuse** | Deleted slot fits any new record cleanly | Varying gaps cause external fragmentation (solved via **slotted-page** layout) |
| **Modify Cost** | Always fits in place | Growing record may spill → degrades to `Delete` + `Insert` |

### 2.2 Spanned vs. Unspanned Record Organization

- **Unspanned Organization:**
  - Every complete record fits inside **one single block** (no record crosses a block boundary).
  - Leaves wasted tail space of $B - (bfr \times R)$ bytes per block (**internal fragmentation**).
  - Required when $R \le B$; simple and fast to read (1 block fetch per record).

- **Spanned Organization:**
  - A record may be **split across two consecutive blocks**, linked by a continuation pointer.
  - Mandatory if $R > B$, and saves space for variable-length records—at the cost of **extra block reads** to reassemble split records.

### 2.3 Blocking Factor ($bfr$) and Total Blocks ($b$)

For $N$ (or $r$) fixed-length records of size **$R$ bytes** inside blocks of size **$B$ bytes** (unspanned):

$$\text{Blocking Factor:}\quad bfr = \left\lfloor \frac{B}{R} \right\rfloor \text{ records/block}$$

$$\text{Wasted Space per Block:}\quad W = B - (bfr \times R) \text{ bytes}$$

$$\text{Total Disk Blocks:}\quad b = \left\lceil \frac{N}{bfr} \right\rceil \text{ blocks}$$

*(Note: If each block also reserves a header of $H$ bytes for slot directory/pointers, replace $B$ with $B - H$.)*

---

## 3. Fundamental Operations on Database Files

### Retrieval Operations (Read-Only)

- **`Open`:** Prepares the file for access, allocates RAM buffer space, and sets the current file pointer to the beginning.
- **`Reset`:** Moves the current record pointer back to the first record of the file.
- **`Find` (`Locate`):** Searches for the **first** record matching a selection condition and fetches its block into the RAM buffer.
- **`Read` (`Get`):** Copies the current record from the RAM buffer into a host program variable.
- **`FindNext`:** Advances to the **next** record matching the current search condition.
- **`Scan`:** Sequentially reads every block in the file from first to last (fallback when no ordering or index applies).

### Update Operations (Modify Disk State)

- **`Insert`:** Locates free space, loads the target block into RAM, inserts the new record, and writes the block back to disk.
- **`Delete`:** Calls `Find` first, then removes the record either by **compacting/shifting** or by flipping a **deletion marker (tombstone bit)** and writing the block back.
- **`Modify` (`Update`):** Calls `Find`, updates fields in RAM, and writes the block back (variable-length growth beyond free space forces `Delete` + `Insert`).
- **`Reorganize`:** Rebuilds the file periodically to merge overflow blocks, reclaim tombstone gaps, and restore physical order.
- **`Close`:** Releases buffers and flushes pending metadata/changes.

---

## 4. Unordered (Heap) Files vs. Ordered (Sequential) Files

### 4.1 Unordered (Heap) Files

- Records are placed in **arrival order** — zero sorting overhead.
- New inserts simply append to the **last block** (maintained via a file-header pointer).
- **Ideal for:** High-speed bulk loading, raw append-only logs, and tables paired with secondary B+-tree indexes.
- **Drawbacks:** Point search, range queries, and delete lookups require linear scans across blocks; tombstones waste space until vacuumed/reorganized.

### 4.2 Ordered (Sequential) Files

- Records are **physically sorted** on disk by one chosen **ordering field** (called an **ordering key** if unique).
- **Binary search** locates any key value across $b$ contiguous blocks in **$\lceil \log_2 b \rceil$** I/Os worst case!
- **Range queries** locate the start via binary search, then stream adjacent blocks sequentially.
- **Drawbacks:**
  - **Only one ordering field** is possible per table—searching any *other* field reverts to a linear scan!
  - In-place **insertion** requires shifting half the file ($b/2$ reads + $b/2$ writes)!

### Mitigating Sequential Updates: Overflow File + Reorganization

- Append new inserts into a tiny unsorted **overflow file** (**$2$ I/Os** per insert!) instead of shifting the main sorted file.
- Searches run binary search on the main file **plus** a linear scan over the small overflow file (or a **merge-sort** when the overflow grows).
- Periodically, **batch reorganization** sorts the overflow file, merges it into the main file, and physically removes tombstone-deleted rows.

### Complete Cost & Feature Comparison (Let $b$ = Total Data Blocks)

| Operation / Metric | Unordered (Heap) File | Ordered (Sequential) File *(In-Place)* |
| :--- | :--- | :--- |
| **Point Search (Ordering Key, Avg)** | $b / 2$ | $\approx \log_2 b - 1$ |
| **Point Search (Ordering Key, Worst)** | $b$ | $\lceil \log_2 b \rceil$ |
| **Point Search (Non-Ordering Field, Avg)** | $b / 2$ | $b / 2$ *(ordering gives zero help!)* |
| **Range Query ($k$ matching rows)** | $b$ *(full scan)* | $\lceil \log_2 b \rceil + \lceil k / bfr \rceil - 1$ *(+1 if straddles boundary)* |
| **Single Insert** | **$2$ I/Os** *(1 read + 1 write)* | $\lceil \log_2 b \rceil + b$ *(shift $b/2$ blocks read + write!)* |
| **Delete (Tombstone, Avg)** | $b / 2 + 1$ | $\lceil \log_2 b \rceil + 1$ |
| **Delete (Record Shifting, Avg)** | $b/2 + b$ *(find + shift half)* | $\lceil \log_2 b \rceil + b$ |
| **Modify Non-Ordering Fixed Field** | $b / 2 + 1$ | $\lceil \log_2 b \rceil + 1$ *(if located by ordering key)* |
| **Modify Ordering Key** | N/A | Costly: `Delete` + `Insert`! |

---

## 5. Worked Numerical Example (Verified in Python)

**Given:**
- $N = 1,200,000$ fixed-length records
- Record size $R = 250$ bytes
- Block size $B = 4,096$ bytes (**unspanned** organization)
- Range query matches $150$ consecutive `TransactionID` records

### Step 1 — Blocking Factor & Total Blocks

- $bfr = \lfloor 4096 / 250 \rfloor = \lfloor 16.384 \rfloor = \mathbf{16\text{ records/block}}$
- Wasted bytes per block $= 4096 - (16 \times 250) = \mathbf{96\text{ bytes}}$
- Total blocks $b = \lceil 1,200,000 / 16 \rceil = \mathbf{75,000\text{ blocks}}$

### Step 2 — Unordered (Heap) File Costs

- **Point search (key or non-key):** avg $= 75,000 / 2 = \mathbf{37,500}$ I/Os; worst $= \mathbf{75,000}$ I/Os.
- **Range query (150 rows):** must scan all $\mathbf{75,000}$ blocks.
- **Insert (1 row):** read last block + write back $= \mathbf{2}$ I/Os.
- **Delete (tombstone, avg):** $37,500 + 1 = \mathbf{37,501}$ I/Os.
- **Delete (shifting, avg):** $37,500\text{ (find)} + 37,500\text{ (read)} + 37,500\text{ (write)} = \mathbf{112,500}$ I/Os.

### Step 3 — Ordered (Sequential) File Costs (Sorted on `TransactionID`)

- **Point search on `TransactionID` (worst):** $\lceil \log_2 75,000 \rceil = \mathbf{17}$ I/Os *(since $2^{16} = 65,536 < 75,000 \le 131,072 = 2^{17}$)*.
- **Point search on `TransactionID` (avg):** $\approx \log_2(75,000) - 1 \approx \mathbf{15.2 \text{ to } 16}$ I/Os.
- **Point search on non-ordering field:** avg $= \mathbf{37,500}$ I/Os; worst $= \mathbf{75,000}$ I/Os.
- **Range query (150 consecutive rows):**
  - Blocks spanned $= \lceil 150 / 16 \rceil = 10$ blocks (1st already read by binary search, so $9$ extra reads).
  - Total $= 17 + 9 = \mathbf{26}$ I/Os *(or **27** I/Os if the 150 rows straddle one extra block boundary)*.
- **In-place insert (avg):** $17\text{ (find)} + 37,500\text{ (read)} + 37,500\text{ (write)} = \mathbf{75,017}$ I/Os!
- **Delete (tombstone):** $17 + 1 = \mathbf{18}$ I/Os.
- **Delete (shifting, avg):** $17 + 75,000 = \mathbf{75,017}$ I/Os.

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Using `ceil` for blocking factor instead of `floor` (or `floor` for total blocks!).**
  - *Fix:* Unspanned blocks cannot hold fractional records → **$bfr = \lfloor B/R \rfloor$**. Total blocks must hold *all* records → **$b = \lceil N/bfr \rceil$**.

- **Mistake 2: Forgetting that shifting half a file costs *BOTH* reads AND writes ($b/2 + b/2 = b$ I/Os).**
  - *Fix:* Every shifted block must first be read into RAM and then written back to disk—total shifting cost = **$b$ I/Os** (not $b/2$)!

- **Mistake 3: Using $\log_2 b$ search on a *non-ordering* field of a sequential file.**
  - *Fix:* A sequential file can be physically sorted on **only one** field. Queries on any other field still need **$b/2$** average linear scan!

- **Mistake 4: Counting the first matching block twice in range queries.**
  - *Fix:* Binary search already loads the first block into RAM, so add **`k_blocks - 1`** (or `k_blocks` if straddling an extra boundary).

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Storage hierarchy + Block/Page as atomic I/O transfer unit
- [ ] Fixed vs. variable-length records; spanned vs. unspanned organization
- [ ] **$bfr = \lfloor B/R \rfloor$**, waste $= B - bfr \cdot R$, **$b = \lceil N/bfr \rceil$**
- [ ] All retrieval (`Open`, `Reset`, `Find`, `Read`, `FindNext`, `Scan`) & update (`Insert`, `Delete`, `Modify`, `Reorganize`, `Close`) operations
- [ ] Exact heap vs. sequential I/O formulas (incl. tombstone vs. shift deletes)
- [ ] **Overflow file + periodic reorganization** workaround for sequential files

### Likely Exam Questions & Crisp Answers

1. **Why is minimizing disk block accesses the central goal of physical database design?**
   - Disk reads/writes transfer entire fixed-size blocks and are orders of magnitude slower than RAM/CPU operations; reducing block I/Os dominates total query latency.

2. **Contrast spanned and unspanned record organization.**
   - *Unspanned* requires each complete record to reside within one single block (faster single-block read, some wasted tail bytes). *Spanned* allows a record to split across consecutive blocks with pointers (essential when $R > B$ and reduces wasted space, at extra I/O cost).

3. **How do modern DBMSs avoid $O(b)$ shifting on inserts inside ordered sequential files?**
   - New records are appended to a small unsorted **overflow file** ($2$ I/Os), checked during searches, and periodically sorted and merged back into the main file during batch **reorganization** (which also reclaims tombstone space).

4. **Compute $bfr$ and total blocks for $N = 100,000$, $R = 300$ B, $B = 4,096$ B (unspanned).**
   - $bfr = \lfloor 4096 / 300 \rfloor = 13$ records/block ($196$ B wasted/block); $b = \lceil 100,000 / 13 \rceil = 7,693$ blocks.
