---
title: "Static and Dynamic Hashing"
summary: "Hash functions and overflow handling, static hashing limitations, Extendible Hashing with full binary directory-doubling trace, Linear Hashing with round/split-pointer trace, and a three-way comparison table."
---

# Static and Dynamic Hashing

Searching a sorted file still takes $\lceil \log_2 b \rceil$ reads; **hashing** skips trees and binary search entirely by passing a search key $K$ straight into a mathematical function $h(K)$ that computes the **exact disk bucket address in $O(1)$ average time**.

It dominates **exact-match point queries** (`WHERE ID = 1042`)—yet fails completely for range queries (`BETWEEN 100 AND 500`) because hashing scrambles key order!

---

## 1. Core Hashing Terminology & Good Hash Functions

- **Bucket:** One disk block (or contiguous blocks) holding a fixed number of records (capacity $c$).
- **Hash Function $h(K)$:** Maps search key $K$ to a bucket address in $\{0, 1, \dots, N-1\}$ (classic example: $h(K) = K \bmod N$).
- **Collision:** Two distinct keys produce the same bucket address: $h(K_1) = h(K_2)$.
- **Bucket Overflow:** A new record hashes to a bucket that is **already completely full**.
- **Load Factor ($\alpha$):** $\alpha = \dfrac{\text{total stored records}}{\text{total bucket slots}} = \dfrac{r}{N \cdot c}$.

### Properties of a Good Hash Function

- **Uniformity:** Maps equal fractions of the *possible key domain* to every bucket.
- **Randomness:** Distributes *actual database keys* evenly regardless of input patterns (e.g., keys all ending in `00` or sequential IDs).

---

## 2. Static Hashing

In **Static Hashing**, the number of primary buckets **$N$ is fixed permanently** when the file is created.

### Internal vs. External Static Hashing

- **Internal Hashing:** Hash table held entirely in **RAM** (open addressing or linked lists of memory pointers).
- **External (Disk) Hashing:** Buckets are **disk blocks** addressed by file bucket numbers (`0` to `N-1`).

### Overflow Resolution Strategies

1. **Open Addressing (Linear / Quadratic Probing):** On overflow, probe the next consecutive bucket `(h(K) + 1) mod N` until free space is found. *(Rare in disk databases—hurts deletion and triggers scattered extra I/Os.)*
2. **Closed Addressing / Separate Chaining *(Standard DB Method)*:** Allocate a new **overflow disk block** and link it from the primary bucket via a block pointer.
3. **Multiple Hashing:** Apply a second hash function $h_2(K)$ on collision; fall back to chaining if still full.

### Why Static Hashing Breaks in Growing Databases

- **Too many inserts → Overflow chains:** Point lookups degrade from **$O(1)$** (1 block read) to **$O(N)$** chain scans!
- **Too many deletes → Wasted space:** Fixed $N$ empty primary buckets remain locked on disk.
- **Resizing hurts severely:** Changing $N$ to $N'$ invalidates $h(K) = K \bmod N$—forcing a **full-file offline rehash** of every record!

---

## 3. Dynamic Hashing 1: Extendible Hashing

**Extendible Hashing** adapts dynamically **with zero overflow chains** by inserting an array of pointers called a **Directory** between the hash function and the disk buckets.

```mermaid
flowchart LR
    subgraph DIR["Directory (GD = 2, 2^2 = 4 Entries)"]
        D0["00"]
        D1["01"]
        D2["10"]
        D3["11"]
    end
    D0 --> B0["Bucket B0 (LD = 2)"]
    D1 --> B1["Bucket B1 (LD = 1) — shared!"]
    D2 --> B2["Bucket B2 (LD = 2)"]
    D3 --> B1
```

### Core Parameters

- **Global Depth (`GD` or $d$):** Number of hash bits used by the **directory** → directory size $= \mathbf{2^{GD}}$.
- **Local Depth (`LD` or $d'$):** Number of hash bits matched by **one specific bucket** ($LD \le GD$).
  - Exactly **$2^{GD - LD}$ directory slots** point to that bucket!
- **Bit convention:** Either **LSB (rightmost $d$ bits)** or **MSB (leftmost $d$ bits)**—state your convention clearly! *(Below uses LSB / rightmost bits.)*

### Overflow Splitting Rules (Bucket Capacity $c$)

1. **Case 1: `LD < GD`** *(No directory doubling!)*
   - Allocate one new sibling bucket; set **both** buckets' `LD` to `LD + 1`.
   - Redistribute records using the next hash bit.
   - Repoint half of the directory entries that pointed to the old bucket.

2. **Case 2: `LD == GD`** *(Directory doubles!)*
   - **Double the directory** (`GD := GD + 1`; copy pointers into the new half).
   - Now `LD < GD` holds → execute **Case 1**!
   - *(Repeat if all records still collide in one bucket!)*

### Complete Worked Trace (Verified in Python!)

**Insert keys:** `16, 4, 6, 22, 24, 10, 31, 7, 9, 20, 26`
**Setup:** Bucket capacity $c = 2$; $h(K) = K \bmod 32$ (**5-bit binary, LSB / rightmost bits**).

- **Pre-computed 5-bit hashes:**
  - `16 = 10000` | `4 = 00100` | `6 = 00110` | `22 = 10110` | `24 = 11000` | `10 = 01010`
  - `31 = 11111` | `7 = 00111` | `9 = 01001` | `20 = 10100` | `26 = 11010`

- **Start:** `GD = 0`, dir `[0]` → `B0(LD=0): []`.

- **Insert `16`, `4`:** Both fit → `B0(LD=0): [16, 4]`.

- **Insert `6` (`00110`) → OVERFLOW on `B0`!**
  - `LD(0) == GD(0)` → double `GD: 0 → 1`, split on bit 0 (`0` vs `1`). All three (`16, 4, 6`) end in `0`! `B0(LD=1): [16, 4]` **still full**, `B1(LD=1): []`.
  - Split `B0` again! `LD(1) == GD(1)` → double `GD: 1 → 2` (`00, 01, 10, 11`), split on 2 LSBs:
    - `00` → **`B0(LD=2): [16, 4]`**
    - `10` → **`B2(LD=2): [6]`**
    - `01` & `11` → **`B1(LD=1): []`**

- **Insert `22` (`10110`):** LSBs `10` → fits in `B2(LD=2): [6, 22]`.

- **Insert `24` (`11000`) → OVERFLOW on `B0` (`00`)!**
  - `LD(2) == GD(2)` → double `GD: 2 → 3` (8 entries `000` to `111`). Split `B0` into `000` & `100` (`LD=3`):
    - `000` → **`B0(LD=3): [16, 24]`**
    - `100` → **`B3(LD=3): [4]`**
    - `010`, `110` → `B2(LD=2): [6, 22]`
    - `001, 011, 101, 111` → `B1(LD=1): []`

- **Insert `10` (`01010`) → OVERFLOW on `B2` (`010`)!**
  - `LD(2) < GD(3)` → **NO doubling!** Split `B2` into `010` & `110` (`LD=3`):
    - `010` → **`B2(LD=3): [10]`**
    - `110` → **`B4(LD=3): [6, 22]`**

- **Insert `31` (`11111`), `7` (`00111`):** Both end in `1` → fit in `B1(LD=1): [31, 7]`.

- **Insert `9` (`01001`) → OVERFLOW on `B1` (`001`)!**
  - `LD(1) < GD(3)` → **NO doubling!** Split `B1` on 2 LSBs (`01` vs `11`, `LD=2`):
    - `001`, `101` → **`B1(LD=2): [9]`**
    - `011`, `111` → **`B3(LD=2): [31, 7]`**

- **Insert `20` (`10100`), `26` (`11010`):**
  - `20` (`100`) → fits in `[4, 20]` (`LD=3`).
  - `26` (`010`) → fits in `[10, 26]` (`LD=3`).

### Final Extendible Hash Table (`GD = 3`, 8 Directory Entries)

| Directory Entry | Points To | Bucket Contents | Local Depth (`LD`) |
| :--- | :--- | :--- | :--- |
| `000` | `B_000` | `[16, 24]` | `3` |
| `001` | `B_01` | `[9]` | `2` *(shared with `101`)* |
| `010` | `B_010` | `[10, 26]` | `3` |
| `011` | `B_11` | `[31, 7]` | `2` *(shared with `111`)* |
| `100` | `B_100` | `[4, 20]` | `3` |
| `101` | `B_01` | `[9]` | `2` *(shared with `001`)* |
| `110` | `B_110` | `[6, 22]` | `3` |
| `111` | `B_11` | `[31, 7]` | `2` *(shared with `011`)* |

---

## 4. Dynamic Hashing 2: Linear Hashing

**Linear Hashing** removes the directory **completely**! It grows smoothly **one single bucket at a time** in strict round-robin order (`0, 1, 2`, up through `M·2^i - 1`), allowing short temporary overflow pages.

### Core State Variables

- **Initial bucket count $M$** (e.g., $M = 4$).
- **Level / Round $i$** (starts at $i = 0$): active hash functions are:
  - $h_i(K) = K \bmod (M \cdot 2^i)$
  - $h_{i+1}(K) = K \bmod (M \cdot 2^{i+1})$
- **Split Pointer `s` (or `next`):** Tracks the **next bucket to split** (starts at `0`).

### Lookup & Insertion Rule

1. Compute **`addr = h_i(K)`**.
2. If **`addr < s`**, that bucket was **already split** this round → recompute **`addr = h_{i+1}(K)`**!
3. Insert into bucket `addr` (chaining an overflow page if full).
4. **Split Trigger** (either *whenever any bucket overflows*, OR *when load factor $\alpha$ crosses a threshold*, e.g., $0.75$):
   - Split bucket **`s`** (NOT necessarily the overflowing bucket!) into bucket **`s`** and new bucket **`s + M · 2^i`**, rehashing its items (and overflow!) with **$h_{i+1}(K)$**.
   - Increment **`s := s + 1`**.
   - When **`s == M · 2^i`**, the round ends: set **`i := i + 1`** and reset **`s := 0`**!

### Worked Linear Hashing Trace (Verified in Python!)

**Setup:** $M = 4$, capacity $c = 2$, $i = 0$, $s = 0$, $h_0(K) = K \bmod 4$, $h_1(K) = K \bmod 8$. **Trigger:** split on any overflow.
**Insert keys:** `3, 2, 4, 1, 8, 5, 13, 14, 10, 6`.

| Insert Key | Target Bucket | Trigger / Split Event | Key State (`s`, Active Buckets) |
| :--- | :--- | :--- | :--- |
| `3, 2, 4, 1, 8, 5` | `B3, B2, B0, B1, B0, B1` | None (all fit!) | `s=0`: `B0:[4,8], B1:[1,5], B2:[2], B3:[3]` |
| **`13`** | `13 mod 4 = 1` → **`B1`** | **Overflow at `B1`!** Split **`B0`** via `mod 8` into `B0:[8]` & `B4:[4]`; `s: 0 → 1` | `s=1`: `B0:[8], B1:[1,5,13*], B2:[2], B3:[3], B4:[4]` |
| **`14`** | `14 mod 4 = 2` → **`B2`** | None (fits!) | `s=1`: `B2:[2,14]` |
| **`10`** | `10 mod 4 = 2` → **`B2`** | **Overflow at `B2`!** Split **`B1`** (clears overflow!) via `mod 8` into `B1:[1]` & `B5:[5,13]`; `s: 1 → 2` | `s=2`: `B1:[1], B2:[2,14,10*], B5:[5,13]` |
| **`6`** | `6 mod 4 = 2` → **`B2`** | **Overflow at `B2`!** Split **`B2`** (clears overflow!) via `mod 8` into `B2:[2,10]` & `B6:[14,6]`; `s: 2 → 3` | `s=3`: `B2:[2,10], B6:[14,6]` |

*(Notice `*` marks a temporary overflow entry — cleared automatically as `s` sweeps over `B1` and `B2`!)*

---

## 5. Three-Way Comparison: Static vs. Extendible vs. Linear Hashing

| Feature | Static Hashing | Extendible Hashing | Linear Hashing |
| :--- | :--- | :--- | :--- |
| **Bucket Count** | Fixed forever | Dynamic (grows/shrinks by bucket splits) | Dynamic (1 bucket at a time) |
| **Directory?** | None | **Yes** (`2^GD` pointers) | **No directory** |
| **Growth Pattern** | Cannot grow (chains degrade) | Directory **doubles** suddenly when `LD == GD` | **Smooth linear** growth |
| **Overflow Chains** | Permanent & growing | **Avoided** (splits immediately) | Short **temporary** chains allowed |
| **Disk I/O (Point Lookup)** | `1` best → $O(N)$ degraded | `1` (dir in RAM) or `2` (dir on disk) | `1` + occasional overflow read |
| **Range Queries** | Poor (full scan) | Poor (full scan) | Poor (full scan) |
| **Best Use Case** | Fixed known-size datasets | High-speed point lookups, zero overflow | Large growing files with no directory RAM overhead |

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: In Linear Hashing, splitting the *overflowing* bucket instead of bucket `s`.**
  - *Fix:* Always split the bucket pointed to by **`s`**! Overflow merely *triggers* the split—it resolves automatically when `s` sweeps around.

- **Mistake 2: Doubling the directory in Extendible Hashing on *every* bucket split.**
  - *Fix:* Double **ONLY** when **`LD == GD`**. If **`LD < GD`**, just split the bucket and repoint existing directory slots!

- **Mistake 3: Mixing MSB (leftmost) and LSB (rightmost) bits mid-problem.**
  - *Fix:* Check which bit end the question specifies (LSB vs. MSB) and stay consistent across **every** insert.

- **Mistake 4: Recommending Hashing for `BETWEEN` / `ORDER BY` range queries.**
  - *Fix:* Hash functions destroy key ordering—use a **B+ Tree** whenever range scans matter!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Static hashing overflow methods (open addressing, chaining, multiple hashing) + fixed-size drawbacks
- [ ] Extendible hashing: `GD`, `LD`, `2^GD` directory size, `2^(GD-LD)` shared pointers, `LD < GD` vs `LD == GD`
- [ ] Linear hashing: $h_i(K) = K \bmod (M \cdot 2^i)$, $h_{i+1}(K)$, split pointer `s`, `addr < s` rehash rule, round rollover
- [ ] Why **all** hashing fails on range queries

### Likely Exam Questions & Crisp Answers

1. **In Extendible Hashing, if `GD = 4` and a bucket has `LD = 2`, how many directory entries point to that bucket, and does splitting it double the directory?**
   - $2^{GD - LD} = 2^{4-2} = \mathbf{4}$ directory entries point to it. Since `LD (2) < GD (4)`, splitting it does **NOT** double the directory.

2. **How does Linear Hashing avoid maintaining a directory?**
   - It computes addresses arithmetically with a pair of modulo hash functions $h_i$ and $h_{i+1}$ plus a single **split pointer `s`**: keys hashing below `s` are re-hashed with $h_{i+1}$, and buckets split sequentially round-robin.

3. **Why does Static Hashing degrade on rapidly growing databases?**
   - Because $N$ is fixed, excess records pile into long **overflow chains**, pushing lookup cost from $O(1)$ to $O(N)$—fixing it requires an expensive offline full-file rehash.
