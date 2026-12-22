---
title: "8051 Microcontroller Architecture"
summary: "Covers the classic Intel 8051 Harvard architecture, internal block diagram, all 40 DIP pins and alternate functions, RAM/ROM/SFR memory map, key control registers, interrupts, machine cycles, baud-rate math, addressing modes, and worked assembly and Embedded C examples."
---

## 1. Intuition and Historical Context

Introduced by Intel in 1980 as the **MCS-51** family, the **8051** is one of the most influential 8-bit microcontrollers ever built. Even decades later, binary-compatible variants (Atmel/Microchip AT89C51/AT89S52, NXP, Silicon Labs, Nuvoton) remain heavily taught in university labs and embedded into keyboards, remote controls, appliances, and power monitors because the architecture is **compact, transparent, deterministic, and effortless to reason about at the register level**.

Think of the 8051 as a complete miniature computer pressed onto a single 40-pin IC: an 8-bit CPU core, program ROM, data RAM, four 8-bit parallel I/O ports, two 16-bit timer/counters, a full-duplex serial port (UART), and an interrupt controller—all sharing an on-chip crystal oscillator.

### 1.1 Classic MCS-51 Family Variants

| Part | On-Chip ROM | On-Chip RAM | Timers | Interrupt Sources | Serial Port | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **8031** | **0 KB** (ROM-less) | 128 B | 2 (T0, T1) | 5 | 1 UART | Requires external program ROM (`EA'` tied to GND) |
| **8051 / AT89C51** | **4 KB** (Mask / Flash) | 128 B | 2 (T0, T1) | 5 | 1 UART | Classic baseline teaching device |
| **8052 / AT89S52** | **8 KB** (Mask / Flash) | 256 B | 3 (T0, T1, T2) | 6 | 1 UART | Upper 128 B RAM (`80H–FFH`, indirect only) + Timer 2 |
| **8751** | 4 KB UV-EPROM | 128 B | 2 (T0, T1) | 5 | 1 UART | Windowed ceramic package for UV erasure/reprogramming |

### 1.2 Key Architectural Features

- **8-bit CPU:** 8-bit ALU, 8-bit internal data bus, and 8-bit accumulator (`A`).
- **16-bit Address Bus (External):** Can address up to $2^{16} = 64\text{ KB}$ of external program memory and a *separate* $64\text{ KB}$ of external data memory.
- **Harvard Architecture:** Program memory (code) and data memory live in **separate address spaces** with separate control signals (`PSEN'` fetches code; `RD'` and `WR'` access external data). This lets the 8051 keep read-only code in non-volatile ROM while reading/writing data in RAM cleanly.
- **Boolean (Bit) Processor:** Dedicated bit-level instructions (`SETB`, `CLR`, `CPL`, `JB`, `JBC`, `MOV C, bit`) operate directly on single pins and internal flags—ideal for industrial control and C `sbit` manipulation.
- **CISC Instruction Set:** Variable-length instructions (1, 2, or 3 bytes) taking 1, 2, or 4 machine cycles (including single-instruction hardware `MUL AB` and `DIV AB`!).
- **Typical Clock:** Up to 12 MHz on classic NMOS/CMOS 8051 (commonly **11.0592 MHz** for exact UART baud rates).

---

## 2. Internal Block Diagram

```mermaid
flowchart TB
    OSC["Oscillator & Timing (XTAL1, XTAL2)"] --> CPU["8-bit CPU (ALU, A, B, PSW, PC, DPTR, SP, IR)"]
    INT["Interrupt Control (INT0', INT1', T0, T1, Serial)"] --> CPU
    ROM["4 KB On-Chip ROM (Program Memory)"] <--> BUS["Internal Bus & Bus Control (EA', ALE, PSEN')"]
    RAM["128 B On-Chip RAM + SFRs"] <--> BUS
    TMR["Timers / Counters (Timer 0 & Timer 1, 16-bit)"] <--> BUS
    UART["Serial Port (SBUF, TXD, RXD)"] <--> BUS
    CPU <--> BUS
    BUS <--> PORTS["4 Parallel I/O Ports (P0, P1, P2, P3 - 32 Pins)"]
    PORTS --- P0["P0 (AD0-AD7, Open-Drain)"]
    PORTS --- P1["P1 (Pure I/O)"]
    PORTS --- P2["P2 (A8-A15)"]
    PORTS --- P3["P3 (Alternate Control Functions)"]
```

Inside the CPU core itself, the datapath centers on:
- **`A` (Accumulator, 8-bit):** Holds one operand and receives results for almost all ALU operations.
- **`B` (8-bit):** Partner register exclusively used for `MUL AB` (high byte of 16-bit product) and `DIV AB` (remainder), otherwise scratchpad.
- **Two Temporary Registers (`TMP1`, `TMP2`):** Invisible to programmers; latch operands entering the ALU.
- **`PSW` (Program Status Word, 8-bit):** Holds arithmetic flags and register-bank selector bits.
- **`PC` (Program Counter, 16-bit) + Incrementer:** Points to the *next* opcode byte to fetch; resets to `0000H`. Not directly addressable by software.
- **`DPTR` (Data Pointer, 16-bit = `DPH:DPL`):** Points to external data memory (`MOVX`) or program-memory lookup tables (`MOVC`).
- **`SP` (Stack Pointer, 8-bit):** Points to the top of the stack inside *internal* RAM (resets to `07H`!).
- **Instruction Register (IR) & Decoder:** Decodes fetched opcodes and sequences micro-operations.
- **Port Latches & Input Buffers (`Latch 0–3`, `Buffer 0–3`):** Each port pin has an output latch and an input buffer so firmware can write output bits or sample external pin levels.

---

## 3. Pin Diagram and All 40 Pins (DIP-40 Package)

The standard 8051 comes in a **40-pin Dual In-line Package (DIP-40)**. Notice that **32 of the 40 pins** belong to four 8-bit bidirectional ports (`P0–P3`), while the remaining **8 pins** handle power, ground, clock, reset, and external memory control.

```text
                       +-------\/-------+
               P1.0  1 |                | 40  VCC (+5 V)
               P1.1  2 |                | 39  P0.0 / AD0
               P1.2  3 |                | 38  P0.1 / AD1
               P1.3  4 |                | 37  P0.2 / AD2
               P1.4  5 |                | 36  P0.3 / AD3
               P1.5  6 |                | 35  P0.4 / AD4
               P1.6  7 |                | 34  P0.5 / AD5
               P1.7  8 |                | 33  P0.6 / AD6
                RST  9 |      8051      | 32  P0.7 / AD7
        (RXD)  P3.0 10 |    (DIP-40)    | 31  EA' / VPP
        (TXD)  P3.1 11 |                | 30  ALE / PROG'
       (INT0') P3.2 12 |                | 29  PSEN'
       (INT1') P3.3 13 |                | 28  P2.7 / A15
         (T0)  P3.4 14 |                | 27  P2.6 / A14
         (T1)  P3.5 15 |                | 26  P2.5 / A13
        (WR')  P3.6 16 |                | 25  P2.4 / A12
        (RD')  P3.7 17 |                | 24  P2.3 / A11
              XTAL2 18 |                | 23  P2.2 / A10
              XTAL1 19 |                | 22  P2.1 / A9
                GND 20 |                | 21  P2.0 / A8
                       +----------------+
```

*(Watch out for the pin numbering on Port 0: `P0.0` is at pin **39** and `P0.7` is at pin **32**—descending order!)*

### 3.1 Complete Pin Function Reference

| Pin(s) | Name | Function / Alternate Role | Crucial Electrical / Design Note |
| :--- | :--- | :--- | :--- |
| **1–8** | `P1.0–P1.7` | **Port 1:** 8-bit bidirectional I/O | Has **internal pull-ups**. Pure I/O on classic 8051 (on 8052, `P1.0 = T2`, `P1.1 = T2EX`). Write `1` to latch before reading as input! |
| **9** | `RST` | **Reset** (active-**HIGH**) | Hold HIGH for at least **2 machine cycles** (24 clock periods) while oscillator runs to reset CPU (`PC = 0000H`, `SP = 07H`, ports `= FFH`). |
| **10** | `P3.0 / RXD` | Serial data **receive** input | Bidirectional I/O when UART is unused; internal pull-up. |
| **11** | `P3.1 / TXD` | Serial data **transmit** output | Bidirectional I/O when UART is unused. |
| **12** | `P3.2 / INT0'` | **External Interrupt 0** (active-LOW / falling edge) | Controlled by `IT0` (`TCON.0`) and `EX0` (`IE.0`). |
| **13** | `P3.3 / INT1'` | **External Interrupt 1** (active-LOW / falling edge) | Controlled by `IT1` (`TCON.2`) and `EX1` (`IE.2`). |
| **14** | `P3.4 / T0` | **Timer 0** external counter input | Counts 1-to-0 transitions when `C/T' = 1` in `TMOD`. |
| **15** | `P3.5 / T1` | **Timer 1** external counter input | Counts 1-to-0 transitions when `C/T' = 1` in `TMOD`. |
| **16** | `P3.6 / WR'` | External **data memory write** strobe (active-LOW) | Used with `MOVX` writes to external RAM/peripherals. |
| **17** | `P3.7 / RD'` | External **data memory read** strobe (active-LOW) | Used with `MOVX` reads from external RAM/peripherals. |
| **18–19** | `XTAL2`, `XTAL1` | Crystal oscillator connections | Connect quartz crystal between pins 18–19 plus two ~30 pF load capacitors to GND (or drive `XTAL1` with external clock, leaving `XTAL2` floating). |
| **20** | `GND` (`VSS`) | Circuit ground reference | 0 V reference. |
| **21–28** | `P2.0–P2.7` | **Port 2:** I/O **or** high address byte `A8–A15` | Internal pull-ups. Automatically emits `A8–A15` during external code/16-bit data accesses. |
| **29** | `PSEN'` | **Program Store Enable** (active-LOW) | Connects to `OE'` of external **program** ROM (`MOVC` and external opcode fetches). |
| **30** | `ALE / PROG'` | **Address Latch Enable** | Pulses HIGH to latch lower address byte `A0–A7` from multiplexed `P0` (`AD0–AD7`) into an external latch (e.g., 74LS373). Pulses at $f_{\text{osc}}/6$ continuously (skipping 1 pulse during `MOVX`). |
| **31** | `EA' / VPP` | **External Access** (active-LOW) | **Tie HIGH (`+5 V`)** to fetch `0000H–0FFFH` from internal ROM (falling back to external for `1000H–FFFFH`). **Tie LOW (`GND`)** to fetch *all* code externally (mandatory on ROM-less 8031). |
| **32–39** | `P0.7–P0.0` | **Port 0:** I/O **or** multiplexed `AD7–AD0` | **Open-drain** outputs! Has **NO internal pull-ups** for general I/O—must attach external **10 kΩ pull-up resistors** to `+5 V` to output logic HIGH. |
| **40** | `VCC` | Supply voltage | Typically `+5 V` (±10% for AT89C51). |

> [!IMPORTANT]
> **Why Does Port 0 Need External Pull-Up Resistors?** Unlike Ports 1, 2, and 3 (which contain weak internal pull-up transistors), Port 0 uses open-drain MOSFETs so it can safely float (high-impedance) when acting as a bidirectional multiplexed data bus (`AD0–AD7`) without fighting external memory chips. When used as a regular output port, writing `1` simply turns the pull-down MOSFET *off*, leaving the pin floating—without external 10 kΩ pull-ups to `VCC`, a pin written to `1` never rises to `+5 V`!

### 3.2 Quasi-Bidirectional Port Rule (Read-Before-Input)

All 8051 ports boot to **`FFH`** (logic 1) on reset so pins default to safe inputs. If firmware previously wrote `0` to a pin (turning its pull-down transistor ON, shorting the pin to GND) and then tries to read an external switch on that pin, the read always returns `0`! **Always write `1` to a port bit before configuring/using it as an input.**

---

## 4. Internal Memory Organization

Because the 8051 uses **Harvard architecture**, program memory and data memory are completely separate address spaces:

1. **Program Memory (Code):** 4 KB internal ROM (`0000H–0FFFH`) + up to 60 KB external (`1000H–FFFFH`) when `EA' = 1`, or full 64 KB external (`0000H–FFFFH`) when `EA' = 0`.
2. **External Data Memory:** Up to 64 KB (`0000H–FFFFH`), accessed exclusively via `MOVX` (using `@DPTR` or `@R0`/`@R1` with `P2` supplying the high byte).
3. **Internal Data Memory (256-byte address space `00H–FFH`):** Split into **lower 128 B RAM** (`00H–7FH`) and **upper 128 B SFR space** (`80H–FFH`).

```text
   Internal Data Address Space (8051 / 8052)
   +------------------------------------------+ FFH
   |  Special Function Registers (SFRs)       |      Direct addr ONLY
   |  (e.g., P0..P3, A, B, PSW, TCON, SCON)   |      (8052 adds 128 B RAM
   |  [8051: only 21 SFRs defined; gaps rsvd] |       here via @R0/@R1 ONLY!)
   +------------------------------------------+ 80H
   |                                          | 7FH
   |  General-Purpose Scratchpad RAM          |
   |  (80 bytes: byte-addressable, stack)     |
   |                                          | 30H
   +------------------------------------------+ 2FH
   |  Bit-Addressable RAM (16 bytes)          |      Byte addr: 20H-2FH
   |  128 individual bits (00H to 7FH)        |      Bit  addr: 00H-7FH
   +------------------------------------------+ 20H
   |  Register Bank 3 (R0-R7) [RS1:RS0 = 11]  | 1FH - 18H
   |  Register Bank 2 (R0-R7) [RS1:RS0 = 10]  | 17H - 10H
   |  Register Bank 1 (R0-R7) [RS1:RS0 = 01]  | 0FH - 08H  <-- Default Stack starts here!
   |  Register Bank 0 (R0-R7) [RS1:RS0 = 00]  | 07H - 00H  <-- Default after Reset
   +------------------------------------------+ 00H
```

### 4.1 Crucial Memory Details

- **Register Banks (`00H–1FH`):** Four banks of 8 registers (`R0–R7`), selected by `RS1:RS0` (`PSW.4:PSW.3`). Fast interrupt service routines (ISRs) can switch banks with one instruction instead of pushing `R0–R7` onto the stack!
- **Bit-Addressable Area (`20H–2FH`):** Byte `20H` holds bits `00H–07H`; byte `21H` holds bits `08H–0FH`; continuing up to byte `2FH` which holds bits `78H–7FH`. So bit address = $8 \times (\text{byte addr} - \text{20H}) + \text{bit position}$ (e.g., `25H.3` = $8 \times 5 + 3 = 43 = \text{2BH}$).
- **Stack (`SP` resets to `07H`):** The 8051 stack **grows UPWARD** in internal RAM! The very first `PUSH` increments `SP` from `07H` to `08H` and writes there—which **overwrites Register Bank 1** if you use Bank 1 without first moving `SP` (commonly initialized to `MOV SP, #5FH` or `#30H`).
- **8052 Upper 128 B RAM (`80H–FFH`):** On 8052/AT89S52, the address range `80H–FFH` overlaps physically with SFRs! The CPU distinguishes them strictly by addressing mode:
  - **Direct** (`MOV A, 80H`) → accesses **SFR** (`P0`).
  - **Indirect** (`MOV R0, #80H` then `MOV A, @R0`) → accesses **upper internal RAM**!

---

## 5. Special Function Registers (SFRs)

The classic 8051 defines **21 SFRs** inside `80H–FFH`. **Memory rule:** Every SFR whose address ends in **`0H` or `8H`** (divisible by 8) is **bit-addressable**!

| Address | SFR | Name / Purpose | Bit-Addressable? | Reset Value |
| :--- | :--- | :--- | :--- | :--- |
| `80H` | **`P0`** | Port 0 data latch | **Yes** (`80H–87H`) | `FFH` |
| `81H` | **`SP`** | Stack Pointer (8-bit) | No | `07H` |
| `82H` | **`DPL`** | Data Pointer Low byte | No | `00H` |
| `83H` | **`DPH`** | Data Pointer High byte | No | `00H` |
| `87H` | **`PCON`** | Power Control (`SMOD`, `PD`, `IDL`) | No | `00H`* |
| `88H` | **`TCON`** | Timer/Counter Control (`TF1, TR1, TF0, TR0, IE1, IT1, IE0, IT0`) | **Yes** (`88H–8FH`) | `00H` |
| `89H` | **`TMOD`** | Timer/Counter Mode select | No | `00H` |
| `8AH` | **`TL0`** | Timer 0 Low byte | No | `00H` |
| `8BH` | **`TL1`** | Timer 1 Low byte | No | `00H` |
| `8CH` | **`TH0`** | Timer 0 High byte | No | `00H` |
| `8DH` | **`TH1`** | Timer 1 High byte | No | `00H` |
| `90H` | **`P1`** | Port 1 data latch | **Yes** (`90H–97H`) | `FFH` |
| `98H` | **`SCON`** | Serial Port Control | **Yes** (`98H–9FH`) | `00H` |
| `99H` | **`SBUF`** | Serial Data Buffer (separate TX/RX latches!) | No | Indeterminate |
| `A0H` | **`P2`** | Port 2 data latch | **Yes** (`A0H–A7H`) | `FFH` |
| `A8H` | **`IE`** | Interrupt Enable | **Yes** (`A8H–AFH`) | `00H` |
| `B0H` | **`P3`** | Port 3 data latch | **Yes** (`B0H–B7H`) | `FFH` |
| `B8H` | **`IP`** | Interrupt Priority | **Yes** (`B8H–BFH`) | `00H` |
| `D0H` | **`PSW`** | Program Status Word (flags + bank select) | **Yes** (`D0H–D7H`) | `00H` |
| `E0H` | **`ACC` (`A`)** | Accumulator | **Yes** (`E0H–E7H`) | `00H` |
| `F0H` | **`B`** | B register (MUL/DIV helper) | **Yes** (`F0H–F7H`) | `00H` |

*\*Note: Bits 6–4 of `PCON` are undefined/unimplemented on classic 8051.*

### 5.1 Bit-by-Bit Layout of the Critical Control SFRs

**`PSW` (`D0H`) — Program Status Word:**

| Bit | 7 (`D7H`) | 6 (`D6H`) | 5 (`D5H`) | 4 (`D4H`) | 3 (`D3H`) | 2 (`D2H`) | 1 (`D1H`) | 0 (`D0H`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol | **`CY`** | **`AC`** | **`F0`** | **`RS1`** | **`RS0`** | **`OV`** | `—` | **`P`** |

- **`CY` (Carry):** Carry out of bit 7 (addition) or borrow into bit 7 (subtraction); also serves as the 1-bit accumulator for Boolean instructions.
- **`AC` (Auxiliary Carry):** Carry/borrow between bit 3 and bit 4 (used by `DA A` for BCD arithmetic!).
- **`F0` (User Flag 0):** General-purpose flag available to software.
- **`RS1:RS0`:** Selects Register Bank (`00` = Bank 0, `01` = Bank 1, `10` = Bank 2, `11` = Bank 3).
- **`OV` (Overflow):** Set when signed arithmetic overflows (`-128` to `+127`), i.e., `CY ⊕ C6`; also set by `MUL AB` if product `> 255` and by `DIV AB` if `B = 0`.
- **`P` (Parity):** Hardware **even parity** bit updated every instruction so total 1s in `A` plus `P` is even (`P = 1` when `A` has an *odd* number of 1s).

**`TMOD` (`89H`) — Timer Mode Register** *(NOT bit-addressable!)*:

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Timer | **Timer 1** | **Timer 1** | **Timer 1** | **Timer 1** | **Timer 0** | **Timer 0** | **Timer 0** | **Timer 0** |
| Symbol | `GATE` | `C/T'` | `M1` | `M0` | `GATE` | `C/T'` | `M1` | `M0` |

- `GATE = 0`: Timer runs when `TRx = 1` (software only). `GATE = 1`: Timer runs only when `TRx = 1` **AND** `INTx'` pin is HIGH (hardware gating).
- `C/T' = 0`: **Timer** (counts internal machine cycles, $f_{\text{osc}}/12$). `C/T' = 1`: **Counter** (counts falling edges on `Tx` pin).
- `M1:M0`: `00` = Mode 0 (13-bit), `01` = Mode 1 (16-bit), `10` = Mode 2 (8-bit auto-reload via `THx`), `11` = Mode 3 (split Timer 0 into two 8-bit timers; Timer 1 halts).

**`TCON` (`88H`) — Timer Control Register:**

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol | `TF1` | `TR1` | `TF0` | `TR0` | `IE1` | `IT1` | `IE0` | `IT0` |

- `TF1/TF0`: Timer overflow flags (auto-cleared when vectoring to ISR; manually clear in polling).
- `TR1/TR0`: Run control (`1` = start, `0` = stop).
- `IE1/IE0`: External interrupt edge flags. `IT1/IT0`: `0` = level-triggered, `1` = falling-edge-triggered.

**`SCON` (`98H`) — Serial Control Register:**

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol | `SM0` | `SM1` | `SM2` | `REN` | `TB8` | `RB8` | `TI` | `RI` |

- `SM0:SM1 = 01` → **Mode 1** (standard 8-bit UART, 1 start + 8 data + 1 stop, variable baud via Timer 1 Mode 2).
- `REN = 1`: Enable serial reception. `TI` / `RI`: Transmit / Receive interrupt flags (**must be cleared by software!**).

**`IE` (`A8H`) — Interrupt Enable & `IP` (`B8H`) — Interrupt Priority:**

| Register | Bit 7 | Bit 6 | Bit 5 | Bit 4 | Bit 3 | Bit 2 | Bit 1 | Bit 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`IE`** | `EA` | `—` | `ET2`* | `ES` | `ET1` | `EX1` | `ET0` | `EX0` |
| **`IP`** | `—` | `—` | `PT2`* | `PS` | `PT1` | `PX1` | `PT0` | `PX0` |

- `EA` = Global interrupt enable (`0` disables *all* interrupts). `ET2`/`PT2` exist on **8052** only.

**`PCON` (`87H`) — Power Control Register:**

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol | `SMOD` | `—` | `—` | `—` | `GF1` | `GF0` | `PD` | `IDL` |

- `SMOD = 1`: **Doubles** UART baud rate (Modes 1, 2, 3). `IDL = 1`: Idle mode (CPU halts, peripherals stay alive). `PD = 1`: Power-Down mode (oscillator halts; only external reset wakes classic 8051).

### 5.2 Interrupt Vector Table (Fixed Priorities)

| Interrupt Source | Enable Bit | Vector Address | Default Priority (Highest → Lowest) |
| :--- | :--- | :--- | :--- |
| Reset (`RST`) | Always active | `0000H` | Highest (non-maskable) |
| External Interrupt 0 (`INT0'`) | `EX0` (`IE.0`) | `0003H` | 1 |
| Timer 0 Overflow (`TF0`) | `ET0` (`IE.1`) | `000BH` | 2 |
| External Interrupt 1 (`INT1'`) | `EX1` (`IE.2`) | `0013H` | 3 |
| Timer 1 Overflow (`TF1`) | `ET1` (`IE.3`) | `001BH` | 4 |
| Serial Port (`RI` or `TI`) | `ES` (`IE.4`) | `0023H` | 5 |

---

## 6. Machine Cycle Timing, Delays, and Baud-Rate Math

In the classic 8051, **1 machine cycle (MC) = 12 oscillator clock periods** (arranged as 6 states `S1–S6`, each 2 clock periods `P1–P2`):

$$T_{\text{MC}} = \frac{12}{f_{\text{osc}}}$$

- At $f_{\text{osc}} = 12\text{ MHz}$:
  $$T_{\text{MC}} = \frac{12}{12 \times 10^6} = \mathbf{1.000\text{ }\mu\text{s}}$$
- At $f_{\text{osc}} = 11.0592\text{ MHz}$ (the standard VIT/industry crystal!):
  $$T_{\text{MC}} = \frac{12}{11.0592 \times 10^6} = \mathbf{1.085069\text{ }\mu\text{s}} \approx 1.085\text{ }\mu\text{s}$$

### 6.1 Why Do Almost All 8051 Boards Use 11.0592 MHz Instead of 12 MHz?

In UART **Mode 1** with Timer 1 in **Mode 2** (8-bit auto-reload via `TH1`), the baud rate is:

$$\text{Baud Rate} = \frac{2^{\text{SMOD}}}{32} \times \frac{f_{\text{osc}}}{12 \times (256 - \text{TH1})}$$

With `SMOD = 0`, the fixed pre-divider gives $\dfrac{f_{\text{osc}}}{12 \times 32} = \dfrac{f_{\text{osc}}}{384}$:

- At **11.0592 MHz:** $\dfrac{11{,}059{,}200}{384} = \mathbf{28{,}800\text{ Hz}}$ — *evenly divisible* by 9600, 4800, 2400, and 1200!
- At **12.0000 MHz:** $\dfrac{12{,}000{,}000}{384} = \mathbf{31{,}250\text{ Hz}}$ — *not* evenly divisible by standard baud rates!

| Target Baud (`SMOD = 0`) | 11.0592 MHz: Divisor & `TH1` | Actual Baud & Error | 12 MHz: Rounded Divisor & `TH1` | Actual Baud & Error |
| :--- | :--- | :--- | :--- | :--- |
| **1200** | `24` → `0xE8` (`-24`) | 1200.00 (**0.00%**) | `26` → `0xE6` (`-26`) | 1201.92 (+0.16%) |
| **2400** | `12` → `0xF4` (`-12`) | 2400.00 (**0.00%**) | `13` → `0xF3` (`-13`) | 2403.85 (+0.16%) |
| **4800** | `6` → `0xFA` (`-6`) | 4800.00 (**0.00%**) | `7` → `0xF9` (`-7`) | 4464.29 (**-6.99% FAIL**) |
| **9600** | `3` → `0xFD` (`-3`) | 9600.00 (**0.00%**) | `3` → `0xFD` (`-3`) | 10416.67 (**+8.51% FAIL**) |

*(For **19,200 baud** at 11.0592 MHz, set `SMOD = 1` in `PCON = 0x80` and keep `TH1 = 0xFD` (`-3`), giving exactly $2 \times 9600 = 19{,}200\text{ bps}$!)* Because asynchronous UART framing only tolerates roughly **±2%** clock mismatch, 12 MHz produces garbled characters at 4800 and 9600 baud!

### 6.2 Worked Example 1: Timer 1 Mode 1 Delay Calculation (11.0592 MHz)

Generate a **2.000 ms** square wave (50% duty cycle → half-cycle $T_{\text{half}} = 1.000\text{ ms}$) on pin `P1.2` using Timer 1, Mode 1 (16-bit up-counter overflowing from `FFFFH` to `0000H`).

1. **Machine cycle:** $T_{\text{MC}} = 12 / 11.0592\text{ MHz} = 1.085069\text{ }\mu\text{s}$.
2. **Required timer ticks:**
   $$N = \frac{T_{\text{half}}}{T_{\text{MC}}} = \frac{1000\text{ }\mu\text{s}}{1.085069\text{ }\mu\text{s}} = 921.6 \approx \mathbf{922\text{ ticks}}$$
3. **Initial reload count** (Mode 1 counts from `TH1:TL1` up to `65536`):
   $$\text{Count} = 65536 - 922 = 64614 = \mathbf{\text{FC66H}}$$
   So load **`TH1 = 0xFC`** and **`TL1 = 0x66`**.
4. **Actual half-cycle:** $922 \times 1.085069\text{ }\mu\text{s} = 1.0004\text{ ms}$ (error `+0.04%`, ignoring tiny loop/toggle overhead).
5. **TMOD configuration:** Upper nibble for Timer 1 = `0001` (`GATE=0, C/T'=0, M1=0, M0=1`), lower nibble = `0000` → **`TMOD = 0x10`**.

*(Bonus exact value:* For a **50.000 ms** delay at 11.0592 MHz, $N = 50{,}000 / 1.085069 = \mathbf{46{,}080}$ exact ticks → $65536 - 46080 = 19456 = \mathbf{\text{4C00H}}$ (`TH1 = 0x4C, TL1 = 0x00`)! Loop 20 times for an exact 1.000 s delay. Maximum single Mode 1 delay is $65536 \times 1.085069\text{ }\mu\text{s} = \mathbf{71.111\text{ ms}}$ at 11.0592 MHz, or **65.536 ms** at 12 MHz.)

### 6.3 Worked Example 2: Exact Assembly Software Delay Loop

Calculate the delay of this subroutine at **12 MHz** and **11.0592 MHz**:

```asm
DELAY:  MOV  R2, #200        ; 1 MC (executed once)
OUTER:  MOV  R1, #250        ; 1 MC (executed 200 times)
INNER:  NOP                  ; 1 MC (executed 200 * 250 = 50,000 times)
        NOP                  ; 1 MC
        DJNZ R1, INNER       ; 2 MC
        DJNZ R2, OUTER       ; 2 MC (executed 200 times)
        RET                  ; 2 MC (executed once)
```

**Exact cycle count:**
$$\text{Total MC} = 1 + 200 \times \Big[1 + 250 \times (1 + 1 + 2) + 2\Big] + 2$$
$$= 1 + 200 \times [1 + 1000 + 2] + 2 = 1 + 200 \times 1003 + 2 = \mathbf{200{,}603\text{ MC}}$$

- **At 12 MHz** ($T_{\text{MC}} = 1.0\text{ }\mu\text{s}$): $200{,}603\text{ }\mu\text{s} = \mathbf{200.603\text{ ms}}$.
- **At 11.0592 MHz** ($T_{\text{MC}} = 1.085069\text{ }\mu\text{s}$): $200{,}603 \times 1.085069\text{ }\mu\text{s} = \mathbf{217.668\text{ ms}}$.

---

## 7. Addressing Modes and Instruction Set Overview

The 8051 supports **five classic addressing modes** (plus bit-addressing in Boolean instructions, and PC-relative for jumps):

| Addressing Mode | How Operand Is Specified | Example | Notes |
| :--- | :--- | :--- | :--- |
| **1. Immediate** | Constant encoded directly inside instruction (`#`) | `MOV A, #55H` | Fastest way to load constants; `MOV DPTR, #2000H` is 16-bit |
| **2. Register** | Stored in `R0–R7` (active bank), `A`, or `B` | `ADD A, R3` | 1-byte compact opcodes; cannot do `MOV R1, R2` directly! |
| **3. Direct** | 8-bit internal RAM (`00H–7FH`) or SFR (`80H–FFH`) address | `MOV A, 30H` / `MOV P1, 90H` | **Only** mode that accesses SFRs |
| **4. Register Indirect** | Pointer in `@R0` or `@R1` (internal RAM) or `@DPTR` (external RAM) | `MOV A, @R0` / `MOVX A, @DPTR` | Essential for arrays, buffers, and 8052 upper 128 B RAM |
| **5. Indexed** | Base (`DPTR` or `PC`) + offset (`A`) in **program memory** | `MOVC A, @A+DPTR` | Read-only lookup tables in ROM (e.g., 7-segment patterns, strings) |

### Instruction Set Groups (111 Instructions / 255 Active Opcodes)

1. **Data Transfer:** `MOV`, `MOVC` (code ROM), `MOVX` (external RAM), `PUSH`, `POP`, `XCH`, `XCHD`.
2. **Arithmetic:** `ADD`, `ADDC`, `SUBB` (no plain `SUB`!), `INC`, `DEC`, `MUL AB`, `DIV AB`, `DA A` (decimal adjust for BCD).
3. **Logical:** `ANL`, `ORL`, `XRL`, `CLR A`, `CPL A`, `RL`, `RLC`, `RR`, `RRC`, `SWAP A`.
4. **Boolean (Bit-Level):** `CLR bit`, `SETB bit`, `CPL bit`, `MOV C, bit`, `ANL C, bit`, `ORL C, bit`, `JB`, `JNB`, `JBC`, `JC`, `JNC`.
5. **Branching / Control:** `ACALL` (2 KB page), `LCALL` (64 KB), `RET`, `RETI`, `AJMP`, `LJMP`, `SJMP` (`-128` to `+127`), `JZ`, `JNZ`, `CJNE`, `DJNZ`, `JMP @A+DPTR`, `NOP`.

---

## 8. Worked Embedded C Example (Keil C51 Style)

In BACSE324 lab exercises (using **Keil uVision** and `<reg51.h>`), Embedded C exposes SFR bytes directly (`P0`, `P1`, `TMOD`, `TH1`, `TL1`) and single pins via the **`sbit`** keyword. Notice the difference between **`~`** (bitwise complement for an 8-bit port) and **`!`** (logical complement for a single `sbit` pin).

```c
#include <reg51.h>

/* Map single pin P1.2 using bit-addressable SFR syntax */
sbit wave_pin = P1^2;

/* Generate 1.000 ms half-cycle delay at 11.0592 MHz using Timer 1, Mode 1 */
void timer1_delay_1ms(void) {
    TH1 = 0xFC;        /* 65536 - 922 = 64614 = 0xFC66 */
    TL1 = 0x66;
    TR1 = 1;           /* Start Timer 1 */
    while (TF1 == 0);  /* Poll overflow flag */
    TR1 = 0;           /* Stop Timer 1 */
    TF1 = 0;           /* Clear overflow flag manually (polling mode) */
}

void main(void) {
    TMOD = 0x10;       /* Timer 1, Mode 1 (16-bit, GATE=0, C/T'=0) */
    wave_pin = 0;      /* Known initial LOW state */
    P0 = 0x00;         /* Requires external 10 kOhm pull-ups on real hardware */

    while (1) {
        wave_pin = !wave_pin;  /* Logical NOT for single sbit pin (2 ms period = 500 Hz) */
        P0 = ~P0;              /* Bitwise NOT flips all 8 pins of Port 0 together */
        timer1_delay_1ms();
    }
}
```

**Line-by-Line Highlights:**
- `#include <reg51.h>`: Defines SFR addresses (`P0`, `P1`, `TMOD`, `TH1`, `TL1`) and bit names (`TR1`, `TF1`).
- `TMOD = 0x10`: Sets Timer 1 to Mode 1 once outside the loop (leaves Timer 0 in Mode 0).
- `TR1 = 1; while (TF1 == 0);`: Hardware timer counts machine cycles accurately—unlike fragile `for` loops, it does not drift with compiler optimization levels!
- `TR1 = 0; TF1 = 0;`: Polling does **not** auto-clear `TF1` (only interrupt vectoring does); forgetting `TF1 = 0` causes every subsequent call to return instantly!

*Expected Logic Analyzer Output (simulated at 11.0592 MHz):* `P1.2` and `P0.0–P0.7` toggle synchronously with ~`1.00 ms` HIGH and ~`1.00 ms` LOW (~`2.00 ms` period, ~`500 Hz` square wave).

---

## 9. Common Mistakes and Misconceptions

1. **Forgetting external pull-up resistors on Port 0.**
   *Truth:* Port 0 is open-drain. It works fine in Keil's digital simulator, then outputs floating garbage on a real breadboard without a 10 kΩ pull-up resistor network to `+5 V`.

2. **Assuming `SP` starts at `00H` or that the stack grows downward.**
   *Truth:* On the 8051, `SP` resets to **`07H`** and **increments** on every `PUSH` (first pushed byte goes to `08H`). Using Register Bank 1 without moving `SP` corrupts data!

3. **Writing `12 MHz` into UART designs and wondering why 9600 baud prints gibberish.**
   *Truth:* 12 MHz produces `+8.51%` error at 9600 baud—well outside the ±2% UART tolerance. Use **11.0592 MHz** for exact `0.00%` error.

4. **Using `MOV R1, R2` or trying indirect access on SFRs.**
   *Truth:* Register-to-register direct `MOV Rn, Rm` does not exist in 8051 assembly (copy via `A`), and SFRs (`80H–FFH`) respond **only** to **direct** addressing—never `@R0`/`@R1`!

5. **Forgetting to clear `TF1` (or `TI`/`RI`) in polling mode.**
   *Truth:* `TFx` only auto-clears when entering an ISR; `TI`/`RI` *never* auto-clear even in an ISR. Always clear them explicitly.

6. **Using `!` on an 8-bit port (`P0 = !P0`) instead of `~` (`P0 = ~P0`).**
   *Truth:* `!` produces only `0x00` or `0x01` (logical boolean), flipping just pin `P0.0`! Use **`~`** for full-byte inversion and **`!`** for a single `sbit`.

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] **Harvard 8051:** 8-bit CPU, 4 KB internal ROM, 128 B internal RAM (`00H–1FH` banks, `20H–2FH` bit-addr, `30H–7FH` scratchpad), 64 KB external code (`PSEN'`) & data (`RD'`/`WR'`).
- [ ] **Pins:** P0 (`32–39`, descending! Open-drain, `AD0–AD7`), P1 (`1–8`, pull-ups), P2 (`21–28`, `A8–A15`), P3 (`10–17`, `RXD, TXD, INT0', INT1', T0, T1, WR', RD'`), `RST` (9, active-HIGH), `XTAL2/1` (18/19), `PSEN'` (29), `ALE` (30), `EA'` (31), `GND` (20), `VCC` (40).
- [ ] **Bit-addressable SFRs end in `0H` or `8H`:** `P0, TCON, P1, SCON, P2, IE, P3, IP, PSW, A, B`.
- [ ] **`PSW` bits:** `CY, AC, F0, RS1, RS0, OV, —, P`.
- [ ] **`SP` reset value:** `07H` (grows upward into `08H+`).
- [ ] **Interrupt vectors:** Reset `0000H`, `IE0` `0003H`, `TF0` `000BH`, `IE1` `0013H`, `TF1` `001BH`, Serial `0023H`.
- [ ] **Timing:** 1 MC = 12 clock periods → `1.000 μs` @ 12 MHz, `1.085 μs` @ 11.0592 MHz; 9600 baud `TH1 = 0xFD` (`-3`), 4800 `0xFA`, 2400 `0xF4`, 1200 `0xE8`.
- [ ] **5 addressing modes:** Immediate, Register, Direct, Register Indirect, Indexed.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Why does the 8051 require external pull-up resistors on Port 0 when used as general-purpose I/O?**
   **A:** Port 0 uses open-drain outputs (no internal pull-ups) so it can float cleanly when acting as the multiplexed address/data bus (`AD0–AD7`) during external memory accesses. Without external 10 kΩ pull-ups, writing `1` leaves the pin floating rather than driving `+5 V`.

2. **Q: Explain the roles of `ALE`, `PSEN'`, and `EA'` pins.**
   **A:** **`ALE`** (Address Latch Enable) pulses to demultiplex `A0–A7` from `P0` (`AD0–AD7`) into an external latch. **`PSEN'`** (Program Store Enable) acts as the active-LOW read strobe for external program ROM (`MOVC`/instruction fetches). **`EA'`** (External Access) selects internal + external ROM when HIGH (`+5 V`) or exclusively external ROM when LOW (`GND`).

3. **Q: Draw and explain the 128-byte internal RAM map of the 8051.**
   **A:** `00H–1FH` (32 B) holds four register banks (`R0–R7`), selected by `RS1:RS0`; `20H–2FH` (16 B) provides 128 bit-addressable bits (`00H–7FH`); `30H–7FH` (80 B) is general-purpose scratchpad RAM (often used for variables and stack after moving `SP`).

4. **Q: Why is an 11.0592 MHz crystal preferred over 12 MHz for 8051 systems?**
   **A:** UART baud rate with Timer 1 Mode 2 (`SMOD=0`) divides $f_{\text{osc}}$ by $12 \times 32 = 384$. $11.0592\text{ MHz} / 384 = 28{,}800\text{ Hz}$, yielding integer `TH1` divisors with **0.00% error** for 1200–9600 baud (and 19,200 with `SMOD=1`), whereas 12 MHz gives `+8.51%` error at 9600 baud, corrupting serial data.

5. **Q: How does an 8052 distinguish between its upper 128 bytes of internal RAM and SFRs, both mapped to `80H–FFH`?**
   **A:** Strictly by addressing mode: **direct addressing** (`MOV A, 80H`) accesses SFRs, while **register indirect addressing** (`MOV A, @R0`) accesses the upper 128 bytes of internal RAM.

6. **Q: What happens to the stack if `SP` is left at its reset value and Register Bank 1 is selected?**
   **A:** `SP` resets to `07H` and increments before pushing, so the very first `PUSH` or `LCALL` writes to `08H–09H`, directly overwriting Bank 1 (`08H–0FH`). Always initialize `SP` into scratchpad RAM (e.g., `MOV SP, #30H` or `#5FH`) if using Bank 1 or higher.
