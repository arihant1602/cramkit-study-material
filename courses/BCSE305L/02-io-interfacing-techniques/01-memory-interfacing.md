---
title: "Memory Interfacing"
summary: "Memory types, address, data and control lines, address decoding and a full 8051 external ROM and RAM design."
---

# Memory Interfacing

## The idea

A processor talks to all memory chips over the same wires. Memory interfacing means making sure that for any address **exactly one** chip answers, with the right control signal.

## Memory basics

A chip of size $2^n \times m$ has $n$ address lines and $m$ data lines.

| Chip size | Address lines | Example parts |
| --- | --- | --- |
| 2K x 8 | 11 | 2716, 6116 |
| 8K x 8 | 13 | 2764, 6264 |
| 16K x 8 | 14 | 27128 |
| 32K x 8 | 15 | 27256, 62256 |

| Type | Volatile | Write | Use |
| --- | --- | --- | --- |
| SRAM | Yes | Fast | Data, cache |
| DRAM | Yes, needs refresh | Fast | Large main memory |
| Mask ROM, PROM | No | Factory or once | Fixed firmware |
| EPROM | No | Erased by UV | Development (older) |
| EEPROM | No | Byte by byte | Settings |
| Flash | No | Block erase | Program storage |

## Signals of the 8051 external bus

| Signal | Job |
| --- | --- |
| P0 | AD0 to AD7, address and data multiplexed |
| P2 | A8 to A15 |
| ALE | Latch the low address from P0 (74LS373) |
| PSEN | Read external **program** memory, goes to ROM OE |
| RD (P3.7) | Read external **data** memory, goes to RAM OE |
| WR (P3.6) | Write external data memory, goes to RAM WE |
| EA | Tie to GND to run all code from external ROM |

Because PSEN and RD are different strobes, code and data each get a full 64 KB and may use the same addresses.

## Address decoding

**Full (absolute) decoding** uses all higher address lines, so each location has one address. **Partial decoding** ignores some lines: cheaper, but each location appears at several addresses (images).

A **74LS138** is a 3-to-8 decoder: select inputs C, B, A, enables G1 (high), G2A and G2B (low), and outputs Y0 to Y7, of which only the selected one is **low**.

## Worked design

**Problem:** Connect 16 KB of program ROM starting at 0000H and 8 KB of data RAM starting at C000H to an 8051.

**Step 1: lines per chip.** 16 KB needs A0 to A13. 8 KB needs A0 to A12.

**Step 2: address ranges.**

| Chip | Start | End | A15 A14 A13 |
| --- | --- | --- | --- |
| ROM 27128 | 0000H | 3FFFH | 0 0 x |
| RAM 6264 | C000H | DFFFH | 1 1 0 |

**Step 3: decoder.** Feed A15, A14, A13 to C, B, A of a 74LS138. Each output then covers 8 KB.

| Output | Range |
| --- | --- |
| Y0 | 0000H to 1FFFH |
| Y1 | 2000H to 3FFFH |
| Y6 | C000H to DFFFH |

**Step 4: chip selects.** ROM CE = Y0 AND Y1 (an AND gate gives low when either active-low output is low). RAM CE = Y6.

**Step 5: connections.**

```mermaid
flowchart LR
    CPU["8051, EA tied to GND"] -->|"P0: AD0 to AD7"| L["74LS373 latch"]
    CPU -->|"ALE"| L
    L -->|"A0 to A7"| ROM["ROM 16K x 8"]
    L -->|"A0 to A7"| RAM["RAM 8K x 8"]
    CPU -->|"P2: A8 to A13"| ROM
    CPU -->|"P2: A8 to A12"| RAM
    CPU -->|"A13, A14, A15"| D["74LS138"]
    D -->|"Y0 AND Y1"| ROM
    D -->|"Y6"| RAM
    CPU <-->|"P0: D0 to D7"| ROM
    CPU <-->|"P0: D0 to D7"| RAM
    CPU -->|"PSEN to OE"| ROM
    CPU -->|"RD to OE, WR to WE"| RAM
```

**Step 6: how one read happens.** The 8051 puts the address on P2 and P0, pulses ALE to latch A0 to A7, releases P0, then lowers PSEN (code) or RD (data). The selected chip drives the byte onto P0.

## Accessing external data

```text
MOV  DPTR,#0C000H
MOVX A,@DPTR        ; read first RAM byte
INC  DPTR
MOVX @DPTR,A        ; copy it to the next location
```

In C:

```c
#include <reg51.h>
#include <absacc.h>

void main(void)
{
    XBYTE[0xC001] = XBYTE[0xC000];
    while (1);
}
```

## Second example: four chips from one 2-to-4 decoder

Fill 64 KB with four 16K x 8 chips. A0 to A13 go to every chip; A15 and A14 feed a 74LS139.

| A15 A14 | Chip | Range |
| --- | --- | --- |
| 00 | 0 | 0000H to 3FFFH |
| 01 | 1 | 4000H to 7FFFH |
| 10 | 2 | 8000H to BFFFH |
| 11 | 3 | C000H to FFFFH |

Number of chips $= 64\text{K} / 16\text{K} = 4$. To build wider words (for example 16 bit from two x8 chips) the chips share a chip select and each drives half of the data bus.

## Common mistakes

- Forgetting the address latch, or connecting it without ALE.
- Connecting PSEN to RAM.
- Leaving EA high when code must start from external ROM at 0000H.
- Computing the end address as start plus size instead of start plus size minus 1.

## Exam notes

**Memorise:** lines $= \log_2$ (locations); role of ALE, PSEN, RD, WR, EA; decoder truth; the six design steps.

**Likely questions**

1. *How many address lines for 8 KB?* 13.
2. *Why latch P0?* It carries address first and data later; the latch holds the address.
3. *Full versus partial decoding?* Full gives unique addresses; partial saves gates but creates images.
4. *End address of a 4 KB block at 2000H?* 2FFFH.
