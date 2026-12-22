---
title: "Paging and the Translation Lookaside Buffer"
summary: "Pages and frames, address translation, page table size, the TLB and effective access time, protection bits, shared pages and multi-level, hashed and inverted tables."
---

# Paging and the Translation Lookaside Buffer

**Paging** lets the physical memory of a process be **non-contiguous**.

- Logical memory is cut into equal **pages**.
- Physical memory is cut into **frames** of the same size.
- A **page table** records which frame holds each page.

No external fragmentation. Some internal fragmentation in the last page.

---

## 1. Address Translation

For a logical address space of $2^m$ bytes and page size $2^n$:

| Part | Bits | Meaning |
| :--- | :---: | :--- |
| Page number $p$ | $m - n$ | index into the page table |
| Offset $d$ | $n$ | position inside the page |

$$\text{physical} = f \times \text{page size} + d$$

```mermaid
flowchart LR
    CPU["CPU: page p, offset d"] --> PT["Page table entry p gives frame f"]
    PT --> PA["Physical: frame f, offset d"]
    PA --> MEM["Memory"]
```

The offset is **never changed**.

### Worked example

Page size 1024 bytes. Page table: page 0 to frame 5, page 1 to frame 2, page 2 to frame 7, page 3 to frame 1.

| Logical address | p = address div page size | d = address mod page size | Frame f | Physical = f × size + d |
|:---:|:---:|:---:|:---:|:---:|
| 0 | 0 | 0 | 5 | 5 × 1024 + 0 = **5120** |
| 430 | 0 | 430 | 5 | 5 × 1024 + 430 = **5550** |
| 1500 | 1 | 476 | 2 | 2 × 1024 + 476 = **2524** |
| 3000 | 2 | 952 | 7 | 7 × 1024 + 952 = **8120** |
| 4095 | 3 | 1023 | 1 | 1 × 1024 + 1023 = **2047** |
| 4200 | 4 | 104 | - | trap: page number out of range |

In binary, a 12 bit logical address here has 2 bits of page number and 10 of offset.

### Program

```python
PAGE = 1024
table = [5, 2, 7, 1]                       # table[page] = frame

for logical in (0, 430, 1500, 3000, 4095, 4200):
    p, d = divmod(logical, PAGE)
    if p >= len(table):
        print(f"{logical:5}: page {p} out of range, trap")
    else:
        print(f"{logical:5}: page {p}, offset {d:4} -> {table[p] * PAGE + d}")
```

Output:

```text
    0: page 0, offset    0 -> 5120
  430: page 0, offset  430 -> 5550
 1500: page 1, offset  476 -> 2524
 3000: page 2, offset  952 -> 8120
 4095: page 3, offset 1023 -> 2047
 4200: page 4 out of range, trap
```

### Internal fragmentation

A process of 72,766 bytes with 2 KB pages needs $72766 / 2048 = 35.5$, so **36 pages**. Waste in the last page $= 36 \times 2048 - 72766 = 962$ bytes. On average the waste is about half a page per process.

---

## 2. Page Table Size

Entries $= 2^{m-n}$. Size $=$ entries $\times$ entry size.

| Logical address bits | Page size | Entries | Table size with 4 byte entries |
|:---:|:---:|:---:|:---:|
| 32 | 4 KB | 2^20 | 4 MB |
| 32 | 8 KB | 2^19 | 2 MB |
| 32 | 16 KB | 2^18 | 1 MB |

A larger page gives a smaller table but more internal fragmentation.

---

## 3. Translation Lookaside Buffer (TLB)

With the table in memory, each access needs **two** memory accesses. A **TLB** is a small, fast associative cache of recent page to frame mappings.

```mermaid
flowchart TB
    A["Logical address p, d"] --> T{"p in TLB?"}
    T -->|"hit"| F["Use frame f"]
    T -->|"miss"| P["Read page table in memory"]
    P --> U["Put p and f into the TLB"]
    U --> F
    F --> M["Access physical memory"]
```

The page table is found through the **page table base register**. **Address space identifiers** in entries avoid flushing the TLB on each switch.

### Effective access time (EAT)

With TLB lookup time $e$, memory time $m$, hit ratio $\alpha$, single level table:

$$EAT = \alpha (e + m) + (1 - \alpha)(e + 2m)$$

**Example:** $e = 10$ ns, $m = 100$ ns.

| TLB hit ratio | EAT (ns) | Slowdown over a plain access |
|:---:|:---:|:---:|
| 0.80 | 130.0 | 30% |
| 0.90 | 120.0 | 20% |
| 0.98 | 112.0 | 12% |
| 0.99 | 111.0 | 11% |

If a question ignores TLB search time, set $e = 0$. State which you assume.

### Two level table

A miss needs two table reads and one data read ($3m$):

| TLB hit ratio | EAT (ns) | Slowdown over a plain access |
|:---:|:---:|:---:|
| 0.80 | 150.0 | 50% |
| 0.98 | 114.0 | 14% |

---

## 4. Protection and Sharing

- **Valid-invalid bit:** marks whether the page belongs to the process.
- **Read, write, execute bits** per entry.
- A **page table length register** limits the table size.
- **Shared pages:** reentrant (read only) code is mapped into several page tables. Ten users of a 3 page editor, each with 1 data page, need $3 + 10 = 13$ pages instead of $10 \times 4 = 40$.

---

## 5. Structures for Large Tables

| Structure | Idea | Trade-off |
| :--- | :--- | :--- |
| Hierarchical | page the page table | more memory accesses on a miss |
| Hashed | hash the page number into a chain | used for large sparse spaces |
| Inverted | **one entry per frame** holding (process ID, page) | small table, slow search unless hashed |

### Two level split

32 bit address, 4 KB pages, 4 byte entries: one page holds $1024 = 2^{10}$ entries, so the address splits as **10 | 10 | 12**.

For 64 bit addresses, more levels are used (x86-64 commonly uses four levels for 48 bit addresses).

### Inverted table size

1 GB of memory with 4 KB frames has $2^{30}/2^{12} = 2^{18} = 262{,}144$ entries, whatever the number of processes.

---

## Common Mistakes

- **Translating the offset.** Keep it as it is.
- **Using the logical address bits for the number of frames.** Frames come from physical memory size.
- **Forgetting the extra memory access on a miss.**
- **"Paging has no fragmentation."** No external, but internal.

---

## Exam notes

**Memorise**

- $p$ and $d$ split, physical address formula, EAT formula.

**Likely questions**

1. **Why is a TLB needed?**
   - To avoid an extra memory access for every reference.

2. **Logical address 32 bits, page 4 KB, how many entries?**
   - $2^{20}$.

3. **What is an inverted page table?**
   - One entry per physical frame.

4. **EAT for hit ratio 0.9, TLB 10 ns, memory 100 ns?**
   - $0.9 \times 110 + 0.1 \times 210 = 120$ ns.
