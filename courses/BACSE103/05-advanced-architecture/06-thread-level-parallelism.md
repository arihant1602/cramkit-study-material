---
title: "Thread Level Parallelism"
summary: "Processes and threads, hardware multithreading, multicore processors, decomposition strategies and the laws of Amdahl and Gustafson."
---

# Thread Level Parallelism

**TLP** runs several **threads** (independent instruction streams) at the same time.

## 1. Process and Thread

| Point | Process | Thread |
| :--- | :--- | :--- |
| Address space | Own | Shared within the process |
| Private state | Everything | PC, registers, stack |
| Creation and switching | Expensive | Cheap |
| Communication | Operating system mechanisms | Shared variables |

## 2. Hardware Multithreading

One core keeps several thread contexts to hide stalls.

| Type | Switches | Note |
| :--- | :--- | :--- |
| Fine grained | Every clock | Hides short stalls, slows each thread |
| Coarse grained | On a long stall (L2 miss) | Pipeline refill cost |
| Simultaneous (SMT) | Issues from several threads in the same clock | Uses idle slots of a superscalar core |

```text
slot usage, 4-wide core ( . = empty, A and B = threads )
superscalar   AA..   A...   ....   AAA.
fine grained  AA..   BBB.   A...   BB..
SMT           AABB   ABBB   BB..   AAAB
```

**Multicore:** several complete cores on one chip, usually with private L1 and a shared last level cache. This is true parallel execution.

## 3. ILP Versus TLP

| Point | ILP | TLP |
| :--- | :--- | :--- |
| Unit | Instructions of one stream | Threads or tasks |
| Found by | Hardware and compiler | Programmer (mostly) and OS |
| Grain | Fine | Coarse |
| Examples | Pipelining, superscalar | Multicore, SMT |
| Limit | Dependences, branches | Serial parts, synchronisation |

## 4. Decomposition

- **Data decomposition:** same operation on different parts of the data (adding two arrays in four chunks).
- **Task (functional) decomposition:** different operations at once (read, filter, write).
- **Pipeline:** data flows through stages, each a thread.

Steps of parallel design: **decompose, assign, orchestrate (communicate and synchronise), map** to cores.

## 5. Amdahl and Gustafson

If a fraction f of the work can run in parallel on p processors:

$$S_{Amdahl} = \frac{1}{(1-f) + f/p} \le \frac{1}{1-f}$$

Amdahl keeps the **problem size fixed**. Gustafson lets the problem grow with p:

$$S_{Gustafson} = (1-f) + fp$$

(f measured on the parallel run.) **Efficiency** $E = S/p$.

### Worked Examples

```python
f = 0.9
print(" p  Amdahl  efficiency  Gustafson")
for p in (2, 4, 8, 16, 1000):
    s = 1 / ((1 - f) + f / p)
    print(f"{p:4d} {s:6.2f} {s / p:8.2f} {(1 - f) + f * p:11.2f}")
print("limit", round(1 / (1 - f), 2))
```

Output:

```text
 p  Amdahl  efficiency  Gustafson
   2   1.82     0.91        1.90
   4   3.08     0.77        3.70
   8   4.71     0.59        7.30
  16   6.40     0.40       14.50
1000   9.91     0.01      900.10
limit 10.0
```

With 90% parallel code no number of cores gives more than 10 times.

**Second example:** a program takes 100 s, of which 20 s are serial. On 4 cores: $20 + 80/4 = 40$ s, speed up 2.5.

## 6. Problems

- **Race condition:** result depends on timing of unsynchronised updates.
- **Deadlock:** threads wait for each other in a cycle.
- **Load imbalance:** some threads idle while others work.
- **False sharing** and synchronisation overhead.

## 7. Worked Example 3: Data Decomposition and Load Balance

Sum of 1 to 100 on 4 threads: give each a block of 25, then combine the partial sums.

```python
from concurrent.futures import ThreadPoolExecutor

data = list(range(1, 101))
chunks = [data[i:i + 25] for i in range(0, 100, 25)]
with ThreadPoolExecutor(max_workers=4) as pool:
    parts = list(pool.map(sum, chunks))
print(parts, "total", sum(parts))

cost = list(range(1, 9))              # task i costs i units, 2 threads
block = [sum(cost[:4]), sum(cost[4:])]
cyclic = [sum(cost[0::2]), sum(cost[1::2])]
print("block  ", block, "speedup", round(sum(cost) / max(block), 2))
print("cyclic ", cyclic, "speedup", round(sum(cost) / max(cyclic), 2))
```

Output:

```text
[325, 950, 1575, 2200] total 5050
block   [10, 26] speedup 1.38
cyclic  [16, 20] speedup 1.8
```

With uneven work, the split decides the speed up: the slowest thread sets the finishing time. (CPython threads do not speed up pure computation; the program shows the decomposition only.)

## Common Mistakes

- Expecting p cores to give a p times speed up.
- Saying SMT doubles performance. The threads share execution units.
- Using the parallel fraction as the serial one in Amdahl.

## Exam notes

**Memorise:** Amdahl's law, the three multithreading types, ILP versus TLP table.

**Likely questions**

- *Speed up with f = 0.8, p = 4?* 2.5.
- *Data versus task decomposition?* Split the data or split the work types.
- *Why did designers move to multicore?* Power and ILP limits on single cores.
