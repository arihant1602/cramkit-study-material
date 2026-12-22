**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Linear probing, Quadratic probing, Double hashing, Rehashing

## Introduction to Collision Resolution in Open Addressing
In Open Addressing hash tables, all elements are stored directly within the array. When a hash collision occurs (i.e., the target index is already occupied), we must probe the array to find the next available empty slot. The mathematical sequence used to find this slot is what distinguishes the various probing techniques.

Let the hash function be $H(k, i)$, where $k$ is the key and $i$ is the probe attempt number ($i = 0, 1, 2, ...$). Let the table size be $M$.

---

## 1. Linear Probing

### Definition
Linear probing is the simplest collision resolution strategy. If a collision occurs at index $H(k)$, we sequentially probe the very next index, wrapping around to the beginning of the array if we reach the end.

### Formula
$H(k, i) = (h(k) + i) \pmod M$
where $h(k)$ is the primary hash function.

### How it Works
1. Hash the key: `index = h(k) % M`.
2. If `table[index]` is full, check `table[(index + 1) % M]`.
3. If that's full, check `table[(index + 2) % M]`, and so on, until an empty slot is found.

### Pros and Cons
- **Pros:** Extremely easy to implement. Excellent cache locality because memory accesses are sequential.
- **Cons:** Suffers from **Primary Clustering**. Blocks of occupied slots tend to merge together, forming large contiguous clusters. This drastically increases the search and insertion time as the table fills up.

### C Implementation of Open Addressing (Linear Probing)

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define SIZE 7

int hashTable[SIZE];
bool isOccupied[SIZE];

void init() {
    for (int i = 0; i < SIZE; i++) {
        hashTable[i] = -1;
        isOccupied[i] = false;
    }
}

void insert(int key) {
    int index = key % SIZE;
    int originalIndex = index;
    int i = 0;

    while (isOccupied[(index + i) % SIZE]) {
        if (i == SIZE) {
            printf("Hash Table is Full\n");
            return;
        }
        i++;
    }

    int finalIndex = (index + i) % SIZE;
    hashTable[finalIndex] = key;
    isOccupied[finalIndex] = true;
}

void search(int key) {
    int index = key % SIZE;
    int i = 0;

    while (isOccupied[(index + i) % SIZE]) {
        if (hashTable[(index + i) % SIZE] == key) {
            printf("Key %d found at index %d\n", key, (index + i) % SIZE);
            return;
        }
        if (i == SIZE) {
            break;
        }
        i++;
    }
    printf("Key %d not found\n", key);
}

void display() {
    for (int i = 0; i < SIZE; i++) {
        if (isOccupied[i]) {
            printf("Index %d: %d\n", i, hashTable[i]);
        } else {
            printf("Index %d: ~~\n", i);
        }
    }
}

int main() {
    init();
    insert(10);
    insert(20);
    insert(17); // 17 % 7 = 3 (Collision with 10 % 7 = 3)
    insert(24); // 24 % 7 = 3 (Collision)

    display();
    search(17);
    search(100);

    return 0;
}
```

---

## 2. Quadratic Probing

### Definition
To avoid the primary clustering of linear probing, quadratic probing spaces out the probe sequence. Instead of taking linear steps, it takes steps that grow quadratically ($1^2, 2^2, 3^2, ...$).

### Formula
$H(k, i) = (h(k) + c_1 \cdot i + c_2 \cdot i^2) \pmod M$
Typically, $c_1 = 0$ and $c_2 = 1$, making it:
$H(k, i) = (h(k) + i^2) \pmod M$

### How it Works
1. Hash the key: `index = h(k) % M`.
2. Probe 1: Check `(index + 1^2) % M`.
3. Probe 2: Check `(index + 2^2) % M`.
4. Probe 3: Check `(index + 3^2) % M`.

### Pros and Cons
- **Pros:** Eliminates primary clustering.
- **Cons:** Can suffer from **Secondary Clustering**. If two different keys hash to the exact same initial index, their entire probe sequence will be exactly the same. Furthermore, it might fail to find an empty slot even if one exists unless the table size is prime and the load factor is $< 0.5$.

### C Implementation of Quadratic Probing

```c
#include <stdio.h>
#include <stdbool.h>

#define SIZE 7

int hashTable[SIZE];
bool isOccupied[SIZE];

void insertQuadratic(int key) {
    int index = key % SIZE;
    int i = 0;
    while (isOccupied[(index + i * i) % SIZE]) {
        if (i == SIZE) {
            printf("Hash Table is Full\n");
            return;
        }
        i++;
    }
    hashTable[(index + i * i) % SIZE] = key;
    isOccupied[(index + i * i) % SIZE] = true;
}
```

---

## 3. Double Hashing

### Definition
Double hashing is one of the most effective methods for open addressing. It utilizes a **second, independent hash function** to determine the step size (the probe interval) when a collision occurs.

### Formula
$H(k, i) = (h_1(k) + i \cdot h_2(k)) \pmod M$
where $h_1(k)$ is the primary hash function and $h_2(k)$ is the secondary hash function.

### How it Works
1. Hash the key: `index = h_1(k) % M`.
2. If full, calculate the step size: `step = h_2(k)`. (Note: $h_2(k)$ must never return 0).
3. Probe sequence becomes: `index`, `(index + step) % M`, `(index + 2*step) % M`, etc.

### Pros and Cons
- **Pros:** Eliminates both primary and secondary clustering. The probe sequence depends entirely on the key, distributing keys uniformly across the table.
- **Cons:** Requires more computation since two hash functions must be evaluated. Cache performance is lower than linear probing.

### C Implementation of Double Hashing

```c
#include <stdio.h>
#include <stdbool.h>

#define SIZE 7
#define PRIME 5 // Must be smaller than SIZE

int hashTable[SIZE];
bool isOccupied[SIZE];

int hash1(int key) {
    return key % SIZE;
}

int hash2(int key) {
    return PRIME - (key % PRIME);
}

void insertDoubleHash(int key) {
    int index = hash1(key);
    int step = hash2(key);
    int i = 0;
    while (isOccupied[(index + i * step) % SIZE]) {
        if (i == SIZE) {
            printf("Hash Table is Full\n");
            return;
        }
        i++;
    }
    hashTable[(index + i * step) % SIZE] = key;
    isOccupied[(index + i * step) % SIZE] = true;
}
```

---

## 4. Rehashing

### Definition
As an Open Addressing hash table fills up, collisions become increasingly frequent, regardless of the probing strategy. The **Load Factor** $\alpha = N/M$ (where $N$ is inserted elements and $M$ is table size) measures how full the table is.

When $\alpha$ exceeds a certain threshold (commonly 0.5 or 0.7), the performance degrades from $O(1)$ to $O(N)$. To restore performance, we must perform **Rehashing**.

### The Rehashing Process
1. **Allocate:** Create a new, larger hash table (typically double the size of the original table, ideally a prime number).
2. **Re-calculate:** You cannot simply copy elements over. Because the table size $M$ has changed, the original modulo arithmetic `h(k) % M` will result in different indices.
3. **Re-insert:** Iterate through every element in the old table and sequentially insert them into the new table using the new hash function parameters.

### Time Complexity
- **Amortized Time:** While the rehashing operation itself takes $O(N)$ time, it happens so infrequently that the **amortized time complexity** for insertions remains $O(1)$.

### C Implementation of Rehashing

```c
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

int* hashTable;
bool* isOccupied;
int capacity = 7;
int size = 0;

void initTable(int cap) {
    hashTable = (int*)malloc(cap * sizeof(int));
    isOccupied = (bool*)malloc(cap * sizeof(bool));
    for (int i = 0; i < cap; i++) isOccupied[i] = false;
}

void insert(int key) {
    if ((float)size / capacity >= 0.7) {
        int oldCapacity = capacity;
        capacity *= 2;
        int* oldTable = hashTable;
        bool* oldOccupied = isOccupied;
        initTable(capacity);
        size = 0;
        for (int i = 0; i < oldCapacity; i++) {
            if (oldOccupied[i]) insert(oldTable[i]);
        }
        free(oldTable);
        free(oldOccupied);
    }
    int index = key % capacity;
    int i = 0;
    while (isOccupied[(index + i) % capacity]) i++;
    hashTable[(index + i) % capacity] = key;
    isOccupied[(index + i) % capacity] = true;
    size++;
}
```