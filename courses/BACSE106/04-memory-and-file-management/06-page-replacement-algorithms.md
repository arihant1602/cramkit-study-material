---
title: "Page Replacement Algorithms"
summary: "FIFO, Optimal, LRU and the second chance approximation with full frame traces, Belady anomaly, LRU implementations and a C program."
---

# Page Replacement Algorithms

When a fault occurs and **no frame is free**, a **victim** page is removed. If the victim was modified it is written to disk first.

The aim is the **fewest page faults** for a given **reference string** (the sequence of page numbers used).

**Rules used here**

- Frames start empty, so first loads count as faults.
- A new page fills the lowest empty frame, or takes the victim's frame.
- Optimal tie (pages never used again): evict the one loaded earliest.

---

## 1. Data

Reference string A: `2 3 2 1 5 2 4 5 3 2 5 2`, with 3 frames. **F** is a fault, **H** a hit.

## 2. FIFO

Evict the page that has been in memory **longest**.

| Ref | 2 | 3 | 2 | 1 | 5 | 2 | 4 | 5 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 2 | 2 | 2 | 2 | 5 | 5 | 5 | 5 | 3 | 3 |
| Frame 2 | - | 3 | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 2 |
| Frame 3 | - | - | - | 1 | 1 | 1 | 4 | 4 | 4 | 4 |
| Fault? | F | F | H | F | F | F | F | H | F | H |
| Evicted | - | - | - | - | 2 | 3 | 1 | - | 5 | - |

| Ref | 5 | 2 |
|:---:|:---:|:---:|
| Frame 1 | 3 | 3 |
| Frame 2 | 5 | 5 |
| Frame 3 | 4 | 2 |
| Fault? | F | F |
| Evicted | 2 | 4 |

Page faults = **9**, hits = 3, fault rate = 9/12 = 75.0%, hit rate = 25.0%.

## 3. Optimal (OPT, MIN)

Evict the page that will **not be used for the longest time**. It needs the future, so it is only a benchmark.

| Ref | 2 | 3 | 2 | 1 | 5 | 2 | 4 | 5 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 2 | 2 | 2 | 2 | 2 | 2 | 4 | 4 | 4 | 4 |
| Frame 2 | - | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 2 |
| Frame 3 | - | - | - | 1 | 5 | 5 | 5 | 5 | 5 | 5 |
| Fault? | F | F | H | F | F | H | F | H | H | F |
| Evicted | - | - | - | - | 1 | - | 2 | - | - | 3 |

| Ref | 5 | 2 |
|:---:|:---:|:---:|
| Frame 1 | 4 | 4 |
| Frame 2 | 2 | 2 |
| Frame 3 | 5 | 5 |
| Fault? | H | H |
| Evicted | - | - |

Page faults = **6**, hits = 6, fault rate = 6/12 = 50.0%, hit rate = 50.0%.

## 4. LRU

Evict the page **least recently used**.

| Ref | 2 | 3 | 2 | 1 | 5 | 2 | 4 | 5 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 3 | 3 |
| Frame 2 | - | 3 | 3 | 3 | 5 | 5 | 5 | 5 | 5 | 5 |
| Frame 3 | - | - | - | 1 | 1 | 1 | 4 | 4 | 4 | 2 |
| Fault? | F | F | H | F | F | H | F | H | F | F |
| Evicted | - | - | - | - | 3 | - | 1 | - | 2 | 4 |

| Ref | 5 | 2 |
|:---:|:---:|:---:|
| Frame 1 | 3 | 3 |
| Frame 2 | 5 | 5 |
| Frame 3 | 2 | 2 |
| Fault? | H | H |
| Evicted | - | - |

Page faults = **7**, hits = 5, fault rate = 7/12 = 58.3%, hit rate = 41.7%.

## 5. Comparison

| Frames | FIFO | LRU | Optimal |
|:---:|:---:|:---:|:---:|
| 3 | 9 | 7 | 6 |
| 4 | 6 | 6 | 5 |

---

## 6. Second Chance (Clock)

FIFO with a **reference bit**. The pointer skips pages with bit 1, clearing the bit, and replaces the first with bit 0. A newly loaded page gets bit 1. `*` shows a set bit.

| Ref | 2 | 3 | 2 | 1 | 5 | 2 | 4 | 5 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 2* | 2* | 2* | 2* | 5* | 5* | 5* | 5* | 3* | 3* |
| Frame 2 | - | 3* | 3* | 3* | 3 | 2* | 2* | 2* | 2 | 2* |
| Frame 3 | - | - | - | 1* | 1 | 1 | 4* | 4* | 4 | 4 |
| Fault? | F | F | H | F | F | F | F | H | F | H |
| Evicted | - | - | - | - | 2 | 3 | 1 | - | 5 | - |

| Ref | 5 | 2 |
|:---:|:---:|:---:|
| Frame 1 | 3* | 3* |
| Frame 2 | 2 | 2* |
| Frame 3 | 5* | 5* |
| Fault? | F | H |
| Evicted | 4 | - |

Page faults = **8**, hits = 4, fault rate = 8/12 = 66.7%, hit rate = 33.3%.

**Enhanced second chance** uses (reference, modify) pairs and prefers (0, 0), then (0, 1), then (1, 0), then (1, 1).

---

## 7. Belady Anomaly

More frames can cause **more** faults under FIFO. String B: `1 2 3 4 1 2 5 1 2 3 4 5`.

| Frames | FIFO | LRU | Optimal |
|:---:|:---:|:---:|:---:|
| 3 | 9 | 10 | 7 |
| 4 | 10 | 8 | 6 |

**FIFO with 3 frames**

| Ref | 1 | 2 | 3 | 4 | 1 | 2 | 5 | 1 | 2 | 3 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 1 | 1 | 1 | 4 | 4 | 4 | 5 | 5 | 5 | 5 |
| Frame 2 | - | 2 | 2 | 2 | 1 | 1 | 1 | 1 | 1 | 3 |
| Frame 3 | - | - | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 2 |
| Fault? | F | F | F | F | F | F | F | H | H | F |
| Evicted | - | - | - | 1 | 2 | 3 | 4 | - | - | 1 |

| Ref | 4 | 5 |
|:---:|:---:|:---:|
| Frame 1 | 5 | 5 |
| Frame 2 | 3 | 3 |
| Frame 3 | 4 | 4 |
| Fault? | F | H |
| Evicted | 2 | - |

Page faults = **9**, hits = 3, fault rate = 9/12 = 75.0%, hit rate = 25.0%.

**FIFO with 4 frames**

| Ref | 1 | 2 | 3 | 4 | 1 | 2 | 5 | 1 | 2 | 3 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Frame 1 | 1 | 1 | 1 | 1 | 1 | 1 | 5 | 5 | 5 | 5 |
| Frame 2 | - | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 1 | 1 |
| Frame 3 | - | - | 3 | 3 | 3 | 3 | 3 | 3 | 2 | 2 |
| Frame 4 | - | - | - | 4 | 4 | 4 | 4 | 4 | 4 | 3 |
| Fault? | F | F | F | F | H | H | F | F | F | F |
| Evicted | - | - | - | - | - | - | 1 | 2 | 3 | 4 |

| Ref | 4 | 5 |
|:---:|:---:|:---:|
| Frame 1 | 4 | 4 |
| Frame 2 | 1 | 5 |
| Frame 3 | 2 | 2 |
| Frame 4 | 3 | 3 |
| Fault? | F | F |
| Evicted | 5 | 1 |

Page faults = **10**, hits = 2, fault rate = 10/12 = 83.3%, hit rate = 16.7%.

LRU and OPT are **stack algorithms**: the pages held with $n$ frames are always a subset of those held with $n+1$, so they never show the anomaly.

---

## 8. Implementing LRU

| Method | How | Cost |
| :--- | :--- | :--- |
| Counters | timestamp each use, search the oldest | search, clock overflow |
| Stack | move referenced page to the top of a linked list | pointer updates on every access |
| Additional reference bits | shift the reference bit into a byte periodically | approximation |
| Clock | one bit | cheapest |

Counting schemes: **LFU** (least frequently used) and **MFU**, rarely used in practice.

---

## 9. C Program

```c
#include <stdio.h>

#define MAXF 8
static int faults(const int *r, int n, int f, int alg) { /* 0 FIFO, 1 LRU, 2 OPT */
    int fr[MAXF], stamp[MAXF], used = 0, count = 0;
    for (int t = 0; t < n; t++) {
        int hit = -1;
        for (int i = 0; i < used; i++) if (fr[i] == r[t]) hit = i;
        if (hit >= 0) { if (alg == 1) stamp[hit] = t; continue; }
        count++;
        int v = used;
        if (used < f) used++;
        else {
            v = 0;
            int far = -1;
            for (int i = 0; i < f; i++) {
                if (alg == 2) {
                    int next = t + 1;
                    while (next < n && r[next] != fr[i]) next++;
                    if (next > far || (next == far && stamp[i] < stamp[v])) {
                        far = next; v = i;
                    }
                } else if (stamp[i] < stamp[v]) v = i;
            }
        }
        fr[v] = r[t];
        stamp[v] = t;                 /* load time, or last use for LRU */
    }
    return count;
}

int main(void) {
    int a[] = {2,3,2,1,5,2,4,5,3,2,5,2};
    int b[] = {1,2,3,4,1,2,5,1,2,3,4,5};
    const char *name[] = {"FIFO", "LRU", "OPT"};
    for (int k = 0; k < 3; k++)
        printf("%-4s  string A, 3 frames: %d   string B, 3 frames: %d, 4 frames: %d\n",
               name[k], faults(a, 12, 3, k), faults(b, 12, 3, k), faults(b, 12, 4, k));
    return 0;
}
```

Output:

```text
FIFO  string A, 3 frames: 9   string B, 3 frames: 9, 4 frames: 10
LRU   string A, 3 frames: 7   string B, 3 frames: 10, 4 frames: 8
OPT   string A, 3 frames: 6   string B, 3 frames: 7, 4 frames: 6
```

The counts match the tables.

---

## 10. Frame Allocation

| Choice | Options |
| :--- | :--- |
| Share | equal, or proportional to process size |
| Victim scope | **local** (own frames) or **global** (any frame) |

**Proportional example:** 62 frames, processes of 10 and 127 pages. $62 \times 10/137 = 4.52$ and $62 \times 127/137 = 57.48$, so about 4 and 57 frames (one left over).

---

## Common Mistakes

- **Updating FIFO order on a hit.** FIFO ignores hits. LRU does not.
- **Looking backward in Optimal.** It looks forward.
- **Forgetting the initial faults.**
- **Stating the anomaly for LRU.**

---

## Exam notes

**Memorise**

- One line rule for each algorithm.
- Belady string result: FIFO gives 9 faults with 3 frames and 10 with 4.

**Likely questions**

1. **Why can Optimal not be implemented?**
   - It needs future references.

2. **Which algorithms suffer Belady anomaly?**
   - FIFO (not LRU or OPT).

3. **What does the dirty bit save?**
   - A write back for unchanged victims.
