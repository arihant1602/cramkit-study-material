---
title: "POSIX: Processes and Inter Process Communication"
summary: "The POSIX standard, fork, exec, wait, pipes, copy on write, message queues and shared memory."
---

# POSIX: Processes and Inter Process Communication

## The idea

**POSIX** (Portable Operating System Interface, IEEE 1003) is a standard set of functions for Unix-like systems, so the same source builds on many of them. Embedded Linux and several RTOSs (QNX, VxWorks, eCos through a compatibility layer) support it. Its real time extensions add priority scheduling, semaphores, message queues, shared memory and timers.

## Process and thread

A **process** is a running program with its own address space. A **thread** is a flow of execution inside a process and shares its memory.

## Core calls

| Call | Effect |
| --- | --- |
| `fork()` | Duplicates the process. Returns 0 in the child, the child's PID in the parent, -1 on error |
| `exec*()` | Replaces the process image with a new program |
| `wait()`, `waitpid()` | Parent collects a child's exit status (avoids zombies) |
| `pipe(fd)` | One way byte channel: read from fd[0], write to fd[1] |
| `read`, `write`, `close` | Use the channel |
| `mq_open`, `mq_send`, `mq_receive` | Message queue with priorities |
| `shm_open`, `mmap` | Shared memory |
| `sem_open`, `sem_wait`, `sem_post` | Semaphores |

## Copy on write

After `fork`, parent and child share the same physical pages, marked read only. A page is copied only when one of them writes to it. This makes fork cheap, but the two still behave as separate memories: a change in the child is **not** seen by the parent, which is why IPC is needed.

## Worked example: vehicle dashboard

Two child processes (speed and fuel sensors) send readings to the parent through a pipe.

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

struct msg { char id; int value; };

static void sensor(int fd, char id, int value)
{
    struct msg m = { id, value };
    write(fd, &m, sizeof m);       /* small writes to a pipe are atomic */
    _exit(0);
}

int main(void)
{
    int fd[2], i, speed = 0, fuel = 0;
    struct msg m;

    if (pipe(fd) == -1) return 1;

    if (fork() == 0) { close(fd[0]); sensor(fd[1], 'S', 62); }
    if (fork() == 0) { close(fd[0]); sensor(fd[1], 'F', 45); }

    close(fd[1]);                  /* so that read sees end of file */
    for (i = 0; read(fd[0], &m, sizeof m) == sizeof m; i++) {
        if (m.id == 'S') speed = m.value;
        else fuel = m.value;
    }
    while (wait(NULL) > 0)
        ;
    printf("messages %d, speed %d, fuel %d\n", i, speed, fuel);
    return 0;
}
```

Output: `messages 2, speed 62, fuel 45`

**How the pieces cooperate**

```mermaid
sequenceDiagram
    participant P as Parent dashboard
    participant S as Speed child
    participant F as Fuel child
    P->>P: pipe()
    P->>S: fork()
    P->>F: fork()
    S->>P: write(speed)
    F->>P: write(fuel)
    P->>P: read() until end of file
    P->>P: wait() for both
```

- `read` **blocks** until data arrives, which synchronises parent and child.
- Each message is smaller than PIPE_BUF, so messages from two writers never interleave.
- The order of arrival depends on the **scheduler**, so each message carries an id.
- The kernel keeps processes in **ready** and **wait queues**: the parent sleeps in the pipe's wait queue until a writer wakes it.
- End of file appears only when **every** write end is closed.

## Scheduling in POSIX

| Policy | Behaviour |
| --- | --- |
| `SCHED_FIFO` | Fixed priority; runs until it blocks, yields or is preempted by higher priority |
| `SCHED_RR` | Fixed priority with time slicing among equals |
| `SCHED_OTHER` | Normal time sharing |

```c
#include <sched.h>

int make_real_time(void)
{
    struct sched_param p;
    p.sched_priority = 50;
    return sched_setscheduler(0, SCHED_FIFO, &p);   /* needs privilege */
}
```

## IPC methods compared

| Method | Data | Speed | Note |
| --- | --- | --- | --- |
| Pipe | Byte stream | Medium | Related processes |
| FIFO (named pipe) | Byte stream | Medium | Unrelated processes |
| Message queue | Discrete messages with priority | Medium | Suits real time |
| Shared memory | Any | Fastest | Needs a semaphore |
| Signal | Event number only | Fast | Asynchronous |

## Common mistakes

- Expecting the parent to see variables changed by the child.
- Not closing the unused pipe ends, so `read` never returns 0.
- Forgetting `wait`, leaving zombies.
- Not checking `fork` for -1 in real code.

## Exam notes

**Memorise:** fork return values, pipe ends, copy on write, scheduling policies.

**Likely questions**

1. *What does fork return in the child?* 0.
2. *Why close unused ends?* To get correct end of file and avoid blocking forever.
3. *Fastest IPC?* Shared memory.
4. *Which policy gives strict priority?* SCHED_FIFO.
