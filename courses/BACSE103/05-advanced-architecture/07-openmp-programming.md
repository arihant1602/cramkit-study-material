---
title: "Parallel Programming with OpenMP"
summary: "Parallel regions, thread identification, work sharing, data scoping, synchronisation constructs, timing and performance analysis."
---

# Parallel Programming with OpenMP

**OpenMP** adds shared memory parallelism to C, C++ and Fortran with compiler directives, library functions and environment variables. Compile with `gcc -fopenmp`.

## 1. Fork and Join

```mermaid
flowchart LR
    M["Master thread"] --> F{"fork"}
    F --> T0["Thread 0"]
    F --> T1["Thread 1"]
    F --> T2["Thread 2"]
    T0 --> J{"join"}
    T1 --> J
    T2 --> J
    J --> S["Master continues"]
```

| Item | Purpose |
| :--- | :--- |
| `#pragma omp parallel` | Start a team of threads |
| `omp_get_thread_num()` | ID, 0 is the master |
| `omp_get_num_threads()` | Team size |
| `omp_set_num_threads(n)` | Request a size |
| `OMP_NUM_THREADS` | Environment variable for the size |
| `omp_get_wtime()` | Wall clock seconds |

## 2. Largest and Smallest With Explicit Thread IDs

Thread 0 finds the largest and thread 1 the smallest.

```c
#include <stdio.h>
#include <omp.h>

int main(void) {
    int a = 27, b = 81, c = 14, big = 0, small = 0;
    #pragma omp parallel num_threads(2)
    {
        int id = omp_get_thread_num();
        int n = omp_get_num_threads();
        if (id == 0)
            big = a > b ? (a > c ? a : c) : (b > c ? b : c);
        if (id == 1 || n == 1)
            small = a < b ? (a < c ? a : c) : (b < c ? b : c);
    }
    printf("largest=%d smallest=%d\n", big, small);
    return 0;
}
```

Output:

```text
largest=81 smallest=14
```

The `n == 1` test keeps the program correct if only one thread is given.

## 3. Work Sharing

| Construct | Splits |
| :--- | :--- |
| `for` | Loop iterations |
| `sections` | Different blocks of code |
| `single` | One thread runs the block |

**Scheduling:** `static` (fixed chunks), `dynamic` (take next chunk when free), `guided` (shrinking chunks).

**Data scope:** `shared` (one copy), `private` (uninitialised copy each), `firstprivate` (copy initialised), `reduction(op:var)` (private copies combined at the end).

### Matrix Multiplication: Sequential Versus Parallel

```c
#include <stdio.h>
#include <stdlib.h>
#include <omp.h>
#include <sys/resource.h>
#define N 500

static double A[N][N], B[N][N], C[N][N], D[N][N];

int main(void) {
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) { A[i][j] = i + j; B[i][j] = i - j; }

    double t = omp_get_wtime();
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) {
            double s = 0;
            for (int k = 0; k < N; k++) s += A[i][k] * B[k][j];
            C[i][j] = s;
        }
    double ts = omp_get_wtime() - t;

    t = omp_get_wtime();
    #pragma omp parallel for schedule(static)
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) {
            double s = 0;
            for (int k = 0; k < N; k++) s += A[i][k] * B[k][j];
            D[i][j] = s;
        }
    double tp = omp_get_wtime() - t;

    int diff = 0;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) diff += C[i][j] != D[i][j];

    struct rusage u;
    getrusage(RUSAGE_SELF, &u);
    printf("threads=%d seq=%.3f s par=%.3f s speedup=%.2f mismatches=%d\n",
           omp_get_max_threads(), ts, tp, ts / tp, diff);
    printf("peak memory = %ld KB\n", u.ru_maxrss);
    return 0;
}
```

Output:

```text
threads=4 seq=0.347 s par=0.089 s speedup=3.89 mismatches=0
peak memory = 18248 KB
```

This run used `OMP_NUM_THREADS=4`. Times differ on every machine and run.

## 4. Synchronisation Constructs

| Construct | Effect | Implicit barrier at end |
| :--- | :--- | :---: |
| `master` | Only thread 0 runs it | No |
| `single` | Any one thread runs it | Yes |
| `barrier` | All wait here | (is one) |
| `critical` | One thread at a time | No |
| `atomic` | One memory update, lighter than critical | No |

`nowait` removes the implicit barrier of `for`, `sections` or `single`.

```c
#include <stdio.h>
#include <omp.h>

int main(void) {
    int ready = 0, sum = 0;
    #pragma omp parallel num_threads(4)
    {
        #pragma omp single
        {
            ready = 100;
            printf("single: one thread set ready\n");
        }                                   /* all wait here */

        #pragma omp critical
        sum += ready + omp_get_thread_num();

        #pragma omp barrier                 /* every addition done */

        #pragma omp master
        printf("master: sum = %d\n", sum);
    }
    return 0;
}
```

Output:

```text
single: one thread set ready
master: sum = 406
```

With 4 threads: $4 \times 100 + 0 + 1 + 2 + 3 = 406$.

> [!NOTE]
> OpenMP 5.1 renamed `master` to `masked`. Newer GCC versions warn about `master` but still compile it.

## 5. Race Condition and Reduction

```c
#include <stdio.h>
#include <omp.h>

int main(void) {
    long n = 1000000, a = 0, r = 0;
    #pragma omp parallel for
    for (long i = 1; i <= n; i++) {
        #pragma omp atomic
        a += i;
    }
    #pragma omp parallel for reduction(+:r)
    for (long i = 1; i <= n; i++) r += i;
    printf("atomic=%ld reduction=%ld expected=%ld\n", a, r, n * (n + 1) / 2);
    return 0;
}
```

Output:

```text
atomic=500000500000 reduction=500000500000 expected=500000500000
```

Without `atomic` or `reduction`, `a += i` is a read, add, write sequence that threads can interleave, losing updates. Reduction is much faster than atomic because threads do not contend on each step.

## 6. Performance Analysis Tools

| Tool | Command | Gives |
| :--- | :--- | :--- |
| time | `/usr/bin/time -v ./a.out` | Wall, CPU time, peak memory |
| perf | `perf stat ./a.out` | Cycles, instructions, cache misses |
| perf | `perf record ./a.out` then `perf report` | Hot functions |
| gprof | compile with `-pg` | Call profile |
| Valgrind massif | `valgrind --tool=massif ./a.out` | Heap usage over time |
| Vendor tools | Intel VTune, AMD uProf | Thread and hotspot analysis |

Speed up $S = T_1 / T_p$, efficiency $E = S/p$. Measure wall time, not total CPU time, and repeat several runs.

## Common Mistakes

- Declaring a loop temporary outside the loop so it is shared.
- Assuming threads run or print in order of ID.
- Expecting `master` to have a barrier.
- Parallelising tiny loops, where overhead exceeds the gain.
- Using `clock()` for parallel timing: it adds the CPU time of all threads.

## Exam notes

**Memorise:** fork join, the pragmas, scoping clauses, the synchronisation table.

**Likely questions**

- *master versus single?* Thread 0 without barrier versus any thread with barrier.
- *Why critical?* Mutual exclusion on shared data.
- *How to get a thread ID?* `omp_get_thread_num()`.
