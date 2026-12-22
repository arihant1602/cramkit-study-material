---
title: "ARM Microcontroller Architecture"
summary: "Explains the ARM RISC philosophy, ARM7TDMI (ARMv4T) core and SoC architecture, AMBA AHB/APB buses, ARM/Thumb/Thumb-2 ISAs, 3-stage pipeline and PC+8 rule, register model, CPSR, all 7 modes and banked registers, exceptions, Cortex-M profiles, worked assembly examples, and a full 8051 vs. PIC vs. ARM comparison."
---

## 1. Intuition: Why ARM Dominates Modern Embedded Computing

If 8051 and PIC16 teach you the fundamentals of 8-bit control, **ARM** (*Advanced RISC Machines*, originally *Acorn RISC Machine*) is the architecture that powers almost everything modern—from `$0.50` Cortex-M0+ sensor nodes and automotive brake ECUs (Cortex-R) to smartphones, tablets, and servers (Cortex-A).

Two brilliant business and engineering decisions explain ARM's dominance:
1. **IP-Licensing Model:** ARM does not manufacture chips; it designs processor **cores** and licenses them to STMicroelectronics, NXP, Microchip, Texas Instruments, Nordic, Apple, Qualcomm, and others—each wrapping the same ARM CPU with custom Flash, radios, ADCs, and timers.
2. **Low-Power, High-Code-Density RISC Design:** ARM combined clean 32-bit RISC simplicity with clever silicon features—a **barrel shifter** fused into the ALU path, **conditional execution** on every instruction, and compressed **16-bit Thumb** encodings—giving desktop-class efficiency at milliwatt power budgets.

> [!NOTE]
> **Two ARM Generations You Must Distinguish:** Indian university syllabi and Marilyn Wolf's textbook teach classic **ARM7TDMI (ARMv4T)** in detail (32-bit ARM + 16-bit Thumb, 7 modes, CPSR, banked registers, Von Neumann bus), while modern IoT/industrial boards almost all use **ARM Cortex-M** (ARMv6-M / v7-M / v8-M, Thumb-2 only, NVIC, Harvard buses). This note covers **both thoroughly** and keeps them clearly separated so you never mix up their rules on an exam!

---

## 2. ARM RISC Design Philosophy

ARM embraces classic **RISC** (*Reduced Instruction Set Computer*) principles—with pragmatic embedded enhancements:

| Classic RISC Feature | How ARM Implements It | Why It Matters |
| :--- | :--- | :--- |
| **Load–Store Architecture** | Only `LDR`/`STR` (and `LDM`/`STM`) access memory; ALU instructions work *exclusively* on registers | Simplifies pipeline and decouples memory latency from arithmetic |
| **Fixed-Width Instructions** | Every ARM instruction is **32 bits** (4 bytes); every Thumb instruction is **16 bits** (2 bytes) | Single-cycle fetch & trivial decoder (fewer transistors = lower power) |
| **Orthogonal Register File** | 16 visible 32-bit registers (`R0–R15`); nearly any ALU op accepts any GPR | C compilers generate much cleaner, faster code than accumulator-bound 8051/PIC |
| **Hardware Single-Cycle Barrel Shifter** *(ARM enhancement)* | Pre-shifts/rotates the second ALU operand **for free** in the same cycle! | Replaces separate shift + add/index instructions (great for arrays & scaling) |
| **Conditional Execution** *(ARM enhancement)* | Top 4 bits of *every* 32-bit ARM instruction hold a condition code (such as `EQ`, `NE`, `GT`, `LT`, `CS`, `CC`, `MI`, `PL`) | Eliminates short forward branches, avoiding pipeline flushes! |
| **Auto-Indexing Addressing** *(ARM enhancement)* | Pre-indexed (`[R1, #4]!`) and post-indexed (`[R1], #4`) update pointer registers in the same instruction | Tighter, faster memory-copy and DSP loops |
| **No Complex Multi-Cycle Microcode** | Hardwired control decoder (unlike x86 microcode); complex ops like division omitted on ARM7TDMI | Low gate count, small die area, low dynamic power |

### What Does "ARM7TDMI" Stand For?

- **`ARM7`:** 32-bit ARMv4T family core (3-stage pipeline, unified Von Neumann bus).
- **`T`:** **Thumb** 16-bit compressed instruction set support.
- **`D`:** On-chip JTAG **Debug** interface.
- **`M`:** Enhanced 32×8 fast **Multiplier** (supports 64-bit results via `UMULL`/`SMULL`/`UMLAL`/`SMLAL`).
- **`I`:** **EmbeddedICE** macrocell (hardware breakpoints and watchpoints).

---

## 3. ARM7TDMI Core and SoC Architecture (AMBA Buses)

### 3.1 Core Internal Datapath

Inside the ARM7TDMI CPU core (classic unified Von Neumann interface: one 32-bit address bus `A[31:0]` and one 32-bit data bus `D[31:0]` shared for instructions and data):

```mermaid
flowchart TB
    ADR["Address Register & Address Incrementer"] -->|"A[31:0]"| MEMBUS["Unified External Memory / System Bus"]
    MEMBUS <-->|"D[31:0]"| PIPE["Instruction Pipeline, Read Data Reg & Thumb Decoder"]
    PIPE --> DEC["Instruction Decoder & Control Logic (IRQ, FIQ, ABORT, RESET, TBIT, M[4:0])"]
    REGS["Register Bank (31 x 32-bit GPR + 6 Status Regs)"] -->|"A bus"| ALU["32-bit ALU"]
    REGS -->|"B bus"| BS["Barrel Shifter (LSL, LSR, ASR, ROR, RRX)"]
    REGS -->|"A & B bus"| MUL["32 x 8 Multiplier"]
    MUL --> ALU
    BS --> ALU
    ALU -->|"ALU bus"| REGS
    ALU --> ADR
    REGS --> WDR["Write Data Register"]
    WDR -->|"D[31:0]"| MEMBUS
```

*Dataflow walk:* Register operands exit the Register Bank onto internal **A bus** and **B bus**. Operand B passes directly through the **Barrel Shifter** (shifting by 0–31 bits at zero extra cycle cost!) before entering the **32-bit ALU**. The result travels back along the **ALU bus** into the Register Bank (or straight into the **Address Register** for loads/stores/branches). Notice the **Thumb Instruction Decoder** sits inside the pipeline block—it dynamically decompresses 16-bit Thumb opcodes into equivalent 32-bit ARM control signals on the fly!

### 3.2 Complete ARM7TDMI-Based Microcontroller (SoC) & AMBA Bus

An ARM7TDMI chip (such as an AT91SAM7 or LPC2148, matching the BACSE324 Module 1 slide) wraps the CPU core inside **AMBA** (*Advanced Microcontroller Bus Architecture*), separating fast memory traffic from slower peripherals:

```mermaid
flowchart TB
    JTAG["JTAG Scan / Debug"] <--> CPU["ARM7TDMI Processor Core"]
    REG["Voltage Regulator"] --- CPU
    CPU <--> AHB["ASB / AHB (High-Speed System Bus)"]
    AHB <--> MC["Memory Controller (EBI, On-Chip SRAM, On-Chip Flash)"]
    AHB <--> BR["AHB-to-APB Peripheral Bridge"]
    BR <--> APB["APB (Advanced Peripheral Bus - Low Power)"]
    APB <--> SYS["System Controller (AIC/Interrupts, PMC/PLL/Osc, POR/BOR, WDT, PIT/RTT)"]
    APB <--> COM["Comms (Ethernet MAC, CAN, USB, USART, SPI, TWI/I2C, SSC)"]
    APB <--> IO["Analog & I/O (ADC, PWM, Timers, PIO Ports)"]
```

- **ASB / AHB** (*Advanced System / High-performance Bus*): Connects the CPU to high-bandwidth blocks—on-chip Flash, SRAM, External Bus Interface (EBI), and DMA controllers.
- **APB** (*Advanced Peripheral Bus*): Lower-power, simpler bus behind the **Peripheral Bridge**, feeding timers, UARTs, SPI, I2C (TWI), ADC, CAN, PWM, and GPIO (PIO) without slowing down CPU memory bursts.

---

## 4. ARM vs. Thumb vs. Thumb-2 Instruction Sets

| Feature | **ARM** (ARMv4T+) | **Thumb** (ARMv4T) | **Thumb-2** (ARMv6T2 / Cortex-M) |
| :--- | :--- | :--- | :--- |
| **Instruction Width** | Fixed **32-bit** | Fixed **16-bit** | Mixed **16-bit & 32-bit** (seamless) |
| **Code Density** | Baseline (100%) | **~65%** (~35% smaller Flash!) | **~70%** (~30% smaller than ARM) |
| **Performance** | Highest (full features) | Lower (~25–30% more instructions needed) | **~98–100%** of ARM speed! |
| **Register Access** | All `R0–R15` freely | Mainly `R0–R7` (limited high regs) | All `R0–R12` freely in 32-bit variants |
| **Conditional Execution** | Every instruction (`4-bit` field) | Only branches (`B<cond>`) | Via **`IT`** (*If-Then*) block (up to 4 insts) |
| **Barrel Shifter Inline?** | Yes, in ALU ops | Separate shift instructions | Yes, in 32-bit Thumb-2 ops |
| **Mode Switch Mechanism** | `BX` / `BLX` sets `T` bit (`CPSR.5 = 0`) | `BX` / `BLX` sets `T` bit (`CPSR.5 = 1`) | **No switch needed!** Always Thumb-2 (`T=1`) |

*Switching between ARM and Thumb on ARM7TDMI:* Execute **`BX Rm`** (Branch and Exchange). If bit `Rm[0] = 1`, the CPU switches to **Thumb** (`T = 1`) and jumps to `Rm & ~1`; if `Rm[0] = 0`, it switches to **ARM** (`T = 0`)!

---

## 5. Three-Stage Pipeline, Branch Penalty, and the `PC + 8` Rule

ARM7TDMI uses a classic **3-stage pipeline**:
1. **Fetch (F):** Fetch instruction from memory at `PC`.
2. **Decode (D):** Decode opcode and read register operands.
3. **Execute (E):** Shift operand in barrel shifter, perform ALU operation (or memory address calculation), write result.

```mermaid
flowchart LR
    subgraph C1["Cycle 1"]
        F1["Fetch I1 (0x8000)"]
    end
    subgraph C2["Cycle 2"]
        D1["Decode I1"]
        F2["Fetch I2 (0x8004)"]
    end
    subgraph C3["Cycle 3"]
        E1["Execute I1 (PC reads 0x8008!)"]
        D2["Decode I2"]
        F3["Fetch I3 (0x8008)"]
    end
    subgraph C4["Cycle 4 (If I1 branched)"]
        FT["Fetch Target (Flush I2 & I3!)"]
    end
    subgraph C5["Cycle 5"]
        DT["Decode Target"]
    end
    subgraph C6["Cycle 6"]
        ET["Execute Target"]
    end
```

### 5.1 The Famous `PC + 8` Rule (and `PC + 4` in Thumb)

Look closely at **Cycle 3** above! While instruction `I1` at address **`0x8000`** is in the **Execute** stage:
- `I2` (`0x8004`) is in **Decode**.
- `I3` (`0x8008`) is being **Fetched**, so `PC` already points to **`0x8008`**!

Therefore, whenever an instruction reads `PC` (`R15`):
- **ARM state (4-byte instructions):** `PC = current instruction address + 8` (2 instructions ahead!).
- **Thumb state (2-byte instructions):** `PC = current instruction address + 4` (2 instructions ahead!).

### 5.2 Branch Penalty

When a branch (`B`, `BL`, or writing to `R15`) is taken during **Execute**, the two prefetched sequential instructions (`I2` in Decode and `I3` in Fetch) are discarded (**flushed**), and the pipeline takes **2 extra refill cycles**—so a taken branch takes **3 cycles** total instead of 1 (a **2-cycle branch penalty**). *(ARM's conditional execution avoids this penalty completely for short `if/else` blocks!)*

---

## 6. Programmer's Model, Registers, and All 7 Operating Modes

### 6.1 Visible Registers (`R0–R15` and `CPSR`)

In any mode, the programmer sees **16 general-purpose 32-bit registers (`R0–R15`)** plus **1 Current Program Status Register (`CPSR`)** (and 1 `SPSR` in exception modes):

- **`R0–R12`:** General-purpose data registers (`R0–R3` pass function arguments/return values; `R4–R11` callee-saved in AAPCS).
- **`R13` (`SP` — Stack Pointer):** By convention points to the top of the current mode's stack (usually **Full Descending** stack: `STMFD SP!` / `LDMFD SP!`).
- **`R14` (`LR` — Link Register):** Automatically captures the return address when executing `BL` (Branch with Link) or when an exception occurs!
- **`R15` (`PC` — Program Counter):** Holds the fetch address (`[31:2]` word-aligned in ARM state, `[31:1]` in Thumb state).
- **`CPSR` (Current Program Status Register, 32-bit):**

| Bit(s) | 31 | 30 | 29 | 28 | 27–8 | 7 | 6 | 5 | 4–0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Field | **`N`** | **`Z`** | **`C`** | **`V`** | Reserved* | **`I`** | **`F`** | **`T`** | **`M[4:0]`** |

*\*Bit 27 is the saturation flag `Q` on ARMv5TE and later; reserved on ARMv4T.*

- **`N` (Negative):** Copy of bit 31 (sign bit) of result.
- **`Z` (Zero):** `1` if result is `0`.
- **`C` (Carry):** Unsigned carry-out on `ADD`, **active-LOW borrow** on `SUB`/`CMP` (`C = 1` means *no borrow*, i.e., `Rn >= op2` unsigned!), or last bit shifted out by barrel shifter.
- **`V` (Overflow):** Signed two's-complement overflow (`ADD`/`SUB`/`CMP`).
- **`I` (IRQ mask):** `1` = IRQ **disabled**; `0` = IRQ enabled.
- **`F` (FIQ mask):** `1` = FIQ **disabled**; `0` = FIQ enabled.
- **`T` (State bit):** `0` = **ARM** (32-bit); `1` = **Thumb** (16-bit).
- **`M[4:0]` (Mode bits):** Selects one of the 7 operating modes below.

*(Note: ALU instructions do NOT update `N, Z, C, V` unless you append **`S`**, e.g., `ADDS`, `SUBS`—or use compare/test instructions `CMP`, `CMN`, `TST`, `TEQ`, which always update flags!)*

### 6.2 All 7 ARM7 Operating Modes and Banked Registers

ARM7TDMI implements **7 operating modes** (1 unprivileged + 6 privileged) backed by **37 total physical 32-bit registers** (**31 GPRs + 6 status registers**):

| Mode | Abbr. | `M[4:0]` | Privileged? | Entered When / Purpose | Banked (Private) Registers |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **User** | `usr` | `10000` (`0x10`) | **No** | Normal application execution; cannot modify `CPSR` control bits (`I, F, T, M`) | Uses base `R0–R14`, `CPSR` *(no `SPSR`)* |
| **FIQ** | `fiq` | `10001` (`0x11`) | Yes | High-speed Fast Interrupt Request | **`R8_fiq–R12_fiq`**, `R13_fiq`, `R14_fiq`, `SPSR_fiq` |
| **IRQ** | `irq` | `10010` (`0x12`) | Yes | Normal general-purpose Interrupt Request | `R13_irq`, `R14_irq`, `SPSR_irq` |
| **Supervisor** | `svc` | `10011` (`0x13`) | Yes | **Reset** and `SWI` (software interrupt / OS system call) | `R13_svc`, `R14_svc`, `SPSR_svc` |
| **Abort** | `abt` | `10111` (`0x17`) | Yes | Memory access failure (Prefetch or Data Abort) | `R13_abt`, `R14_abt`, `SPSR_abt` |
| **Undefined** | `und` | `11011` (`0x1B`) | Yes | Unrecognized instruction opcode / coprocessor trap | `R13_und`, `R14_und`, `SPSR_und` |
| **System** | `sys` | `11111` (`0x1F`) | Yes | Privileged OS tasks (shares `usr` registers!) | Uses **same** `R0–R14` as `usr` *(no `SPSR`)* |

**Register Count Proof:**
- Unbanked `R0–R7` + `R15 (PC)` = `9`
- `R8–R12`: shared (5) + `fiq` banked (5) = `10`
- `R13 (SP)`: shared `usr/sys` (1) + 5 exception modes = `6`
- `R14 (LR)`: shared `usr/sys` (1) + 5 exception modes = `6`
- Status registers: `CPSR` (1) + 5 `SPSR`s (`fiq, irq, svc, abt, und`) = `6`
- **Total:** $9 + 10 + 6 + 6 + 6 = \mathbf{37\text{ registers}}$ (31 GPRs + 6 status)!

*Why does FIQ bank `R8–R12`?* So a fast interrupt handler (e.g., DMA emulation or motor step pulse) can keep its pointers and counters in `R8_fiq–R12_fiq` without wasting cycles pushing/popping registers onto memory!

---

## 7. Exceptions, Vector Table, and Endianness

### 7.1 ARM7 Exception Vector Table (4-Byte Slots)

Each vector holds a single **32-bit branch instruction** (e.g., `B handler` or `LDR PC, [PC, #offset]`):

| Vector Address | Exception | Mode Entered | `I` / `F` Mask Set | Priority (1 = Highest) |
| :--- | :--- | :--- | :--- | :--- |
| **`0x00000000`** | **Reset** | `svc` (`10011`) | `I=1, F=1` | **1** |
| **`0x00000004`** | **Undefined Instruction** | `und` (`11011`) | `I=1` | 6 *(mutually excl. w/ SWI)* |
| **`0x00000008`** | **Software Interrupt (`SWI`)** | `svc` (`10011`) | `I=1` | 6 |
| **`0x0000000C`** | **Prefetch Abort** | `abt` (`10111`) | `I=1` | 5 |
| **`0x00000010`** | **Data Abort** | `abt` (`10111`) | `I=1` | **2** |
| **`0x00000014`** | *Reserved* | — | — | — |
| **`0x00000018`** | **IRQ** (Normal Interrupt) | `irq` (`10010`) | `I=1` | **4** |
| **`0x0000001C`** | **FIQ** (Fast Interrupt) | `fiq` (`10001`) | `I=1, F=1` | **3** |

*Clever placement:* **FIQ sits LAST (`0x1C`)** so the entire FIQ handler can be placed starting right at `0x0000001C` and execute immediately—without even paying a branch penalty!

**Hardware steps when an exception occurs:**
1. Copies `CPSR` → `SPSR_<mode>` of the new mode.
2. Saves return address → `LR_<mode>`.
3. Forces `CPSR` mode bits to `<mode>`, clears `T = 0` (enters ARM state), sets `I = 1` (and `F = 1` for Reset/FIQ).
4. Loads `PC` with the vector address (`0x00–0x1C`).
5. *Return:* Restore `PC` and `CPSR` from `SPSR_<mode>` together via `SUBS PC, LR, #4` (for IRQ/FIQ) or `MOVS PC, LR` (for SWI)!

### 7.2 Endianness (Bi-Endian Support)

ARM7TDMI supports **both** endiannesses (configured via hardware pin `BIGEND` at reset; modern Cortex-M defaults to **little-endian**). For the 32-bit word `0x12345678` stored at address `0x1000`:

| Byte Address | **Little-Endian** (Default in ARM/Cortex-M) | **Big-Endian** |
| :--- | :--- | :--- |
| `0x1000` | `0x78` (LSB) | `0x12` (MSB) |
| `0x1001` | `0x56` | `0x34` |
| `0x1002` | `0x34` | `0x56` |
| `0x1003` | `0x12` (MSB) | `0x78` (LSB) |

---

## 8. ARM Cortex Profiles and Cortex-M Overview

Starting with ARMv7, ARM split the architecture into **three specialized profiles**:

| Profile | Target Domain | Representative Cores | Key Architectural Traits |
| :--- | :--- | :--- | :--- |
| **Cortex-A** (*Application*) | Smartphones, tablets, Linux/Android gateways, Raspberry Pi | A7, A53, A72, A78 | **MMU** (virtual memory), deep pipelines, large caches, NEON SIMD, 64-bit ARMv8/v9 |
| **Cortex-R** (*Real-Time*) | Automotive brakes/powertrain, 5G modems, SSD/HDD controllers | R4, R5, R52, R82 | Ultra-deterministic low latency, **TCM**, **ECC**, dual-core lockstep safety |
| **Cortex-M** (*Microcontroller*) | IoT nodes, wearables, motor control, industrial MCUs (STM32, nRF52, RP2040) | **M0, M0+, M3, M4, M7, M33** | Low cost/power, **Thumb-2 only**, **NVIC**, hardware stacking, deterministic sleep |

### Key Advances of ARM Cortex-M3 / M4 (ARMv7-M) over ARM7TDMI

1. **Thumb-2 Only:** No mode-switching (`ARM ↔ Thumb`) overhead—every opcode is compact 16-bit or rich 32-bit Thumb-2!
2. **NVIC (Nested Vectored Interrupt Controller):** Integrated right into the core—supports up to 240 external interrupts with programmable priorities, **tail-chaining**, **late arrival**, and **hardware automatic stacking** of `R0–R3, R12, LR, PC, xPSR` on entry (deterministic **12-cycle** interrupt latency on M3/M4, zero assembly prologue needed—ISRs are plain C functions!).
3. **Only 2 Modes (Thread & Handler) + 2 Stack Pointers (`MSP` & `PSP`):** Dramatically simpler than ARM7's 7 modes! `MSP` (Main Stack Pointer) runs OS kernel & ISRs; `PSP` (Process Stack Pointer) isolates RTOS user tasks.
4. **Built-in `SysTick` Timer:** Standard 24-bit down-counter across every Cortex-M chip—makes porting RTOS ticks (FreeRTOS/Zephyr) effortless.
5. **Harvard Internal Buses:** Separate `ICode`, `DCode`, and `System` buses remove ARM7's Von Neumann fetch/data bottleneck.
6. **Optional DSP & Single-Precision FPU (Cortex-M4F):** Adds MAC/SIMD instructions and hardware `float` (`VFPv4-SP`).

---

## 9. Worked ARM Assembly Examples

### Worked Example 1: Barrel Shifter & Indexing Modes

Assume `R1 = 10` (`0x0000000A`), `R2 = 5` (`0x00000005`), `R3 = 0xFFFFFFFC` (`-4`), `R4 = 0x12345678`, and base pointer `R5 = 0x1000`:

| Instruction | Operation Performed | Result |
| :--- | :--- | :--- |
| `ADD R0, R1, R2, LSL #3` | $R0 \leftarrow 10 + (5 \times 2^3) = 10 + 40$ | `R0 = 50` (`0x32`) — *1 cycle!* |
| `MOV R0, R3, ASR #1` | Arithmetic shift right (preserves sign bit `1`!) | `R0 = 0xFFFFFFFE` (`-2`) |
| `MOV R0, R4, ROR #4` | Rotate right by 4 bits (LSB nibble wraps to MSB) | `R0 = 0x81234567` |
| `LDR R0, [R5, R2, LSL #2]!` | **Pre-indexed writeback:** $R5 \leftarrow \text{0x1000} + 4 \times 5$, then load word at new `R5` | Loads `mem[0x1014]`, updates `R5 = 0x1014` |
| `LDR R0, [R5], #4` | **Post-indexed:** load word at `R5`, *then* $R5 \leftarrow R5 + 4$ | Loads `mem[R5]`, then `R5 += 4` |

*(Compare `ASR` vs. `LSR`: `ASR` fills MSB with the **sign bit** for signed division by $2^k$; `LSR` fills MSB with **`0`** for unsigned division!)*

### Worked Example 2: Branch-Free Conditional Execution (Euclidean GCD)

Classic ARM computes $\gcd(a, b)$ (`R0 = a`, `R1 = b`) in **just 4 instructions** with zero inner `if/else` branches:

```asm
; Input:  R0 = 48, R1 = 18
; Output: R0 = GCD(48, 18) = 6
GCD:
    CMP   R0, R1           ; Compute R0 - R1, update N, Z, C, V flags
    SUBGT R0, R0, R1       ; Execute ONLY if signed Greater Than (Z=0 and N==V)
    SUBLT R1, R1, R0       ; Execute ONLY if signed Less Than    (N!=V)
    BNE   GCD              ; Loop while Z == 0 (R0 != R1)
    ; R0 holds GCD when loop exits
```

**Full Step-by-Step Trace (`R0 = 48`, `R1 = 18`):**

| Iteration | `CMP R0, R1` (`R0 - R1`) | Flags (`N Z C V`) | `SUBGT`? | `SUBLT`? | End State (`R0, R1`) | `BNE` Taken? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `48 - 18 = 30` | `0 0 1 0` | **Yes** (`R0 = 30`) | Skipped | `(30, 18)` | Yes (`Z=0`) |
| **2** | `30 - 18 = 12` | `0 0 1 0` | **Yes** (`R0 = 12`) | Skipped | `(12, 18)` | Yes (`Z=0`) |
| **3** | `12 - 18 = -6` | `1 0 0 0` | Skipped | **Yes** (`R1 = 6`) | `(12, 6)` | Yes (`Z=0`) |
| **4** | `12 - 6 = 6` | `0 0 1 0` | **Yes** (`R0 = 6`) | Skipped | `(6, 6)` | Yes (`Z=0`) |
| **5** | `6 - 6 = 0` | `0 1 1 0` | Skipped | Skipped | **`(6, 6)`** | **No** (`Z=1`) |

Final result: **`R0 = 6`** (`gcd(48, 18) = 6`)! Notice how `SUBGT` and `SUBLT` replace two conditional jumps—saving pipeline flushes on every iteration.

---

## 10. Comprehensive Comparison: 8051 vs. PIC vs. ARM

| Feature | **Intel 8051** (AT89C51) | **PIC16F877A** (Mid-Range) | **ARM7TDMI** (ARMv4T) | **ARM Cortex-M4** (STM32F4) |
| :--- | :--- | :--- | :--- | :--- |
| **Word / Data Width** | 8-bit | 8-bit | **32-bit** | **32-bit** |
| **Instruction Width** | Variable 1–3 bytes | Fixed **14-bit** | Fixed 32-bit (ARM) / 16-bit (Thumb) | Mixed 16/32-bit (**Thumb-2**) |
| **Memory Architecture** | Harvard (8-bit / 8-bit) | Harvard (14-bit / 8-bit) | **Von Neumann** (unified 32-bit) | **Harvard** (`ICode`/`DCode`/`Sys`) |
| **ISA Design** | CISC (111 insts) | RISC (35 insts) | RISC (load–store, cond. exec.) | RISC (Thumb-2 + DSP/opt. FPU) |
| **Pipeline Stages** | None (classic) | **2 stages** (F, E) | **3 stages** (F, D, E) | **3 stages** (F, D, E) |
| **Clocks / Instr. Cycle** | **12** ($f_{\text{osc}}/12$) | **4** ($f_{\text{osc}}/4$) | **~1** (pipelined; 3 for branch) | **~1** (pipelined, ~1.25 DMIPS/MHz) |
| **Addressable Space** | 64 KB code + 64 KB data | 8K × 14 Flash + 512 B addr. | **4 GB** flat ($2^{32}$) | **4 GB** flat ($2^{32}$) |
| **Registers** | `A, B, R0–R7` (4 banks) | `WREG` + banked file regs | 37 total (16 visible, 7 modes) | 16 core (+ `xPSR`, `MSP`/`PSP`) |
| **Stack** | Internal RAM (grows **up** from `08H`) | 8-level hardware stack | Software stack in RAM (usually **down**) | Dual RAM stacks (`MSP`, `PSP`, **down**) |
| **Interrupt System** | 5 fixed vectors (`0003H–0023H`) | 1 shared vector (`0004H`) | IRQ/FIQ vectors (`0x18`, `0x1C`) + external VIC/AIC | **NVIC** (up to 240 vectored, 12-cycle HW stacking) |
| **Typical Clock** | 11.0592–12 MHz | 4–20 MHz | 40–72 MHz | 80–180+ MHz |
| **Hardware MUL / DSP** | 8×8 `MUL AB`, `DIV AB` | None (PIC16) | 32×8 fast MUL (64-bit result) | Single-cycle 32×32 MAC, SIMD, optional FPU |
| **Typical Applications** | Keyboards, simple appliances, lab fundamentals | Low-cost control, sensors, automotive LIN nodes | Legacy PDAs, early phones, AT91/LPC21xx | Drones, IoT, audio, motor drives, wearables |

---

## 11. Common Mistakes and Misconceptions

1. **Saying "ARM7TDMI is Harvard architecture."**
   *Truth:* **ARM7TDMI** uses a **Von Neumann** unified bus (`A[31:0]`/`D[31:0]`). It was **ARM9** and later **Cortex-M** that adopted Harvard buses!

2. **Thinking `ADD R0, R1, R2` updates `CPSR` flags (`Z, C, N, V`).**
   *Truth:* On ARM, flags only update if you add **`S`** (`ADDS`, `SUBS`) or use `CMP`/`CMN`/`TST`/`TEQ`. Forgetting `S` before `BNE` checks *stale* flags from an earlier instruction!

3. **Reading `PC` as the current instruction's address.**
   *Truth:* Because of the 3-stage pipeline, `PC` reads **`addr + 8`** in ARM state and **`addr + 4`** in Thumb state.

4. **Confusing ARM's `C` flag on subtraction (like x86/8051).**
   *Truth:* Just like PIC, ARM uses **inverted borrow**: `CMP R0, R1` sets **`C = 1`** when `R0 >= R1` (unsigned, *no borrow*), and `C = 0` when `R0 < R1`!

5. **Mixing up User mode (`usr`) and System mode (`sys`).**
   *Truth:* Both share the exact same registers (`R0–R14`), *except* **`sys` is privileged** (can alter `CPSR` control bits) while **`usr` is unprivileged**. Neither has an `SPSR`!

6. **Assuming Cortex-M still has 7 modes and ARM/Thumb switching.**
   *Truth:* Cortex-M dropped ARM state and the 7-mode scheme—it runs **Thumb-2 only**, with just **Thread** and **Handler** modes plus NVIC hardware stacking.

---

## 12. Exam Notes

### Memorisation Checklist

- [ ] **ARM7TDMI acronym:** Thumb, Debug, enhanced Multiplier, EmbeddedICE.
- [ ] **Core features:** 32-bit load–store RISC, fixed 32-bit ARM / 16-bit Thumb, barrel shifter, conditional execution, auto-indexing, Von Neumann bus, **AMBA (AHB/ASB + APB)**.
- [ ] **3-stage pipeline:** Fetch → Decode → Execute; **`PC + 8`** (ARM) / **`PC + 4`** (Thumb); 2-cycle branch flush penalty.
- [ ] **`CPSR`:** `N, Z, C, V` (31–28), `I, F, T` (7–5), `M[4:0]` (4–0).
- [ ] **7 modes (`M[4:0]`):** `usr` (`10000`), `fiq` (`10001`), `irq` (`10010`), `svc` (`10011`), `abt` (`10111`), `und` (`11011`), `sys` (`11111`); **37 total regs** (31 GPR + 6 status); FIQ banks `R8–R12`!
- [ ] **Vector table:** `0x00` Reset, `0x04` Undef, `0x08` SWI, `0x0C` Prefetch Abort, `0x10` Data Abort, `0x14` Reserved, `0x18` IRQ, `0x1C` FIQ (last for direct execution!).
- [ ] **Cortex profiles:** **A** (Application/MMU), **R** (Real-time/safety), **M** (MCU, Thumb-2, NVIC, MSP/PSP, SysTick).
- [ ] **8051 vs. PIC vs. ARM** full comparison table.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Why does ARM7TDMI include a barrel shifter directly in the ALU datapath?**
   **A:** It shifts or rotates the second ALU operand (`LSL, LSR, ASR, ROR, RRX`) in the *same clock cycle* as the ALU operation at zero cycle penalty—accelerating array indexing, bit manipulation, and multiply-by-constant arithmetic (e.g., `ADD R0, R1, R2, LSL #3`).

2. **Q: Explain the `PC + 8` rule in ARM7TDMI.**
   **A:** Because of the 3-stage Fetch–Decode–Execute pipeline, while instruction `I1` at address `A` is executing, `I2` (`A+4`) is being decoded and `I3` (`A+8`) is being fetched. Hence `PC` reads `A + 8` in ARM state (and `A + 4` in 16-bit Thumb state).

3. **Q: Why does FIQ mode have banked registers `R8–R12` while IRQ does not?**
   **A:** FIQ handles latency-critical fast interrupts. Giving FIQ its own private `R8_fiq–R12_fiq` avoids saving and restoring those registers on the stack, reducing interrupt overhead and latency. Placing the FIQ vector last (`0x1C`) further lets the ISR start directly without a branch.

4. **Q: Compare ARM, Thumb, and Thumb-2 instruction sets.**
   **A:** **ARM** uses fixed 32-bit instructions for maximum functionality and speed. **Thumb** uses 16-bit instructions to shrink code size by ~35% at some performance cost and requires mode switching (`BX`). **Thumb-2** (Cortex-M) mixes 16-bit and 32-bit opcodes seamlessly—achieving near-Thumb density with near-ARM performance and no mode switching.

5. **Q: What are the key differences between AMBA AHB and APB?**
   **A:** **AHB/ASB** is the high-speed, high-bandwidth system bus linking the ARM CPU, Flash, SRAM, EBI, and DMA. **APB** connects via a peripheral bridge as a simpler, lower-power bus for low-bandwidth peripherals (UART, SPI, I2C, timers, ADC, PWM, GPIO).

6. **Q: Distinguish the ARM Cortex-A, Cortex-R, and Cortex-M profiles.**
   **A:** **Cortex-A** targets high-performance OS-driven applications (MMU, virtual memory, Linux/Android). **Cortex-R** targets hard real-time safety systems (deterministic TCM, ECC, lockstep, automotive/modems). **Cortex-M** targets low-power, low-cost microcontrollers (Thumb-2 only, NVIC, SysTick, 12-cycle interrupt entry).
