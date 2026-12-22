---
title: "Cache Replacement Algorithms and Write Policies"
summary: "FIFO, LRU, LFU, random and optimal replacement with traced examples, Belady anomaly and write through versus write back."
---

# Cache Replacement Algorithms and Write Policies

When a set is full and a new block arrives, one block must go. Direct mapped caches have no choice; the others need a **replacement algorithm**, implemented in hardware.

| Policy | Evicts | Hardware |
| :--- | :--- | :--- |
| FIFO | Block loaded longest ago | A pointer per set |
| LRU | Block unused for the longest time | Age counters or order bits |
| LFU | Block with the fewest uses | Counter per line |
| Random | Any block | Very cheap |
| Optimal | Block needed furthest in the future | Impossible, used as a bound |

## 1. Worked Traces

One fully associative set of 3 lines. References:

`7 0 1 2 0 3 0 4 2 3 0 3 2`

### FIFO

| Ref | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Way 0 | 7 | 7 | 7 | 2 | 2 | 2 | 2 | 4 | 4 | 4 | 0 | 0 | 0 |
| Way 1 | - | 0 | 0 | 0 | 0 | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 2 |
| Way 2 | - | - | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 3 | 3 | 3 | 3 |
| Result | M | M | M | M | H | M | M | M | M | M | M | H | H |

Hits 3, misses 10.

### LRU

| Ref | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Way 0 | 7 | 7 | 7 | 2 | 2 | 2 | 2 | 4 | 4 | 4 | 0 | 0 | 0 |
| Way 1 | - | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 3 | 3 |
| Way 2 | - | - | 1 | 1 | 1 | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 2 |
| Result | M | M | M | M | H | M | H | M | M | M | M | H | H |

Hits 4, misses 9.

### LFU (ties broken by older load)

| Ref | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Way 0 | 7 | 7 | 7 | 2 | 2 | 2 | 2 | 4 | 4 | 3 | 3 | 3 | 3 |
| Way 1 | - | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Way 2 | - | - | 1 | 1 | 1 | 3 | 3 | 3 | 2 | 2 | 2 | 2 | 2 |
| Result | M | M | M | M | H | M | H | M | M | M | H | H | H |

Hits 5, misses 8.

### Optimal

| Ref | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Way 0 | 7 | 7 | 7 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| Way 1 | - | 0 | 0 | 0 | 0 | 0 | 0 | 4 | 4 | 4 | 0 | 0 | 0 |
| Way 2 | - | - | 1 | 1 | 1 | 3 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| Result | M | M | M | M | H | M | H | M | H | H | M | H | H |

Hits 6, misses 7.

## 2. Simulator and Belady Anomaly

With FIFO, **more** space can give **more** misses.

```python
def misses(seq, size, lru):
    cache, m = [], 0
    for x in seq:
        if x in cache:
            if lru:
                cache.remove(x)
                cache.append(x)
        else:
            m += 1
            if len(cache) == size:
                cache.pop(0)
            cache.append(x)
    return m

s = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2]
print("3 lines: FIFO", misses(s, 3, False), "LRU", misses(s, 3, True))
b = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]
for size in (3, 4):
    print(size, "lines: FIFO", misses(b, size, False), "LRU", misses(b, size, True))
```

Output:

```text
3 lines: FIFO 10 LRU 9
3 lines: FIFO 9 LRU 10
4 lines: FIFO 10 LRU 8
```

LRU is a **stack algorithm**: a bigger cache always contains what a smaller one holds, so it cannot show the anomaly.

### Implementing LRU

- **2-way:** one bit per set.
- **4-way:** a 2-bit age per line. On a use, set its age to 0 and increment younger ones. The line with age 3 is evicted.
- Higher associativity uses **pseudo LRU** (a tree of bits).

## 3. Write Policies

On a **write hit**:

| Point | Write through | Write back |
| :--- | :--- | :--- |
| Updates | Cache and memory | Cache only |
| Memory traffic | High | Low |
| Dirty bit | Not needed | Needed |
| Consistency | Memory always current | Memory stale until eviction |
| Help | Write buffer hides delay | Writes block only when evicted and dirty |

On a **write miss**:

- **Write allocate:** bring the block in, then write. Usual with write back.
- **No write allocate (write around):** write memory only. Usual with write through.

## 4. Worked Example: Write Cost

1000 writes go to the same cached block. Write through performs **1000** memory writes. Write back performs **1** block write at eviction. With 4 words per block, that is 4 words against 1000.

## 5. Effect of a Dirty Fraction

Miss penalty in write back = block read + (fraction dirty x block write). With 100 ns each and 30% dirty: $100 + 0.3 \times 100 = 130$ ns.

## Common Mistakes

- Updating the order on a hit in FIFO. FIFO ignores hits.
- Forgetting to update recency on a hit in LRU.
- Counting compulsory misses as hits.
- Saying write back needs no dirty bit.

## Exam notes

**Memorise:** policy definitions, write policy table, Belady anomaly.

**Likely questions**

- *Which is best?* Optimal, but needs the future. LRU is a good practical approximation.
- *What is a dirty bit?* Marks a line changed since loading.
- *Which policy can show the anomaly?* FIFO.
