---
title: "Memory Organisation and Hierarchy"
summary: "Memory characteristics, access methods, semiconductor memory types, the hierarchy, locality and average access time."
---

# Memory Organisation and Hierarchy

Memory is an array of **words**, each with a unique **address**. With k address bits there are $2^k$ locations; with n data bits per location the capacity is $2^k \times n$ bits.

## 1. Characteristics

| Characteristic | Choices |
| :--- | :--- |
| Location | Registers, cache and main memory (internal), disk and SSD (external) |
| Capacity | Words and word length |
| Unit of transfer | Word, block |
| Access method | Sequential, direct, random, associative |
| Performance | Access time, cycle time, transfer rate |
| Physical | Volatile or non-volatile, erasable or not |

| Access method | Meaning | Example |
| :--- | :--- | :--- |
| Sequential | Pass over everything before it | Magnetic tape |
| Direct | Jump near, then search | Magnetic disk |
| Random | Any address in the same time | RAM |
| Associative | Find by content, compared in parallel | Cache tags, TLB |

- **Access time:** request to data available.
- **Cycle time:** access time plus recovery before the next access.
- **Transfer rate:** bits per second. For non random access, $T_N = T_A + N/R$.

## 2. Semiconductor Memory

| Type | Volatile | Notes |
| :--- | :---: | :--- |
| SRAM | Yes | Flip-flop cell (about 6 transistors), fast, costly, used for cache |
| DRAM | Yes | One transistor and capacitor, needs refresh, dense, main memory |
| ROM | No | Written at manufacture |
| PROM | No | Programmed once |
| EPROM | No | Erased by ultraviolet light |
| EEPROM | No | Erased electrically, byte by byte |
| Flash | No | Erased electrically in blocks |

## 3. The Hierarchy

No single technology is fast, large and cheap. So several levels are stacked.

```mermaid
flowchart TD
    R["Registers: under 1 ns, bytes"] --> C["Cache SRAM: about 1 to 20 ns, KB to MB"]
    C --> M["Main memory DRAM: about 50 to 100 ns, GB"]
    M --> S["SSD: tens to hundreds of microseconds"]
    S --> D["Disk and tape: milliseconds and more, TB"]
```

Going down: capacity **up**, access time **up**, cost per bit **down**, access frequency **down**. The times shown are rough orders of magnitude.

## 4. Why It Works: Locality

- **Temporal locality:** recently used items are used again soon (loop variables).
- **Spatial locality:** items near a used address are used soon (arrays, sequential code).

So keeping a small **block** of recently used data close to the CPU serves most requests.

## 5. Average Access Time

With hit ratio $h$, cache time $T_c$, memory time $T_m$:

| Organisation | Formula |
| :--- | :--- |
| Look aside (parallel) | $T = hT_c + (1-h)T_m$ |
| Look through (serial) | $T = T_c + (1-h)T_m$ |

For two cache levels, using **local** miss rates:

$$AMAT = T_1 + m_1 (T_2 + m_2 T_m)$$

## 6. Worked Examples

**Example 1:** $T_c = 2$ ns, $T_m = 100$ ns, $h = 0.95$.

**Example 2:** $T_1 = 1$ ns, $m_1 = 0.05$, $T_2 = 10$ ns, $m_2 = 0.20$, $T_m = 100$ ns.

```python
tc, tm, h = 2, 100, 0.95
print("look aside  ", round(h * tc + (1 - h) * tm, 2), "ns")
print("look through", round(tc + (1 - h) * tm, 2), "ns")
print("speed up    ", round(tm / (tc + (1 - h) * tm), 2))
print("two level   ", round(1 + 0.05 * (10 + 0.20 * 100), 2), "ns")
```

Output:

```text
look aside   6.9 ns
look through 7.0 ns
speed up     14.29
two level    2.5 ns
```

## 7. Byte Ordering

Storing `0x12345678` at address 100:

| Address | 100 | 101 | 102 | 103 |
| :--- | :---: | :---: | :---: | :---: |
| Big endian | 12 | 34 | 56 | 78 |
| Little endian | 78 | 56 | 34 | 12 |

x86 is little endian. ARM can do both and is normally run little endian.

## 8. Worked Example 3: Capacity and Hit Ratio Targets

**Capacity:** a memory with 24 address lines and a 16-bit data bus, word addressed, holds $2^{24} \times 16$ bits = 16M words = 32 MB.

**Target hit ratio:** with look through, $T_c = 10$ ns and $T_m = 100$ ns, what $h$ gives an average of 15 ns?

$$15 = 10 + (1-h) \times 100 \Rightarrow h = 0.95$$

**Transfer time:** reading $N = 4096$ bits from a device with access time 5 ms and rate $R = 10^8$ bit/s:

$$T_N = 0.005 + \frac{4096}{10^8} = 0.00504096 \text{ s}$$

Access time dominates, which is why disks transfer large blocks.

**Effect of hit ratio** with look through, $T_c = 10$, $T_m = 100$:

| h | 0.50 | 0.80 | 0.90 | 0.95 | 0.99 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Average (ns) | 60 | 30 | 20 | 15 | 11 |

## Common Mistakes

- Mixing bits and bytes: $64K \times 8$ is 64 KB.
- Using the look aside formula when the question says the cache is checked first.
- Saying DRAM is faster than SRAM.

## Exam notes

**Memorise:** the hierarchy trends, both access time formulas, two kinds of locality.

**Likely questions**

- *Why a hierarchy?* Near fastest speed at near cheapest cost per bit.
- *Why does DRAM need refresh?* The capacitor leaks.
- *Address lines for 1M words?* 20.
