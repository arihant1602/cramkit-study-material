---
title: "eCos Real Time Operating System"
summary: "eCos features, component architecture, configuration, schedulers, kernel API and an example with threads and a semaphore."
---

# eCos Real Time Operating System

## The idea

**eCos** (Embedded Configurable Operating System) is a free, open source RTOS for deeply embedded systems. Its main idea: you **build only the parts you need**, at compile time, so the image can be very small. It was started by Cygnus Solutions and later maintained by Red Hat and the community.

## Salient features

- Open source, royalty free.
- Highly **configurable** through components and options.
- Ports to many processors (ARM, MIPS, PowerPC, x86 and others).
- Preemptive, priority based kernel with fast, bounded interrupt handling.
- Synchronisation: mutex, semaphore, condition variable, event flag, mailbox.
- Counters, clocks and alarms.
- POSIX and uITRON compatibility layers.
- Networking, file system and device driver support.
- **RedBoot** bootloader and GDB debugging support.

## Architecture

```mermaid
flowchart TD
    APP["Application"] --> API["Kernel API, POSIX, uITRON, C library"]
    API --> K["Kernel: scheduler, synchronisation, timers"]
    API --> S["Networking, file systems"]
    K --> D["Device drivers"]
    S --> D
    K --> HAL["Hardware abstraction layer"]
    D --> HAL
    HAL --> HW["Processor and board"]
```

The **HAL** hides processor differences (start-up, interrupts, context switch), so porting mainly means writing a new HAL.

**Configuration:** a graphical tool or `ecosconfig` selects packages; the Component Definition Language describes options and dependencies. Unused code is never compiled.

## Schedulers

| Scheduler | Behaviour |
| --- | --- |
| Bitmap | One thread per priority level (up to 32); very fast and small |
| Multilevel queue (MLQ) | Many threads per level, optional timeslicing; the usual default |

Lower number means **higher** priority. Mutexes can be configured with priority inheritance or ceiling to avoid inversion.

## Interrupt handling

Two levels: the **ISR** runs at once and does the minimum; it asks for a **DSR** (deferred service routine), which runs soon after with interrupts enabled and may signal threads.

## Kernel API

| Call | Purpose |
| --- | --- |
| `cyg_thread_create`, `cyg_thread_resume` | Create (suspended) and start a thread |
| `cyg_thread_delay` | Sleep for a number of ticks |
| `cyg_semaphore_init`, `_wait`, `_post` | Counting semaphore |
| `cyg_mutex_init`, `_lock`, `_unlock` | Mutual exclusion |
| `cyg_mbox_create`, `_put`, `_get` | Mailbox |
| `cyg_flag_init`, `_setbits`, `_wait` | Event flags |
| `cyg_alarm_create`, `_initialize` | Timed callbacks |
| `cyg_user_start` | Application entry point, before the scheduler starts |

## Worked example: producer and consumer

A sensor thread posts a semaphore; a display thread waits for it. Threads and stacks are static, so memory use is known at build time.

```c
#include <cyg/kernel/kapi.h>

#define STACK 4096

static cyg_uint8 stack1[STACK], stack2[STACK];
static cyg_thread thread1, thread2;
static cyg_handle_t h1, h2;
static cyg_sem_t data_ready;
static volatile int reading;

static void sensor(cyg_addrword_t arg)
{
    for (;;) {
        reading++;                     /* read the sensor here */
        cyg_semaphore_post(&data_ready);
        cyg_thread_delay(100);         /* ticks */
    }
}

static void display(cyg_addrword_t arg)
{
    for (;;) {
        cyg_semaphore_wait(&data_ready);
        diag_printf("value %d\n", reading);
    }
}

void cyg_user_start(void)
{
    cyg_semaphore_init(&data_ready, 0);
    cyg_thread_create(10, sensor, 0, "sensor", stack1, STACK, &h1, &thread1);
    cyg_thread_create(11, display, 0, "display", stack2, STACK, &h2, &thread2);
    cyg_thread_resume(h1);
    cyg_thread_resume(h2);
}
```

Add `#include <cyg/infra/diag.h>` for `diag_printf`. This needs an eCos build for your board. With the common 100 Hz system clock, 100 ticks is one second.

## eCos compared with embedded Linux

| Point | eCos | Embedded Linux |
| --- | --- | --- |
| Footprint | Tens of kilobytes upward | Megabytes |
| MMU | Not needed | Normally needed |
| Real time | Designed for it | Needs real time patches or options |
| Model | Single process, many threads | Processes and threads |
| Configuration | Compile time, fine grained | Kernel config and packages |

## Common mistakes

- Forgetting that a created thread stays suspended until resumed.
- Calling blocking functions from an ISR or DSR.
- Thinking a larger priority number means more urgent.
- Allocating too small a stack.

## Exam notes

**Memorise:** full form, five features, layered diagram, two schedulers, ISR and DSR, key calls.

**Likely questions**

1. *Why is eCos small?* Only the selected components are compiled in.
2. *Role of the HAL?* Portability across hardware.
3. *Where does the application start?* `cyg_user_start`.
4. *What is a DSR?* The deferred part of interrupt processing.
