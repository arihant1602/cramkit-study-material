---
title: "Dining Philosophers Problem"
summary: "Five philosophers and five forks, why the naive solution deadlocks, three ways to fix it, and a semaphore program."
---

# Dining Philosophers Problem

Five philosophers sit at a round table. There is one fork (chopstick) between each pair. A philosopher thinks, gets hungry, needs **both** neighbouring forks to eat, then puts them down.

It models **several processes sharing several resources** without deadlock or starvation.

```mermaid
flowchart LR
    P0(("P0")) --- F1["fork 1"] --- P1(("P1")) --- F2["fork 2"] --- P2(("P2"))
    P2 --- F3["fork 3"] --- P3(("P3")) --- F4["fork 4"] --- P4(("P4"))
    P4 --- F0["fork 0"] --- P0
```

Philosopher $i$ uses forks $i$ and $(i+1) \bmod 5$.

---

## 1. Naive Solution

```text
wait(fork[i]);
wait(fork[(i + 1) % 5]);
    eat
signal(fork[i]);
signal(fork[(i + 1) % 5]);
```

### The deadlock

| Step | Event |
| :---: | :--- |
| 1 to 5 | every philosopher takes the left fork $i$ |
| 6 | every philosopher waits for fork $i+1$, held by the neighbour |

All four deadlock conditions hold, with a circular wait of length 5.

---

## 2. Fixes

| Fix | Condition broken |
| :--- | :--- |
| Allow at most 4 at the table | circular wait cannot close |
| Take both forks only if both are free (inside a critical section) | hold and wait |
| Asymmetry: odd takes left first, even takes right first | circular wait |
| Number forks, take lower number first | circular wait |

### Why 4 at the table works

4 philosophers need at most 8 fork grabs, but there are 5 forks. By the pigeonhole principle, at least one of the 4 can get two forks, eats, and releases.

### Ordering example

Philosopher 4 has forks 4 and 0. Under "lower first" it takes fork 0 before fork 4, so it competes with P0 for fork 0 first. At most four philosophers can then hold a first fork, and the cycle cannot form.

---

## 3. Program (limit of 4)

```c
#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>

#define N 5
#define MEALS 200

static sem_t fork_[N], room;
static int meals[N];

static void *philosopher(void *arg) {
    int i = *(int *)arg;
    for (int m = 0; m < MEALS; m++) {
        sem_wait(&room);                  /* at most N-1 at the table */
        sem_wait(&fork_[i]);
        sem_wait(&fork_[(i + 1) % N]);
        meals[i]++;                       /* eat */
        sem_post(&fork_[(i + 1) % N]);
        sem_post(&fork_[i]);
        sem_post(&room);
        sched_yield();                    /* think */
    }
    return NULL;
}

int main(void) {
    pthread_t t[N];
    int id[N];
    sem_init(&room, 0, N - 1);
    for (int i = 0; i < N; i++) sem_init(&fork_[i], 0, 1);
    for (int i = 0; i < N; i++) {
        id[i] = i;
        pthread_create(&t[i], NULL, philosopher, &id[i]);
    }
    for (int i = 0; i < N; i++) pthread_join(t[i], NULL);
    for (int i = 0; i < N; i++) printf("philosopher %d ate %d times\n", i, meals[i]);
    puts("no deadlock");
    for (int i = 0; i < N; i++) sem_destroy(&fork_[i]);
    sem_destroy(&room);
    return 0;
}
```

Output:

```text
philosopher 0 ate 200 times
philosopher 1 ate 200 times
philosopher 2 ate 200 times
philosopher 3 ate 200 times
philosopher 4 ate 200 times
no deadlock
```

---

## 4. Monitor Style Solution

State per philosopher: `THINKING`, `HUNGRY`, `EATING`. A philosopher eats only if neither neighbour is eating.

```text
pickup(i):  state[i] = HUNGRY; test(i); if (state[i] != EATING) self[i].wait();
putdown(i): state[i] = THINKING; test(left(i)); test(right(i));
test(i):    if (state[left] != EATING && state[right] != EATING && state[i] == HUNGRY)
                { state[i] = EATING; self[i].signal(); }
```

It is **deadlock free**, but a philosopher can still **starve** if the two neighbours alternate.

### Worked example

| Step | Action | Eating | Result |
| :---: | :--- | :--- | :--- |
| 1 | P0 picks up | P0 | granted |
| 2 | P2 picks up | P0, P2 | granted |
| 3 | P1 picks up | P0, P2 | P1 waits (both neighbours eating) |
| 4 | P0 puts down | P2 | P1 still waits (P2 eating) |
| 5 | P2 puts down | P1 | P1 eats |

At most 2 of 5 can eat at once.

---

## Common Mistakes

- **"Deadlock free means starvation free."** It does not.
- **Holding a global mutex while eating.** Only one eats at a time.
- **Wrong right fork index:** use `(i + 1) % 5`.

---

## Exam notes

**Memorise**

- Naive solution and why it deadlocks.
- Three fixes and which condition each breaks.

**Likely questions**

1. **Maximum philosophers eating together with 5?**
   - 2.

2. **Why does the asymmetric rule work?**
   - It stops all of them holding one fork in the same direction, so no cycle.

3. **Can the monitor solution starve a philosopher?**
   - Yes.
