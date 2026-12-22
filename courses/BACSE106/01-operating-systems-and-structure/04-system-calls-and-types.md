---
title: "System Calls and Their Types"
summary: "How a system call moves from user mode to kernel mode, how parameters are passed, the categories of calls, and a C program that uses them."
---

# System Calls and Their Types

A **system call** is the controlled entry point through which a user program asks the kernel to do something it cannot do itself, such as reading a file or creating a process.

Programmers normally call a **library function** (an API such as POSIX or the Windows API), and the library makes the system call.

---

## 1. How a System Call Works

1. The program calls a wrapper such as `write()`.
2. The wrapper puts the **system call number** and arguments in registers.
3. It runs a **trap instruction** (`syscall` on x86-64). The CPU switches to kernel mode and jumps to a fixed kernel entry point.
4. The kernel uses the number as an index into the **system call table**.
5. The handler checks the arguments (including user pointers) and does the work.
6. The result is placed in a register and the CPU returns to user mode.

```mermaid
sequenceDiagram
    participant P as User program
    participant L as C library
    participant K as Kernel
    P->>L: write(1, buf, 5)
    L->>K: trap with call number and arguments
    K->>K: look up table, check arguments, do output
    K-->>L: return value in register
    L-->>P: 5, or -1 with errno set
```

### Passing parameters

| Method | How | Note |
| :--- | :--- | :--- |
| Registers | Arguments in CPU registers | Fastest, limited count |
| Block in memory | Arguments in a table, its address in a register | For many arguments |
| Stack | Program pushes, kernel pops | No fixed limit |

---

## 2. Types of System Calls

| Type | Typical operations | UNIX examples | Windows examples |
| :--- | :--- | :--- | :--- |
| Process control | create, end, load, wait, signal | `fork`, `execve`, `exit`, `wait`, `kill` | `CreateProcess`, `ExitProcess`, `WaitForSingleObject` |
| File management | create, open, read, write, delete | `open`, `read`, `write`, `close`, `unlink` | `CreateFile`, `ReadFile`, `WriteFile`, `CloseHandle` |
| Device management | request, release, read, write, control | `ioctl`, `read`, `write` | `SetConsoleMode`, `ReadConsole` |
| Information maintenance | time, IDs, attributes | `getpid`, `alarm`, `stat` | `GetCurrentProcessId`, `SetTimer` |
| Communication | connections, messages, shared memory | `pipe`, `shm_open`, `mmap`, `socket` | `CreatePipe`, `CreateFileMapping` |
| Protection | permissions, ownership | `chmod`, `umask`, `chown` | `SetFileSecurity` |

`shm_open` is strictly a library function built on file calls, but it is taught with the communication group.

---

## 3. Worked Program

It uses file, information and process control calls, and shows how an error is reported.

```c
#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <sys/stat.h>
#include <sys/wait.h>
#include <unistd.h>

int main(void) {
    /* file management calls */
    int fd = open("note.txt", O_WRONLY | O_CREAT | O_TRUNC, 0644);
    if (fd < 0) { perror("open"); return 1; }
    const char *msg = "hello from a system call\n";
    ssize_t n = write(fd, msg, strlen(msg));
    close(fd);
    printf("write returned %zd\n", n);

    /* information call */
    struct stat st;
    if (stat("note.txt", &st) == 0)
        printf("stat: size = %lld bytes\n", (long long)st.st_size);

    /* failure: the call returns -1 and sets errno */
    if (open("missing.txt", O_RDONLY) == -1)
        printf("open(missing.txt) failed: %s\n", strerror(errno));

    /* process control calls */
    fflush(stdout);
    pid_t pid = fork();
    if (pid < 0) { perror("fork"); return 1; }
    if (pid == 0) _exit(7);
    int status;
    waitpid(pid, &status, 0);
    printf("child exited with status %d\n", WEXITSTATUS(status));

    unlink("note.txt");
    return 0;
}
```

Output:

```text
write returned 25
stat: size = 25 bytes
open(missing.txt) failed: No such file or directory
child exited with status 7
```

Points to note:

- `open` returns a **file descriptor**, a small integer. 0, 1 and 2 are standard input, output and error.
- A failed call returns `-1` and sets `errno`.
- `fflush` before `fork` prevents buffered output being copied into the child.

---

## 4. Worked Example: System Calls Behind a File Copy

To copy `in.txt` to `out.txt`:

| Step | Call | Purpose |
| :---: | :--- | :--- |
| 1 | `open("in.txt", O_RDONLY)` | get a descriptor, fails if missing |
| 2 | `open("out.txt", O_WRONLY \| O_CREAT \| O_TRUNC, 0644)` | create or empty the target |
| 3 | `read` in a loop | returns 0 at end of file |
| 4 | `write` for each block read | may write fewer bytes than asked |
| 5 | `close` twice | release descriptors |
| 6 | `exit` | return status to the parent |

### Cost of small buffers

For a 1 MiB (1,048,576 byte) file, counting `read` and `write` calls including the final `read` that returns 0:

| Buffer size (bytes) | read calls | write calls | Total |
|:---:|:---:|:---:|:---:|
| 1 | 1048577 | 1048576 | 2097153 |
| 512 | 2049 | 2048 | 4097 |
| 4096 | 257 | 256 | 513 |
| 65536 | 17 | 16 | 33 |

Every system call has a mode switch cost, so larger buffers are much faster. This is why `stdio` buffers data.

---

## 5. System Call, Library Call and Interrupt

| Point | Library call | System call | Hardware interrupt |
| :--- | :--- | :--- | :--- |
| Runs in | User mode | Kernel mode | Kernel mode |
| Started by | Program | Program (trap) | Device |
| Example | `strlen` | `read` | Disk finished |

`printf` is a library call that eventually uses the `write` system call. `strlen` uses no system call at all.

---

## Common Mistakes

- **"`printf` is a system call."** It is a library function.
- **Ignoring return values.** `read` and `write` may transfer fewer bytes than requested.
- **"A system call is a context switch."** It is a mode switch. The same process keeps running unless the kernel chooses another.
- **Forgetting that `exec` does not return on success.**

---

## Exam notes

**Memorise**

- Five classic types: process control, file, device, information, communication (protection is often added).
- Three ways to pass parameters: registers, block, stack.

**Likely questions**

1. **What is a system call?**
   - The programmatic interface from a user process to kernel services.

2. **Why use an API instead of raw system calls?**
   - Portability and easier use.

3. **What happens on a system call?**
   - Trap, mode switch, table lookup, handler runs, return to user mode.

4. **Give two process control and two file management calls.**
   - `fork`, `wait`; `open`, `read`.
