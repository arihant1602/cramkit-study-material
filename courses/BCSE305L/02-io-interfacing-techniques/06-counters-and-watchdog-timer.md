---
title: "Counters and Watchdog Timer"
summary: "Using the 8051 timers as event counters, an object counter design, and how watchdog timers recover a hung system."
---

# Counters and Watchdog Timer

## Counters

### Idea

The same hardware as a timer, but it advances on each **external pulse** instead of each machine cycle. Use it to count objects, people or wheel turns.

### 8051 details

- Set the C/T bit of TMOD to 1.
- Counter 0 counts pulses on P3.4 (T0); counter 1 on P3.5 (T1).
- A count happens on a **1 to 0 transition**. The pin is sampled once per machine cycle, so detection takes 2 cycles and the maximum count rate is $f_{osc}/24$ (500 kHz at 12 MHz).
- Modes 0, 1 and 2 work as for timers.

| Point | Timer | Counter |
| --- | --- | --- |
| C/T bit | 0 | 1 |
| Clock | $f_{osc}/12$ | External pin |
| Measures | Time | Number of events |

### Design: conveyor belt object counter

```mermaid
flowchart LR
    IR["IR transmitter and receiver across belt"] --> SH["Comparator or Schmitt trigger"]
    SH -->|"P3.4, T0"| M["8051"]
    M --> D["LCD or 7 segment display"]
    K["Reset switch"] --> M
```

Each object breaks the beam, giving one falling edge. The counter increments in hardware while the CPU updates the display.

```c
#include <reg51.h>

void main(void)
{
    TMOD = 0x06;          /* Timer 0 as counter, mode 2 */
    TH0 = 0;
    TL0 = 0;
    P3 |= 0x10;           /* P3.4 as input */
    TR0 = 1;
    while (1)
        P1 = TL0;         /* show the count (0 to 255) on port 1 */
}
```

For counts above 255 use mode 1 (16 bit) and read TH0 and TL0.

### Worked example: frequency measurement

Counter 0 counts pulses while Timer 1 makes a 1 second gate. If TH0:TL0 reads 0C35H at the end, frequency $= 3125$ Hz. A shaft giving 20 pulses per turn would then run at $3125 \times 60 / 20 = 9375$ rpm.

## Watchdog timer

### Idea

Software can hang: a stuck sensor loop, a corrupted pointer, electrical noise. Nobody may be there to press reset. A **watchdog timer (WDT)** is a hardware timer that resets the system unless healthy software keeps restarting it.

### Operation

```mermaid
flowchart TD
    A["Start: enable watchdog"] --> B["Main loop does its tasks"]
    B --> C["Refresh the watchdog"]
    C --> B
    B -->|"program hangs, no refresh"| D["Watchdog overflows"]
    D --> E["System reset"]
    E --> A
```

Choose a timeout longer than the worst-case loop time but short enough to limit damage.

### In the 8051 family

The **original 8051 has no watchdog timer**. Three ways to get one:

1. A derivative with a built-in WDT, such as the **AT89S52**. Write 1EH then E1H to the WDTRST register (address A6H) to enable it, and repeat the pair to refresh. It overflows after 16383 machine cycles (about 16.4 ms at 12 MHz) and then pulses reset.
2. An external supervisor chip that resets unless a port pin keeps toggling.
3. A software watchdog using a timer interrupt, which is weaker because a crash may stop interrupts too.

```c
#include <reg51.h>

sfr WDTRST = 0xA6;        /* AT89S52 */

void feed_watchdog(void)
{
    WDTRST = 0x1E;
    WDTRST = 0xE1;
}

void main(void)
{
    feed_watchdog();      /* first pair enables it */
    while (1) {
        P1 = P2;          /* application work, must take under 16 ms */
        feed_watchdog();
    }
}
```

A **timer in mode 1 as a software watchdog**: load Timer 0 for, say, 50 ms with its interrupt enabled; the main loop reloads it every pass. If the loop stops, the interrupt fires and the handler returns the system to a safe state.

In the **PIC**, the WDT runs from its own RC oscillator (nominal 18 ms, extendable with the prescaler) and is cleared with CLRWDT.

### Case study

A remote irrigation controller reads soil sensors and switches a pump. A sensor cable picks up noise and the read loop never ends with the pump on. Without a watchdog the field floods. With a 2 s watchdog the controller resets, switches the pump off at start-up and records a fault.

### Good practice

- Refresh in **one place** in the main loop, only after checking that all tasks ran.
- Never refresh inside a timer interrupt: it keeps running even when the main code is stuck.
- At start-up check whether the reset came from the watchdog and log it.

## Common mistakes

- Believing the plain 8051 has a WDT.
- Timeout shorter than the normal loop, causing endless resets.
- Leaving C/T = 0 when trying to count external pulses.
- Feeding a mechanical switch to a counter without debouncing.

## Exam notes

**Memorise:** C/T bit, T0 and T1 pins, max count rate, watchdog purpose and refresh rule.

**Likely questions**

1. *Five uses of timers and counters?* Delays, PWM, baud rate, event counting, frequency and speed measurement.
2. *Why is a watchdog needed?* To recover automatically from software hangs in unattended systems.
3. *Where does counter 1 get its pulses?* P3.5.
4. *Effect of not refreshing the watchdog?* The system resets.
