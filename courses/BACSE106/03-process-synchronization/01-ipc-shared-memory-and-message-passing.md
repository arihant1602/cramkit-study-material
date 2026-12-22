---
title: "Inter-process Communication"
summary: "Shared memory and message passing, direct and indirect naming, blocking and buffering choices, and working POSIX programs for both models."
---

# Inter-process Communication

Processes have separate address spaces. **Inter-process communication (IPC)** is how cooperating processes exchange data and coordinate.

Two models:

```mermaid
flowchart LR
    subgraph SM["Shared memory"]
        A1["Process A"] <--> M["Shared region"]
        M <--> B1["Process B"]
    end
    subgraph MP["Message passing"]
        A2["Process A"] -->|"send"| K["Kernel queue"]
        K -->|"receive"| B2["Process B"]
    end
```

| Point | Shared memory | Message passing |
| :--- | :--- | :--- |
| Kernel involvement | only to set up | every send and receive |
| Speed | fast for large data | slower, copies data |
| Synchronisation | programmer must provide it | built into send and receive |
| Across machines | no (without extra layers) | yes |
| Best for | large data, same machine | small messages, distributed systems |

---

## 1. Shared Memory

POSIX steps:

| Step | Call |
| :---: | :--- |
| 1 create or open | `shm_open(name, O_CREAT \| O_RDWR, 0600)` |
| 2 set size | `ftruncate(fd, size)` |
| 3 map | `mmap(..., MAP_SHARED, fd, 0)` |
| 4 use | ordinary reads and writes |
| 5 unmap | `munmap(ptr, size)` |
| 6 delete | `shm_unlink(name)` |

The object stays in the system until it is unlinked, even after the processes end. System V offers `shmget`, `shmat`, `shmdt`, `shmctl` for the same job.

```c
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/wait.h>
#include <unistd.h>

#define SIZE 4096

int main(void) {
    char name[64];
    snprintf(name, sizeof name, "/notes_shm_%d", (int)getpid());

    int fd = shm_open(name, O_CREAT | O_EXCL | O_RDWR, 0600);
    if (fd < 0) { perror("shm_open"); return 1; }
    if (ftruncate(fd, SIZE) != 0) { perror("ftruncate"); shm_unlink(name); return 1; }
    char *p = mmap(NULL, SIZE, PROT_READ | PROT_WRITE, MAP_SHARED, fd, 0);
    if (p == MAP_FAILED) { perror("mmap"); shm_unlink(name); return 1; }
    close(fd);

    fflush(stdout);
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); shm_unlink(name); return 1; }
    if (pid == 0) {                              /* writer */
        strcpy(p, "message written by the child");
        _exit(0);
    }
    waitpid(pid, NULL, 0);                       /* synchronise, then read */
    printf("parent read: %s\n", p);

    munmap(p, SIZE);
    shm_unlink(name);                            /* remove the object */
    puts("shared memory removed");
    return 0;
}
```

Output:

```text
parent read: message written by the child
shared memory removed
```

Here `waitpid` gives the ordering: the parent reads only after the writer has finished. Without it the read could see nothing.

---

## 2. Message Passing

Basic operations: `send(message)` and `receive(message)`.

### Naming

| Style | Form | Link |
| :--- | :--- | :--- |
| Direct, symmetric | `send(P, msg)`, `receive(Q, msg)` | between exactly two named processes |
| Direct, asymmetric | `send(P, msg)`, `receive(any, msg)` | receiver learns the sender |
| Indirect | `send(mailbox, msg)`, `receive(mailbox, msg)` | many processes can share a mailbox |

### Blocking choices

| Call | Behaviour |
| :--- | :--- |
| Blocking send | sender waits until the message is accepted |
| Non-blocking send | sender continues |
| Blocking receive | receiver waits for a message |
| Non-blocking receive | returns a message or nothing |

Blocking send with blocking receive is a **rendezvous**.

### Buffering

| Capacity | Effect on sender |
| :--- | :--- |
| Zero | must wait for the receiver |
| Bounded ($n$ messages) | waits only when full |
| Unbounded | never waits |

### POSIX message queue

```c
#include <fcntl.h>
#include <mqueue.h>
#include <stdio.h>
#include <string.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    char name[64];
    snprintf(name, sizeof name, "/notes_mq_%d", (int)getpid());
    struct mq_attr attr = { .mq_maxmsg = 8, .mq_msgsize = 64 };

    mqd_t q = mq_open(name, O_CREAT | O_EXCL | O_RDWR, 0600, &attr);
    if (q == (mqd_t)-1) { perror("mq_open"); return 1; }

    fflush(stdout);
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); mq_unlink(name); return 1; }
    if (pid == 0) {                                   /* sender */
        mq_send(q, "low priority report", 20, 1);
        mq_send(q, "urgent alarm", 13, 9);
        _exit(0);
    }
    waitpid(pid, NULL, 0);
    for (int i = 0; i < 2; i++) {                     /* receiver */
        char buf[64];
        unsigned prio;
        if (mq_receive(q, buf, sizeof buf, &prio) < 0) { perror("mq_receive"); break; }
        printf("received (priority %u): %s\n", prio, buf);
    }
    mq_close(q);
    mq_unlink(name);
    puts("queue removed");
    return 0;
}
```

Output:

```text
received (priority 9): urgent alarm
received (priority 1): low priority report
queue removed
```

The higher priority message is delivered first, although it was sent second.

---

## 3. Other Mechanisms

| Mechanism | Note |
| :--- | :--- |
| Ordinary pipe | one way, between related processes |
| Named pipe (FIFO) | has a file system name, unrelated processes |
| Socket | endpoint for network or local communication |
| Signal | tiny notification, no data beyond its number |
| RPC | call a procedure in another process or machine |

---

## 4. Worked Example: Copy Cost

Sending a 1 MiB block between two processes:

| Method | Copies | Bytes copied |
| :--- | :--- | :--- |
| Pipe or message queue | user to kernel, kernel to user | 2 × 1,048,576 = 2,097,152 |
| Shared memory | writer stores once, reader uses it in place | 1,048,576 |

This counts only data copies and ignores setup and synchronisation costs.

## 5. Worked Example: Choosing a Model

| Situation | Choice | Reason |
| :--- | :--- | :--- |
| Video frames between two processes on one PC | shared memory | large data, avoid copying |
| Requests from a client to a server on another host | message passing (sockets) | no common memory |
| Shell command `ls \| wc -l` | pipe | simple byte stream |

---

## Common Mistakes

- **Forgetting `shm_unlink` or `mq_unlink`.** The object outlives the program.
- **Assuming shared memory is synchronised.** It is not. Use semaphores.
- **Using an ordinary pipe between unrelated processes.** Use a FIFO.
- **Forgetting `MAP_SHARED`.** `MAP_PRIVATE` changes are not seen by others.

---

## Exam notes

**Memorise**

- Two models and their trade-offs.
- Shared memory calls in order.
- Direct against indirect, blocking against non-blocking, three buffer capacities.

**Likely questions**

1. **Which IPC model is faster and why?**
   - Shared memory: no kernel call for each access.

2. **What is a rendezvous?**
   - Blocking send paired with blocking receive.

3. **What is a mailbox?**
   - A queue used for indirect communication.

4. **Why does shared memory need synchronisation?**
   - Concurrent access can cause race conditions.
