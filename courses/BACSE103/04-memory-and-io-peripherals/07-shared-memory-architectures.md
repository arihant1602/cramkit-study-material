---
title: "Shared Memory Architectures"
summary: "Multiprocessors with a common address space, UMA, NUMA and COMA, the cache coherence problem, snooping, directories and MESI."
---

# Shared Memory Architectures

In a **shared memory multiprocessor** all processors see **one address space** and communicate by reading and writing shared variables. The other style, **distributed memory**, passes messages.

## 1. Types

| Type | Memory | Access time |
| :--- | :--- | :--- |
| UMA (symmetric multiprocessor) | One central memory on a bus or crossbar | Same for every processor |
| NUMA | Memory split among nodes, all addressable | Local fast, remote slow |
| COMA | Each node's memory acts as a large cache; data migrates | Varies |

```mermaid
flowchart TD
    subgraph UMA["UMA"]
        P1["P1 + cache"] --> B["Shared bus"]
        P2["P2 + cache"] --> B
        P3["P3 + cache"] --> B
        B --> M["Main memory"]
    end
```

```mermaid
flowchart LR
    subgraph N0["Node 0"]
        C0["CPUs"] --- M0["Local memory"]
    end
    subgraph N1["Node 1"]
        C1["CPUs"] --- M1["Local memory"]
    end
    N0 <-->|"interconnect"| N1
```

| Point | Shared memory | Distributed memory |
| :--- | :--- | :--- |
| Communication | Load and store | Send and receive |
| Programming | Easier (threads, OpenMP) | Harder (MPI) |
| Hazard | Races, coherence | Explicit data movement |
| Scalability | Limited | High |

## 2. Cache Coherence Problem

X = 5 in memory. P1 and P2 both read it into their caches. P1 writes X = 7. P2 still reads 5.

A system is **coherent** if a read returns the most recent write, and all processors see writes to one location in the same order.

## 3. Solutions

- **Snooping:** every cache watches the shared bus. On a write it **invalidates** (or **updates**) other copies.
- **Directory:** a directory records which caches hold each block and sends messages only to them. Scales to NUMA.

## 4. MESI Protocol

| State | Meaning | Other copies | Memory current |
| :--- | :--- | :---: | :---: |
| M (Modified) | Changed here only | No | No |
| E (Exclusive) | Clean, only copy | No | Yes |
| S (Shared) | Clean, may be elsewhere | Possible | Yes |
| I (Invalid) | Unusable | | |

```mermaid
stateDiagram-v2
    I --> E: read, no other copy
    I --> S: read, others have it
    I --> M: write
    E --> M: write
    E --> S: other reads
    S --> M: write, invalidate others
    S --> I: other writes
    E --> I: other writes
    M --> S: other reads, write back
    M --> I: other writes, write back
```

## 5. Worked Example: Trace of X

```python
def run(ops):
    state = {"P1": "I", "P2": "I"}
    for p, op in ops:
        q = "P2" if p == "P1" else "P1"
        if op == "read":
            if state[p] == "I":
                if state[q] == "I":
                    state[p] = "E"
                else:
                    state[p] = state[q] = "S"    # a modified copy is written back
        else:
            state[p], state[q] = "M", "I"
        print(f"{p} {op:5s}  P1={state['P1']}  P2={state['P2']}")

run([("P1", "read"), ("P2", "read"), ("P1", "write"), ("P2", "read"), ("P2", "write"), ("P1", "write")])
```

Output:

```text
P1 read   P1=E  P2=I
P2 read   P1=S  P2=S
P1 write  P1=M  P2=I
P2 read   P1=S  P2=S
P2 write  P1=I  P2=M
P1 write  P1=M  P2=I
```

## 6. False Sharing

Two processors write **different** variables that sit in the **same cache block**. The block bounces between caches although no data is shared. Cure: pad or align per thread data.

## 7. Synchronisation and Consistency

- Shared updates need **locks**, atomic instructions or barriers.
- **Coherence** concerns one location. **Memory consistency** concerns the order in which writes to **different** locations become visible.

## 8. Worked Example 2: Directory Protocol

For block X the directory keeps a **presence bit** per processor and a **dirty bit**. Three processors P0, P1, P2.

| Operation | Messages | Presence P0 P1 P2 | Dirty |
| :--- | :--- | :---: | :---: |
| Start | | 000 | 0 |
| P0 reads | Memory sends block to P0 | 100 | 0 |
| P2 reads | Memory sends block to P2 | 101 | 0 |
| P1 writes | Invalidate P0 and P2, send block to P1 | 010 | 1 |
| P0 reads | Fetch from owner P1, update memory, send to P0 | 110 | 0 |

Only caches listed in the directory receive messages, unlike snooping where every cache must watch every transaction.

**Cost of the directory:** with 64 processors and 64-byte blocks, a full bit vector plus dirty bit is 65 bits per 512-bit block, about 12.7% extra memory.

## Common Mistakes

- Thinking coherence removes the need for locks. `count++` can still lose updates.
- Saying NUMA memory is private. It is all addressable.
- Mixing up write invalidate and write update.

## Exam notes

**Memorise:** UMA, NUMA, COMA, the MESI states, snooping versus directory.

**Likely questions**

- *Why does UMA not scale?* The bus saturates.
- *What is false sharing?* Block level contention without real sharing.
- *Which protocol suits large systems?* Directory based.
