---
title: "ARM Architecture"
summary: "ARM RISC features, programmer's model, operating modes, CPSR, pipeline, exceptions and instruction examples."
---

# ARM Architecture

## The idea

ARM is a family of 32 bit RISC processor designs. ARM Holdings licenses the design and chip makers add memory and peripherals. High performance per watt made it the standard processor of phones and most 32 bit microcontrollers.

## RISC features

- **Load/store architecture:** only LDR and STR (and their multiple forms) touch memory; arithmetic works on registers.
- Large register set.
- Fixed 32 bit ARM instructions, mostly one cycle.
- **Conditional execution** of most ARM instructions.
- A **barrel shifter** can shift the second operand inside another instruction.
- **Thumb** instructions (16 bit) give denser code.

## Core data flow

```mermaid
flowchart LR
    MEM["Memory"] <--> DR["Data in and out registers"]
    DR --> RF["Register bank r0 to r15"]
    RF --> BS["Barrel shifter"]
    RF --> ALU["ALU and multiply unit"]
    BS --> ALU
    ALU --> RF
    AR["Address register and incrementer"] --> MEM
    ALU --> AR
    ID["Instruction decoder and control"] --> ALU
```

## Programmer's model

In any mode a program sees 16 registers and the status register.

| Register | Use |
| --- | --- |
| r0 to r12 | General purpose |
| r13 (SP) | Stack pointer |
| r14 (LR) | Link register: return address |
| r15 (PC) | Program counter |
| CPSR | Current program status register |
| SPSR | Saved copy of CPSR in exception modes |

The classic ARM7 has 37 registers in total; many are **banked** (a private copy per mode).

## Processor modes

| Mode | Entered when | CPSR mode bits | Privileged |
| --- | --- | --- | --- |
| User | Normal applications | 10000 | No |
| FIQ | Fast interrupt | 10001 | Yes |
| IRQ | Normal interrupt | 10010 | Yes |
| Supervisor | Reset or SVC instruction | 10011 | Yes |
| Abort | Memory access fault | 10111 | Yes |
| Undefined | Unknown instruction | 11011 | Yes |
| System | Privileged code using user registers | 11111 | Yes |

**How modes help:**

- **Multitasking:** the OS kernel runs in a privileged mode and applications in User mode. SVC is the controlled doorway for system calls, and timer interrupts let the kernel switch tasks.
- **Real time:** FIQ has higher priority than IRQ and banks r8 to r14, so the handler need not save those registers. This cuts latency.
- **Robustness and security:** User mode cannot change mode bits or disable interrupts, and faults trap to Abort or Undefined instead of corrupting the system. Later architectures add TrustZone secure and non-secure states.

> [!NOTE]
> Cortex-M microcontrollers use a simpler model: Thread and Handler modes. The seven-mode model above is the classic ARM (ARM7, ARM9) and Cortex-A/R view.

## CPSR layout

| Bits | Field |
| --- | --- |
| 31 to 28 | N (negative), Z (zero), C (carry), V (overflow) |
| 7, 6 | I, F: set to disable IRQ, FIQ |
| 5 | T: Thumb state |
| 4 to 0 | Mode |

## Pipeline

ARM7 uses 3 stages (fetch, decode, execute); ARM9 uses 5 (fetch, decode, execute, memory, write). In the 3 stage pipeline the PC reads as the current instruction address plus 8.

## Exception handling

On an exception the processor copies CPSR to the mode's SPSR, sets the new mode bits (and disables IRQ), puts the return address in LR and jumps to the vector. The handler ends by restoring PC and CPSR.

| Exception | Vector |
| --- | --- |
| Reset | 0x00 |
| Undefined instruction | 0x04 |
| SVC | 0x08 |
| Prefetch abort | 0x0C |
| Data abort | 0x10 |
| IRQ | 0x18 |
| FIQ | 0x1C |

## Worked example: arithmetic on two memory values

Compute `sum = a + b*4` and `diff = a - b`, then multiply them. r0 holds the address of a, followed in memory by b and the result.

```text
LDR   r1, [r0]          ; r1 = a
LDR   r2, [r0, #4]      ; r2 = b
ADD   r3, r1, r2, LSL #2 ; r3 = a + b*4
SUB   r4, r1, r2        ; r4 = a - b
MUL   r5, r3, r4        ; r5 = r3 * r4
STR   r5, [r0, #8]      ; store result
```

With a = 20 and b = 3: r3 = 20 + 12 = **32**, r4 = **17**, r5 = **544**.

Division: ARM7 and ARM9 have no divide instruction, so the compiler calls a library routine. Later cores such as Cortex-M3 have SDIV and UDIV.

**Conditional execution** removes a branch:

```text
CMP   r1, r2
MOVGT r3, r1            ; r3 = larger of r1 and r2
MOVLE r3, r2
```

## Common mistakes

- Saying ARM instructions can operate directly on memory.
- Confusing LR (r14) with SP (r13).
- Saying User mode can switch itself to Supervisor by writing CPSR.
- Treating Thumb as a separate processor. It is a second instruction set on the same core.

## Exam notes

**Memorise:** RISC features, register roles, seven modes, CPSR flags, pipeline depth, exception sequence.

**Likely questions**

1. *Why is ARM suited to handheld devices?* High performance per watt, dense Thumb code and many SoC implementations with power saving modes.
2. *Why is FIQ faster than IRQ?* Higher priority, more banked registers and its vector is last, so the handler can start right there.
3. *What is the link register for?* It holds the return address after BL or an exception.
4. *What is a load/store architecture?* Data must be loaded into registers before processing.
