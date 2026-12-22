---
title: "Monitors"
summary: "The monitor construct, condition variables, signal and wait semantics, a resource allocator monitor, and a bounded buffer with a mutex and condition variables."
---

# Monitors

A **monitor** is a high level synchronisation construct: shared data, the procedures that use it, and initialisation code, packaged together so that **only one process is active inside at a time**.

The programmer no longer writes `wait(mutex)` and `signal(mutex)` by hand, so fewer mistakes are possible.

```text
monitor name {
    shared variables;
    condition x, y;
    procedure P1(...) { ... }
    procedure P2(...) { ... }
    initialisation code
}
```

```mermaid
flowchart TB
    E["Entry queue"] --> M["Inside the monitor: one active process"]
    M -->|"x.wait"| X["Queue of condition x"]
    X -->|"x.signal"| M
    M --> O["Leave"]
```

---

## 1. Condition Variables

| Operation | Effect |
| :--- | :--- |
| `x.wait()` | caller sleeps and **releases the monitor** |
| `x.signal()` | wakes one waiter on `x`. If none, **nothing happens** |

A condition variable has **no value**. This differs from a semaphore, where a `signal` is remembered.

### Who runs after signal?

| Style | Behaviour |
| :--- | :--- |
| Signal and wait (Hoare) | signaller waits, the woken process runs at once |
| Signal and continue (Mesa) | signaller keeps running, waiter runs later |

With Mesa style (used by Pthreads and Java) the condition may no longer hold on waking, so test it in a `while` loop. POSIX also allows spurious wake-ups.

---

## 2. Example: single resource allocator

```text
monitor ResourceAllocator {
    bool busy = false;
    condition x;
    acquire(time) { if (busy) x.wait(time); busy = true; }
    release()     { busy = false; x.signal(); }
}
```

`x.wait(c)` is a **conditional wait**: the waiter with the smallest `c` is woken first.

Requests arriving while busy, with expected times 30, 10 and 20, are served in the order **10, 20, 30**.

---

## 3. Bounded Buffer in C

C has no monitor keyword. A structure with a mutex and condition variables gives the same discipline.

```c
#include <pthread.h>
#include <stdio.h>

#define SIZE 2
/* the "monitor": data, one lock, condition variables */
static struct {
    pthread_mutex_t lock;
    pthread_cond_t not_full, not_empty;
    int item[SIZE], count, in, out;
} bb = { PTHREAD_MUTEX_INITIALIZER, PTHREAD_COND_INITIALIZER,
         PTHREAD_COND_INITIALIZER, {0}, 0, 0, 0 };

static void insert(int v) {
    pthread_mutex_lock(&bb.lock);
    while (bb.count == SIZE)                       /* re-check after waking */
        pthread_cond_wait(&bb.not_full, &bb.lock); /* releases the lock */
    bb.item[bb.in] = v;
    bb.in = (bb.in + 1) % SIZE;
    bb.count++;
    pthread_cond_signal(&bb.not_empty);
    pthread_mutex_unlock(&bb.lock);
}

static int remove_item(void) {
    pthread_mutex_lock(&bb.lock);
    while (bb.count == 0)
        pthread_cond_wait(&bb.not_empty, &bb.lock);
    int v = bb.item[bb.out];
    bb.out = (bb.out + 1) % SIZE;
    bb.count--;
    pthread_cond_signal(&bb.not_full);
    pthread_mutex_unlock(&bb.lock);
    return v;
}

static void *producer(void *x) {
    (void)x;
    for (int i = 1; i <= 6; i++) insert(i * 10);
    insert(-1);                                    /* end marker */
    return NULL;
}

int main(void) {
    pthread_t p;
    pthread_create(&p, NULL, producer, NULL);
    for (int v; (v = remove_item()) != -1; )
        printf("consumed %d\n", v);
    pthread_join(p, NULL);
    return 0;
}
```

Output:

```text
consumed 10
consumed 20
consumed 30
consumed 40
consumed 50
consumed 60
```

---

## 4. Monitor with Semaphores (idea)

A monitor can be implemented with `mutex = 1` for entry, `next = 0` with `next_count` for signallers who wait, and for each condition a semaphore with a count of waiters.

---

## 5. Semaphores Against Monitors

| Point | Semaphore | Monitor |
| :--- | :--- | :--- |
| Level | low | high |
| Mutual exclusion | programmer codes it | automatic |
| Signal with no waiter | remembered | lost |
| Error risk | higher | lower |

### Second example: signal is lost

| Order | Semaphore (starts 0) | Condition variable |
| :--- | :--- | :--- |
| signal first, then wait | wait returns at once | wait sleeps, the signal is gone |

So a condition variable must always be paired with a **state variable** that is checked.

---

## Common Mistakes

- **`if` instead of `while`** around `pthread_cond_wait`.
- **Calling `pthread_cond_wait` without holding the mutex.**
- **Thinking `signal` is stored.**
- **Assuming a monitor cannot deadlock.** Nested monitor calls or wrong conditions still can.

---

## Exam notes

**Memorise**

- One active process inside.
- `wait` releases the monitor. `signal` with no waiter does nothing.
- Hoare against Mesa.

**Likely questions**

1. **How is a condition variable different from a semaphore?**
   - No stored count.

2. **Why use a while loop?**
   - The condition can change before the woken thread runs.

3. **What does a monitor guarantee automatically?**
   - Mutual exclusion among its procedures.

4. **What is conditional wait?**
   - `wait` with a priority number deciding who wakes first.
