---
title: "Petersons Solution and the Bakery Algorithm"
summary: "Software solutions for two and for n processes, with correctness arguments, a ticket trace, C programs and the memory ordering caveat."
---

# Petersons Solution and the Bakery Algorithm

Both are **software only** solutions to the critical section problem. Peterson's handles **two** processes. Lamport's Bakery handles **n**.

---

## 1. Peterson's Solution

Shared: `flag[2]` (who wants in) and `turn` (who must give way).

```text
flag[i] = true;                  // I want to enter
turn = j;                        // you first
while (flag[j] && turn == j) ;   // wait
    critical section
flag[i] = false;
```

### Proof

- **Mutual exclusion:** suppose both are inside. Both flags are then true. Each process wrote `turn` before testing, and one of the two writes came **later**. Say P1 wrote later, so `turn = 0`. P1 then tests after its own write: `flag[0]` is true (P0 set it before its earlier write of `turn`) and `turn == 0`. So P1 must keep waiting, which contradicts P1 being inside. The case where P0 wrote later is the same with the roles exchanged.
- **Progress:** if $P_j$ does not want to enter, `flag[j]` is false and $P_i$ enters at once. If both want, `turn` picks exactly one.
- **Bounded waiting:** after $P_j$ leaves and tries again, it sets `turn = i`, so $P_i$ enters after **at most one** entry by $P_j$.

### Trace with both arriving together

| Step | P0 | P1 | flag | turn |
| :---: | :--- | :--- | :---: | :---: |
| 1 | flag[0] = true | | T, F | 0 |
| 2 | | flag[1] = true | T, T | 0 |
| 3 | turn = 1 | | T, T | 1 |
| 4 | | turn = 0 | T, T | 0 |
| 5 | test `flag[1] && turn == 1` is false: **enters** | | T, T | 0 |
| 6 | | test `flag[0] && turn == 0` is true: waits | T, T | 0 |
| 7 | flag[0] = false | | F, T | 0 |
| 8 | | test is false: **enters** | F, T | 0 |

The initial value of `turn` is 0 here.

> [!IMPORTANT]
> Modern compilers and CPUs reorder memory operations, so plain variables can break Peterson's algorithm. The program uses C11 atomics, whose default ordering is sequentially consistent.

```c
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

#define N 100000
static atomic_int flag[2], turn;
static long counter = 0;

static void lock(int me) {
    int other = 1 - me;
    atomic_store(&flag[me], 1);         /* I want to enter */
    atomic_store(&turn, other);         /* but you go first */
    while (atomic_load(&flag[other]) && atomic_load(&turn) == other)
        sched_yield();
}

static void unlock(int me) { atomic_store(&flag[me], 0); }

static void *worker(void *arg) {
    int me = *(int *)arg;
    for (int i = 0; i < N; i++) {
        lock(me);
        counter++;                      /* critical section */
        unlock(me);
    }
    return NULL;
}

int main(void) {
    pthread_t t[2];
    int id[2] = {0, 1};
    for (int i = 0; i < 2; i++) pthread_create(&t[i], NULL, worker, &id[i]);
    for (int i = 0; i < 2; i++) pthread_join(t[i], NULL);
    printf("counter = %ld (expected %d)\n", counter, 2 * N);
    return 0;
}
```

Output:

```text
counter = 200000 (expected 200000)
```

---

## 2. Bakery Algorithm

Like taking a numbered ticket. The smallest ticket is served first. Two processes can get the **same** number, so ties are broken by process ID.

Order pairs as $(a, i) < (b, j)$ if $a < b$, or $a = b$ and $i < j$.

```text
choosing[i] = true;
number[i] = 1 + max(number[0..n-1]);
choosing[i] = false;
for (j = 0; j < n; j++) {
    while (choosing[j]) ;
    while (number[j] != 0 && (number[j], j) < (number[i], i)) ;
}
    critical section
number[i] = 0;
```

- `choosing[j]` stops us comparing with a ticket that is still being written.
- `number = 0` means not interested.

### Worked trace

P0, P2 and P1 take tickets. P0 and P2 read the maximum at the same moment.

| Event | number[0] | number[1] | number[2] |
| :--- | :---: | :---: | :---: |
| start | 0 | 0 | 0 |
| P0 and P2 both see max 0 | 1 | 0 | 1 |
| P1 arrives, sees max 1 | 1 | 2 | 1 |
| P0 enters: (1,0) is smallest | 1 | 2 | 1 |
| P0 leaves | 0 | 2 | 1 |
| P2 enters: (1,2) before (2,1) | 0 | 2 | 1 |
| P2 leaves | 0 | 2 | 0 |
| P1 enters | 0 | 2 | 0 |

### Properties

- Mutual exclusion and progress hold.
- **Bounded waiting:** it is first come first served by ticket, so a process waits for at most $n - 1$ others.
- Drawback: ticket numbers can grow without limit, and every entry reads all $n$ entries.

```c
#include <pthread.h>
#include <stdatomic.h>
#include <stdio.h>

#define THREADS 3
#define ROUNDS 2000
static atomic_int choosing[THREADS], number[THREADS];
static long counter = 0;

static void lock(int i) {
    atomic_store(&choosing[i], 1);
    int max = 0;
    for (int k = 0; k < THREADS; k++) {
        int n = atomic_load(&number[k]);
        if (n > max) max = n;
    }
    atomic_store(&number[i], max + 1);          /* take a ticket */
    atomic_store(&choosing[i], 0);
    for (int j = 0; j < THREADS; j++) {
        while (atomic_load(&choosing[j])) sched_yield();
        while (1) {
            int nj = atomic_load(&number[j]), ni = atomic_load(&number[i]);
            if (nj == 0 || nj > ni || (nj == ni && j >= i)) break;
            sched_yield();
        }
    }
}

static void unlock(int i) { atomic_store(&number[i], 0); }

static void *worker(void *arg) {
    int me = *(int *)arg;
    for (int r = 0; r < ROUNDS; r++) {
        lock(me);
        counter++;
        unlock(me);
    }
    return NULL;
}

int main(void) {
    pthread_t t[THREADS];
    int id[THREADS];
    for (int i = 0; i < THREADS; i++) {
        id[i] = i;
        pthread_create(&t[i], NULL, worker, &id[i]);
    }
    for (int i = 0; i < THREADS; i++) pthread_join(t[i], NULL);
    printf("counter = %ld (expected %d)\n", counter, THREADS * ROUNDS);
    return 0;
}
```

Output:

```text
counter = 6000 (expected 6000)
```

---

## 3. Comparison

| Point | Peterson | Bakery |
| :--- | :--- | :--- |
| Processes | 2 | n |
| Variables | 2 flags, 1 turn | choosing[n], number[n] |
| Ordering | turn | ticket, then ID |
| Waiting | busy | busy |

---

## Common Mistakes

- **Writing `turn = i`** in Peterson. You must give way: `turn = j`.
- **Omitting `choosing[]`.** Mutual exclusion can then fail.
- **Ignoring the tie on equal tickets.**
- **Saying these are used in real kernels as they stand.** Real locks use hardware instructions.

---

## Exam notes

**Memorise**

- Peterson's entry code, both lines before the loop.
- Bakery ticket rule and pair comparison.

**Likely questions**

1. **Why does Peterson's need `turn` and `flag`?**
   - `flag` shows interest, `turn` breaks the tie.

2. **What is the bound on waiting in Peterson's?**
   - One entry by the other process.

3. **Why is `choosing` needed?**
   - To wait until the other process has finished picking its number.

4. **Both are busy waiting solutions. What does that mean?**
   - They loop, using CPU, while waiting.
