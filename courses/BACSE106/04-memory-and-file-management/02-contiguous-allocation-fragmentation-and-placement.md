---
title: "Contiguous Allocation, Fragmentation and Placement Algorithms"
summary: "Fixed and variable partitions, holes, internal and external fragmentation, compaction, and first fit, best fit and worst fit worked on the same data."
---

# Contiguous Allocation, Fragmentation and Placement Algorithms

In **contiguous allocation** each process occupies **one unbroken block** of physical memory.

---

## 1. Partition Schemes

| Scheme | How | Fragmentation |
| :--- | :--- | :--- |
| Fixed partitions | memory cut into set blocks, one process each | internal (and external) |
| Variable partitions | each process gets exactly what it needs | external |

In the variable scheme free blocks are **holes**. When a process ends, adjacent holes are merged.

```text
| OS | P1 |   hole   | P3 | hole | P4 |
```

---

## 2. Placement Algorithms

| Algorithm | Chooses | Note |
| :--- | :--- | :--- |
| First fit | first hole big enough | fast |
| Best fit | smallest hole big enough | leaves tiny holes, searches all |
| Worst fit | largest hole | leaves larger leftovers |

A variant, **next fit**, continues searching from the last allocation.

### Worked example

Holes in order: 200, 600, 350, 400, 150 KB. Requests arrive as 180, 380, 140, 360 KB. Among equal sizes the lower hole number is chosen.

**First fit**

| Request (KB) | Chosen | Left in that hole | Free sizes after (holes 1 to 5) |
|:---:|:---:|:---:|:---:|
| R1 = 180 | hole 1 (200 KB) | 20 KB | 20, 600, 350, 400, 150 |
| R2 = 380 | hole 2 (600 KB) | 220 KB | 20, 220, 350, 400, 150 |
| R3 = 140 | hole 2 (220 KB) | 80 KB | 20, 80, 350, 400, 150 |
| R4 = 360 | hole 4 (400 KB) | 40 KB | 20, 80, 350, 40, 150 |

Total free = 640 KB, largest hole = 350 KB, all requests satisfied.

**Best fit**

| Request (KB) | Chosen | Left in that hole | Free sizes after (holes 1 to 5) |
|:---:|:---:|:---:|:---:|
| R1 = 180 | hole 1 (200 KB) | 20 KB | 20, 600, 350, 400, 150 |
| R2 = 380 | hole 4 (400 KB) | 20 KB | 20, 600, 350, 20, 150 |
| R3 = 140 | hole 5 (150 KB) | 10 KB | 20, 600, 350, 20, 10 |
| R4 = 360 | hole 2 (600 KB) | 240 KB | 20, 240, 350, 20, 10 |

Total free = 640 KB, largest hole = 350 KB, all requests satisfied.

**Worst fit**

| Request (KB) | Chosen | Left in that hole | Free sizes after (holes 1 to 5) |
|:---:|:---:|:---:|:---:|
| R1 = 180 | hole 2 (600 KB) | 420 KB | 200, 420, 350, 400, 150 |
| R2 = 380 | hole 2 (420 KB) | 40 KB | 200, 40, 350, 400, 150 |
| R3 = 140 | hole 4 (400 KB) | 260 KB | 200, 40, 350, 260, 150 |
| R4 = 360 | none | must wait | 200, 40, 350, 260, 150 |

Total free = 1000 KB, largest hole = 350 KB, requests not satisfied: 360 KB.

Here worst fit cannot satisfy the last request. No algorithm wins on every input. Simulations generally find first fit and best fit better than worst fit, with first fit usually faster.

### Second example

Holes 500, 300 KB. Requests 300 then 500.

| Algorithm | 300 goes to | 500 goes to |
| :--- | :--- | :--- |
| First fit | 500, leaving 200 | **fails** (holes 200, 300) |
| Best fit | 300 | 500, both succeed |

### Program

```c
#include <stdio.h>
#include <string.h>

#define H 5
#define R 4
static const int holes[H] = {200, 600, 350, 400, 150};
static const int req[R]   = {180, 380, 140, 360};

static void run(const char *name, int mode) {   /* 0 first, 1 best, 2 worst */
    int free_[H];
    memcpy(free_, holes, sizeof free_);
    printf("%-9s", name);
    for (int r = 0; r < R; r++) {
        int pick = -1;
        for (int i = 0; i < H; i++) {
            if (free_[i] < req[r]) continue;
            if (pick < 0 || (mode == 1 && free_[i] < free_[pick]) ||
                            (mode == 2 && free_[i] > free_[pick]))
                pick = i;
        }
        if (pick < 0) printf(" %d->wait", req[r]);
        else { printf(" %d->hole%d", req[r], pick + 1); free_[pick] -= req[r]; }
    }
    puts("");
}

int main(void) {
    run("first fit", 0);
    run("best fit", 1);
    run("worst fit", 2);
    return 0;
}
```

Output:

```text
first fit 180->hole1 380->hole2 140->hole2 360->hole4
best fit  180->hole1 380->hole4 140->hole5 360->hole2
worst fit 180->hole2 380->hole2 140->hole4 360->wait
```

---

## 3. Fragmentation

| Type | Meaning | Where |
| :--- | :--- | :--- |
| **External** | enough free memory in total, but not contiguous | variable partitions |
| **Internal** | allocated block is larger than needed, the extra is wasted | fixed partitions, paging |

**50 percent rule** (first fit analysis): for $N$ allocated blocks about $0.5N$ more blocks are lost to fragmentation, so about one third of memory may be unusable.

### Worked example: internal fragmentation

Fixed partitions of 512 KB hold processes of 500, 260 and 120 KB.

Waste $= 12 + 252 + 392 = 656$ KB.

### Worked example: external fragmentation

Free holes 120, 200, 150 KB total 470 KB. A request of 300 KB cannot be placed.

## 4. Remedies

- **Compaction:** move processes to join the holes. Needs execution time binding. Costly.
- **Paging:** allow a non-contiguous physical space.
- **Segmentation:** splits into logical pieces, but variable sizes still fragment externally.

---

## Common Mistakes

- **Using the original hole sizes** after an allocation. The leftover is what remains.
- **Calling leftover holes internal fragmentation.** They are external.
- **Best fit is not always best.**

---

## Exam notes

**Memorise**

- Definitions of first, best and worst fit.
- Internal against external.

**Likely questions**

1. **What is compaction and when is it possible?**
   - Relocating processes to merge free space. Only with execution time relocation.

2. **Which scheme suffers internal fragmentation?**
   - Fixed partitioning and paging.

3. **Why can best fit waste memory?**
   - It leaves many holes too small to use.

4. **Holes 100, 500, 200: where does 180 go in each?**
   - First fit: 500. Best fit: 200. Worst fit: 500.
