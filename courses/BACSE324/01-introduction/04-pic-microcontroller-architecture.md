---
title: "PIC Microcontroller Architecture"
summary: "Covers the Microchip PIC family, mid-range PIC16F877A Harvard RISC architecture, 2-stage pipeline and Fosc/4 timing, WREG and STATUS register, banked RAM/SFR organization, 8-level stack, I/O and peripherals, addressing modes, worked timing/PWM examples, and an 8051 vs. PIC comparison."
---

## 1. Intuition and the Microchip PIC Family

If the Intel 8051 represents the classic 1980s CISC microcontroller style (many multi-byte instructions, 12 clocks per machine cycle, complex addressing), Microchip's **PIC** (originally *Peripheral Interface Controller*, introduced by General Instrument and popularized by Microchip Technology) represents a radically cleaner **RISC + Harvard** philosophy.

Instead of squeezing 111 variable-length instructions onto an 8-bit bus, a classic mid-range PIC gives program memory a **wider, separate bus** (14 bits wide!) so an entire instruction—opcode *plus* operand address or literal—arrives in **one single fetch**. Combined with a **2-stage pipeline**, almost every instruction finishes in a single predictable **instruction cycle** of 4 oscillator ticks ($F_{\text{osc}}/4$).

> [!WARNING]
> **Course Material Ambiguity:** Neither the BACSE324 syllabus nor the Module 1 lecture PDF names one specific PIC part number—and the Module 1 PDF slide titled *Microcontroller Architecture - PIC* inadvertently displays the 8051 block diagram! This note focuses on the classic mid-range **PIC16F877A** (the standard 40-pin university reference device, closely related to the smaller **PIC16F84A**), while summarizing the broader PIC family below so you can adapt cleanly to any faculty variant.

### 1.1 PIC Family Overview

| Family | Data Width | Instruction Word Width | Architecture / Typical Role | Representative Parts |
| :--- | :--- | :--- | :--- | :--- |
| **PIC10 / PIC12** | 8-bit | 12-bit (baseline) / 14-bit | Ultra-small 6–8 pin low-cost glue logic & simple sensors | PIC10F200, PIC12F675 |
| **PIC16** | 8-bit | **14-bit** (mid-range) | Classic workhorse 18–40 pin MCUs; 35 instructions, rich peripherals | PIC16F84A, **PIC16F877A**, PIC16F18875 |
| **PIC18** | 8-bit | **16-bit** (high-end 8-bit) | Larger memory, hardware 8×8 multiplier, DMA/CAN/USB, ~75 instructions | PIC18F4550, PIC18F46K22 |
| **PIC24 / dsPIC** | 16-bit | 24-bit | Enhanced MCU (`PIC24`) and DSP-engine motor/audio control (`dsPIC`) | PIC24FJ128, dsPIC33F |
| **PIC32** | 32-bit | 32-bit | High-performance MIPS32 (`PIC32MX/MZ`) or ARM Cortex-M (`PIC32C`) | PIC32MX795, PIC32MZ2048 |

---

## 2. Core Architectural Principles (PIC16F877A)

### 2.1 Harvard Architecture with Asymmetric Bus Widths

Unlike a Von Neumann computer (single memory, single bus) or even the 8051 (both buses 8-bit wide), the PIC16F877A splits program and data memory across **completely independent buses of different widths**:

- **Program Bus:** **14 bits wide** (address bus: 13 bits → $2^{13} = 8192 = \mathbf{8K}$ words of 14-bit Flash, `0000H–1FFFH`). Every instruction occupies exactly **1 word**!
- **Data Bus:** **8 bits wide** (address bus: 9 bits total combining `RP1:RP0` + 7-bit opcode offset → 4 banks of 128 bytes).

Because the two buses are independent, the CPU can **execute** the current 8-bit data operation *at the exact same moment* it **fetches** the next 14-bit instruction from Flash!

### 2.2 Two-Stage Pipeline and Instruction Cycle ($F_{\text{osc}}/4$)

The PIC16F uses a **2-stage pipeline**: **Fetch** and **Execute**. Internally, every **instruction cycle ($T_{\text{CY}}$)** is divided into **four quadrature clock phases (`Q1, Q2, Q3, Q4`)**:
- `Q1`: Instruction decode; increment PC
- `Q2`: Read operand from register file (`RAM` / `SFR`)
- `Q3`: ALU processes operand + `WREG`
- `Q4`: Write result back to destination (`WREG` or register file `f`)

Meanwhile, the *next* instruction is fetched from Flash in parallel!

```mermaid
flowchart LR
    subgraph C1["TCY 1"]
        F1["Fetch I1"]
    end
    subgraph C2["TCY 2"]
        E1["Execute I1"]
        F2["Fetch I2"]
    end
    subgraph C3["TCY 3 (Branch in I2)"]
        E2["Execute I2 (Modifies PC)"]
        F3["Fetch I3 (Flushed!)"]
    end
    subgraph C4["TCY 4"]
        N["Bubble / Flush Cycle"]
        F4["Fetch Target I_tgt"]
    end
    subgraph C5["TCY 5"]
        E4["Execute I_tgt"]
    end
```

- **Normal instructions:** Effective throughput = **1 instruction per $T_{\text{CY}}$**.
- **Branch / Call / Return / `GOTO` / `BTFSC` (when skipping):** Modify `PC`, invalidating the already-fetched sequential instruction (`I3`). That forces a 1-cycle flush, so branches take **2 instruction cycles ($2 T_{\text{CY}}$)**.

$$T_{\text{CY}} = \frac{4}{F_{\text{osc}}}, \qquad \text{Instruction Rate (MIPS)} = \frac{F_{\text{osc}}}{4 \times 10^6}$$

| Oscillator ($F_{\text{osc}}$) | Instruction Clock ($F_{\text{CY}} = F_{\text{osc}}/4$) | Instruction Cycle ($T_{\text{CY}}$) | Peak Execution Rate |
| :--- | :--- | :--- | :--- |
| **4 MHz** | 1.0 MHz | **1.00 µs** | 1 MIPS |
| **16 MHz** | 4.0 MHz | **0.25 µs** | 4 MIPS |
| **20 MHz** *(max for PIC16F877A)* | 5.0 MHz | **0.20 µs** | **5 MIPS** |

---

## 3. PIC16F877A Internal Block Diagram

```mermaid
flowchart TB
    PM["Flash Program Memory (8K x 14-bit)"] -->|"14-bit Instruction Bus"| IR["Instruction Register & Decode"]
    STK["8-Level Hardware Stack (13-bit)"] <--> PC["Program Counter (13-bit: PCLATH:PCL)"]
    PM <--> PC
    OSC["Oscillator / Timing (Q1-Q4, Fosc/4) + WDT + POR/BOR"] --> IR
    IR --> CTRL["Control & Timing Unit"]
    RAM["Data Memory / Register File (368 B GPR + SFRs, 4 Banks)"] <-->|"8-bit Data Bus"| ALU["8-bit ALU + STATUS (C, DC, Z)"]
    WREG["WREG (8-bit Working Register)"] <--> ALU
    ALU --> RAM
    ALU --> WREG
    FSR["FSR & INDF (Indirect Addr)"] --> RAM
    RAM <--> PERI["Peripherals: Ports A-E (33 pins), TMR0-2, 10-bit ADC, 2x CCP/PWM, MSSP (SPI/I2C), USART, 256 B EEPROM"]
```

### Key CPU Registers

1. **`WREG` (Working Register, 8-bit):** The PIC equivalent of an accumulator. Almost every ALU operation uses `WREG` as one operand and lets you choose the destination bit **`d`**:
   - **`d = 0` (`W`)**: store result back in **`WREG`**.
   - **`d = 1` (`F`)**: store result back in the **file register `f`**!
   *(Huge contrast with 8051: PIC can write results directly into RAM/registers without always bouncing through `A`!)*
2. **`PCL` (`02H`) & `PCLATH` (`0AH`):** Together form the **13-bit Program Counter** (`PC<12:0>`). `PCL` is the low 8 bits (directly readable/writable for jump tables!); `PCLATH<4:0>` buffers the upper 5 bits (`PCLATH<4:3>` select which **2K-word program page** a `GOTO`/`CALL` jumps to).
3. **`FSR` (`04H`) & `INDF` (`00H`):** Used for **indirect addressing** (`INDF` is a *virtual* register—reading/writing `INDF` actually reads/writes the address currently held in `FSR`!).
4. **`STATUS` (`03H`, mirrored in all 4 banks):**

| Bit | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Symbol | **`IRP`** | **`RP1`** | **`RP0`** | **`TO'`** | **`PD'`** | **`Z`** | **`DC`** | **`C`** |

- **`IRP`:** Register Bank Select for **indirect** addressing (`0` = Banks 0–1; `1` = Banks 2–3).
- **`RP1:RP0`:** Register Bank Select for **direct** addressing:
  - `00` = Bank 0 (`000H–07FH`)
  - `01` = Bank 1 (`080H–0FFH`)
  - `10` = Bank 2 (`100H–17FH`)
  - `11` = Bank 3 (`180H–1FFH`)
- **`TO'` (Time-Out, active-LOW):** `0` if a **Watchdog Timer (WDT)** timeout occurred; `1` after power-up or `CLRWDT`/`SLEEP`.
- **`PD'` (Power-Down, active-LOW):** `0` after `SLEEP` instruction executed; `1` after power-up or `CLRWDT`.
- **`Z` (Zero):** `1` if ALU result is zero.
- **`DC` (Digit Carry / Borrow):** Carry/borrow out of bit 3 (lower nibble).
- **`C` (Carry / Borrow):** Carry out of bit 7 on addition. **Watch out on subtraction (`SUBWF`/`SUBLW`)!** In PIC, `C` is **active-LOW borrow**: `C = 1` means **NO borrow** (result ≥ 0), and `C = 0` means **borrow occurred** (result < 0)!

---

## 4. Memory Organization and the 8-Level Hardware Stack

### 4.1 Program Memory (`8K × 14-bit` Flash) and Hardware Stack

- **Reset Vector:** `0000H` (where CPU begins execution after reset).
- **Interrupt Vector:** `0004H` (**single shared vector** for ALL 15 interrupt sources! Software ISR must poll flag bits like `T0IF`, `INTF`, `RCIF` to discover which peripheral interrupted).
- **4 Pages of 2K words each:** Page 0 (`0000H–07FFH`), Page 1 (`0800H–0FFFH`), Page 2 (`1000H–17FFH`), Page 3 (`1800H–1FFFH`).
- **8-Level Hardware Stack:** Unlike the 8051 (whose stack sits in internal RAM), the PIC16F stores subroutine/interrupt return addresses on a dedicated **8-deep × 13-bit circular hardware stack**—completely inaccessible to software!

> [!CAUTION]
> **Stack Overflow Danger:** Nesting more than **8** `CALL`s/interrupts silently wraps around and overwrites the oldest return address (no exception, just wild jumps on `RETURN`!). That is why classic PIC16 C compilers prohibit recursion and flatten call trees at compile time.

### 4.2 Data Memory (Banked Register File: 368 B GPR + SFRs)

Because a 14-bit instruction only leaves **7 bits** (`00H–7FH` = 128 bytes) for a file-register address, PIC splits data memory into **4 banks of 128 bytes**, selected by `RP1:RP0` in `STATUS`:

| Address Offset | Bank 0 (`RP1:RP0 = 00`) | Bank 1 (`01`) | Bank 2 (`10`) | Bank 3 (`11`) |
| :--- | :--- | :--- | :--- | :--- |
| **`00H`–`0BH`** | `INDF, TMR0, PCL, STATUS, FSR, PORTA–PORTE, PCLATH, INTCON` | `INDF, OPTION_REG, PCL, STATUS, FSR, TRISA–TRISE, PCLATH, INTCON` | `INDF, TMR0, PCL, STATUS, FSR, —, PORTB, —, PCLATH, INTCON` *(07H–09H unused)* | `INDF, OPTION_REG, PCL, STATUS, FSR, —, TRISB, —, PCLATH, INTCON` *(87H–89H unused)* |
| **`0CH`–`0FH`** | `PIR1, PIR2, TMR1L, TMR1H` | `PIE1, PIE2, PCON, —` | **`EEDATA, EEADR, EEDATH, EEADRH`** | **`EECON1, EECON2, —, —`** |
| **`10H`–`1FH`** | Peripheral SFRs (`T1CON, TMR2, T2CON, SSPBUF, CCPR1, RCSTA, TXREG, RCREG, ADRESH, ADCON0`) | Peripheral SFRs (`SSPCON2, PR2, SSPADD, SSPSTAT, TXSTA, SPBRG, CMCON, CVRCON, ADRESL, ADCON1`) | **GPR** (`110H–11FH`, start of 96 B block) | **GPR** (`190H–19FH`, start of 96 B block) |
| **`20H`–`6FH`** | **80 B GPR** (`20H–6FH`) | **80 B GPR** (`A0H–EFH`) | **GPR** (`120H–16FH`, completes **96 B**) | **GPR** (`1A0H–1EFH`, completes **96 B**) |
| **`70H`–`7FH`** | **16 B Common / Shared RAM** | **Mirrors `70H–7FH`** | **Mirrors `70H–7FH`** | **Mirrors `70H–7FH`** |

- **Total unique GPR (SRAM):** $80 + 80 + 96 + 96 + 16 = \mathbf{368\text{ bytes}}$!
- **Why Common/Shared RAM (`70H–7FH`) exists:** Context-saving registers (`W_TEMP`, `STATUS_TEMP`) in an ISR must be reachable regardless of which bank (`RP1:RP0`) was active when the interrupt fired!
- **Mirroring:** Critical registers (`INDF`, `PCL`, `STATUS`, `FSR`, `PCLATH`, `INTCON`) appear at the exact same offsets in all 4 banks so you never get "trapped" in the wrong bank while switching banks!

### 4.3 Non-Volatile Data EEPROM (256 Bytes)

Separate from both Flash and SRAM, accessed indirectly via `EEADR` (address), `EEDATA` (data), `EECON1` (control), and `EECON2` (unlock key). Writes require the famous hardware safety unlock sequence—write `0x55` then `0xAA` to `EECON2`, then set `WR = 1`—preventing runaway firmware from corrupting calibration values.

---

## 5. I/O Ports, Key Peripherals, Configuration Bits, and Watchdog

### 5.1 I/O Ports (5 Ports, 33 Pins on 40-Pin DIP)

Every port pin has a corresponding direction bit in **`TRISx`** (in Bank 1!):
- **`TRISx` bit = `1` → Input** *(memory trick: `1` looks like **`I`** = **I**nput)*
- **`TRISx` bit = `0` → Output** *(memory trick: `0` looks like **`O`** = **O**utput)*

| Port | Width | Pins | Special / Alternate Functions |
| :--- | :--- | :--- | :--- |
| **`PORTA`** | 6-bit | `RA0–RA5` | Analog inputs `AN0–AN4` *(default to ANALOG on reset!)*, `VREF`, `T0CKI`, `SS'`, comparators |
| **`PORTB`** | 8-bit | `RB0–RB7` | `RB0/INT` external interrupt; `RB4–RB7` interrupt-on-change; software-enabled internal weak pull-ups; `PGM/PGC/PGD` ICSP programming |
| **`PORTC`** | 8-bit | `RC0–RC7` | `TMR1` osc/clock, `CCP1/CCP2` (PWM), `MSSP` (`SCK/SCL`, `SDI/SDA`, `SDO`), `USART` (`TX/RX`) |
| **`PORTD`** | 8-bit | `RD0–RD7` | 8-bit Parallel Slave Port (PSP) data bus |
| **`PORTE`** | 3-bit | `RE0–RE2` | Analog inputs `AN5–AN7` and PSP control lines (`RD'`, `WR'`, `CS'`) |

*Total I/O pins:* $6 + 8 + 8 + 8 + 3 = \mathbf{33\text{ pins}}$. (Remaining 7 pins on DIP-40: 2× `VDD`, 2× `VSS`, `OSC1`, `OSC2`, `MCLR'/VPP`.)

> [!WARNING]
> **Classic PIC16F877A Trap (`ADCON1`):** On power-up reset, **`PORTA` and `PORTE` default to ANALOG mode**! Digital reads return `0` until you write `ADCON1 = 0x06` (or `0x07`) to switch them to digital I/O.

### 5.2 Integrated Peripherals Summary

- **3 Timers:**
  - **Timer0 (`TMR0`):** 8-bit timer/counter with programmable 8-bit prescaler (`1:2` to `1:256`, shared with WDT via `OPTION_REG`).
  - **Timer1 (`TMR1`):** 16-bit timer/counter (`TMR1H:TMR1L`), prescaler `1:1`–`1:8`, supports external 32.768 kHz watch crystal.
  - **Timer2 (`TMR2`):** 8-bit timer with period register **`PR2`**, prescaler (`1:1, 1:4, 1:16`), and postscaler (`1:1`–`1:16`)—drives the hardware PWM timebase!
- **10-bit SAR ADC:** 8 multiplexed analog input channels (`AN0–AN7`), result split across `ADRESH:ADRESL` (left- or right-justified).
- **2× CCP Modules (`CCP1`, `CCP2`):** Capture (timestamp an edge), Compare (trigger action on timer match), or **10-bit hardware PWM**.
- **MSSP:** Supports both **SPI** and **I2C** master/slave in hardware.
- **USART:** Full-duplex asynchronous (RS-232/UART) or synchronous serial port.
- **2× Analog Comparators:** Added in the **A**-suffix (`PIC16F877A`).
- **15 Interrupt Sources:** `INT`, `TMR0`, `RB` change (`INTCON`); `PSP`, `AD`, `RC`, `TX`, `SSP`, `CCP1`, `TMR2`, `TMR1` (`PIE1`/`PIR1`); `CM`, `EE`, `BCL`, `CCP2` (`PIE2`/`PIR2`). All jump to **`0004H`**.

### 5.3 Configuration Bits (`__CONFIG` / `#pragma config`) & Watchdog Timer

PIC MCUs store non-volatile **configuration fuses** in special config memory (`2007H`) programmed at burn time (not changeable by runtime firmware):
- **`FOSC`:** Oscillator type (`LP`, `XT`, `HS` for > 4 MHz crystals, `RC`).
- **`WDTE`:** Enable/disable the **Watchdog Timer (WDT)**—an independent on-chip RC oscillator (~18 ms nominal timeout, extendable up to ~2.3 s via the 1:128 prescaler) that resets the MCU if firmware hangs without running `CLRWDT`.
- **`PWRTE'`:** Power-up Timer (adds ~72 ms delay for `VDD` to stabilize).
- **`BOREN`:** Brown-out Reset (resets MCU if `VDD` dips below ~4.0 V).
- **`LVP`:** Low-Voltage Programming (warning: ties up `RB3/PGM`—disable if you want `RB3` as normal I/O!).
- **`CP` / `CPD`:** Flash code protection and EEPROM readout protection.

---

## 6. Addressing Modes and the 35-Instruction RISC Set

PIC16F has just **35 single-word instructions** organized into byte-oriented (`ADDWF f, d`), bit-oriented (`BSF f, b`, `BCF f, b`, `BTFSC f, b`), and literal/control (`MOVLW k`, `GOTO k`, `CALL k`, `RETLW k`) groups—using **three addressing modes**:

| Mode | Mechanism | Example |
| :--- | :--- | :--- |
| **1. Immediate (Literal)** | 8-bit constant `k` embedded directly in 14-bit opcode | `MOVLW 0x55` (`WREG ← 0x55`) |
| **2. Direct** | 7-bit offset in opcode + `RP1:RP0` bank bits (`STATUS<6:5>`) | `MOVWF PORTB` (must be in Bank 0!) |
| **3. Indirect** | 8-bit address in `FSR` + `IRP` (`STATUS.7`); accessed via virtual `INDF` | `MOVLW 0x20` → `MOVWF FSR` → `CLRF INDF` |

---

## 7. Worked Timing, PWM, and Code Examples

### Worked Example 1: Timer0 Overflow Delay Calculation

Configure Timer0 on a **PIC16F877A** at $F_{\text{osc}} = 4\text{ MHz}$ with prescaler `1:64` to generate a **~10 ms** overflow delay.

1. $T_{\text{CY}} = 4 / 4\text{ MHz} = \mathbf{1.00\text{ }\mu\text{s}}$.
2. Timer0 formula (8-bit up-counter overflowing `255 → 0`):
   $$T_{\text{delay}} = (256 - \text{TMR0}) \times \text{Prescaler} \times T_{\text{CY}}$$
3. Solve for preload `TMR0`:
   $$256 - \text{TMR0} = \frac{10{,}000\text{ }\mu\text{s}}{64 \times 1.00\text{ }\mu\text{s}} = 156.25 \approx 156$$
   $$\text{TMR0} = 256 - 156 = \mathbf{100\ (\text{0x64})}$$
4. Actual delay: $156 \times 64 \times 1.00\text{ }\mu\text{s} = \mathbf{9.984\text{ ms}}$ (error `-0.16%`).

### Worked Example 2: Hardware PWM Period and Duty Cycle (`PR2`, `CCPR1L`, `DC1B`)

On a PIC16F877A running at $F_{\text{osc}} = 20\text{ MHz}$, design a **5 kHz** PWM waveform with **25% duty cycle** using Timer2 prescaler `1:4`:

1. **PWM Period formula:**
   $$T_{\text{PWM}} = (\text{PR2} + 1) \times 4 \times T_{\text{osc}} \times \text{Prescaler}$$
   With $T_{\text{PWM}} = 1/5000 = 200\text{ }\mu\text{s}$ and $T_{\text{osc}} = 1/(20 \times 10^6) = 50\text{ ns}$:
   $$\text{PR2} + 1 = \frac{200 \times 10^{-6}}{4 \times 50 \times 10^{-9} \times 4} = \frac{200 \times 10^{-6}}{800 \times 10^{-9}} = 250 \implies \mathbf{\text{PR2} = 249}$$
2. **10-bit Duty Cycle value:**
   Maximum steps = $4 \times (\text{PR2} + 1) = 4 \times 250 = 1000$ steps.
   For **25% duty cycle**:
   $$\text{Duty}_{10\text{-bit}} = 0.25 \times 1000 = \mathbf{250} = \texttt{00\_0011\_1110\_10}_2$$
3. **Split across registers:**
   - Upper 8 bits → **`CCPR1L`** $= 250 \gg 2 = \mathbf{62}$ (`0x3E`, `00111110`).
   - Lower 2 bits → **`CCP1CON<5:4>` (`DC1B1:DC1B0`)** $= 250 \mathbin{\&} 3 = \mathbf{2}$ (`10`).
   *(Check: $62 \times 4 + 2 = 250$ exact!)*

### Worked Example 3: LED Toggle in PIC16F877A Assembly and MPLAB XC8 C

**MPASM Assembly (configuring `RB0` as output and toggling it):**

```asm
        BSF     STATUS, RP0     ; Select Bank 1 (RP1=0, RP0=1)
        BCF     STATUS, RP1
        BCF     TRISB, 0        ; RB0 = 0 (Output)
        BCF     STATUS, RP0     ; Return to Bank 0

LOOP:   BSF     PORTB, 0        ; Turn LED ON (RB0 = 1)
        CALL    DELAY           ; Software/timer delay (2 TCY call)
        BCF     PORTB, 0        ; Turn LED OFF (RB0 = 0)
        CALL    DELAY
        GOTO    LOOP            ; Repeat (2 TCY branch)
```

**Equivalent MPLAB XC8 Embedded C (using Timer0 10 ms chunks for 500 ms blink at 4 MHz):**

```c
#include <xc.h>

#pragma config FOSC = XT, WDTE = OFF, PWRTE = ON, BOREN = ON, LVP = OFF
#define _XTAL_FREQ 4000000UL

void delay_10ms(void) {
    TMR0 = 100;           /* 156 ticks * 64 * 1 us = 9.984 ms */
    INTCONbits.TMR0IF = 0;
    while (!INTCONbits.TMR0IF);  /* Wait for Timer0 overflow */
}

void main(void) {
    TRISBbits.TRISB0 = 0;        /* RB0 as output (0 = Output) */
    PORTBbits.RB0 = 0;
    OPTION_REG = 0b00000101;     /* Internal clock (T0CS=0), PSA=0, PS=1:64 */

    while (1) {
        PORTBbits.RB0 = !PORTBbits.RB0;
        for (unsigned char k = 0; k < 50; k++) {
            delay_10ms();        /* 50 * 9.984 ms = 499.2 ms */
        }
    }
}
```

---

## 8. 8051 vs. PIC16F877A Comparison

| Feature | Intel 8051 (AT89C51) | PIC16F877A (Mid-Range PIC) |
| :--- | :--- | :--- |
| **Architecture** | Harvard (8-bit code, 8-bit data) | Harvard (**14-bit** code, **8-bit** data) |
| **ISA Style** | CISC (111 instructions, 1–3 bytes) | **RISC** (35 single-word instructions) |
| **Pipeline** | Non-pipelined (classic 8051) | **2-stage** (Fetch / Execute) |
| **Clocks per Instruction Cycle** | **12** clock periods ($f_{\text{osc}}/12$) | **4** clock periods ($f_{\text{osc}}/4$) |
| **Max Throughput (typical)** | 1 MIPS @ 12 MHz | **5 MIPS @ 20 MHz** |
| **Accumulator** | `A` (+ `B` for MUL/DIV) | `WREG` (destination selectable: `W` or `f`) |
| **Hardware MUL / DIV** | Yes (`MUL AB`, `DIV AB`) | **No** (software routines on PIC16; added on PIC18) |
| **Program Memory** | 4 KB internal ROM (+60 KB ext.) | 8K × 14-bit Flash (14 KB equiv.) |
| **Data RAM / EEPROM** | 128 B RAM, no EEPROM | 368 B banked SRAM + **256 B EEPROM** |
| **Stack** | Inside internal RAM (grows up from `08H`) | Dedicated **8-level** hardware circular stack |
| **Interrupt Vectors** | **5 separate vectors** (`0003H–0023H`) | **1 shared vector** (`0004H`) for 15 sources |
| **On-Chip ADC / PWM / I2C / SPI** | **None** on classic 8051 | **10-bit 8-ch ADC, 2× CCP/PWM, MSSP, USART** |
| **I/O Ports / Direction Control** | 4 ports (32 pins); write `1` to read | 5 ports (33 pins); explicit **`TRISx`** (`1`=In, `0`=Out) |
| **External Pull-ups Needed?** | Yes, on **Port 0** (open-drain) | No (internal weak pull-ups available on `PORTB`) |

---

## 9. Common Mistakes and Misconceptions

1. **Forgetting to switch banks (`RP1:RP0`) in PIC assembly.**
   *Truth:* `PORTB` is in Bank 0 (`06H`), while `TRISB` is in Bank 1 (`86H`)! Writing to `TRISB` while in Bank 0 actually overwrites `PORTB` silently.

2. **Thinking `TRISx = 0` means Input (like `0` = off).**
   *Truth:* It is the opposite! **`1` = Input (`I`), `0` = Output (`O`)**.

3. **Reading digital signals from `PORTA`/`PORTE` without clearing analog mode.**
   *Truth:* `ADCON1` defaults to analog on reset; digital inputs read `0` until configured as digital!

4. **Confusing PIC's borrow flag `C` during subtraction.**
   *Truth:* On PIC, `SUBWF` sets **`C = 1` when NO borrow occurred** (result ≥ 0) and **`C = 0` when borrow occurred** (result < 0)—the exact *inverse* of x86/8051!

5. **Expecting 1 instruction cycle = 1 clock cycle because PIC is "RISC."**
   *Truth:* Classic PIC16 uses 4 quadrature phases (`Q1–Q4`) per instruction cycle, so $T_{\text{CY}} = 4/F_{\text{osc}}$—still **3× fewer clocks** than classic 8051's 12!

6. **Assuming `0004H` has separate sub-vectors like the 8051.**
   *Truth:* Every PIC16 interrupt jumps to `0004H`; your ISR must check each peripheral's enable and flag bit (e.g., `if (INTCONbits.TMR0IE && INTCONbits.TMR0IF)`) and clear flags manually.

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] **PIC16F877A core specs:** 14-bit Flash (8K words), 8-bit data, 35 single-word RISC instructions, 2-stage pipeline, $T_{\text{CY}} = 4/F_{\text{osc}}$ (5 MIPS @ 20 MHz), 368 B banked SRAM + 256 B EEPROM, 8-level hardware stack.
- [ ] **`STATUS` bits:** `IRP, RP1, RP0, TO', PD', Z, DC, C` (remember `C = 1` = no borrow!).
- [ ] **Memory banking:** `RP1:RP0` selects Banks 0–3; `70H–7FH` shared/common across all 4 banks for ISR context saving.
- [ ] **Vectors:** Reset `0000H`, *single* Interrupt vector `0004H` (15 sources on PIC16F877A).
- [ ] **Direction:** `TRISx` (`1` = Input, `0` = Output); 5 ports A–E (33 I/O pins); `ADCON1` defaults `PORTA/E` to analog!
- [ ] **Addressing:** Immediate/Literal, Direct (`RP1:RP0` + 7-bit), Indirect (`IRP` + `FSR`/`INDF`).
- [ ] **Timers & PWM:** `TMR0` (8-bit), `TMR1` (16-bit), `TMR2` (8-bit + `PR2`); $T_{\text{PWM}} = (\text{PR2}+1)\cdot 4 \cdot T_{\text{osc}} \cdot \text{PS}$.
- [ ] **Config fuses:** `FOSC, WDTE, PWRTE', BOREN, LVP, CP, CPD`.

### Likely Exam Questions & Crisp Short Answers

1. **Q: How does PIC16's Harvard architecture differ from the 8051's?**
   **A:** Both separate program and data spaces, but the 8051 uses 8-bit buses for both, whereas mid-range PIC16 uses a **14-bit wide program bus** and an **8-bit data bus**. This allows every instruction (opcode + operand) to fit in a single word and execute alongside the next fetch in 1 instruction cycle ($F_{\text{osc}}/4$).

2. **Q: Why does a branch or `GOTO` take two instruction cycles on PIC16?**
   **A:** Because of the 2-stage Fetch/Execute pipeline. While `GOTO` executes in cycle 1, the processor has already prefetched the sequential next instruction; changing `PC` invalidates that prefetched instruction, forcing a 1-cycle flush/refetch before executing the branch target.

3. **Q: Explain the purpose of `RP1:RP0`, `70H–7FH`, and `FSR`/`INDF` in PIC16F877A.**
   **A:** `RP1:RP0` (`STATUS<6:5>`) select which of the 4 RAM banks (128 B each) is accessed by a 7-bit direct address. `70H–7FH` is 16 bytes of **common RAM** mirrored across all banks, ideal for saving `WREG`/`STATUS` during interrupts regardless of active bank. `FSR` holds a pointer address and reading/writing virtual register `INDF` performs indirect access.

4. **Q: What is the difference between the PIC16 stack and the 8051 stack?**
   **A:** The 8051 stack lives in general internal RAM (starting at `08H`, growing upward, software-accessible via `SP`). The PIC16 stack is a **separate 8-level × 13-bit circular hardware stack** storing only return addresses; it cannot be read/pushed by user code and silently wraps on overflow.

5. **Q: Why is `WREG` more flexible than a traditional single accumulator?**
   **A:** Byte-oriented PIC instructions include a destination bit `d`: `d = 0` writes the result to `WREG`, while `d = 1` writes directly back into the file register `f`—saving extra load/store moves.

6. **Q: Compare `12` clocks/cycle (8051) vs. `4` clocks/cycle (PIC16) at a 12 MHz crystal.**
   **A:** At 12 MHz, an 8051 machine cycle takes $12/12\text{ MHz} = 1.0\text{ }\mu\text{s}$ (≤ 1 MIPS, often 0.5–1 MIPS because instructions take 1–4 MC). A PIC16 instruction cycle takes $4/12\text{ MHz} = 0.333\text{ }\mu\text{s}$ (up to **3 MIPS**—every non-branch instruction finishes in 1 $T_{\text{CY}}$).
