**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Linked Lists: Doubly Linked List

## Introduction
A **Doubly Linked List (DLL)** is a complex type of linked list in which a node contains a pointer to the previous as well as the next node in the sequence. Therefore, in a doubly linked list, a node consists of three parts:
1. **Data:** The actual value or information.
2. **Next Pointer:** A reference to the next node.
3. **Prev Pointer:** A reference to the previous node.

### Importance
Unlike a Singly Linked List, a Doubly Linked List can be traversed in both directions (forward and backward). This makes operations like finding a node, or deleting a node when only the node's reference is given, significantly more efficient.

---

## Node Structure (C)
```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
};

struct Node* createNode(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->prev = NULL;
    newNode->next = NULL;
    return newNode;
}
```

---

## Key Operations

### 1. Insertion at the Beginning
To insert a new node at the head of the DLL:
1. Create the new node.
2. Set the `next` of the new node to the current head.
3. Set the `prev` of the current head to the new node (if the list is not empty).
4. Update the head pointer to point to the new node.

### 2. Insertion at the End
To insert at the tail:
1. Create the new node.
2. If the list is empty, make the new node the head.
3. Otherwise, traverse to the last node.
4. Set the `next` of the last node to the new node.
5. Set the `prev` of the new node to the last node.

### 3. Deletion of a Given Node
Given a pointer to a specific node `del` to be deleted:
1. If `del` is the head, update the head to `del->next`.
2. If `del->next` is not null, set `del->next->prev = del->prev`.
3. If `del->prev` is not null, set `del->prev->next = del->next`.
4. Free the memory allocated to `del`.

### 4. Traversal
- **Forward Traversal:** Start from the head and follow the `next` pointers until `NULL`.
- **Backward Traversal:** Start from the tail (requires a tail pointer or traversing to the end first) and follow the `prev` pointers until `NULL`.

### C Implementation of Doubly Linked List Operations

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* prev;
    struct Node* next;
};

struct Node* head = NULL;

void insertAtBeginning(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->prev = NULL;
    newNode->next = head;
    if (head != NULL) {
        head->prev = newNode;
    }
    head = newNode;
}

void insertAtEnd(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    if (head == NULL) {
        newNode->prev = NULL;
        head = newNode;
        return;
    }
    struct Node* temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
    newNode->prev = temp;
}

void deleteNode(struct Node* del) {
    if (head == NULL || del == NULL) return;
    if (head == del) {
        head = del->next;
    }
    if (del->next != NULL) {
        del->next->prev = del->prev;
    }
    if (del->prev != NULL) {
        del->prev->next = del->next;
    }
    free(del);
}

void traverse() {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

int main() {
    insertAtBeginning(10);
    insertAtEnd(20);
    insertAtEnd(30);
    traverse();
    if (head != NULL && head->next != NULL) {
        deleteNode(head->next); // Delete the node with 20
    }
    traverse();
    return 0;
}
```

---

## Time and Space Complexity

| Operation | Time Complexity |
| :--- | :--- |
| **Access (by index)** | $O(N)$ |
| **Search (by value)** | $O(N)$ |
| **Insertion (at Head)** | $O(1)$ |
| **Insertion (at Tail)** | $O(N)$ (or $O(1)$ if tail pointer maintained) |
| **Deletion (given node)** | $O(1)$ |

**Space Complexity:** $O(N)$ for $N$ elements. Each node requires more memory than a singly linked list because of the extra `prev` pointer.

---

## Practical Examples and Use Cases
- **Browser History:** The "Back" and "Forward" buttons in a web browser are perfectly modeled by a doubly linked list.
- **Music Players:** "Next Song" and "Previous Song" functionality in playlists.
- **Undo/Redo Functionality:** Software applications maintaining state changes often use a DLL to step back and forth through history.
- **LRU Cache:** The Least Recently Used cache algorithm relies heavily on a Hash Map combined with a Doubly Linked List for $O(1)$ updates and evictions.