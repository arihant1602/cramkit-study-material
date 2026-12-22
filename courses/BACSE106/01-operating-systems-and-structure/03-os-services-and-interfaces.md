---
title: "OS Services and Interfaces"
summary: "The services an operating system offers to users, programs and the system itself, and the command line, graphical and programming interfaces used to reach them."
---

# OS Services and Interfaces

An **OS service** is a function the OS provides so that programs do not have to do it themselves. You reach services through a **user interface** or through **system calls**.

---

## 1. Services Helpful to the User and Programs

| Service | What it does | Concrete case |
| :--- | :--- | :--- |
| User interface | CLI, GUI, touch or batch | A shell prompt |
| Program execution | Load, run, end a program, normally or with error | Running `./a.out` |
| I/O operations | Controlled access to devices | Reading the keyboard |
| File system manipulation | Create, delete, read, write, search, set permissions | Saving a document |
| Communication | Shared memory or message passing, on one machine or over a network | A pipe between two commands |
| Error detection | Notice and handle hardware and software errors | Divide by zero, disk read failure |

## 2. Services for Efficient and Safe Sharing

| Service | What it does | Concrete case |
| :--- | :--- | :--- |
| Resource allocation | Share CPU, memory, devices among users and jobs | Scheduler picks the next process |
| Logging (accounting) | Record who used what | Billing, finding a memory leak |
| Protection and security | Control access, authenticate users | File permissions, login |

**Protection** controls how processes and users access resources inside the system. **Security** defends the system against attackers and misuse.

---

## 3. How the Layers Fit

```mermaid
flowchart TB
    UI["User interfaces: CLI, GUI, touch"] --> SP["System programs and library functions"]
    SP --> SC["System call interface"]
    SC --> SV["Services: execution, I/O, files, communication, allocation, protection, logging, error detection"]
    SV --> HW["Hardware"]
```

---

## 4. User Interfaces

### Command line interpreter (shell)

It reads a command, then runs it.

- **Built-in commands** are run by the shell itself (`cd`, `exit`).
- **External commands** are separate programs: the shell calls `fork()`, then `exec()` in the child, then `wait()`.

`cd` must be built in: a child process can change only its own directory.

### GUI and touch

Windows, icons, menus and a pointer (first developed at Xerox PARC), or gestures on a phone.

| Point | CLI | GUI |
| :--- | :--- | :--- |
| Learning | Harder | Easier |
| Automation | Easy with scripts | Harder |
| Resource use | Low | Higher |
| Remote administration | Very convenient | Needs more bandwidth |

### System programs

| Group | Examples |
| :--- | :--- |
| File management | `cp`, `mv`, `rm`, `ls` |
| Status information | `ps`, `df`, `date`, `top` |
| File modification | editors, `sed` |
| Programming support | compilers, debuggers |
| Program loading | linkers, loaders |
| Communication | `ssh`, mail, browsers |
| Background services (daemons) | print service, logging service |

---

## 5. Policy and Mechanism

- **Mechanism:** *how* something is done. Example: a timer interrupt.
- **Policy:** *what* is to be done. Example: the time slice is 10 ms.

Keeping them apart lets you change the policy without rewriting the mechanism.

| Mechanism | Policy it can serve |
| :--- | :--- |
| Priority queue | Interactive jobs first, or short jobs first |
| Page tables with valid bits | LRU replacement or FIFO replacement |
| File permission bits | Private home folders or shared group folders |

---

## 6. Worked Example: What Happens for `cat a.txt > b.txt`

| Step | Actor | Service used |
| :---: | :--- | :--- |
| 1 | Shell reads and parses the line | User interface |
| 2 | Shell calls `fork()` | Program execution |
| 3 | Child opens `b.txt` for writing and makes it file descriptor 1 | File system, protection check |
| 4 | Child calls `exec` to load `cat` | Program execution, resource allocation |
| 5 | `cat` opens `a.txt`, then loops `read` and `write` | File system, I/O |
| 6 | If `a.txt` is missing, `open` returns an error | Error detection |
| 7 | `cat` exits and the shell's `wait` returns | Program execution, logging |

The redirection is done by the **shell before `exec`**, so `cat` never knows where its output goes.

## 7. Worked Example: Classify Requests

| Request | Service |
| :--- | :--- |
| A user is refused access to another user's file | Protection |
| A program is killed for touching an invalid address | Error detection |
| Two processes exchange results through a pipe | Communication |
| A cloud provider charges for CPU seconds | Logging |
| Ten processes share four cores | Resource allocation |

---

## Common Mistakes

- **"The shell is part of the kernel."** It is an ordinary user program.
- **Confusing protection with security.** Protection is the access control mechanism. Security covers threats as well.
- **"Every command is a program."** Some are shell built-ins.

---

## Exam notes

**Memorise**

- User services: UI, program execution, I/O, file system, communication, error detection.
- System services: resource allocation, logging, protection and security.
- Mechanism is how, policy is what.

**Likely questions**

1. **List OS services with one line each.**
   - Use the two tables in sections 1 and 2.

2. **Why separate policy from mechanism?**
   - Flexibility: policies can change while the mechanism stays.

3. **How does a shell run an external command?**
   - `fork`, then `exec` in the child, and the parent calls `wait`.

4. **Name the two communication models.**
   - Shared memory and message passing.
