**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Linked Lists: Singly Linked List

## Introduction
A **Singly Linked List** is a fundamental linear data structure in which elements are not stored in contiguous memory locations. Instead, elements (called **nodes**) are linked using pointers.

Each node in a singly linked list consists of two components:
1. **Data:** The value or information to be stored.
2. **Next Pointer:** A reference (or memory address) to the next node in the sequence.

The first node is called the **Head**, and the last node points to `NULL`, signifying the end of the list.

### Importance
Linked lists solve the main limitations of arrays: fixed size and expensive insertion/deletion operations. Since memory is allocated dynamically (at runtime), a linked list can grow and shrink organically. Inserting or deleting an element does not require shifting elements like an array does.

---

## Node Structure (C)
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* createNode(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    return newNode;
}
```

---

## Key Operations and Algorithms

### 1. Insertion at the Beginning (Head)
1. Create a new node with the given data.
2. Point the `next` of the new node to the current Head.
3. Update the Head pointer to point to the new node.
- **Time Complexity:** $O(1)$

### 2. Insertion at the End (Tail)
1. Create a new node with the given data.
2. If the list is empty, make the new node the Head.
3. Otherwise, traverse the list starting from the Head until the last node (where `next` is null).
4. Point the `next` of the last node to the new node.
- **Time Complexity:** $O(N)$

### 3. Deletion of a Node (By Value)
1. If the list is empty, return.
2. If the Head holds the value, update Head to `Head->next` and delete the old Head.
3. Otherwise, traverse the list keeping track of the `current` and `previous` node.
4. When `current->data == value`, link the `previous->next` to `current->next`.
5. Free the memory of the `current` node.
- **Time Complexity:** $O(N)$ (for finding the node)

### 4. Traversal
1. Start at the Head.
2. Loop while the current node is not null.
3. Print/Process the `data` and move to `current->next`.

### C Implementation of Singly Linked List Operations

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

void insertAtBeginning(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = head;
    head = newNode;
}

void insertAtEnd(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    if (head == NULL) {
        head = newNode;
        return;
    }
    struct Node* temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
}

void deleteNode(int val) {
    if (head == NULL) return;
    if (head->data == val) {
        struct Node* temp = head;
        head = head->next;
        free(temp);
        return;
    }
    struct Node* current = head;
    struct Node* prev = NULL;
    while (current != NULL && current->data != val) {
        prev = current;
        current = current->next;
    }
    if (current == NULL) return;
    prev->next = current->next;
    free(current);
}

void traverse() {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

int main() {
    insertAtBeginning(10);
    insertAtEnd(20);
    insertAtEnd(30);
    traverse();
    deleteNode(20);
    traverse();
    return 0;
}
```

---

## Time and Space Complexity Analysis

| Operation | Array | Singly Linked List |
| :--- | :--- | :--- |
| **Accessing by Index** | $O(1)$ | $O(N)$ |
| **Insertion at beginning**| $O(N)$ | $O(1)$ |
| **Insertion at end** | $O(1)$ (if space) | $O(N)$ |
| **Space Complexity** | $O(N)$ | $O(N)$ |

*Note: While both take $O(N)$ space, a linked list requires extra memory overhead for the pointers.*

---

## Practical Examples and Use Cases
- **Dynamic Memory Allocation:** Serving as the foundation for complex dynamic data structures like Stacks, Queues, Trees, and Graphs.
- **Image Viewer:** Moving to the next image in an image viewer application.
- **Memory Management:** The OS uses linked lists to keep track of free memory blocks in the heap (Free List).
- **Polynomial Arithmetic:** Representing polynomials where each node is a term (coefficient and exponent).