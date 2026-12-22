---
title: "Process Creation, Termination and Cooperation"
summary: "The process tree, fork, exec, wait and exit, zombie and orphan processes, and cooperating processes, with working C programs."
---

# Process Creation, Termination and Cooperation

Processes form a **tree**: a parent creates children, which can create more. On Linux the root is PID 1 (`systemd` or `init`).

---

## 1. Creation with fork and exec

`fork()` creates a child that is a **copy** of the parent. Both continue from the line after `fork`.

| Return value | Who sees it |
| :--- | :--- |
| `-1` | parent, creation failed |
| `0` | the child |
| positive PID | the parent, it is the child's PID |

`exec` family calls **replace** the program of the calling process. The PID stays the same.

```mermaid
flowchart LR
    P["Parent"] -->|"fork"| C["Child copy"]
    C -->|"exec"| N["New program in child"]
    N -->|"exit"| Z["Zombie until reaped"]
    P -->|"wait"| Z
```

Linux copies memory lazily (**copy on write**): pages are shared until one side writes.

Design choices for a new process:

| Choice | Options |
| :--- | :--- |
| Resources | shared with parent, subset, or none |
| Execution | parent runs concurrently, or waits |
| Address space | copy of parent, or new program |

Windows uses `CreateProcess`, which creates and loads a program in one step.

```c
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int x = 10;
    fflush(stdout);
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }
    if (pid == 0) {                       /* child */
        x += 5;
        printf("child:  fork returned 0, x = %d\n", x);
        fflush(stdout);
        execlp("echo", "echo", "child:  now running the echo program", (char *)NULL);
        perror("execlp");                 /* reached only if exec failed */
        _exit(127);
    }
    int status;
    waitpid(pid, &status, 0);             /* parent waits, then reaps */
    printf("parent: fork returned a positive PID, x = %d\n", x);
    if (WIFEXITED(status))
        printf("parent: child exit status = %d\n", WEXITSTATUS(status));
    return 0;
}
```

Output:

```text
child:  fork returned 0, x = 15
child:  now running the echo program
parent: fork returned a positive PID, x = 10
parent: child exit status = 0
```

The child changed its own copy of `x`. The parent's `x` is still 10.

---

## 2. Counting fork Calls

After $n$ successive `fork()` calls by every process there are $2^n$ processes, so $2^n - 1$ new ones.

### Worked example

```c
/* not runnable: a fragment for counting on paper */
fork();
fork();
fork();
printf("hello\n");
```

| After | Processes |
| :---: | :---: |
| first fork | 2 |
| second | 4 |
| third | 8 |

`hello` is printed **8** times, by 7 new processes and the original.

### Worked example with a condition

```c
/* not runnable: a fragment for counting on paper */
if (fork() && fork())
    fork();
printf("X\n");
```

- First `fork`: the child gets 0, so `&&` stops. The child prints once.
- The parent does the second `fork`. That child gets 0, the condition is false, it prints once.
- The parent has a true condition and does the third `fork`, giving two processes that print.
- Total: $1 + 1 + 2 = 4$ lines.

---

## 3. Termination

A process ends by calling `exit(status)` (or returning from `main`), or is killed by a signal or by its parent. The kernel frees memory and files but keeps the PID and exit status.

The parent collects the status with `wait` or `waitpid`.

| Situation | Name | Effect |
| :--- | :--- | :--- |
| Child exited, parent has not waited | **Zombie** | only a table entry remains |
| Parent exited, child still running | **Orphan** | adopted by PID 1 or a subreaper, which will reap it |

Some systems use **cascading termination**: when a parent ends, all its children are ended. UNIX does not do this by default.

```c
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

static char state_of(pid_t pid) {
    char path[64], name[64], state = '?';
    int id;
    snprintf(path, sizeof path, "/proc/%d/stat", (int)pid);
    FILE *f = fopen(path, "r");
    if (!f) return '-';                   /* no such process */
    if (fscanf(f, "%d %63s %c", &id, name, &state) != 3) state = '?';
    fclose(f);
    return state;
}

int main(void) {
    /* zombie: child has exited, parent has not yet waited */
    fflush(stdout);
    pid_t z = fork();
    if (z < 0) return 1;
    if (z == 0) _exit(0);
    sleep(1);
    printf("before wait: child state = %c\n", state_of(z));
    waitpid(z, NULL, 0);
    printf("after  wait: child state = %c (entry removed)\n", state_of(z));

    /* orphan: parent exits while the child is still running */
    fflush(stdout);
    pid_t middle = fork();
    if (middle < 0) return 1;
    if (middle == 0) {
        pid_t c = fork();
        if (c == 0) {
            pid_t before = getppid();
            sleep(1);                     /* outlive the parent */
            printf("orphan: parent PID changed? %s\n",
                   getppid() != before ? "yes, adopted" : "no");
            fflush(stdout);
            _exit(0);
        }
        usleep(200000);
        _exit(0);                         /* middle process ends first */
    }
    waitpid(middle, NULL, 0);
    sleep(2);                             /* give the orphan time to print */
    return 0;
}
```

Output:

```text
before wait: child state = Z
after  wait: child state = - (entry removed)
orphan: parent PID changed? yes, adopted
```

`Z` in the output is the zombie state shown by the kernel.

**Avoiding zombies:** call `wait`, or handle `SIGCHLD`, or ignore `SIGCHLD`.

---

## 4. Cooperating Processes

A process is **independent** if it cannot affect or be affected by others. Otherwise it is **cooperating**.

| Reason to cooperate | Example |
| :--- | :--- |
| Information sharing | several programs use one file |
| Computation speed up | split work across cores |
| Modularity | a browser with separate tab processes |
| Convenience | edit while compiling |

Cooperation needs **inter-process communication**: shared memory or message passing (covered in Module 3).

The classic pattern is **producer and consumer**. Here a pipe carries the data.

```c
#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    int fd[2];
    if (pipe(fd) != 0) { perror("pipe"); return 1; }
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }
    if (pid == 0) {                       /* producer */
        close(fd[0]);
        for (int i = 1; i <= 5; i++) {
            int square = i * i;
            if (write(fd[1], &square, sizeof square) != sizeof square) _exit(1);
        }
        close(fd[1]);                     /* reader then sees end of file */
        _exit(0);
    }
    close(fd[1]);                         /* consumer */
    int v, sum = 0;
    while (read(fd[0], &v, sizeof v) == sizeof v) {
        printf("received %d\n", v);
        sum += v;
    }
    close(fd[0]);
    waitpid(pid, NULL, 0);
    printf("sum = %d\n", sum);
    return 0;
}
```

Output:

```text
received 1
received 4
received 9
received 16
received 25
sum = 55
```

The reader gets end of file only when **all** write ends are closed, which is why the parent closes `fd[1]` first.

---

## Common Mistakes

- **Assuming the parent runs first.** The order is decided by the scheduler.
- **Expecting a variable change in the child to appear in the parent.** They have separate memory.
- **Code after `exec` as if it runs.** It runs only if `exec` fails.
- **Calling `fork` in an unbounded loop.** It exhausts the process table. Always bound it.
- **"A zombie uses CPU."** It uses only a process table entry.

---

## Exam notes

**Memorise**

- `fork` returns 0 to the child, the PID to the parent, -1 on error.
- $n$ sequential forks give $2^n$ processes.
- Zombie: dead, not reaped. Orphan: alive, parent dead.

**Likely questions**

1. **Difference between `fork` and `exec`?**
   - `fork` creates a new process. `exec` replaces the program in the current one.

2. **Why does `wait` exist?**
   - To get the child's status and free its entry.

3. **How many processes after 4 forks?**
   - 16 in total, 15 new.

4. **What is cascading termination?**
   - Ending all children when the parent ends.
