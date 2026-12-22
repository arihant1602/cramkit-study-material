**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Hashing: Open hashing and Open addressing

## Introduction to Hashing
**Hashing** is an advanced data structure technique used to store and retrieve data in almost constant time $O(1)$. It uses a mathematical formula called a **Hash Function** to map a large universe of keys to a smaller set of indices in an array, known as a **Hash Table**.

### The Collision Problem
Since the hash table is smaller than the total possible number of keys, a situation will inevitably occur where the hash function maps two different keys to the exact same index. This is called a **Collision**.

To resolve collisions, we have two primary families of strategies:
1. **Open Hashing (Separate Chaining)**
2. **Closed Hashing (Open Addressing)**

---

## 1. Open Hashing (Separate Chaining)

### Definition
In Open Hashing (also called Separate Chaining), each slot or index in the hash table does not store a single element. Instead, it acts as a pointer to a **Linked List** (a "chain") of elements that hash to that same index.

### How it works
- **Insertion:** Calculate the hash index `h(k)`. Go to `table[h(k)]` and insert the new key at the beginning (or end) of the linked list present there.
- **Search:** Calculate the hash index `h(k)`. Traverse the linked list at `table[h(k)]` sequentially to find the target key.
- **Deletion:** Find the element in the linked list and remove it just like standard linked list deletion.

### Time Complexity
- **Average Case:** $O(1 + \alpha)$ where $\alpha = N/M$ is the load factor ($N$ is number of elements, $M$ is table size).
- **Worst Case:** $O(N)$ if all keys hash to the exact same index (forming a single long linked list).

### Pros and Cons
- **Pros:** 
  - Simple to implement.
  - The hash table never truly "fills up" (lists can grow indefinitely).
  - Deletion is very easy.
- **Cons:** 
  - Cache performance is poor because linked list nodes are dynamically allocated and scattered in memory.
  - Requires extra space for pointers.

### C Implementation of Open Hashing (Separate Chaining)

```c
#include <stdio.h>
#include <stdlib.h>

#define TABLE_SIZE 7

struct Node {
    int key;
    struct Node* next;
};

struct Node* hashTable[TABLE_SIZE];

void init() {
    for (int i = 0; i < TABLE_SIZE; i++) {
        hashTable[i] = NULL;
    }
}

void insert(int key) {
    int index = key % TABLE_SIZE;
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->key = key;
    newNode->next = hashTable[index];
    hashTable[index] = newNode;
}

void search(int key) {
    int index = key % TABLE_SIZE;
    struct Node* temp = hashTable[index];
    while (temp != NULL) {
        if (temp->key == key) {
            printf("Key %d found at index %d\n", key, index);
            return;
        }
        temp = temp->next;
    }
    printf("Key %d not found\n", key);
}

void display() {
    for (int i = 0; i < TABLE_SIZE; i++) {
        printf("Index %d: ", i);
        struct Node* temp = hashTable[i];
        while (temp != NULL) {
            printf("%d -> ", temp->key);
            temp = temp->next;
        }
        printf("NULL\n");
    }
}

int main() {
    init();
    insert(15);
    insert(11);
    insert(27);
    insert(8);
    insert(12);

    display();
    search(27);
    search(100);

    return 0;
}
```

---

## 2. Open Addressing (Closed Hashing)

### Definition
In Open Addressing, all elements are stored directly within the hash table array itself. There are no linked lists or pointers. If a collision occurs, we systematically probe (search) for the next available empty slot in the array.

Because elements can end up at indices different from their original hash value, this is called *open* addressing, but the hash table itself is *closed* (no external structures).

### How it works
- **Insertion:** Calculate index `i = h(k)`. If `table[i]` is empty, insert it. If occupied, use a probing sequence to find the next empty slot `i'`.
- **Search:** Calculate index `i = h(k)`. Check `table[i]`. If it's the key, return it. If it's a different key, follow the probing sequence until the key is found, or an empty slot is encountered (meaning the key doesn't exist).
- **Deletion:** Deletion is tricky. If you just empty a slot, it might break the probing sequence for searching other elements. We use **Tombstones** (marking a slot as "deleted" rather than "empty") so searches can continue past it.

### Probing Techniques
There are three main methods to find the next empty slot (detailed in a separate topic):
1. **Linear Probing:** Look at the immediate next slot sequentially.
2. **Quadratic Probing:** Look at slots exponentially further away to avoid clustering.
3. **Double Hashing:** Use a second hash function to determine the step size for probing.

### Time Complexity
- **Average Case:** $O(1)$ assuming a reasonable load factor (usually kept below 0.7).
- **Worst Case:** $O(N)$ when the table is nearly full or highly clustered.

### Pros and Cons
- **Pros:** 
  - Excellent cache performance (everything is in contiguous memory).
  - No memory overhead for pointers.
- **Cons:** 
  - The table can become full.
  - Highly susceptible to **clustering** (groups of filled slots that cause subsequent insertions to slow down).
  - Deletions are complex due to the need for tombstones.

---

## Summary Comparison

| Feature | Open Hashing (Chaining) | Open Addressing (Closed Hashing) |
| :--- | :--- | :--- |
| **Storage Structure** | Array of Linked Lists | Single Array |
| **Collisions** | Stored outside the array (chained) | Stored inside the array (probed) |
| **Cache Friendliness**| Poor (nodes scattered in heap) | Excellent (contiguous memory) |
| **Memory Overhead** | Requires extra pointers | No extra pointers |
| **Table Fullness** | Can gracefully exceed load factor of 1 | Cannot exceed load factor of 1 |