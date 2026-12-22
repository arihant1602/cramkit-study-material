---
title: "Segmentation"
summary: "Dividing a program into logical segments, the segment table with base and limit, address translation, protection, sharing and comparison with paging."
---

# Segmentation

**Segmentation** follows the programmer's view: a program is a collection of **segments** such as code, data, stack and heap. Each has its own length.

A logical address is a pair **(segment number s, offset d)**.

---

## 1. Segment Table

Each entry has a **base** (physical start) and a **limit** (length).

```mermaid
flowchart LR
    A["segment s, offset d"] --> T["Segment table entry s"]
    T --> C{"d less than limit?"}
    C -->|"no"| X["Trap"]
    C -->|"yes"| P["physical = base + d"]
```

A **segment table base register** and **segment table length register** locate the table and bound $s$.

---

## 2. Worked Example

| Segment | Base | Limit |
|:---:|:---:|:---:|
| 0 | 1400 | 1000 |
| 1 | 6300 | 400 |
| 2 | 4300 | 400 |
| 3 | 3200 | 1100 |
| 4 | 4700 | 1000 |

| Logical (segment, offset) | Offset < limit? | Physical |
|:---:|:---:|:---:|
| (2, 53) | 53 < 400: yes | 4300 + 53 = **4353** |
| (3, 852) | 852 < 1100: yes | 3200 + 852 = **4052** |
| (0, 1222) | 1222 < 1000: **no** | trap: addressing error |
| (1, 399) | 399 < 400: yes | 6300 + 399 = **6699** |
| (4, 1000) | 1000 < 1000: **no** | trap: addressing error |
| (5, 0) | - | trap: invalid segment |

## 3. Second Example: protection and sharing

| Segment | Permission | Shared? |
| :--- | :--- | :---: |
| code | read, execute | yes |
| data | read, write | no |
| stack | read, write | no |

Two processes running the same editor point their code entries at the **same base**. A write to the code segment traps.

## 4. Fragmentation

Segments vary in size, so placing them is a dynamic storage allocation problem (first or best fit) and causes **external** fragmentation.

---

## 5. Paging Against Segmentation

| Point | Paging | Segmentation |
| :--- | :--- | :--- |
| Unit | fixed size page | variable size segment |
| Visible to programmer | no | yes |
| Address | one number split by hardware | (segment, offset) |
| Fragmentation | internal | external |
| Protection and sharing | per page, less natural | per logical unit, natural |

**Segmentation with paging:** each segment is itself paged. This keeps the logical view and removes external fragmentation (used by MULTICS and supported by 32 bit x86).

### Worked example: segmented paging

Page size 1 KB. Segment 1 has its own page table: page 0 to frame 8, page 1 to frame 3. Address (1, 1500): page $1500 / 1024 = 1$, offset 476, so physical $= 3 \times 1024 + 476 = 3548$.

---

## 6. Worked Example: finding the segment of a physical address

Use the segment table of section 2. Which logical address is physical byte 4500?

| Segment | Physical range (base to base + limit - 1) | Contains 4500? |
| :---: | :--- | :---: |
| 0 | 1400 to 2399 | no |
| 1 | 6300 to 6699 | no |
| 2 | 4300 to 4699 | yes |
| 3 | 3200 to 4299 | no |
| 4 | 4700 to 5699 | no |

So byte 4500 is logical address (2, 200), because $4500 - 4300 = 200$.

Gaps between these ranges are free memory or belong to other processes. For example, 2400 to 3199 is 800 bytes that no segment of this process uses.

---

## Common Mistakes

- **Checking `d <= limit`.** Valid offsets are $0$ to limit $- 1$.
- **Adding the offset before checking it.**
- **Saying segments have equal size.**

---

## Exam notes

**Memorise**

- Physical = base + offset if offset < limit.
- External fragmentation for segmentation.

**Likely questions**

1. **What is in a segment table entry?**
   - Base, limit and protection bits.

2. **Why is sharing easier with segmentation?**
   - A segment is a logical unit with one protection setting.

3. **Segment base 2000, limit 500: offset 500?**
   - Trap.
