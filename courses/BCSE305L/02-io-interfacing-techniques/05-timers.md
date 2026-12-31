---
title: "8051 Timers"
summary: "TMOD and TCON, timer modes 0, 1 and 2, reload value calculations and delay programs in assembly and C."
---

# 8051 Timers

## The idea

A timer is a counter that counts machine cycles. Load it with a starting value, start it, and it raises a flag when it rolls over. The time taken is exactly known, so you can make precise delays and waveforms without guessing loop lengths.

## Registers

The 8051 has Timer 0 (TH0, TL0) and Timer 1 (TH1, TL1).

**TMOD (89H, not bit addressable):**

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Name | GATE | C/T | M1 | M0 | GATE | C/T | M1 | M0 |
| Timer | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

- C/T = 0: timer (counts machine cycles). C/T = 1: counter (counts pin pulses).
- GATE = 0: TRx alone controls it. GATE = 1: the INTx pin must also be high.

| M1 M0 | Mode | Description | Maximum counts |
| --- | --- | --- | --- |
| 00 | 0 | 13 bit: THx and low 5 bits of TLx | 8192 |
| 01 | 1 | 16 bit | 65536 |
| 10 | 2 | 8 bit auto-reload from THx | 256 |
| 11 | 3 | Timer 0 split into two 8 bit timers | 256 |

**TCON:** TR0, TR1 start the timers; TF0, TF1 are set on overflow.

## Calculating the reload value

$$T_{mc} = \frac{12}{f_{osc}}, \qquad N = \frac{\text{required time}}{T_{mc}}$$

| Mode | Load value |
| --- | --- |
| 0 | $8192 - N$ (TH gets the upper 8 bits, TL the lower 5) |
| 1 | $65536 - N$ |
| 2 | $256 - N$ in THx (and TLx at the start) |

For a square wave of frequency $f$, the delay needed is the **half period** $1/(2f)$.

Longest single delay in mode 1: 65.536 ms at 12 MHz, about 71.11 ms at 11.0592 MHz.

**Steps in a program (polling):** set TMOD, load TH and TL, SETB TRx, wait for TFx, CLR TRx, CLR TFx.

## Example 1: mode 1, unequal on and off times

Pin P1.3 on for 6 ms and off for 4 ms, crystal 11.0592 MHz ($T_{mc} = 1.085$ microseconds).

| Time | N | Load value | TH0, TL0 |
| --- | --- | --- | --- |
| 6 ms | $6000/1.085 = 5530$ | $65536 - 5530 = 60006$ | EAH, 66H |
| 4 ms | $4000/1.085 = 3686$ | $65536 - 3686 = 61850$ | F1H, 9AH |

```text
        ORG 0000H
        MOV TMOD,#01H       ; Timer 0, mode 1
AGAIN:  SETB P1.3
        MOV R6,#0EAH        ; 6 ms
        MOV R7,#66H
        ACALL DELAY
        CLR P1.3
        MOV R6,#0F1H        ; 4 ms
        MOV R7,#9AH
        ACALL DELAY
        SJMP AGAIN

DELAY:  MOV TH0,R6
        MOV TL0,R7
        SETB TR0
HERE:   JNB TF0,HERE
        CLR TR0
        CLR TF0
        RET
        END
```

A cycle-level simulation gives about 6.02 ms high and 4.02 ms low; the extra is instruction overhead.

## Example 2: mode 0

2.5 kHz square wave on P1.2 at 12 MHz. Half period is 200 microseconds, so $N = 200$ and the load is $8192 - 200 = 7992 = 1F38H$, which is 1 1111 0011 1000 in 13 bits. TL takes the low 5 bits (11000 = 18H); TH takes the upper 8 (11111001 = F9H).

```text
        ORG 0000H
        MOV TMOD,#00H       ; Timer 0, mode 0 (13-bit)
AGAIN:  CPL P1.2
        MOV TH0,#0F9H       ; upper 8 bits of 1F38H
        MOV TL0,#18H        ; lower 5 bits of 1F38H
        SETB TR0
WAIT:   JNB TF0,WAIT
        CLR TR0
        CLR TF0
        SJMP AGAIN
        END
```

With software reload the half period comes out near 212 microseconds because of about 12 cycles of overhead. For exactness, reduce N by 12 or use mode 2.

## Example 3: mode 2 auto-reload

A square wave on P1.6 using Timer 1 with a half period near 250 microseconds at 11.0592 MHz: $N = 250/1.085 = 230$, TH1 $= 256 - 230 = 26 = 1AH$.

```text
        ORG 0000H
        MOV TMOD,#20H       ; Timer 1, mode 2
        MOV TH1,#1AH        ; reload value = 256 - 230
        MOV TL1,#1AH
        SETB TR1
AGAIN:  JNB TF1,AGAIN
        CLR TF1
        CPL P1.6
        SJMP AGAIN
        END
```

Actual half period: $230 \times 1.085 = 249.6$ microseconds. In mode 2 the timer is never stopped, so overhead does not accumulate.

## Example 4: long delays

Count overflows. To toggle P2.3 every 100 ms with mode 2: one overflow is 249.6 microseconds, and $100000/249.6 \approx 400$, built as $2 \times 200$ loops.

```text
        ORG 0000H
        MOV TMOD,#02H       ; Timer 0, mode 2
        MOV TH0,#1AH        ; 230 counts per overflow
        MOV TL0,#1AH
        SETB TR0
AGAIN:  CPL P2.3
        MOV R1,#2
OUTER:  MOV R0,#200
INNER:  JNB TF0,INNER
        CLR TF0
        DJNZ R0,INNER
        DJNZ R1,OUTER
        SJMP AGAIN
        END
```

Delay $= 400 \times 249.6$ microseconds $= 99.83$ ms.

## Example 5: 1 Hz square wave in C

Half period 500 ms at 12 MHz: use 10 delays of 50 ms. $65536 - 50000 = 15536 = 3CB0H$.

```c
#include <reg51.h>

sbit OUT = P1^0;

void delay50ms(void)
{
    TH0 = 0x3C;
    TL0 = 0xB0;
    TR0 = 1;
    while (TF0 == 0);
    TR0 = 0;
    TF0 = 0;
}

void main(void)
{
    unsigned char i;
    TMOD = 0x01;
    while (1) {
        OUT = !OUT;
        for (i = 0; i < 10; i++) delay50ms();
    }
}
```

## Using the timer interrupt

Polling wastes the CPU. With an interrupt the main program is free.

```text
        ORG 0000H
        LJMP MAIN
        ORG 000BH           ; Timer 0 interrupt vector
        CPL P2.1
        RETI

        ORG 0030H
MAIN:   MOV TMOD,#02H       ; Timer 0, mode 2
        MOV TH0,#38H        ; 256 - 200
        MOV TL0,#38H
        MOV IE,#82H         ; EA = 1, ET0 = 1
        SETB TR0
HERE:   SJMP HERE           ; main program is free here
        END
```

At 12 MHz this gives a 2.5 kHz square wave (200 microsecond half period). TF0 is cleared by hardware when the vector is taken.

## Uses of timers

Delays, waveform and PWM generation, baud rate generation, periodic sampling, measuring pulse width, the RTOS tick.

## Common mistakes

- Using the full period instead of the half period.
- Forgetting to clear TF when polling.
- Splitting a mode 0 value as ordinary high and low bytes.
- Using 1 microsecond per count with an 11.0592 MHz crystal.

## Exam notes

**Memorise:** TMOD layout, four modes, load formulas, the polling sequence, vectors 000BH and 001BH.

**Likely questions**

1. *TMOD for Timer 1 mode 1 and Timer 0 mode 2?* 12H.
2. *Mode 1 value for 1 ms at 12 MHz?* FC18H.
3. *Advantage of mode 2?* Hardware reload, so no software overhead or drift.
4. *What does GATE do?* Lets the external INT pin control when the timer runs, useful for measuring pulse width.
