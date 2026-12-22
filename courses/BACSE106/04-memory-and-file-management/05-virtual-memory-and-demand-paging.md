---
title: "Virtual Memory and Demand Paging"
summary: "Running programs larger than memory, the valid-invalid bit, the page fault service steps, effective access time, copy on write and free frames."
---

# Virtual Memory and Demand Paging

**Virtual memory** separates logical memory from physical memory. Only the needed parts of a process are in memory, so:

- programs can be larger than physical memory,
- more processes fit at once,
- less I/O is done at start up.

**Demand paging** loads a page **only when it is first referenced**. A pager that does this is called lazy.

---

## 1. Valid-Invalid Bit

| Bit | Meaning |
| :---: | :--- |
| v | legal page and in memory |
| i | illegal, or legal but still on disk |

A reference to an `i` page causes a **page fault** trap.

## 2. Servicing a Page Fault

1. Check the address is legal. If not, terminate the process.
2. Find a **free frame** (if none, replace a page).
3. Schedule a disk read of the page into the frame. The process waits.
4. When done, update the page table, set the bit to `v`.
5. **Restart** the instruction that faulted.

```mermaid
sequenceDiagram
    participant P as Process
    participant H as MMU
    participant K as Kernel
    participant D as Disk
    P->>H: reference page
    H->>K: page fault trap
    K->>K: check legal, choose frame
    K->>D: read page
    D-->>K: interrupt, done
    K->>K: update page table
    K-->>P: restart the instruction
```

**Pure demand paging** starts with no pages in memory. It works because of **locality of reference**.

---

## 3. Effective Access Time

$$EAT = (1 - p)\, m + p \times (\text{page fault service time})$$

**Example:** memory access $m = 200$ ns, fault service 8 ms $= 8{,}000{,}000$ ns.

| Page fault rate p | EAT | Slowdown |
|:---:|:---:|:---:|
| 0 | 200.0 ns | 1.00× |
| 1e-06 | 208.0 ns | 1.04× |
| 2.5e-06 | 220.0 ns | 1.10× |
| 1e-05 | 280.0 ns | 1.40× |
| 0.001 | 8,199.8 ns | 41.00× |

One fault in 1000 makes memory about 41 times slower.

### Worked example: required fault rate

For at most 10% slowdown ($EAT \le 220$ ns):

$$220 \ge 200 + p (8{,}000{,}000 - 200) \Rightarrow p \le \frac{20}{7{,}999{,}800} \approx 2.5 \times 10^{-6}$$

That is fewer than one fault in about 399,990 accesses.

### With dirty pages

If a victim is modified it must be written first. With service 8 ms for a clean victim, 16 ms for a dirty one, 70% dirty, $p = 10^{-5}$:

$$\text{service} = 0.3 \times 8 + 0.7 \times 16 = 13.6 \text{ ms}$$

$$EAT = (1 - 10^{-5}) \times 200 + 10^{-5} \times 13{,}600{,}000 \approx 336 \text{ ns}$$

---

## 4. Related Ideas

| Idea | What it does |
| :--- | :--- |
| Modify (dirty) bit | write back only changed pages |
| Copy on write | parent and child share pages after `fork` until one writes |
| Swap space | area on disk for pages not in memory |
| Free frame list | frames ready to use, often zero filled on allocation |
| Memory mapped files | file pages loaded by demand paging |

### Instruction restart

An instruction that moves a block across a page boundary must either check both ends first, or be able to undo partial work, before it can be restarted.

---

## Common Mistakes

- **Mixing units.** Convert milliseconds to nanoseconds.
- **Saying an invalid bit always means an illegal address.** The page may just be on disk.
- **Ignoring the restart** after servicing.

---

## Exam notes

**Memorise**

- Fault steps.
- EAT formula with page faults.

**Likely questions**

1. **What is a page fault?**
   - A trap on access to a page not in memory.

2. **What is copy on write?**
   - Sharing pages until a write, then copying that page.

3. **Why does demand paging work well?**
   - Locality of reference.

4. **EAT if $p = 0$?**
   - The memory access time.
