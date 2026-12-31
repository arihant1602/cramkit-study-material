---
title: "Protothreads"
summary: "Stackless lightweight threads in C, how the switch based implementation works, API, example and limitations."
---

# Protothreads

## The idea

A tiny microcontroller may not have RAM for a separate stack per thread. **Protothreads**, introduced by Adam Dunkels, give code that **looks** sequential and can "wait", while using only about **two bytes** per thread and no extra stack. They are used in the Contiki operating system.

## Definition

A protothread is a **stackless, cooperative** thread written as a C function. When it has to wait, the function **returns**, remembering the line where it stopped. The next call jumps back to that line.

## API

| Macro | Meaning |
| --- | --- |
| `PT_INIT(pt)` | Initialise the control structure |
| `PT_BEGIN(pt)`, `PT_END(pt)` | Bracket the body |
| `PT_WAIT_UNTIL(pt, c)` | Block until condition c is true |
| `PT_WAIT_WHILE(pt, c)` | Block while c is true |
| `PT_YIELD(pt)` | Give up the CPU once |
| `PT_EXIT`, `PT_RESTART` | Stop or start over |

## How it works

The "local continuation" is a line number used as a `case` label inside a `switch`. The program below defines its own minimal version so you can compile and run it.

```c
#include <stdio.h>

struct pt { unsigned short lc; };

#define PT_INIT(p)          ((p)->lc = 0)
#define PT_BEGIN(p)         switch ((p)->lc) { case 0:
#define PT_WAIT_UNTIL(p, c) do { (p)->lc = __LINE__; case __LINE__: \
                                 if (!(c)) return 0; } while (0)
#define PT_END(p)           } PT_INIT(p); return 1

static int tick;

static int blink(struct pt *p)
{
    static int next;                 /* must be static */

    PT_BEGIN(p);
    for (next = 3; next <= 9; next += 3) {
        PT_WAIT_UNTIL(p, tick >= next);
        printf("LED toggled at tick %d\n", tick);
    }
    PT_END(p);
}

int main(void)
{
    struct pt p;
    PT_INIT(&p);
    for (tick = 0; tick < 12; tick++)
        if (blink(&p))
            break;
    return 0;
}
```

Output:

```text
LED toggled at tick 3
LED toggled at tick 6
LED toggled at tick 9
```

## Cooperative scheduling

```c
for (;;) {
    blink(&pt1);
    read_keys(&pt2);
    serial_task(&pt3);
}
```

Each call runs until it blocks, then the next one runs. There is no preemption, so a thread that loops without waiting starves the others.

## Comparison

| Point | Protothread | RTOS thread | State machine |
| --- | --- | --- | --- |
| Stack | None of its own | One per thread | None |
| RAM per task | About 2 bytes | Hundreds of bytes or more | A state variable |
| Preemption | No | Yes | No |
| Code style | Sequential | Sequential | Explicit states |
| Local variables kept across waits | Only if static | Yes | Only if static |

## Limitations

- Ordinary local variables lose their values when the thread blocks.
- You cannot block inside a function called by the protothread; use a child protothread.
- A `switch` statement inside the body can clash with the switch based implementation.
- Priorities and real time guarantees are not provided.

## Where to use

Sensor nodes, small 8 bit controllers, protocol handling and replacing complex hand written state machines.

## Common mistakes

- Using a non static local that must survive a wait.
- Thinking protothreads are preemptive.
- Putting a delay loop inside one instead of waiting on a timer condition.
- Reusing one `struct pt` for two threads.

## Exam notes

**Memorise:** stackless, cooperative, two bytes, main macros, limitation on locals.

**Likely questions**

1. *Why are protothreads lightweight?* They share one stack and save only a resume position.
2. *What happens at PT_WAIT_UNTIL when the condition is false?* The function returns and resumes there next time.
3. *Who schedules them?* A loop in the application or the OS event system.
4. *One drawback?* No preemption.
