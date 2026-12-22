---
title: "Semaphores"
summary: "Counting and binary semaphores, wait and signal with blocking queues, ordering and counting uses, and the dangers of deadlock and starvation."
---

# Semaphores

A **semaphore** $S$ is an integer changed only by two atomic operations (Dijkstra): `wait` (P) and `signal` (V).

---

## 1. Busy Waiting Definition

```text
wait(S)   { while (S <= 0) ; S--; }
signal(S) { S++; }
```

## 2. Blocking Definition

```text
wait(S) {
    S.value--;
    if (S.value < 0) { add this process to S.queue; block(); }
}
signal(S) {
    S.value++;
    if (S.value <= 0) { remove a process P from S.queue; wakeup(P); }
}
```

In this version a **negative value** means $\lvert S \rvert$ processes are waiting.

| Type | Values | Use |
| :--- | :--- | :--- |
| Binary | 0 or 1 | mutual exclusion |
| Counting | any count | pool of $n$ resources |

---

## 3. Worked Trace: binary use with three processes

$S = 1$, FIFO queue.

| Operation | S after | Queue | Effect |
|:---:|:---:|:---:|:---:|
| P1: wait(S) | 0 | empty | P1 enters |
| P2: wait(S) | -1 | P2 | P2 blocks |
| P3: wait(S) | -2 | P2, P3 | P3 blocks |
| P1: signal(S) | -1 | P3 | wakes P2 |
| P2: signal(S) | 0 | empty | wakes P3 |
| P3: signal(S) | 1 | empty | no one waiting |

## 4. Worked Example: counting

A semaphore starts at 7. Then 10 `wait` and 4 `signal` operations complete or are issued.

$$7 - 10 + 4 = 1$$

In the blocking definition the value is 1, so no process is waiting.

A second case: starting at 3, after 5 waits and no signals the value is $-2$: two processes are blocked.

---

## 5. Using Semaphores for Ordering

Make `S1` run before `S2` and `S2` before `S3`, using semaphores initialised to **0**.

```c
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

static sem_t done_a, done_b;

static void *t_c(void *x) { (void)x; sem_wait(&done_b); puts("S3 runs third");  return NULL; }
static void *t_b(void *x) { (void)x; sem_wait(&done_a); puts("S2 runs second"); sem_post(&done_b); return NULL; }
static void *t_a(void *x) { (void)x; puts("S1 runs first"); sem_post(&done_a);  return NULL; }

int main(void) {
    sem_init(&done_a, 0, 0);
    sem_init(&done_b, 0, 0);
    pthread_t c, b, a;
    pthread_create(&c, NULL, t_c, NULL);     /* started in the wrong order */
    pthread_create(&b, NULL, t_b, NULL);
    pthread_create(&a, NULL, t_a, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    pthread_join(c, NULL);
    sem_destroy(&done_a);
    sem_destroy(&done_b);
    return 0;
}
```

Output:

```text
S1 runs first
S2 runs second
S3 runs third
```

## 6. Unnamed POSIX Semaphores

| Call | Meaning |
| :--- | :--- |
| `sem_init(&s, 0, v)` | initialise to `v` (second argument 0 = shared between threads) |
| `sem_wait(&s)` | wait |
| `sem_post(&s)` | signal |
| `sem_destroy(&s)` | release |

Named semaphores (`sem_open`, `sem_unlink`) work between unrelated processes.

---

## 7. Problems

- **Deadlock:** P0 does `wait(S); wait(Q)` while P1 does `wait(Q); wait(S)`. Each holds one and waits for the other.
- **Starvation:** a process stays in the queue indefinitely, for example with LIFO order.
- **Misuse:** `signal` then `wait` gives no exclusion. `wait` twice blocks for ever. Omitting one breaks the protocol.

---

## Common Mistakes

- **Initialising a mutex semaphore to 0.** Everyone blocks.
- **Initialising an ordering semaphore to 1.** The order is not enforced.
- **Assuming FIFO wake-up.** The definition does not require it, though implementations usually aim to be fair.
- **Calling `signal` on a different semaphore** from the matching `wait`.

---

## Exam notes

**Memorise**

- wait decrements (may block), signal increments (may wake).
- Mutex starts at 1, ordering at 0, resource pool at $n$.

**Likely questions**

1. **What does a negative semaphore value mean?**
   - The number of blocked processes (blocking definition).

2. **How do semaphores avoid busy waiting?**
   - A blocked process is queued and sleeps until signalled.

3. **Give a deadlock example with two semaphores.**
   - Opposite acquisition order, as in section 7.

4. **Semaphore value 10, then 6 waits and 3 signals. Result?**
   - $10 - 6 + 3 = 7$.
