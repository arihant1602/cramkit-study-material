---
title: "Bounded Buffer Producer Consumer Problem"
summary: "Solving the bounded buffer with three semaphores, why the order of waits matters, a trace of the counts, and a pthread program."
---

# Bounded Buffer Producer Consumer Problem

Producers put items into a buffer of $n$ slots and consumers take them out. Rules:

- do not insert into a **full** buffer,
- do not remove from an **empty** buffer,
- do not let two update the buffer at once.

---

## 1. The Semaphores

| Semaphore | Initial | Counts |
| :--- | :---: | :--- |
| `mutex` | 1 | access to the buffer |
| `empty` | n | free slots |
| `full` | 0 | filled slots |

## 2. The Solution

```text
Producer:                       Consumer:
  produce item                    wait(full);
  wait(empty);                    wait(mutex);
  wait(mutex);                      remove item from buffer
    add item to buffer            signal(mutex);
  signal(mutex);                  signal(empty);
  signal(full);                   consume item
```

Invariant when no one is in the middle of an operation: `empty + full = n`.

```mermaid
flowchart LR
    P["Producer"] -->|"wait empty"| B["Buffer of n slots, guarded by mutex"]
    B -->|"signal full"| C["Consumer"]
    C -->|"signal empty"| P
```

---

## 3. Why Order Matters

Swap the two waits in the producer:

```text
wait(mutex);   // holds the buffer
wait(empty);   // buffer full: blocks while holding mutex
```

The consumer then does `wait(full)` and `wait(mutex)`, and blocks on `mutex`. **Deadlock.** Take the counting semaphore first, the mutex second. The order of the two `signal` calls cannot cause deadlock.

---

## 4. Worked Trace: buffer of size 3

| Step | empty | full | Items in buffer |
|:---:|:---:|:---:|:---:|
| start | 3 | 0 | 0 |
| produce one item | 2 | 1 | 1 |
| produce one item | 1 | 2 | 2 |
| consume one item | 2 | 1 | 1 |
| produce one item | 1 | 2 | 2 |
| produce one item | 0 | 3 | 3 |
| producer: wait(empty) blocks | 0 | 3 | 3 |
| consume one item | 1 | 2 | 2 |
| consume one item | 2 | 1 | 1 |
| consume one item | 3 | 0 | 0 |
| consumer: wait(full) blocks | 3 | 0 | 0 |

In the last rows the consumer finds nothing left and would block.

---

## 5. Program

One producer sends 1 to 20 through a 3 slot circular buffer.

```c
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

#define SIZE 3
#define ITEMS 20

static int buf[SIZE], in = 0, out = 0;
static sem_t empty, full, mutex;
static int produced_sum = 0, consumed_sum = 0, max_used = 0, used = 0;

static void *producer(void *x) {
    (void)x;
    for (int i = 1; i <= ITEMS; i++) {
        sem_wait(&empty);
        sem_wait(&mutex);
        buf[in] = i;
        in = (in + 1) % SIZE;
        if (++used > max_used) max_used = used;
        produced_sum += i;
        sem_post(&mutex);
        sem_post(&full);
    }
    return NULL;
}

static void *consumer(void *x) {
    (void)x;
    for (int i = 0; i < ITEMS; i++) {
        sem_wait(&full);
        sem_wait(&mutex);
        consumed_sum += buf[out];
        out = (out + 1) % SIZE;
        used--;
        sem_post(&mutex);
        sem_post(&empty);
    }
    return NULL;
}

int main(void) {
    sem_init(&empty, 0, SIZE);
    sem_init(&full, 0, 0);
    sem_init(&mutex, 0, 1);
    pthread_t p, c;
    pthread_create(&p, NULL, producer, NULL);
    pthread_create(&c, NULL, consumer, NULL);
    pthread_join(p, NULL);
    pthread_join(c, NULL);
    printf("produced sum = %d\nconsumed sum = %d\n", produced_sum, consumed_sum);
    printf("buffer never exceeded size: %s\n", max_used <= SIZE ? "yes" : "no");
    sem_destroy(&empty);
    sem_destroy(&full);
    sem_destroy(&mutex);
    return 0;
}
```

Output:

```text
produced sum = 210
consumed sum = 210
buffer never exceeded size: yes
```

$1 + 2 + \dots + 20 = 210$, so nothing was lost or duplicated.

The circular buffer uses `in = (in + 1) % SIZE` and `out = (out + 1) % SIZE`.

---

## 6. Variation: several producers and consumers

The same code works, because `mutex` protects `in` and `out`. With exactly one producer and one consumer the mutex can be dropped in this circular buffer design, since each index has a single writer (given proper memory ordering through the semaphores).

---

## Common Mistakes

- **Swapping the waits.** Deadlock.
- **Initialising `full` to n** instead of 0.
- **Using only a mutex.** Then the producer must spin to check for space.
- **Forgetting the circular wrap** with `% n`.

---

## Exam notes

**Memorise**

- `mutex = 1`, `empty = n`, `full = 0`.
- Producer: wait(empty), wait(mutex), add, signal(mutex), signal(full).

**Likely questions**

1. **Why are two counting semaphores needed?**
   - One blocks producers when full, one blocks consumers when empty.

2. **What happens if wait(mutex) comes first?**
   - Deadlock when the buffer is full (or empty, for the consumer).

3. **After 5 produces and 2 consumes with n = 8, what are the counts?**
   - `full = 3`, `empty = 5`.
