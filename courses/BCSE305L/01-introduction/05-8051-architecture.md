---
title: "8051 Microcontroller Architecture"
summary: "Features, block diagram, pins, registers, clock, ports, timers, serial port and interrupts of the 8051."
---

# 8051 Microcontroller Architecture

## The idea

The 8051 is a complete small computer on one chip: processor, program memory, data memory, ports, timers, a serial port and an interrupt system. Intel introduced it in 1980 as the MCS-51 family, and many makers still sell compatible parts.

## Features

| Feature | 8051 |
| --- | --- |
| CPU | 8 bit |
| Program memory on chip | 4 KB ROM |
| Data memory on chip | 128 bytes RAM |
| External memory | Up to 64 KB code and 64 KB data |
| I/O | 32 lines in four ports P0 to P3 |
| Timers/counters | Two 16 bit (T0, T1) |
| Serial port | One full-duplex UART |
| Interrupts | Five sources, two priority levels |
| Buses | 16 bit address, 8 bit data |
| Special | Boolean (single bit) processor, on-chip oscillator |

## Block diagram

```mermaid
flowchart TD
    OSC["Oscillator and timing"] --> CPU["CPU: ALU, A, B, PSW"]
    INT["Interrupt control"] --> BUS["Internal 8 bit bus"]
    CPU <--> BUS
    BUS <--> ROM["4 KB program ROM"]
    BUS <--> RAM["128 byte RAM and SFRs"]
    BUS <--> TMR["Timer 0 and Timer 1"]
    BUS <--> UART["Serial port: TXD, RXD"]
    BUS <--> BC["Bus control: ALE, PSEN, EA"]
    BUS <--> PORTS["Ports P0, P1, P2, P3"]
```

## CPU registers

| Register | Size | Purpose |
| --- | --- | --- |
| A (accumulator) | 8 | Arithmetic, logic, data transfer |
| B | 8 | Used by MUL and DIV |
| R0 to R7 | 8 | Working registers, four banks |
| PSW | 8 | Flags and bank select |
| SP | 8 | Stack pointer, 07H after reset |
| DPTR (DPH, DPL) | 16 | Address for external data and code tables |
| PC | 16 | Address of next instruction, 0000H after reset |

**PSW bits** (bit 7 to bit 0): CY (carry), AC (auxiliary carry), F0 (user flag), RS1, RS0 (register bank), OV (overflow), one user-definable bit, P (parity of A).

## Pins (40 pin DIP)

| Pins | Function |
| --- | --- |
| P1.0 to P1.7 | General I/O |
| P0.0 to P0.7 | I/O, or multiplexed low address and data AD0 to AD7. Needs pull-ups when used as I/O |
| P2.0 to P2.7 | I/O, or high address A8 to A15 |
| P3.0, P3.1 | RXD, TXD |
| P3.2, P3.3 | INT0, INT1 |
| P3.4, P3.5 | T0, T1 counter inputs |
| P3.6, P3.7 | WR, RD |
| XTAL1, XTAL2 | Crystal |
| RST | Reset (high for at least two machine cycles) |
| EA | 0: fetch all code externally; 1: use internal ROM first |
| PSEN | Read strobe for external program memory |
| ALE | Latches the low address byte from P0 |
| VCC, GND | Power |

## Clock and machine cycle

One **machine cycle** of the classic 8051 takes 12 oscillator periods.

$$T_{mc} = \frac{12}{f_{osc}}$$

| Crystal | Machine cycle |
| --- | --- |
| 12 MHz | 1.000 microseconds |
| 11.0592 MHz | 1.085 microseconds |

Instructions take 1, 2 or 4 machine cycles (MUL and DIV take 4).

## Interrupts

| Source | Flag | Vector |
| --- | --- | --- |
| External 0 | IE0 | 0003H |
| Timer 0 | TF0 | 000BH |
| External 1 | IE1 | 0013H |
| Timer 1 | TF1 | 001BH |
| Serial | RI or TI | 0023H |

Reset starts at 0000H. The **IE** register bits are EA, (unused), (ET2 on 8052), ES, ET1, EX1, ET0, EX0 from bit 7 to bit 0. **IP** sets the priority of each source.

## Worked example: timing a delay loop

**Problem:** With a 12 MHz crystal, how long does this subroutine take? MOV takes 1 cycle, DJNZ 2 and RET 2.

```text
DELAY:  MOV R7,#250
LOOP:   DJNZ R7,LOOP
        RET
```

**Solution:** $1 + (250 \times 2) + 2 = 503$ machine cycles, which is **503 microseconds**. Add 2 cycles if the ACALL that reaches it is counted: 505 microseconds.

## Limitations of the 8051

| Constraint | How a designer overcomes it |
| --- | --- |
| 128 bytes RAM | External RAM, or a derivative such as the 8052 (256 bytes) |
| 4 KB ROM | External ROM or a flash derivative (AT89S52 has 8 KB) |
| No ADC, DAC, PWM | External converters, or software PWM with timers |
| 12 clocks per cycle | Faster single-cycle derivatives |
| One UART | External UART or software serial |
| No watchdog | Use a derivative with one, or an external supervisor chip |

## Common mistakes

- Saying the 8051 has 40 I/O lines. It has 40 pins and 32 I/O lines.
- Using P0 as output without external pull-up resistors.
- Taking the instruction time as one oscillator period.
- Forgetting that SP starts at 07H, so the stack overlaps register bank 1 unless moved.

## Exam notes

**Memorise:** the feature table, block diagram, P3 alternate functions, interrupt vectors, machine cycle formula.

**Likely questions**

1. *Role of ALE?* It signals that P0 carries the low address byte so an external latch can capture it.
2. *Role of EA?* It selects whether code is fetched from internal or external program memory.
3. *How many register banks are there and how are they chosen?* Four, using RS1 and RS0 in PSW.
4. *What is DPTR?* A 16 bit pointer used to access external data memory and code tables.
