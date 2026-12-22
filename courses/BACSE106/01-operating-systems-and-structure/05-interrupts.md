---
title: "Interrupts"
summary: "Interrupts, traps and exceptions, the interrupt vector, the handling sequence, priorities and masking, and how they compare with polling and DMA."
---

# Interrupts

An **interrupt** is a signal that makes the CPU stop what it is doing, run a special kernel routine, and then continue. Modern operating systems are **interrupt driven**: when nothing needs attention, the kernel is not running.

---

## 1. Kinds

| Kind | Source | Timing | Examples |
| :--- | :--- | :--- | :--- |
| Hardware interrupt | Device or timer | Asynchronous | Key press, disk done, timer tick |
| Trap (software interrupt) | Instruction on purpose | Synchronous | System call, breakpoint |
| Exception (fault) | Error or condition in an instruction | Synchronous | Divide by zero, page fault |

| Also | Meaning |
| :--- | :--- |
| Maskable | Can be disabled for a while |
| Non-maskable | Cannot be disabled, for serious hardware errors |

---

## 2. Handling Sequence

1. The device raises a line on the interrupt controller.
2. The CPU finishes the current instruction and checks for pending interrupts.
3. It saves the program counter and status, switches to kernel mode.
4. It uses the **interrupt number** to index the **interrupt vector table**, which holds handler addresses.
5. The **interrupt service routine (ISR)** saves other registers, handles the device and acknowledges it.
6. State is restored and a return-from-interrupt instruction resumes the old code. The scheduler may pick a different process first.

```mermaid
sequenceDiagram
    participant D as Device
    participant C as CPU
    participant K as Handler
    participant P as Process
    P->>C: running instructions
    D->>C: interrupt request
    C->>C: finish instruction, save PC and status
    C->>K: jump through vector table
    K->>D: read data and acknowledge
    K-->>C: return from interrupt
    C-->>P: continue
```

Long handlers delay other interrupts, so Linux splits the work into a short **top half** (urgent) and a deferred **bottom half**.

---

## 3. Priorities and Nesting

Each interrupt has a priority. A higher priority interrupt may interrupt a lower priority handler. Equal or lower ones wait.

### Worked example: nested interrupts

A disk interrupt (low) arrives at $t = 10$ with a handler needing 6 units. A network interrupt (high) arrives at $t = 13$ and needs 4 units.

```text
| user | disk | net  | disk | user |
0      10     13     17     20     24
```

- The disk handler has done 3 units when it is preempted, and finishes the other 3 later.
- The disk handling response ends at 20, although it needed only 6 units from 10.

---

## 4. Polling, Interrupts and DMA

| Method | CPU involvement | Best for |
| :--- | :--- | :--- |
| Polling (programmed I/O) | CPU repeatedly checks device status | Very fast or very simple devices |
| Interrupt driven | One interrupt per byte or small unit | Slow devices such as a keyboard |
| DMA | Controller moves a whole block, then one interrupt | Disks and network cards |

### Worked example: interrupt overhead

A device delivers 1,000,000 bytes per second. Each interrupt costs 2 microseconds of CPU time.

| Method | Interrupts per second | CPU time per second | CPU used |
|:---:|:---:|:---:|:---:|
| Interrupt per byte | 1000000 | 2000 ms | 200% |
| Interrupt per 4 byte word | 250000 | 500 ms | 50% |
| DMA, 4000 byte blocks | 250 | 0.5 ms | 0.05% |

At one interrupt per byte the CPU would be completely used up by this device. With DMA it is almost free.

---

## 5. A User-Space Analogy: Signals

A program cannot install hardware interrupt handlers, but **signals** behave in a similar way: an asynchronous event, a registered handler, masking, and return to the interrupted code.

```c
#include <signal.h>
#include <stdio.h>
#include <string.h>
#include <sys/time.h>
#include <unistd.h>

static volatile sig_atomic_t ticks = 0;

/* the "interrupt service routine": keep it short */
static void on_tick(int sig) {
    (void)sig;
    ticks++;
}

int main(void) {
    struct sigaction sa;
    memset(&sa, 0, sizeof sa);
    sa.sa_handler = on_tick;          /* one entry in the "vector table" */
    sigaction(SIGALRM, &sa, NULL);

    sigset_t block, old;
    sigemptyset(&block);
    sigaddset(&block, SIGALRM);
    sigprocmask(SIG_BLOCK, &block, &old);   /* mask the interrupt */

    struct itimerval it = { {0, 20000}, {0, 20000} };  /* every 20 ms */
    setitimer(ITIMER_REAL, &it, NULL);

    while (ticks < 5) {
        sigsuspend(&old);             /* unmask and sleep, atomically */
        printf("interrupt %d handled, back in main\n", (int)ticks);
    }
    memset(&it, 0, sizeof it);
    setitimer(ITIMER_REAL, &it, NULL);      /* switch the timer off */
    puts("timer stopped");
    return 0;
}
```

Output:

```text
interrupt 1 handled, back in main
interrupt 2 handled, back in main
interrupt 3 handled, back in main
interrupt 4 handled, back in main
interrupt 5 handled, back in main
timer stopped
```

- `sigaction` registers the handler.
- `sigprocmask` masks the signal, like disabling an interrupt around a critical section.
- `sigsuspend` unmasks and sleeps in one atomic step, so no signal is lost.

---

## 6. Why the Timer Interrupt Matters

Without it, a program stuck in a loop would keep the CPU. The kernel programs the timer, and each tick lets it update accounting and decide whether to preempt.

A **page fault** is also handled through this machinery: the faulting instruction is restarted after the page is loaded.

---

## Common Mistakes

- **"A trap is asynchronous."** A trap or exception comes from the current instruction, so it is synchronous.
- **"The CPU stops in the middle of any instruction."** It normally responds between instructions. A fault is raised by the instruction itself.
- **Doing slow work inside the handler.** Keep it short and defer the rest.
- **"DMA means no interrupts."** It means one per block.

---

## Exam notes

**Memorise**

- Interrupt (hardware, asynchronous), trap (intentional), exception (error).
- Vector table maps number to handler address.
- Sequence: save state, dispatch, service, acknowledge, restore.

**Likely questions**

1. **What is an interrupt vector?**
   - A table of handler addresses indexed by interrupt number.

2. **Why is DMA used?**
   - To move blocks without the CPU copying each byte, with one interrupt per block.

3. **Differentiate polling and interrupts.**
   - Polling wastes cycles checking. Interrupts notify the CPU only when needed.

4. **Why are some interrupts masked?**
   - To protect a critical section of the kernel from being interrupted.
