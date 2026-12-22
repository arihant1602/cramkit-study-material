---
title: "Directory Structures, Implementation and File Allocation"
summary: "Single level to graph directories, linear and hash directory implementation, contiguous, linked and indexed allocation with access costs, inodes and free space."
---

# Directory Structures, Implementation and File Allocation

A **directory** maps names to files. **File allocation** decides which disk blocks hold a file's data.

Operations on a directory: search, create, delete, list, rename, traverse.

---

## 1. Directory Structures

| Structure | Shape | Good | Bad |
| :--- | :--- | :--- | :--- |
| Single level | one directory for everyone | simple | name clashes, no grouping |
| Two level | one directory per user | no clashes between users | no grouping inside a user, sharing hard |
| Tree | directories inside directories | grouping, paths | sharing awkward |
| Acyclic graph | shared files and subdirectories through links | sharing | dangling links, several paths |
| General graph | cycles allowed | most flexible | needs cycle handling and garbage collection |

```mermaid
flowchart TB
    R["root"] --> H["home"]
    R --> E["etc"]
    H --> U1["ann"]
    H --> U2["bob"]
    U1 --> P["project"]
    U2 -->|"link"| P
```

This is an acyclic graph, since `project` has two parents.

- **Absolute path** starts at the root. **Relative path** starts at the current directory.
- **Reference counts** tell when a shared file can be freed.

---

## 2. Directory Implementation

| Method | Search | Note |
| :--- | :--- | :--- |
| Linear list of names | $O(n)$ | simple, slow for large directories |
| Sorted list or tree | $O(\log n)$ | costlier insertion |
| Hash table | about $O(1)$ | collisions, table size |

With 1000 entries, a linear search of an existing name examines about 500 on average, a binary search at most 10.

---

## 3. Allocation Methods

### Contiguous

Each file occupies consecutive blocks. The directory stores **start** and **length**.

### Linked

Each block holds a pointer to the next. The directory stores first and last. **FAT** keeps all the pointers in one table at the start of the volume.

### Indexed

Each file has an **index block** listing its data blocks.

```mermaid
flowchart LR
    D["Directory: jeep, index block 19"] --> I["Block 19: 9, 16, 1, 10, 25"]
    I --> B1["block 9"]
    I --> B2["block 16"]
    I --> B3["block 1"]
```

| Point | Contiguous | Linked | Indexed |
| :--- | :--- | :--- | :--- |
| Sequential access | excellent | good | good |
| Direct access | excellent | poor | good |
| External fragmentation | yes | no | no |
| File growth | hard | easy | easy up to index size |
| Overhead | none | pointer in each block | index block per file |
| Reliability | good | one bad pointer loses the rest | index block is critical |

### Worked example: disk reads to get block $k = 100$

Blocks numbered from 0. Directory entry and FAT or index already in memory is stated per row.

| Method | Reads | Why |
| :--- | :---: | :--- |
| Contiguous | 1 | address = start + 100 |
| Linked | 101 | follow 100 pointers, then read the block |
| FAT in memory | 1 | chain followed in memory |
| Indexed, index block not cached | 2 | index block, then data |

### Worked example: linked allocation overhead

512 byte blocks with a 4 byte pointer leave 508 bytes of data. A 100,000 byte file needs $\lceil 100000/508 \rceil = 197$ blocks, against $\lceil 100000/512 \rceil = 196$ without pointers.

---

## 4. UNIX Inode (combined scheme)

An inode has direct pointers, then single, double and triple indirect pointers.

### Worked example: maximum file size

4 KB blocks, 4 byte pointers, 12 direct pointers. Each index block holds 1024 pointers.

| Level | Blocks reachable | Size |
|:---:|:---:|:---:|
| 12 direct | 12 | 48 KB |
| single indirect | 1024 | 4 MB |
| double indirect | 1024^2 = 1,048,576 | 4 GB |
| triple indirect | 1024^3 = 1,073,741,824 | 4 TB |

Total is about 4 TB plus 4 GB plus 4 MB plus 48 KB. In practice other limits (for example block number width) may apply.

---

## 5. Free Space Management

| Method | Idea |
| :--- | :--- |
| Bit vector | 1 bit per block. Easy to find runs |
| Linked list | free blocks chained |
| Grouping | a free block lists many free blocks |
| Counting | (start, count) of free runs |

**Bit vector size:** a 1 TB disk with 4 KB blocks has $2^{28}$ blocks, so $2^{28}$ bits $= 32$ MB.

---

## Common Mistakes

- **Giving linked allocation direct access.** It must follow the chain.
- **Saying contiguous allocation has no fragmentation.** It has external.
- **Counting index block reads** when the question says it is already in memory.

---

## Exam notes

**Memorise**

- Three allocation methods with pros and cons.
- Directory structures from single level to general graph.

**Likely questions**

1. **Which method is best for direct access?**
   - Contiguous, then indexed.

2. **What does FAT improve?**
   - Linked allocation's random access, by caching pointers.

3. **Why can a general graph directory be a problem?**
   - Cycles make traversal and deletion harder.

4. **How does an inode support both small and large files?**
   - Direct pointers for small files, indirect levels for large ones.
