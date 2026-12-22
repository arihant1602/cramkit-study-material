---
title: "RAID Structure"
summary: "Mirroring, striping and parity, the common RAID levels, capacity and write costs, XOR reconstruction and nested levels."
---

# RAID Structure

**RAID** (Redundant Array of Independent Disks) combines several disks to gain **speed**, **reliability** or both.

Three building blocks:

| Technique | Effect |
| :--- | :--- |
| Striping | split data across disks: parallel access |
| Mirroring | keep a copy: survive a failure |
| Parity | store XOR of data: survive a failure with less space |

---

## 1. Levels

| Level | Layout | Good | Bad |
| :---: | :--- | :--- | :--- |
| 0 | block striping, no redundancy | fastest, full capacity | any failure loses all |
| 1 | mirroring | fast reads, simple rebuild | half capacity |
| 2 | bit striping with Hamming code | corrects errors | not used in practice |
| 3 | byte striping, one parity disk | large transfers | one request at a time |
| 4 | block striping, one parity disk | independent reads | parity disk is a bottleneck |
| 5 | block striping, **distributed parity** | good balance | small writes are costly |
| 6 | two independent parities | survives two failures | more write cost |

```mermaid
flowchart TB
    subgraph R5["RAID 5 with four disks"]
        S0["stripe 0: D, D, D, P"]
        S1["stripe 1: D, D, P, D"]
        S2["stripe 2: D, P, D, D"]
        S3["stripe 3: P, D, D, D"]
    end
    S0 --- S1 --- S2 --- S3
```

### Nested levels

- **RAID 0+1:** stripe, then mirror the stripes.
- **RAID 1+0 (10):** mirror pairs, then stripe them. It tolerates more failure combinations and rebuilds faster.

---

## 2. Parity: Worked Example

```text
D0     = 10110010
D1     = 01101100
D2     = 11100001
Parity = 00111111   (D0 xor D1 xor D2)

Disk holding D1 fails:
D0 xor D2 xor Parity = 01101100 = D1

Write new D1 = 00001111:
new Parity = old Parity xor old D1 xor new D1 = 01011100
```

```python
from functools import reduce
from operator import xor

data = [b"DISK", b"RAID", b"XOR!"]
parity = bytes(reduce(xor, col) for col in zip(*data))
rebuilt = bytes(reduce(xor, col) for col in zip(data[0], data[2], parity))
print("parity :", parity.hex())
print("rebuilt:", rebuilt.decode())
```

Output:

```text
parity : 4e47482e
rebuilt: RAID
```

A small write in RAID 5 therefore needs **4 I/Os**: read old data, read old parity, write new data, write new parity.

---

## 3. Capacity Comparison

| Level | Usable capacity (6 disks of 4 TB) | Disk failures survived | Small write cost (I/Os) |
|:---:|:---:|:---:|:---:|
| RAID 0 | 24 TB | 0 | 1 |
| RAID 1 (three mirrored pairs) | 12 TB | 1 guaranteed, up to 3 if in different pairs | 2 |
| RAID 5 | 20 TB | 1 | 4 |
| RAID 6 | 16 TB | 2 | 6 |
| RAID 10 | 12 TB | 1 guaranteed, up to 3 | 2 |

---

## 4. Worked Example: reliability

If one disk has a mean time to failure of 100,000 hours and failures are independent, an array of 100 disks expects some failure every

$$\frac{100{,}000}{100} = 1000 \text{ hours} \approx 41.7 \text{ days}$$

So large arrays need redundancy. For a mirrored pair with repair time 10 hours, the standard estimate of mean time to data loss is

$$\frac{MTTF^2}{2 \times MTTR} = \frac{10^{10}}{20} = 5 \times 10^8 \text{ hours}$$

assuming independent failures, which is optimistic in practice.

> [!IMPORTANT]
> RAID is not a backup. It does not protect against deletion, ransomware or a fire.

---

## Common Mistakes

- **Saying RAID 0 gives redundancy.**
- **RAID 5 capacity is $n - 1$ disks,** not $n$.
- **Putting all RAID 5 parity on one disk.** That is RAID 4.

---

## Exam notes

**Memorise**

- Levels 0, 1, 5, 6, 10 with capacity and fault tolerance.
- Parity is XOR.

**Likely questions**

1. **Why is RAID 5 better than RAID 4?**
   - Distributed parity removes the single parity disk bottleneck.

2. **Minimum disks for RAID 5 and RAID 6?**
   - 3 and 4.

3. **What is the write penalty of RAID 5?**
   - 4 I/Os for a small write.
