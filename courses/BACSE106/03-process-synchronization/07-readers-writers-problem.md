---
title: "Readers Writers Problem"
summary: "Allowing many readers or one writer, the first readers-writers solution, the writer preference variant, traces and a pthread program."
---

# Readers Writers Problem

Shared data is used by **readers** (only look) and **writers** (change it).

- Many readers may read together.
- A writer needs exclusive access.

| | Reader present | Writer present |
| :--- | :---: | :---: |
| New reader | allowed | not allowed |
| New writer | not allowed | not allowed |

---

## 1. First Readers-Writers Solution (readers preference)

Shared: `rw_mutex = 1`, `mutex = 1`, `read_count = 0`.

```text
Writer:                     Reader:
  wait(rw_mutex);             wait(mutex);
    write                     read_count++;
  signal(rw_mutex);           if (read_count == 1) wait(rw_mutex);
                              signal(mutex);
                                 read
                              wait(mutex);
                              read_count--;
                              if (read_count == 0) signal(rw_mutex);
                              signal(mutex);
```

- The **first** reader locks writers out. The **last** reader lets them in.
- `mutex` protects `read_count`.
- **Writers can starve** if readers keep arriving.

---

## 2. Worked Trace

R1, then W1, then R2 arrive. R1 finishes, then R2.

| Step | Event | read_count | rw_mutex held by | Who waits |
| :---: | :--- | :---: | :--- | :--- |
| 1 | R1 enters | 1 | readers | |
| 2 | W1 arrives | 1 | readers | W1 |
| 3 | R2 enters | 2 | readers | W1 |
| 4 | R1 leaves | 1 | readers | W1 |
| 5 | R2 leaves | 0 | W1 | |

R2 overtook W1 although it arrived later.

---

## 3. Writers Preference (second problem)

Once a writer waits, no new reader may start. One standard solution adds `write_count`, two more mutexes and a `read_try` gate. A simpler fair method uses a **turnstile**:

```text
Writer:                  Reader:
  wait(turnstile);         wait(turnstile);
  wait(rw_mutex);          signal(turnstile);
  signal(turnstile);       ...then the reader entry code of section 1
    write
  signal(rw_mutex);
```

A waiting writer holds the turnstile, so later readers queue behind it. With FIFO semaphores nobody starves.

For the same arrivals: R1 reads, W1 takes the turnstile and waits, R2 blocks on the turnstile, R1 leaves, W1 writes, then R2 reads.

---

## 4. Program

Writers update two variables that must stay equal. A reader checks that they are.

```c
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

static sem_t mutex, wrt;
static int readers = 0;
static int a = 0, b = 0;           /* invariant for a reader: a == b */
static int torn = 0;

static void *reader(void *x) {
    (void)x;
    for (int i = 0; i < 1000; i++) {
        sem_wait(&mutex);
        if (++readers == 1) sem_wait(&wrt);     /* first reader locks writers out */
        sem_post(&mutex);

        int bad = (a != b);                     /* many readers may be here */

        sem_wait(&mutex);
        torn += bad;
        if (--readers == 0) sem_post(&wrt);     /* last reader lets writers in */
        sem_post(&mutex);
    }
    return NULL;
}

static void *writer(void *x) {
    (void)x;
    for (int i = 0; i < 500; i++) {
        sem_wait(&wrt);
        a++;
        sched_yield();
        b++;
        sem_post(&wrt);
    }
    return NULL;
}

int main(void) {
    sem_init(&mutex, 0, 1);
    sem_init(&wrt, 0, 1);
    pthread_t r[3], w[2];
    for (int i = 0; i < 3; i++) pthread_create(&r[i], NULL, reader, NULL);
    for (int i = 0; i < 2; i++) pthread_create(&w[i], NULL, writer, NULL);
    for (int i = 0; i < 3; i++) pthread_join(r[i], NULL);
    for (int i = 0; i < 2; i++) pthread_join(w[i], NULL);
    printf("a = %d, b = %d, inconsistent reads = %d\n", a, b, torn);
    sem_destroy(&mutex);
    sem_destroy(&wrt);
    return 0;
}
```

Output:

```text
a = 1000, b = 1000, inconsistent reads = 0
```

Zero inconsistent reads shows that no reader ran during a write in this run.

Ready made form: `pthread_rwlock_t` with `rdlock`, `wrlock` and `unlock`.

---

## 5. When Reader-Writer Locks Help

- Reads are much more frequent than writes.
- It is easy to tell readers from writers.
- The critical section is long enough to pay for the extra bookkeeping.

---

## Common Mistakes

- **Every reader doing `wait(rw_mutex)`.** Then only one reader at a time.
- **Testing `read_count` without `mutex`.**
- **Saying the first solution is fair.** Writers can starve.
- **Releasing `rw_mutex` when any reader leaves.** Only the last one.

---

## Exam notes

**Memorise**

- First reader locks, last reader unlocks.
- Two semaphores and `read_count`.

**Likely questions**

1. **Which can starve in the first solution?**
   - Writers.

2. **Why is `mutex` needed?**
   - `read_count` updates and tests must be atomic.

3. **Where do waiting readers queue while a writer is writing?**
   - The first on `rw_mutex`, the rest on `mutex`.

4. **How can writer starvation be prevented?**
   - A turnstile or writer preference.
