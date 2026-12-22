**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Circular queue, Double-ended queue (Deque)

## Introduction to Advanced Queues
While a standard Linear Queue operates on a strictly First-In-First-Out (FIFO) basis, it suffers from a major limitation: once an element is dequeued, the space left behind at the front cannot be reused until the entire queue is reset. To solve this and add more flexibility, advanced queue variations like Circular Queues and Double-Ended Queues (Deques) were created.

---

## 1. Circular Queue

### Definition
A **Circular Queue** is a linear data structure that operates on FIFO principle, but the last position is connected back to the first position to make a circle. It is also known as a **Ring Buffer**.

### Importance
It perfectly solves the memory wastage problem of a standard array-based linear queue. When the `rear` reaches the end of the array, it can wrap around to the beginning if there is empty space left by previous `dequeue` operations.

### Key Concepts & Operations
- **Front:** Points to the first element.
- **Rear:** Points to the last inserted element.
- **Enqueue:** Insert an element. Calculate new rear using modulo arithmetic: `rear = (rear + 1) % capacity`.
- **Dequeue:** Remove an element. Calculate new front using: `front = (front + 1) % capacity`.

### Algorithm for Enqueue (Insertion)
1. Check if the queue is full: `(rear + 1) % capacity == front`.
   - If true, return "Queue Overflow".
2. If the queue is empty (`front == -1`), set `front = 0`, `rear = 0`.
3. Else, update `rear = (rear + 1) % capacity`.
4. Insert the value at `queue[rear]`.

### Algorithm for Dequeue (Deletion)
1. Check if the queue is empty: `front == -1`.
   - If true, return "Queue Underflow".
2. Store the value at `queue[front]`.
3. If `front == rear` (only one element was present), reset the queue: `front = -1`, `rear = -1`.
4. Else, update `front = (front + 1) % capacity`.

### C Implementation of Circular Queue

```c
#include <stdio.h>
#define SIZE 5

int queue[SIZE];
int front = -1;
int rear = -1;

void enqueue(int value) {
    if ((rear + 1) % SIZE == front) {
        printf("Queue is Full\n");
    } else {
        if (front == -1) front = 0;
        rear = (rear + 1) % SIZE;
        queue[rear] = value;
    }
}

int dequeue() {
    if (front == -1) {
        printf("Queue is Empty\n");
        return -1;
    } else {
        int val = queue[front];
        if (front == rear) {
            front = -1;
            rear = -1;
        } else {
            front = (front + 1) % SIZE;
        }
        return val;
    }
}

int main() {
    enqueue(10);
    enqueue(20);
    enqueue(30);
    printf("Dequeued: %d\n", dequeue());
    enqueue(40);
    return 0;
}
```

---

## 2. Double-Ended Queue (Deque)

### Definition
A **Deque** (pronounced "deck") is a generalized version of a queue that allows insertion and deletion of elements from **both ends** (front and rear). It does not strictly adhere to FIFO.

### Types of Deques
1. **Input Restricted Deque:** Insertion is allowed at only one end, but deletion is allowed at both ends.
2. **Output Restricted Deque:** Deletion is allowed at only one end, but insertion is allowed at both ends.

### Key Operations
- **insertFront():** Adds an element at the front.
- **insertLast():** Adds an element at the rear.
- **deleteFront():** Removes an element from the front.
- **deleteLast():** Removes an element from the rear.

### Implementation Note
Deques are most commonly implemented using Doubly Linked Lists or Circular Arrays. A Circular Array implementation allows $O(1)$ time complexity for all operations at both ends.

### C Implementation of Deque (Using Doubly Linked List)

```c
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *prev, *next;
};

struct Node *front = NULL, *rear = NULL;

void insertFront(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->prev = NULL;
    newNode->next = front;
    if (front == NULL) rear = newNode;
    else front->prev = newNode;
    front = newNode;
}

void insertLast(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    newNode->prev = rear;
    if (rear == NULL) front = newNode;
    else rear->next = newNode;
    rear = newNode;
}

void deleteFront() {
    if (front == NULL) return;
    struct Node* temp = front;
    front = front->next;
    if (front == NULL) rear = NULL;
    else front->prev = NULL;
    free(temp);
}

void deleteLast() {
    if (rear == NULL) return;
    struct Node* temp = rear;
    rear = rear->prev;
    if (rear == NULL) front = NULL;
    else rear->next = NULL;
    free(temp);
}
```

---

## Time and Space Complexity
For both Circular Queue and Deque (when implemented with an array or doubly linked list):
- **Time Complexity:** 
  - Enqueue / Insert: $O(1)$
  - Dequeue / Delete: $O(1)$
- **Space Complexity:** $O(N)$ where $N$ is the maximum capacity of the queue.

## Practical Examples and Use Cases

### Circular Queue Use Cases
- **CPU Scheduling:** Round-robin scheduling algorithms use a circular queue to give time slices to different processes.
- **Memory Management:** Buffers in routers, disk scheduling, and streaming media (audio/video buffering).

### Deque Use Cases
- **Undo/Redo Operations:** Storing states where the oldest states might need to be dropped from one end while adding new states at the other.
- **Browser History:** Managing URLs visited.
- **Palindrome Checking:** Reading strings from both ends simultaneously.
- **A-Steal Job Scheduling:** Used in multiprocessor systems where processors can "steal" jobs from the back of other processors' deques.
