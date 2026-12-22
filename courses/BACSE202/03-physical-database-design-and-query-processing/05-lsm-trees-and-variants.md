---
title: "LSM Trees and Variants"
summary: "Why write-heavy workloads hurt B+ trees, LSM-tree architecture (WAL, MemTable, SSTables, Bloom filters, tombstones), read/write paths, compaction strategies (STCS, LCS, FIFO/TWCS), RUM conjecture, and variants (WiscKey, Monkey, Dostoevsky, PebblesDB, bLSM, cLSM)."
---

# LSM Trees and Variants

Updating one single 100-byte row inside a **B+ Tree** forces a **random 4 KB–16 KB page rewrite** on disk (plus possible page splits!). Under write-heavy workloads—IoT telemetry, messaging apps, clickstreams, logging—random writes crush throughput even on NVMe SSDs.

Introduced by **Patrick O'Neil et al. (1996)**, the **Log-Structured Merge-Tree (LSM Tree)** converts **all random updates into blazing-fast sequential writes** by buffering mutations in RAM and flushing sorted, immutable files to disk.

---

## 1. Core LSM-Tree Architecture & Components

```mermaid
flowchart TD
    subgraph Client["Incoming Writes (Insert / Update / Delete Tombstone)"]
        W["Write(Key, Value)"]
    end

    subgraph RAM["Main Memory (Volatile)"]
        MT["Active MemTable (SkipList / Red-Black Tree)"]
        IMT["Immutable MemTable (Frozen, Flushing)"]
    end

    subgraph Disk["Disk / SSD (Persistent, Sequential I/O)"]
        WAL["Write-Ahead Log (Append-Only Durability)"]
        L0["Level 0: Overlapping SSTables + Bloom Filters"]
        L1["Level 1: Non-Overlapping SSTables (10x L0)"]
        L2["Level 2: Non-Overlapping SSTables (10x L1)"]
    end

    W -->|"1. Sequential append"| WAL
    W -->|"2. Sorted insert"| MT
    MT -->|"Full -> freeze"| IMT
    IMT -->|"3. Sequential flush"| L0
    L0 -->|"Background Compaction (Merge-Sort)"| L1
    L1 -->|"Background Compaction"| L2
```

- **Write-Ahead Log (WAL):** Append-only sequential file on disk. Every mutation writes here *first* so crash recovery replays RAM contents—guaranteeing **Durability**.
- **MemTable:** Sorted in-memory structure (typically a **SkipList** or **Red-Black Tree**) absorbing incoming random writes in RAM.
- **Immutable MemTable:** Once the active MemTable hits its memory threshold (e.g., 64 MB), it freezes read-only while a fresh MemTable accepts new writes and the frozen one flushes to disk.
- **SSTable (Sorted String Table):** Immutable, strictly key-sorted file on disk storing:
  - Sorted **data blocks** (key-value entries + timestamps)
  - **Sparse fence-pointer / index block** (for fast binary search inside the file)
  - **Bloom filter** (probabilistic bit array guaranteeing **zero false negatives**—instantly skips SSTables that definitely lack key $K$!)
- **Tombstone:** Special deletion marker written like a normal update because immutable SSTables **cannot** be edited in place. Physical space reclamation happens later during **compaction**.

---

## 2. Write Path vs. Read Path

### Write Path (`Insert` / `Update` / `Delete`)

1. **Append sequentially to WAL** on disk (crash durability).
2. **Insert `(Key, Value)`** (or `(Key, TOMBSTONE)` for delete) into the active **MemTable** in RAM.
3. **Return `OK`** immediately — **zero random disk I/O!**
4. Asynchronously, when MemTable fills → freeze → **flush sequentially** to disk as a new **Level 0 (`L0`) SSTable**. *(Once safely flushed, the corresponding WAL segment is discarded!)*

### Read Path (`Get(Key)`) — Always Newest → Oldest!

1. Search active **MemTable** in RAM; if found (value or tombstone), return immediately!
2. Search **Immutable MemTables** awaiting flush (newest to oldest).
3. Search **all `L0` SSTables** from **newest to oldest** *(ranges in `L0` overlap!)*.
4. Search **`L1`, `L2`, up to `Lk`** — checking **at most 1 SSTable per level** in Leveled compaction (via range bounds + **Bloom filter** + sparse block index).
5. First hit wins! If hit is a **tombstone**, return `NOT FOUND` immediately (do not keep digging!).

---

## 3. Background Compaction Strategies

Without compaction, SSTables pile up forever, destroying read speed and wasting disk on overwritten keys and tombstones. **Compaction** performs background **multi-way merge sort**, keeping only the newest version per key and dropping tombstones once at the oldest level.

| Strategy | How SSTables Merge | Write Amp | Read Amp | Space Amp | Used By |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Size-Tiered (STCS)** | Merges $T$ **similarly sized** SSTables into 1 larger SSTable per tier (overlapping ranges) | **Low** *(few rewrites)* | **High** *(checks many overlapping files)* | **High** *(needs ~50% free disk headroom!)* | Apache Cassandra (default), ScyllaDB |
| **Leveled (LCS)** | Levels grow **$10\times$** each; **$L_1+$ are strictly non-overlapping**; merges overlapping ranges across $L_i \to L_{i+1}$ | **High** *(frequent cross-level rewrites)* | **Low** *(max 1 SSTable per level $L_1+$)* | **Low** *(~10% overhead; 90% data at bottom!)* | RocksDB, LevelDB, Pebble |
| **FIFO / Time-Window (TWCS)** | Groups SSTables into fixed time windows (e.g., 1 day); drops entire expired SSTables at TTL with zero merge | **Lowest** *(almost zero rewrite)* | Good for recent time windows | Low *(if uniform TTL)* | Time-series / log tables in Cassandra & RocksDB |

---

## 4. The RUM Conjecture

Every storage engine navigates a **three-way trade-off** among three amplification metrics (**RUM**):

- **R — Read Amplification:** Total bytes/files read from disk ÷ bytes actually requested.
- **U — Update (Write) Amplification:** Total bytes written to disk (incl. compactions & page rewrites) ÷ bytes logically modified.
- **M — Memory (Space) Amplification:** Total disk/RAM bytes consumed ÷ logical size of unique live data.

> **Core Trade-Off:** Optimizing any **two** dimensions inevitably worsens the **third**! Modern LSM variants push the Pareto frontier for specific workloads.

---

## 5. Major LSM-Tree Variants & Optimizations

| Variant | Core Architectural Idea | Metric Improved | Trade-Off / Caveat | Real-World Engine |
| :--- | :--- | :--- | :--- | :--- |
| **WiscKey** | **Key-Value Separation:** store only `(Key, vLogOffset)` in LSM; append large values sequentially in a separate **Value Log (`vLog`)** | Huge **write-amp drop** on SSDs (compaction sorts tiny keys only!) | Extra random `vLog` reads on range scans; needs `vLog` garbage collection | BadgerDB, RocksDB BlobDB |
| **Monkey** | **Optimal Bloom Filter Tuning:** allocate **more bits/key** to deeper huge levels ($L_{k-1}, L_k$) and fewer bits to tiny shallow levels ($L_0, L_1$) | Cuts worst-case **read amp** with **same RAM budget** | Slightly higher filter math complexity | Research + tuned RocksDB |
| **Dostoevsky** *(Lazy Leveling)* | Uses **Size-Tiering** in upper levels ($L_0$ to $L_{k-1}$) + **Leveling** at the largest bottom level ($L_k$) | **STCS-like writes** + **LCS-like ~10% space** | Slightly higher point-lookup cost than pure LCS | Academic design influencing RocksDB hybrid tuning |
| **PebblesDB** *(FLSM)* | **SkipList-inspired guards:** splits key space by guard boundaries allowing controlled intra-level overlap | Cuts **write amp by up to 60%** vs. LCS | Slightly more files checked per guard during reads | PebblesDB |
| **bLSM** | Uses Bloom filters + **"merge scheduler"** (spring-and-gear pacing) bounding tail write latency | Eliminates **write-stall spikes** | Moderate tuning complexity | Yahoo bLSM |
| **cLSM** | Replaces single-threaded locks with **concurrent, lock-free SkipList / atomic pointer swaps** across multi-core CPUs | High **multi-core read/write throughput** | Complex concurrency engineering | Multi-core research systems |
| **Pebble** *(CockroachDB)* | Go-based RocksDB-inspired engine adding range-key optimizations and better disk space/memory accounting | Predictable cloud-native tail latency | Tuned specifically for CockroachDB | CockroachDB |

---

## 6. B+ Tree vs. LSM-Tree: Complete Trade-Off Table

| Dimension | B+ Tree (In-Place Update) | LSM-Tree (Out-of-Place Append) |
| :--- | :--- | :--- |
| **Write Pattern** | Random in-place page rewrites | **Sequential** WAL + batch SSTable flush |
| **Write Throughput** | Moderate (hurts under heavy random writes) | **Very high** |
| **Write Amplification** | Higher per single small update (`4–16 KB` page) | Lower in STCS; tunable in LCS/WiscKey |
| **Read Throughput (Point)** | **Fast & predictable** ($h = 3\text{–}4$ I/Os) | Slightly slower (checks MemTable + multiple SSTables, eased by Bloom filters) |
| **Range Scan Speed** | **Excellent** (linked contiguous leaves) | Moderate (merge-iterator across levels) |
| **Space Amplification** | Moderate (~33% slack from 67–69% fill) | Low in LCS (~10%), high in STCS (~50%) |
| **Deletes** | Immediate slot free (in-place) | Delayed via **tombstones** + compaction |
| **Typical Engines** | PostgreSQL, MySQL InnoDB, Oracle, SQL Server | RocksDB (MyRocks), LevelDB, Cassandra, HBase, ScyllaDB, BadgerDB |

---

## 7. Common Mistakes & Misconceptions

- **Mistake 1: Thinking LSM-trees keep writes *only* in volatile RAM with zero disk write.**
  - *Fix:* Every write appends sequentially to the **WAL** on disk first—without WAL, a power failure would lose un-flushed MemTable data!

- **Mistake 2: Saying Bloom filters eliminate *false positives*.**
  - *Fix:* Bloom filters guarantee **zero false negatives** (*"definitely NOT here"* is 100% trustworthy), but **can** return occasional **false positives** (wasting one harmless SSTable read).

- **Mistake 3: Forgetting why `L0` SSTables overlap while `L1+` do not (in Leveled compaction).**
  - *Fix:* Each flushed MemTable dumps its own full key range straight into `L0` without merging—only compaction into `L1+` partitions ranges cleanly!

- **Mistake 4: Calling Tombstones "memory leaks" or thinking deletes instantly shrink disk usage.**
  - *Fix:* Deletes *temporarily add* a tombstone record; disk space shrinks only after compaction drops both the tombstone and shadowed older keys!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Why B+ trees hurt on write-heavy workloads (random I/O + in-place page rewrites)
- [ ] All LSM components: **WAL, MemTable, Immutable MemTable, SSTable, Sparse Index, Bloom Filter, Tombstone**
- [ ] Exact **Write Path** & **Read Path** (newest → oldest!)
- [ ] **STCS** vs. **LCS** vs. **FIFO/TWCS** comparison (W / R / Space amplification)
- [ ] **RUM Conjecture** (Read, Update, Memory amplification)
- [ ] Variants: **WiscKey, Monkey, Dostoevsky, PebblesDB, bLSM, cLSM**
- [ ] **B+ Tree vs. LSM-Tree** full comparison

### Likely Exam Questions & Crisp Answers

1. **How does an LSM-Tree handle `DELETE` operations on immutable SSTables?**
   - It writes a special **tombstone** marker into the WAL and active MemTable. During reads, hitting the tombstone stops searching older levels and returns `NOT FOUND`. Compaction later drops both the tombstone and the obsolete older key values to reclaim space.

2. **Compare Size-Tiered Compaction (STCS) and Leveled Compaction (LCS) on write, read, and space amplification.**
   - *STCS* offers **low write amplification** but **high read and space amplification** (~50% headroom; overlapping files). *LCS* enforces non-overlapping ranges across `L1+`, giving **low read and space amplification** (~10% overhead) at the cost of **higher write amplification**.

3. **State the core innovation of WiscKey, Monkey, Dostoevsky, and PebblesDB.**
   - *WiscKey:* Key-value separation (`vLog`).
   - *Monkey:* Optimal non-uniform Bloom filter bit allocation across levels.
   - *Dostoevsky:* Lazy leveling (STCS upper levels + LCS bottom level).
   - *PebblesDB:* Fragmented LSM with SkipList-inspired guards cutting write amp up to 60%.

4. **Why must an LSM-Tree read path check `MemTable` → `L0` (all files newest-to-oldest) → `L1+`?**
   - Because writes are out-of-place, newer updates or tombstones shadow older copies residing in deeper levels; checking newest to oldest guarantees returning the latest committed value.
