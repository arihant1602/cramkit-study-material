---
title: "POSIX Threads and Synchronisation"
summary: "Creating and joining pthreads, mutexes, semaphores, condition variables and priority settings with worked programs."
---

# POSIX Threads and Synchronisation

## The idea

A multimedia device must decode audio, draw video and respond to touches at the same time. Each job can be a **thread**. Threads share the process memory, so they exchange data easily but must be careful not to corrupt it.

## Thread calls

| Call | Use |
| --- | --- |
| `pthread_create(&t, attr, fn, arg)` | Start a thread running `fn(arg)` |
| `pthread_join(t, &ret)` | Wait for it to finish |
| `pthread_exit` | End the calling thread |
| `pthread_mutex_lock`, `unlock` | One thread at a time in a critical section |
| `pthread_cond_wait`, `signal` | Sleep until a condition may be true |
| `sem_wait`, `sem_post` | Counting semaphore |

Compile with `-pthread`.

## Race condition and mutex

`count++` is read, add, write. Two threads can read the same old value and one increment is lost. A **mutex** around it prevents this.

```c
#include <stdio.h>
#include <pthread.h>

static long count = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *worker(void *arg)
{
    int i;
    for (i = 0; i < 100000; i++) {
        pthread_mutex_lock(&lock);
        count++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void)
{
    pthread_t a, b;
    pthread_create(&a, NULL, worker, NULL);
    pthread_create(&b, NULL, worker, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    printf("%ld\n", count);
    return 0;
}
```

Output: `200000`. Without the mutex the result is unpredictable.

## Multimedia player model

```mermaid
flowchart LR
    I["Input thread: keys and touch"] -->|"commands"| S["Shared state with mutex"]
    S --> A["Audio thread"]
    S --> V["Video thread"]
    A --> SP["Speaker"]
    V --> D["Display"]
```

```c
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>

static sem_t frame_ready, frame_free;
static int frame;

static void *decoder(void *arg)
{
    int i;
    for (i = 1; i <= 3; i++) {
        sem_wait(&frame_free);
        frame = i;                       /* decode into the buffer */
        sem_post(&frame_ready);
    }
    return NULL;
}

static void *display(void *arg)
{
    int i;
    for (i = 1; i <= 3; i++) {
        sem_wait(&frame_ready);
        printf("show frame %d\n", frame);
        sem_post(&frame_free);
    }
    return NULL;
}

int main(void)
{
    pthread_t d, s;
    sem_init(&frame_ready, 0, 0);
    sem_init(&frame_free, 0, 1);
    pthread_create(&d, NULL, decoder, NULL);
    pthread_create(&s, NULL, display, NULL);
    pthread_join(d, NULL);
    pthread_join(s, NULL);
    return 0;
}
```

Output: `show frame 1`, `show frame 2`, `show frame 3`.

The two semaphores enforce strict alternation: the decoder cannot overwrite a frame that has not been shown.

## Scheduling threads

```c
#include <pthread.h>
#include <sched.h>

int start_high_priority(pthread_t *t, void *(*fn)(void *))
{
    pthread_attr_t attr;
    struct sched_param p;

    pthread_attr_init(&attr);
    pthread_attr_setinheritsched(&attr, PTHREAD_EXPLICIT_SCHED);
    pthread_attr_setschedpolicy(&attr, SCHED_FIFO);
    p.sched_priority = 60;
    pthread_attr_setschedparam(&attr, &p);
    return pthread_create(t, &attr, fn, NULL);   /* needs privilege */
}
```

Give audio the highest priority (gaps are audible), then video, then user input handling. To prevent priority inversion set the mutex protocol to `PTHREAD_PRIO_INHERIT` with `pthread_mutexattr_setprotocol`.

## Mutex versus semaphore

| Point | Mutex | Semaphore |
| --- | --- | --- |
| Purpose | Mutual exclusion | Signalling or counting resources |
| Owner | Yes, only the locker unlocks | No |
| Value | Locked or unlocked | Count of 0 or more |
| Priority inheritance | Available | Not normally |

## Thread versus process

| Point | Process | Thread |
| --- | --- | --- |
| Memory | Separate | Shared |
| Creation and switching | Heavier | Lighter |
| Communication | IPC needed | Shared variables |
| Fault isolation | Good | One fault can bring down all |

## Common mistakes

- Returning from `main` without joining, which ends all threads.
- Locking two mutexes in different orders in different threads (deadlock).
- Calling `pthread_cond_wait` without a `while` loop around the condition.
- Passing the address of a changing loop variable as the thread argument.

## Exam notes

**Memorise:** create and join, mutex and semaphore calls, differences.

**Likely questions**

1. *What is a critical section?* Code that uses shared data and must not run concurrently.
2. *What does join do?* Waits for a thread to end.
3. *What is deadlock?* Threads each waiting for a resource held by another.
4. *Initial value of a binary semaphore used as a lock?* 1.
