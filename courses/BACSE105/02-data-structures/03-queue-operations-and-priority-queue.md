**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Queue operations, Priority Queue

## Introduction to Queues
A **Queue** is a linear data structure that strictly follows the **First-In-First-Out (FIFO)** principle. Imagine a line of people waiting at a ticket counter: the first person to get in line is the first person to receive a ticket and leave.

Elements are added at one end, called the **Rear**, and removed from the other end, called the **Front**.

---

## 1. Standard Queue Operations

A standard queue supports the following primary operations:

### Enqueue
Adding an element to the **Rear** of the queue.
- If using an array, check for overflow. If not full, increment the `rear` index and place the data there.
- **Time Complexity:** $O(1)$

### Dequeue
Removing an element from the **Front** of the queue.
- Check for underflow (empty queue). If not empty, retrieve the element at the `front` index and increment `front`.
- **Time Complexity:** $O(1)$

### Peek / Front
Returning the value of the element at the front without removing it.
- **Time Complexity:** $O(1)$

### IsEmpty
Checking if the queue contains no elements (`front > rear` in arrays, or `head == null` in linked lists).
- **Time Complexity:** $O(1)$

### C Implementation of Standard Queue

```c
#include <stdio.h>
#define MAX 100

int queue[MAX];
int front = -1;
int rear = -1;

void enqueue(int value) {
    if (rear == MAX - 1) {
        printf("Queue Overflow\n");
    } else {
        if (front == -1) front = 0;
        queue[++rear] = value;
    }
}

int dequeue() {
    if (front == -1 || front > rear) {
        printf("Queue Underflow\n");
        return -1;
    } else {
        return queue[front++];
    }
}

int peek() {
    if (front == -1 || front > rear) {
        printf("Queue is Empty\n");
        return -1;
    } else {
        return queue[front];
    }
}

int isEmpty() {
    return (front == -1 || front > rear);
}

int main() {
    enqueue(10);
    enqueue(20);
    printf("Front element: %d\n", peek());
    printf("Dequeued: %d\n", dequeue());
    return 0;
}
```

---

## 2. Priority Queue

### Definition
A **Priority Queue** is a special type of queue where every element is associated with a **priority value**. Instead of purely FIFO, elements are dequeued based on their priority.
- If two elements have different priorities, the one with the higher priority is removed first.
- If two elements have the same priority, they are usually dequeued based on their order in the queue (FIFO).

### Implementations
While a priority queue can be implemented using an unsorted array or a linked list, those approaches result in $O(N)$ time for insertion or deletion. The most optimal way to implement a priority queue is using a **Binary Heap** (Max-Heap for highest priority first, Min-Heap for lowest priority first).

### Priority Queue Operations (Using a Binary Heap)

1. **Insert (Enqueue):**
   - Add the new element to the end of the heap (bottom level, left-most open space).
   - "Bubble up" (or heapify-up) the element by swapping it with its parent until the heap property is restored.
   - **Time Complexity:** $O(\log N)$

2. **Extract Max/Min (Dequeue):**
   - The element with the highest priority is always at the root of the heap.
   - Remove the root.
   - Replace the root with the last element in the heap.
   - "Bubble down" (or heapify-down) this new root by swapping it with its largest/smallest child until the heap property is restored.
   - **Time Complexity:** $O(\log N)$

3. **Peek:**
   - Simply return the root element of the heap.
   - **Time Complexity:** $O(1)$

### C Implementation of Priority Queue (Max-Heap)

```c
#include <stdio.h>

int heap[100];
int size = 0;

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void enqueue(int value) {
    heap[size] = value;
    int current = size;
    size++;
    while (current > 0 && heap[current] > heap[(current - 1) / 2]) {
        swap(&heap[current], &heap[(current - 1) / 2]);
        current = (current - 1) / 2;
    }
}

int dequeue() {
    if (size == 0) return -1;
    int root = heap[0];
    heap[0] = heap[size - 1];
    size--;
    int current = 0;
    while (current * 2 + 1 < size) {
        int largest = current * 2 + 1;
        if (current * 2 + 2 < size && heap[current * 2 + 2] > heap[largest]) {
            largest = current * 2 + 2;
        }
        if (heap[current] >= heap[largest]) break;
        swap(&heap[current], &heap[largest]);
        current = largest;
    }
    return root;
}
```

---

## Time and Space Complexity Summary

| Operation | Standard Queue | Priority Queue (Heap) |
| :--- | :--- | :--- |
| **Enqueue/Insert** | $O(1)$ | $O(\log N)$ |
| **Dequeue/Extract**| $O(1)$ | $O(\log N)$ |
| **Peek** | $O(1)$ | $O(1)$ |
| **Space** | $O(N)$ | $O(N)$ |

---

## Practical Examples and Use Cases

### Standard Queue Use Cases
- **Operating Systems:** Managing processes in the Ready Queue, waiting for CPU time.
- **Networking:** Print spooling queues, packet routing buffers in routers.
- **Asynchronous Data Transfer:** IO Buffers, pipes, file IO.

### Priority Queue Use Cases
- **Dijkstra's Algorithm & Prim's Algorithm:** Used extensively in finding the shortest path and minimum spanning tree in graphs.
- **Interrupt Handling:** OS interrupt handlers where a high-priority hardware interrupt must preempt lower-priority tasks.
- **Data Compression:** Huffman coding tree generation relies on extracting the two lowest frequency nodes.