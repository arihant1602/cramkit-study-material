---
title: "Hardware Synchronization and Mutex Locks"
summary: "Atomic test-and-set and swap instructions, locks built from them, bounded waiting, mutex locks, spinlocks and C programs."
---

# Hardware Synchronization and Mutex Locks

Hardware gives **atomic** instructions: they run completely, without any other access in between. Locks are built on them.

A **memory barrier** (fence) forces earlier memory writes to be visible before later ones.

---

## 1. Test-and-Set

```c
/* not runnable: describes one atomic hardware instruction */
bool test_and_set(bool *target) {
    bool old = *target;
    *target = true;
    return old;
}
```

Lock built from it:

```text
while (test_and_set(&lock)) ;   // spin while someone holds it
    critical section
lock = false;
```

If the lock was free, the call returns false and sets it in one step.

## 2. Swap (Exchange)

```c
/* not runnable: describes one atomic hardware instruction */
void swap(bool *a, bool *b) { bool t = *a; *a = *b; *b = t; }
```

```text
key = true;
while (key == true) swap(&lock, &key);
    critical section
lock = false;
```

**Compare-and-swap** (`CAS(value, expected, new)`) writes `new` only if `*value == expected`, and returns the old value. x86 `cmpxchg` is such an instruction.

### Trace with test-and-set

| Step | Action | Returns | lock |
| :---: | :--- | :---: | :---: |
| 1 | P0 calls TAS | false | true |
| 2 | P1 calls TAS | true, spins | true |
| 3 | P0 sets lock = false | | false |
| 4 | P1 calls TAS | false, enters | true |

---

## 3. Both in One Program

```c
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

#define THREADS 4
#define ROUNDS 20000

static atomic_flag tas_lock = ATOMIC_FLAG_INIT;
static atomic_int swap_lock = 0;
static long c1 = 0, c2 = 0;

static void *worker(void *arg) {
    (void)arg;
    for (int i = 0; i < ROUNDS; i++) {
        /* test-and-set: set the flag, returns the old value */
        while (atomic_flag_test_and_set(&tas_lock)) sched_yield();
        c1++;
        atomic_flag_clear(&tas_lock);

        /* swap: exchange my 'true' with the lock until I get 'false' */
        int key = 1;
        while (key) {
            key = atomic_exchange(&swap_lock, 1);
            if (key) sched_yield();
        }
        c2++;
        atomic_store(&swap_lock, 0);
    }
    return NULL;
}

int main(void) {
    pthread_t t[THREADS];
    for (int i = 0; i < THREADS; i++) pthread_create(&t[i], NULL, worker, NULL);
    for (int i = 0; i < THREADS; i++) pthread_join(t[i], NULL);
    printf("test-and-set lock: %ld\n", c1);
    printf("swap lock:         %ld\n", c2);
    printf("expected:          %d\n", THREADS * ROUNDS);
    return 0;
}
```

Output:

```text
test-and-set lock: 80000
swap lock:         80000
expected:          80000
```

`atomic_flag_test_and_set` is test-and-set. `atomic_exchange` is swap.

---

## 4. Bounded Waiting

The simple locks above give mutual exclusion and progress, but a process can be unlucky for ever. This version fixes it with a `waiting[]` array.

```text
waiting[i] = true;
key = true;
while (waiting[i] && key) key = test_and_set(&lock);
waiting[i] = false;
    critical section
j = (i + 1) % n;
while ((j != i) && !waiting[j]) j = (j + 1) % n;
if (j == i) lock = false;
else waiting[j] = false;     // hand over to j
```

The exit scans in cyclic order, so any waiting process enters within $n - 1$ turns.

---

## 5. Mutex Locks

A **mutex** (mutual exclusion lock) has `acquire()` and `release()`. The thread that locks it must unlock it.

| Kind | Waiting | Use when |
| :--- | :--- | :--- |
| Spinlock | busy loop | wait is shorter than two context switches, multiprocessor |
| Blocking mutex | sleeps in a queue | wait may be long |

### Worked example: spin or sleep?

A context switch costs 5 microseconds, so sleeping and waking costs about 10.

| Expected lock hold time | Spin cost | Sleep cost | Better |
| :---: | :---: | :---: | :--- |
| 2 microseconds | 2 | 10 | spin |
| 500 microseconds | 500 | 10 | sleep |

```c
#include <pthread.h>
#include <stdio.h>

#define N 1000000
static long counter = 0;
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;

static void *add(void *arg) {
    (void)arg;
    for (int i = 0; i < N; i++) {
        pthread_mutex_lock(&m);
        counter++;
        pthread_mutex_unlock(&m);
    }
    return NULL;
}

int main(void) {
    pthread_t a, b;
    pthread_create(&a, NULL, add, NULL);
    pthread_create(&b, NULL, add, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("expected %d, got %ld\n", 2 * N, counter);
    return 0;
}
```

Output:

```text
expected 2000000, got 2000000
```

The same counter that failed in the race condition topic is now exact.

---

## 6. Priority Inversion

A low priority thread holds a lock that a high priority thread needs, and a medium priority thread preempts the low one. The high priority thread waits for the medium one. The fix is **priority inheritance**: the holder temporarily gets the waiter's priority.

---

## Common Mistakes

- **Thinking TAS returns the new value.** It returns the old.
- **Unlocking a mutex owned by another thread.**
- **Spinning on a single CPU** without yielding: the holder cannot run.
- **"Atomic instructions give bounded waiting."** They do not by themselves.

---

## Exam notes

**Memorise**

- TAS and swap definitions and their lock loops.
- Spinlock against blocking lock.

**Likely questions**

1. **Why must test-and-set be atomic?**
   - Otherwise two processes could both read false.

2. **Disadvantage of a spinlock?**
   - Wastes CPU while waiting.

3. **What is priority inversion?**
   - A high priority task blocked by a lower priority one indirectly.

4. **Difference between a mutex and a binary semaphore?**
   - A mutex has an owner. A semaphore can be signalled by any process.
