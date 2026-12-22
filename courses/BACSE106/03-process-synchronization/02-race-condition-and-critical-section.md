---
title: "Race Conditions and the Critical Section Problem"
summary: "How unsynchronised updates go wrong, the structure of a critical section, the three requirements of a solution, and kernel approaches."
---

# Race Conditions and the Critical Section Problem

A **race condition** happens when the result depends on the **order** in which concurrent processes or threads access shared data.

---

## 1. Why `counter++` Is Not Atomic

It is three machine steps.

| Step | Instruction |
| :---: | :--- |
| 1 | `register = counter` |
| 2 | `register = register + 1` |
| 3 | `counter = register` |

### Worked interleaving

`counter = 5`. A producer does `counter++` and a consumer does `counter--`.

| Time | Producer | Consumer | `counter` |
| :---: | :--- | :--- | :---: |
| T0 | r1 = counter (5) | | 5 |
| T1 | r1 = r1 + 1 (6) | | 5 |
| T2 | | r2 = counter (5) | 5 |
| T3 | | r2 = r2 - 1 (4) | 5 |
| T4 | counter = r1 | | 6 |
| T5 | | counter = r2 | **4** |

The correct answer is 5. Other orders give 6 or 5.

### Seen in a program

```c
#include <pthread.h>
#include <stdio.h>

#define N 1000000
static volatile long counter = 0;       /* shared and unprotected on purpose */

static void *add(void *arg) {
    (void)arg;
    for (int i = 0; i < N; i++) counter++;   /* load, add, store */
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
expected 2000000, got 1200012
```

This is one run. The number changes from run to run, and it is usually below the expected value because updates are lost. (In C, an unsynchronised data race is undefined behaviour. The demonstration only shows the effect.)

---

## 2. Critical Section

The part of code that uses shared data is the **critical section**.

```text
do {
    entry section        // ask permission
        critical section
    exit section         // announce leaving
        remainder section
} while (true);
```

## 3. Requirements of a Solution

| Requirement | Meaning |
| :--- | :--- |
| Mutual exclusion | only one process in its critical section at a time |
| Progress | if the section is free, the choice of who enters next involves only those wanting to enter, and is not postponed for ever |
| Bounded waiting | a limit exists on how often others enter before a waiting process does |

Assumption: each process runs at some non-zero speed. Nothing is assumed about relative speeds.

### Worked example: which requirement fails?

| Attempt | Code of process $i$ | Failure |
| :--- | :--- | :--- |
| Strict alternation | wait while `turn != i`; CS; `turn = j` | **progress**: if $j$ stays in its remainder, $i$ cannot enter twice in a row |
| Flags only | `flag[i] = true`; wait while `flag[j]`; CS | **progress**: both set flags and both wait |
| Flags checked before setting | wait while `flag[j]`; `flag[i] = true`; CS | **mutual exclusion**: both can pass the test |

An exhaustive search of every interleaving of two looping processes gives:

| Algorithm | Reachable states | States with both in critical section | Stuck states |
|:---:|:---:|:---:|:---:|
| Strict alternation (turn only) | 12 | 0 | 0 |
| Flags only | 8 | 0 | 1 |
| Peterson | 20 | 0 | 0 |

The "stuck state" of the flags version is both processes waiting. Peterson's algorithm (next topic) has no such state. The search does not show the progress failure of alternation, because here both processes keep wanting to enter.

---

## 4. Kernel Critical Sections

Kernel data (process table, free frame list) has race conditions too.

| Kernel type | Behaviour |
| :--- | :--- |
| Non-preemptive | kernel code runs until it blocks or returns: simple, free of most races on one CPU |
| Preemptive | kernel code can be preempted: more responsive, needs careful locking |

**Disabling interrupts** protects a section on a single CPU only, and user programs must not be allowed to do it.

---

## 5. Second Example: A Lost Bank Update

Balance 1000. Thread A deposits 500, thread B withdraws 200.

| Order | Final balance |
| :--- | :---: |
| A then B, one at a time | 1300 |
| Both read 1000, A writes last | 1500 |
| Both read 1000, B writes last | 800 |

Only 1300 is correct.

---

## Common Mistakes

- **"One line of C is atomic."** It usually is not.
- **"`volatile` fixes races."** It does not give atomicity or ordering.
- **"Testing many times proves there is no race."** Races depend on timing.
- **Mixing up progress and bounded waiting.** Progress: someone gets in. Bounded waiting: a particular waiter gets in within a limit.

---

## Exam notes

**Memorise**

- Definition of race condition.
- Entry, critical, exit, remainder.
- Three requirements.

**Likely questions**

1. **State the three requirements.**
   - Mutual exclusion, progress, bounded waiting.

2. **Show how `counter++` and `counter--` race.**
   - Use the T0 to T5 table.

3. **Why can disabling interrupts fail on multiprocessors?**
   - Other CPUs keep running and can access the data.

4. **Which requirement does strict alternation violate?**
   - Progress.
