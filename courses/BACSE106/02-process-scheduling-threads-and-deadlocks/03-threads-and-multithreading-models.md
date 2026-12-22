---
title: "Threads and Multithreading Models"
summary: "Threads compared with processes, benefits, user and kernel threads, the many-to-one, one-to-one and many-to-many models, Pthreads, and Amdahl's law."
---

# Threads and Multithreading Models

A **thread** is a single flow of control inside a process. A process can have many, and they share its memory.

| Shared by all threads | Private to each thread |
| :--- | :--- |
| code, data, heap | program counter |
| open files, signals handlers | registers |
| process ID | stack |
| | thread ID, state |

---

## 1. Process Against Thread

| Point | Process | Thread |
| :--- | :--- | :--- |
| Memory | separate | shared |
| Creation and switching | costly | cheap |
| Communication | needs IPC | read and write shared variables |
| Failure | isolated | one bad thread can kill the process |

### Benefits

- **Responsiveness:** the interface stays live while another thread works.
- **Resource sharing:** memory and files are already shared.
- **Economy:** cheaper than processes.
- **Scalability:** threads run in parallel on several cores.

**Concurrency** means tasks make progress over the same period. **Parallelism** means they run at the same instant, which needs more than one core.

---

## 2. User and Kernel Threads

| Point | User level threads | Kernel level threads |
| :--- | :--- | :--- |
| Managed by | a library in user space | the kernel |
| Switch cost | very low | higher |
| One thread blocks on I/O | all may block | others continue |
| Use multiple cores | no | yes |

---

## 3. Multithreading Models

```mermaid
flowchart TB
    subgraph A["Many to one"]
        u1["user T1"] --> k1["kernel thread"]
        u2["user T2"] --> k1
        u3["user T3"] --> k1
    end
    subgraph B["One to one"]
        v1["user T1"] --> m1["kernel thread"]
        v2["user T2"] --> m2["kernel thread"]
    end
    subgraph C["Many to many"]
        w["user T1, T2, T3, T4"] --> n["pool of 2 kernel threads"]
    end
```

| Model | Good | Bad | Example |
| :--- | :--- | :--- | :--- |
| Many to one | cheap management | one block stops all, no parallelism | GNU Portable Threads |
| One to one | real parallelism | each thread costs kernel resources | Linux, Windows |
| Many to many | flexible, many user threads | complex to build | older Solaris |
| Two level | many to many, plus binding some threads one to one | complex | older Solaris |

**Thread libraries:** Pthreads (POSIX standard), Windows threads, Java threads.

---

## 4. Pthreads Program

Four threads add the numbers 1 to 1000. Each writes to its own slot, so no lock is needed.

```c
#include <pthread.h>
#include <stdio.h>

#define N 4

static int data[1000];

struct job { int lo, hi; long sum; };

static void *worker(void *arg) {
    struct job *j = arg;
    for (int i = j->lo; i < j->hi; i++) j->sum += data[i];
    return NULL;
}

int main(void) {
    for (int i = 0; i < 1000; i++) data[i] = i + 1;
    pthread_t t[N];
    struct job jobs[N];
    for (int k = 0; k < N; k++) {
        jobs[k] = (struct job){ k * 250, (k + 1) * 250, 0 };
        if (pthread_create(&t[k], NULL, worker, &jobs[k]) != 0) return 1;
    }
    long total = 0;
    for (int k = 0; k < N; k++) {
        pthread_join(t[k], NULL);
        printf("thread %d summed %d..%d = %ld\n",
               k, jobs[k].lo + 1, jobs[k].hi, jobs[k].sum);
        total += jobs[k].sum;
    }
    printf("total = %ld\n", total);
    return 0;
}
```

Output:

```text
thread 0 summed 1..250 = 31375
thread 1 summed 251..500 = 93875
thread 2 summed 501..750 = 156375
thread 3 summed 751..1000 = 218875
total = 500500
```

Check: $1000 \times 1001 / 2 = 500500$.

| Call | Does |
| :--- | :--- |
| `pthread_create` | start a thread at a function |
| `pthread_join` | wait for it and collect the result |
| `pthread_exit` | end the calling thread |
| `pthread_detach` | free resources automatically at exit |

### Implicit threading

The compiler or library creates the threads: **thread pools**, **fork and join**, **OpenMP** (`#pragma omp parallel`).

### Issues

- What does `fork` do in a threaded program? Linux copies only the calling thread.
- **Cancellation:** asynchronous (at once) or deferred (at safe points).
- **Thread local storage:** per-thread copies of global data.

---

## 5. Amdahl's Law

If a fraction $S$ of a program must run serially, the speedup on $N$ cores is at most

$$\text{speedup} \le \frac{1}{S + \frac{1-S}{N}}$$

### Worked example

| Serial fraction S | 2 cores | 4 cores | 8 cores | Limit as N grows |
|:---:|:---:|:---:|:---:|:---:|
| 0.5 | 1.33 | 1.60 | 1.78 | 2 |
| 0.25 | 1.60 | 2.29 | 2.91 | 4 |
| 0.1 | 1.82 | 3.08 | 4.71 | 10 |

With 25% serial code, no number of cores gives more than 4 times.

---

## Common Mistakes

- **Saying threads have separate heaps.** They share the heap.
- **Passing `&i` of a loop variable to each thread.** All may see the same changing value. Give each thread its own argument.
- **Forgetting to join.** If `main` returns, the whole process ends.
- **"More threads always means faster."** Serial parts and switching limit it.

---

## Exam notes

**Memorise**

- Shared: code, data, files. Private: PC, registers, stack.
- Models: many to one, one to one, many to many.
- Amdahl: $1/(S + (1-S)/N)$.

**Likely questions**

1. **Why are threads cheaper than processes?**
   - No new address space. Only a stack and registers are needed.

2. **Which model does Linux use?**
   - One to one.

3. **Drawback of many to one?**
   - A blocking call blocks the whole process.

4. **Speedup for $S = 0.1$, $N = 4$?**
   - $1/(0.1 + 0.225) = 3.08$.
