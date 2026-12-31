---
title: "Encoders and Decoders"
summary: "Combinational decoders, encoders and priority encoders, their 8051 interfacing, and rotary shaft encoders."
---

# Encoders and Decoders

## The idea

Microcontroller pins are scarce. A **decoder** lets a few pins select one of many devices. An **encoder** lets many input lines be read through a few pins.

## Decoder

An $n$-to-$2^n$ decoder activates the one output whose number equals the input code. It usually has enable inputs.

**74LS138 truth table** (enabled; outputs active low):

| C B A | Low output |
| --- | --- |
| 000 | Y0 |
| 001 | Y1 |
| 010 | Y2 |
| 011 | Y3 |
| 100 | Y4 |
| 101 | Y5 |
| 110 | Y6 |
| 111 | Y7 |

When disabled, all outputs are high.

**Uses:** memory and I/O chip select, digit selection in multiplexed displays, keypad row scanning, instruction decoding.

## Interfacing a 3-to-8 decoder with the 8051

Three port pins drive eight active-low LEDs.

```mermaid
flowchart LR
    M["8051"] -->|"P1.0 = A, P1.1 = B, P1.2 = C"| D["74LS138"]
    M -->|"P1.3 to enable G2A"| D
    D -->|"Y0 to Y7"| L["8 LEDs with resistors to VCC"]
```

G1 is tied high and G2B low.

### Worked example: running light

```c
#include <reg51.h>

void delay(void)
{
    unsigned int i;
    for (i = 0; i < 20000; i++);
}

void main(void)
{
    unsigned char n;
    while (1) {
        for (n = 0; n < 8; n++) {
            P1 = n;          /* C B A = n, P1.3 = 0 enables the decoder */
            delay();
        }
    }
}
```

Each value of n lights one LED. Without a decoder this needs 8 pins; with it, 3 (4 with enable).

## Encoder

A $2^n$-to-$n$ encoder gives the binary number of the active input. A plain encoder fails if two inputs are active together, so a **priority encoder** reports the highest-numbered one and provides a "valid" output.

**4-to-2 priority encoder**

| D3 D2 D1 D0 | A1 A0 | Valid |
| --- | --- | --- |
| 0 0 0 0 | x x | 0 |
| 0 0 0 1 | 0 0 | 1 |
| 0 0 1 x | 0 1 | 1 |
| 0 1 x x | 1 0 | 1 |
| 1 x x x | 1 1 | 1 |

$A1 = D3 + D2$ and $A0 = D3 + \overline{D2}\,D1$.

**Uses:** keyboard encoding, interrupt priority, reading rotary switches. The **74LS148** is an 8-to-3 priority encoder with active-low inputs and outputs.

## Rotary (shaft) encoders

In sensing work "encoder" often means a device that reports shaft position.

- **Absolute encoder:** each angle has a unique code, often **Gray code** so that only one bit changes between neighbours.
- **Incremental encoder:** produces pulses on two channels, A and B, 90 degrees apart (**quadrature**). Which channel leads tells the direction.

```text
Clockwise          A: __|--|__|--|__
                   B: ____|--|__|--|
```

Rule: on a rising edge of A, if B is low the shaft turns one way; if B is high, the other way.

### Worked example: speed and resolution

An incremental encoder gives 360 pulses per revolution (PPR). 600 pulses of channel A are counted in 0.5 s.

- Revolutions $= 600 / 360 = 1.667$.
- Speed $= 1.667 / 0.5 = 3.333$ rev/s $= 200$ rpm.
- Using both edges of both channels (x4 decoding) gives $360 \times 4 = 1440$ counts per turn, that is $0.25$ degree per count.

### Binary to Gray

$G = B \oplus (B \gg 1)$. For 6 (0110): $0110 \oplus 0011 = 0101$.

## Encoder versus decoder

| Point | Encoder | Decoder |
| --- | --- | --- |
| Lines | $2^n$ in, $n$ out | $n$ in, $2^n$ out |
| Purpose | Compress | Expand or select |
| Typical use | Keypad input | Chip select |

Communication also uses the words for **line coding** and data coding, for example NRZ and Manchester, where the transmitter encodes and the receiver decodes.

## Common mistakes

- Reading 74LS138 outputs as active high.
- Forgetting the enable pins, which leaves all outputs high.
- Using a simple encoder where two keys can be pressed together.
- Counting only pulses and ignoring the phase, so direction is lost.

## Exam notes

**Memorise:** 138 pins and truth table, priority encoder table, quadrature rule, Gray code formula.

**Likely questions**

1. *What is the role of a decoder in embedded design?* It selects one of many memory chips or peripherals using few address or port lines.
2. *Why use Gray code on absolute encoders?* Only one bit changes per step, so no large false readings occur at boundaries.
3. *How many outputs has a 4-input decoder?* 16.
4. *How does a priority encoder resolve two active inputs?* It reports the one with higher priority.
