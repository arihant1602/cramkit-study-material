---
title: "Cache Memory and Mapping Techniques"
summary: "How a cache works, direct, associative and set associative mapping with address field calculations and miss types."
---

# Cache Memory and Mapping Techniques

A **cache** is a small fast SRAM between CPU and main memory holding copies of recently used **blocks** (lines).

```mermaid
flowchart LR
    CPU["CPU"] <-->|"words"| C["Cache"]
    C <-->|"blocks"| M["Main memory"]
```

- **Hit:** the word is in the cache.
- **Miss:** fetch the whole block, then deliver the word.
- Each line stores **data**, a **tag** (which block it holds) and a **valid bit**.

**Mapping** decides where a memory block may be placed.

## 1. Address Breakdown

| Mapping | Fields | Where a block goes |
| :--- | :--- | :--- |
| Direct | Tag, Line, Offset | Line = block number mod lines |
| Fully associative | Tag, Offset | Any line |
| k-way set associative | Tag, Set, Offset | Set = block number mod sets, any line in it |

$$\text{offset bits} = \log_2(\text{block size}), \quad \text{sets} = \frac{\text{lines}}{k}, \quad \text{tag} = \text{address bits} - \text{index} - \text{offset}$$

Direct mapping is 1-way. Fully associative is one set with all lines.

```text
direct:          | tag | line index | byte offset |
set associative: | tag | set index  | byte offset |
associative:     |       tag        | byte offset |
```

## 2. Hardware

- **Direct:** index picks one line, one comparator checks the tag.
- **k-way:** index picks a set, k comparators work in parallel, a MUX picks the way.
- **Associative:** one comparator per line (content addressable memory).

```mermaid
flowchart LR
    A["Address"] --> I["Index selects set"]
    I --> W0["Way 0: valid, tag, data"]
    I --> W1["Way 1: valid, tag, data"]
    A --> T["Tag"]
    T --> C0["Compare"]
    T --> C1["Compare"]
    W0 --> C0
    W1 --> C1
    C0 --> M["Way select MUX"]
    C1 --> M
    M --> D["Data and hit signal"]
```

## 3. Worked Example 1: Field Widths

Main memory 1 MB (20-bit byte address), cache 16 KB, block 32 bytes.

```python
from math import log2
addr, cache, block = 20, 16 * 1024, 32
lines = cache // block
off = int(log2(block))
for name, ways in (("direct", 1), ("4-way", 4), ("associative", lines)):
    sets = lines // ways
    idx = int(log2(sets))
    tag = addr - idx - off
    print(f"{name:12s} lines={lines} sets={sets:3d} tag={tag:2d} index={idx} offset={off} "
          f"tag store={lines * (tag + 1)} bits")

a = 0xABCDE
print("direct fields of ABCDEH: tag", a >> 14, "line", a >> 5 & 511, "offset", a & 31)
```

Output:

```text
direct       lines=512 sets=512 tag= 6 index=9 offset=5 tag store=3584 bits
4-way        lines=512 sets=128 tag= 8 index=7 offset=5 tag store=4608 bits
associative  lines=512 sets=  1 tag=15 index=0 offset=5 tag store=8192 bits
direct fields of ABCDEH: tag 42 line 486 offset 30
```

The tag store figure includes one valid bit per line.

## 4. Worked Example 2: Same Trace, Three Caches

A 4-block cache, initially empty, LRU inside a set. Block references: 0, 8, 0, 6, 8.

| Block | Direct (4 lines) | 2 way (2 sets) | Fully associative |
|:---:|:---:|:---:|:---:|
| 0 | miss | miss | miss |
| 8 | miss | miss | miss |
| 0 | miss | hit | hit |
| 6 | miss | miss | miss |
| 8 | miss | miss | hit |
| Misses | 5 | 4 | 3 |

- **Direct:** 0 and 8 both map to line 0 (mod 4) and keep evicting each other.
- **2-way:** 0, 8 and 6 are all even, so set 0. Block 6 evicts 8.
- **Fully associative:** nothing is evicted.

## 5. Comparison

| Point | Direct | Set associative | Fully associative |
| :--- | :--- | :--- | :--- |
| Placement | One line | k lines | Any line |
| Comparators | 1 | k | One per line |
| Hit time | Lowest | Medium | Highest |
| Conflict misses | Most | Fewer | None |
| Replacement policy | Not needed | Needed | Needed |
| Tag bits | Fewest | Medium | Most |

## 6. The Three Cs

| Miss | Cause | Cure |
| :--- | :--- | :--- |
| Compulsory | First ever access | Larger blocks, prefetching |
| Capacity | Working set bigger than cache | Larger cache |
| Conflict | Too many blocks per set | More associativity |

A larger block uses spatial locality but raises the miss penalty and leaves fewer lines.

**Split cache:** separate instruction and data caches. **Multilevel:** small fast L1, larger L2 and shared L3.

## 7. Worked Example 3: Byte Address Trace

A direct mapped cache of 64 bytes with 16-byte blocks has 4 lines: offset 4 bits, index 2 bits.

```python
lines, block = [None] * 4, 16
for a in (0x00, 0x04, 0x10, 0x40, 0x00, 0x14, 0x7C, 0x48):
    number = a // block
    index, tag = number % 4, number // 4
    hit = lines[index] == tag
    lines[index] = tag
    print(f"address {a:02X}H  block {number}  line {index}  tag {tag}  {'hit' if hit else 'miss'}")
```

Output:

```text
address 00H  block 0  line 0  tag 0  miss
address 04H  block 0  line 0  tag 0  hit
address 10H  block 1  line 1  tag 0  miss
address 40H  block 4  line 0  tag 1  miss
address 00H  block 0  line 0  tag 0  miss
address 14H  block 1  line 1  tag 0  hit
address 7CH  block 7  line 3  tag 1  miss
address 48H  block 4  line 0  tag 1  miss
```

- `04` hits because the miss on `00` brought in bytes 00 to 0F (spatial locality).
- `40` evicts block 0, so the next access to `00` is a **conflict miss**.

## Common Mistakes

- Computing the index from the number of lines in a set associative cache. Use the number of **sets**.
- Using byte addresses where block numbers are required. Block = address / block size.
- Forgetting the valid bit on a cold start.

## Exam notes

**Memorise:** the field formulas and the comparison table.

**Likely questions**

- *Which line for block 1234 in a 128 line direct cache?* $1234 \bmod 128 = 82$.
- *Why set associative?* Low conflict misses at modest hardware.
- *Is direct mapping 1-way set associative?* Yes.
