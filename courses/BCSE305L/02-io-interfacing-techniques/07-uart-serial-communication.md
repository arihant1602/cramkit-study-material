---
title: "UART and 8051 Serial Communication"
summary: "Asynchronous framing, SCON and SBUF, baud rate with Timer 1, and programs to send and receive strings."
---

# UART and 8051 Serial Communication

## The idea

Sending 8 bits in parallel needs 8 wires. Serial communication sends them one after another on one wire. A **UART** (universal asynchronous receiver/transmitter) converts between bytes and this bit stream without a shared clock.

## Frame format

```text
 idle  start  D0 D1 D2 D3 D4 D5 D6 D7  stop  idle
 ----+      +--+--+--+--+--+--+--+--+ +----------
     |______|  data, LSB first       |_|
```

The line idles high. A low **start bit** tells the receiver to begin timing; data follow LSB first; an optional parity bit; then a high **stop bit**. Both ends must agree on the **baud rate**.

| Term | Meaning |
| --- | --- |
| Synchronous | Clock sent or shared |
| Asynchronous | No clock; start and stop bits |
| Simplex, half duplex, full duplex | One way, both ways in turn, both ways at once |

## 8051 serial hardware

```mermaid
flowchart LR
    CPU["CPU"] -->|"write SBUF"| TX["Transmit shift register"] -->|"TXD P3.1"| OUT["Other device"]
    OUT -->|"RXD P3.0"| RX["Receive shift register"] --> RB["Receive SBUF"] -->|"read SBUF"| CPU
    T1["Timer 1, mode 2"] --> CLK["Divide by 32 or 16"]
    CLK --> TX
    CLK --> RX
    TX --> TI["TI flag"]
    RX --> RI["RI flag"]
```

A MAX232 converts these TTL levels to RS232 levels for a PC.

**SCON:** SM0 SM1 SM2 REN TB8 RB8 TI RI.

| SM0 SM1 | Mode | Format | Baud |
| --- | --- | --- | --- |
| 00 | 0 | Shift register | $f_{osc}/12$ |
| 01 | 1 | 10 bit (start, 8 data, stop) | Set by Timer 1 |
| 10 | 2 | 11 bit | $f_{osc}/64$ or $/32$ |
| 11 | 3 | 11 bit | Set by Timer 1 |

SCON = 50H selects mode 1 with reception enabled.

## Baud rate

In modes 1 and 3 with Timer 1 in mode 2:

$$\text{baud} = \frac{2^{SMOD}}{32} \times \frac{f_{osc}}{12 \times (256 - TH1)}$$

For 11.0592 MHz and SMOD = 0: $\text{baud} = 28800/(256 - TH1)$.

| Baud | TH1 |
| --- | --- |
| 9600 | FDH (-3) |
| 4800 | FAH (-6) |
| 2400 | F4H (-12) |
| 1200 | E8H (-24) |

Setting SMOD (PCON bit 7) doubles each rate.

> [!WARNING]
> At **12 MHz** an accurate 9600 baud is not possible. TH1 = FDH gives 10417 baud (8.5 percent high); SMOD = 1 with TH1 = F9H gives 8929 (7 percent low). A UART tolerates only about 2 to 3 percent. State this and use 11.0592 MHz. At 12 MHz, 4800 baud works with SMOD = 1 and TH1 = F3H (4808 baud, 0.16 percent error).

**Why 11.0592 MHz?** It divides exactly into the standard baud rates.

## Transmit steps

1. TMOD = 20H. 2. Load TH1. 3. SCON = 50H. 4. Start TR1. 5. Write the byte to SBUF. 6. Wait for TI = 1. 7. Clear TI. Repeat.

### Program 1: send a string continuously (assembly)

```text
        ORG 0000H
        MOV TMOD,#20H       ; Timer 1, mode 2 (baud generator)
        MOV TH1,#0FDH       ; 9600 baud at 11.0592 MHz
        MOV SCON,#50H       ; serial mode 1, REN = 1
        SETB TR1
AGAIN:  MOV DPTR,#MSG
NEXT:   CLR A
        MOVC A,@A+DPTR      ; read one character from code memory
        JZ AGAIN            ; 0 marks the end of the string
        MOV SBUF,A
WAIT:   JNB TI,WAIT         ; wait until the stop bit is sent
        CLR TI
        INC DPTR
        SJMP NEXT
MSG:    DB "HELLO CSE ",0
        END
```

### Program 2: the same in C

```c
#include <reg51.h>

void send(char c)
{
    SBUF = c;
    while (TI == 0);
    TI = 0;
}

void main(void)
{
    char *p;
    TMOD = 0x20;
    TH1 = 0xFD;
    SCON = 0x50;
    TR1 = 1;
    while (1)
        for (p = "HELLO CSE "; *p != '\0'; p++)
            send(*p);
}
```

For a 12 MHz board add `PCON |= 0x80;` and use `TH1 = 0xF3;` for 4800 baud.

### Program 3: receive and display

```c
#include <reg51.h>

void main(void)
{
    TMOD = 0x20;
    TH1 = 0xFD;
    SCON = 0x50;          /* REN = 1 */
    TR1 = 1;
    while (1) {
        while (RI == 0);
        P1 = SBUF;
        RI = 0;
    }
}
```

## Worked example: throughput

At 9600 baud each 8N1 frame is 10 bits.

- Time per byte $= 10/9600 = 1.042$ ms.
- Characters per second $= 960$.
- A 2 KB log takes $2048/960 = 2.13$ s.
- Efficiency $= 8/10 = 80$ percent.

## Common mistakes

- Using Timer 1 mode 1 for baud generation.
- Forgetting to clear TI or RI.
- Connecting TXD to TXD. Cross them: TXD to RXD.
- Connecting RS232 voltages directly to the 8051.

## Exam notes

**Memorise:** frame format, SCON bits, baud formula and TH1 table, the seven transmit steps.

**Likely questions**

1. *Why are start and stop bits needed?* To synchronise the receiver without a clock line.
2. *Which flag shows a byte has arrived?* RI.
3. *TH1 for 2400 baud at 11.0592 MHz?* F4H.
4. *What is the use of serial communication?* Fewer wires for links to PCs, GPS, GSM and Bluetooth modules and other controllers.
