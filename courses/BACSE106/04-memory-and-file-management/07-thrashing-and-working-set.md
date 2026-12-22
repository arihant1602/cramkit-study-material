---
title: "Thrashing and the Working Set Model"
summary: "Why too little memory makes a system spend its time paging, locality, the working set model with a trace, page fault frequency and cures."
---

# Thrashing and the Working Set Model

A process is **thrashing** when it spends more time paging than executing. It does not have enough frames for the pages it is actively using.

---

## 1. How It Snowballs

```mermaid
flowchart TB
    A["Low CPU utilisation"] --> B["OS admits more processes"]
    B --> C["Each process gets fewer frames"]
    C --> D["More page faults"]
    D --> E["Processes queue for the disk"]
    E --> A
```

CPU utilisation rises with the degree of multiprogramming up to a point, then **collapses**.

```text
CPU use
  |          ___
  |       __/   \
  |     _/       \
  |   _/          \__   thrashing
  |  /               \__
  +------------------------ degree of multiprogramming
```

---

## 2. Locality

A process uses a small set of pages for a while, then moves to another set. Loops and arrays create **locality**. Thrashing happens when

$$\sum \text{size of localities} > \text{total frames}$$

A **local** replacement policy stops one thrashing process from stealing others' frames, but it still slows the disk for everyone.

---

## 3. Working Set Model

The **working set** $WS_i(t)$ is the set of distinct pages referenced in the last $\Delta$ references.

| $\Delta$ | Effect |
| :--- | :--- |
| too small | misses part of the locality |
| too large | covers several localities |
| infinite | the whole program |

Total demand $D = \sum WSS_i$. If $D > m$ (frames), **thrashing**: suspend a process.

### Worked example, window $\Delta = 4$

String: `1 2 1 3 2 1 4 4 3 4 4 4 5 6 5 6`

| Time | Reference | Working set, window 4 | Size |
|:---:|:---:|:---:|:---:|
| 1 | 1 | {1} | 1 |
| 2 | 2 | {1, 2} | 2 |
| 3 | 1 | {1, 2} | 2 |
| 4 | 3 | {1, 2, 3} | 3 |
| 5 | 2 | {1, 2, 3} | 3 |
| 6 | 1 | {1, 2, 3} | 3 |
| 7 | 4 | {1, 2, 3, 4} | 4 |
| 8 | 4 | {1, 2, 4} | 3 |
| 9 | 3 | {1, 3, 4} | 3 |
| 10 | 4 | {3, 4} | 2 |
| 11 | 4 | {3, 4} | 2 |
| 12 | 4 | {3, 4} | 2 |
| 13 | 5 | {4, 5} | 2 |
| 14 | 6 | {4, 5, 6} | 3 |
| 15 | 5 | {4, 5, 6} | 3 |
| 16 | 6 | {5, 6} | 2 |

The size drops when the program settles on page 4, then changes at the new locality {5, 6}.

```python
refs = [1, 2, 1, 3, 2, 1, 4, 4, 3, 4, 4, 4, 5, 6, 5, 6]
window = 4

sizes = [len(set(refs[max(0, t - window + 1):t + 1])) for t in range(len(refs))]
print("sizes:", sizes)
print("peak:", max(sizes), " average:", sum(sizes) / len(sizes))
```

Output:

```text
sizes: [1, 2, 2, 3, 3, 3, 4, 3, 3, 2, 2, 2, 2, 3, 3, 2]
peak: 4  average: 2.5
```

### Example: admission check

With 64 frames and working set sizes 20, 25 and 30: $D = 75 > 64$. Suspend one (for instance the 30 frame process, leaving $D = 45$).

**Tracking cheaply:** use a timer interrupt and the reference bits to keep a short history.

---

## 4. Page Fault Frequency (PFF)

Control the fault rate directly.

| Fault rate | Action |
| :--- | :--- |
| above the upper bound | give the process another frame |
| below the lower bound | take a frame away |
| high and no free frames | suspend a process |

### Example

Bounds 2% and 8%. A process with 9% gets a frame. One with 1% gives one up. One with 5% is left alone.

---

## 5. Cures

- Lower the degree of multiprogramming.
- Use working set or PFF control.
- Add memory.
- Improve program locality (loop over arrays row by row in C).

### Locality example

A $1024 \times 1024$ array of 4 byte integers with 4 KB pages: each row is exactly one page. With only one frame for data, row order faults 1024 times, column order faults $1024 \times 1024 = 1{,}048{,}576$ times.

---

## Common Mistakes

- **"Low CPU use means add more processes."** During thrashing it makes things worse.
- **Counting repeated pages twice** in a working set.
- **Including references older than $\Delta$.**

---

## Exam notes

**Memorise**

- Definition of thrashing and working set.
- $D > m$ means thrashing.

**Likely questions**

1. **What causes thrashing?**
   - Not enough frames for the current localities.

2. **Why does a larger degree of multiprogramming sometimes reduce CPU use?**
   - Everyone waits on paging.

3. **What is PFF?**
   - Adjusting frame counts to keep the fault rate within bounds.
