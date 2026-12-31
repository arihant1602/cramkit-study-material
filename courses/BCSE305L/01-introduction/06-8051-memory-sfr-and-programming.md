---
title: "8051 Memory Organisation, SFRs and Port Programming"
summary: "Internal RAM map, special function registers, addressing modes, core instructions and simple port programs."
---

# 8051 Memory Organisation, SFRs and Port Programming

## The idea

The 8051 keeps code and data in **separate address spaces** (Harvard style). On the chip, a small RAM holds registers, bit flags, general data and the stack, and a second area of the same size holds the special function registers that control the hardware.

## Internal data memory map

| Address | Area | Notes |
| --- | --- | --- |
| 00H to 07H | Register bank 0 | R0 to R7 after reset |
| 08H to 0FH | Register bank 1 | |
| 10H to 17H | Register bank 2 | |
| 18H to 1FH | Register bank 3 | |
| 20H to 2FH | Bit-addressable RAM | 16 bytes, bit addresses 00H to 7FH |
| 30H to 7FH | General purpose RAM | 80 bytes, data and stack |
| 80H to FFH | SFR space | Direct addressing only |

Program memory: 0000H to 0FFFH on chip (4 KB), expandable to FFFFH. External data memory is a separate 64 KB reached with MOVX.

## Special function registers

| SFR | Address | Use | Bit addressable |
| --- | --- | --- | --- |
| ACC | E0H | Accumulator | Yes |
| B | F0H | Multiply, divide | Yes |
| PSW | D0H | Flags, bank select | Yes |
| SP | 81H | Stack pointer | No |
| DPL, DPH | 82H, 83H | Data pointer | No |
| P0, P1, P2, P3 | 80H, 90H, A0H, B0H | Ports | Yes |
| IE, IP | A8H, B8H | Interrupt enable, priority | Yes |
| TMOD | 89H | Timer mode | No |
| TCON | 88H | Timer control, external interrupt flags | Yes |
| TL0, TH0, TL1, TH1 | 8AH, 8CH, 8BH, 8DH | Timer counts | No |
| SCON | 98H | Serial control | Yes |
| SBUF | 99H | Serial data buffer | No |
| PCON | 87H | Power control, SMOD | No |

An SFR is bit addressable when its address ends in 0H or 8H.

### The four SFRs most often asked

**TCON:** TF1, TR1, TF0, TR0, IE1, IT1, IE0, IT0 (bit 7 first). TF is the overflow flag, TR starts the timer, IE is the external interrupt flag, IT selects edge (1) or level (0) triggering.

**SCON:** SM0, SM1, SM2, REN, TB8, RB8, TI, RI. SM0 and SM1 select the serial mode, REN enables reception, TI and RI are the transmit and receive flags.

**PCON:** bit 7 is SMOD (doubles the baud rate), bits 3 and 2 are general flags GF1 and GF0, bit 1 is PD (power down), bit 0 is IDL (idle mode).

**SBUF:** one name, two physical registers. Writing loads the transmit buffer; reading returns the received byte.

## Addressing modes

| Mode | Example | Meaning |
| --- | --- | --- |
| Immediate | `MOV A,#25H` | Operand is the constant |
| Register | `MOV A,R3` | Operand in a register |
| Direct | `MOV A,30H` | Operand at RAM or SFR address |
| Register indirect | `MOV A,@R0` | Register holds the address |
| Indexed | `MOVC A,@A+DPTR` | Table lookup in code memory |

## Core instructions

| Group | Instructions |
| --- | --- |
| Data transfer | MOV, MOVX, MOVC, PUSH, POP, XCH |
| Arithmetic | ADD, ADDC, SUBB, INC, DEC, MUL, DIV |
| Logic | ANL, ORL, XRL, CPL, RL, RR |
| Bit | SETB, CLR, CPL, JB, JNB |
| Branch | SJMP, LJMP, ACALL, LCALL, RET, DJNZ, CJNE, JZ, JNZ |

## Worked example 1: address arithmetic

**Q:** Which byte and bit is bit address 2BH? What are the addresses of R5 in bank 2?

**A:** Bit 2BH is number 43. Byte $= 20H + 43 \div 8 = 25H$, bit $= 43 \bmod 8 = 3$, so it is bit 3 of byte 25H. Bank 2 starts at 10H, so R5 is at 15H.

## Worked example 2: port input and output in C

A door sensor on P1.0 gives 1 when the door is open. Sound a buzzer on P1.7 while it is open.

```c
#include <reg51.h>

sbit DOOR = P1^0;
sbit BUZZER = P1^7;

void main(void)
{
    DOOR = 1;              /* writing 1 makes the pin an input */
    BUZZER = 0;
    while (1) {
        BUZZER = DOOR;     /* buzzer follows the door sensor */
    }
}
```

The same in assembly:

```text
        ORG 0000H
        SETB P1.0          ; input
AGAIN:  MOV C,P1.0
        MOV P1.7,C
        SJMP AGAIN
        END
```

## Using a port pin

To read a pin, first write 1 to its latch (ports hold FFH after reset). To drive a load, note that a pin sinks more current than it sources, so connect LEDs active low or use a transistor driver for buzzers, relays and motors.

## Common mistakes

- Treating the upper 128 bytes of an 8052 as the SFRs. They share addresses but SFRs use direct addressing and the extra RAM uses indirect addressing.
- Writing `MOV A,25H` when the constant 25H is meant. The `#` is required.
- Trying to SETB a bit of TMOD. TMOD is not bit addressable.
- Reading an input pin after writing 0 to it.

## Exam notes

**Memorise:** RAM map with ranges, SFR addresses, TCON, SCON and PCON bits, five addressing modes.

**Likely questions**

1. *What is the size of bit-addressable RAM?* 16 bytes, that is 128 bits, from 20H to 2FH.
2. *Why does writing to SBUF not overwrite received data?* Transmit and receive buffers are separate registers at one address.
3. *Which instruction reads a constant table in ROM?* MOVC A,@A+DPTR.
4. *How is a port pin configured as input?* Write 1 to it.
