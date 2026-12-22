---
title: "ARM Architecture Versions and Programmer Model"
summary: "Features of ARM, the architecture versions and profiles, processor modes, registers, the status register and the pipeline."
---

# ARM Architecture Versions and Programmer Model

**ARM** (originally Acorn RISC Machine, later Advanced RISC Machine) is a RISC architecture. Arm the company licenses designs; other firms make the chips.

## 1. Features

- **Load/store:** only LDR and STR access memory.
- Large register file, three operand instructions.
- Fixed 32-bit ARM instructions, plus the compact **Thumb** set.
- **Conditional execution** of most ARM instructions.
- **Barrel shifter** on the second operand.
- Low power.

## 2. Architecture Versions

An **architecture version** (ARMv7) is the specification. A **core** (Cortex-A8) implements it. Do not confuse ARM7 (a core family) with ARMv7.

| Version | Example cores | Main additions |
| :--- | :--- | :--- |
| ARMv1 to v3 | ARM1, ARM2, ARM6 | Early designs; v3 brought 32-bit addressing |
| ARMv4, v4T | ARM7TDMI, ARM9TDMI | Thumb 16-bit instructions (T) |
| ARMv5TE | ARM9E, XScale | DSP instructions, better ARM and Thumb switching |
| ARMv6 | ARM11 | SIMD media instructions, unaligned access |
| ARMv6-M | Cortex-M0 | Small Thumb only microcontroller profile |
| ARMv7-A, R, M | Cortex-A8, R4, M3 | Three profiles, Thumb-2, NEON (A) |
| ARMv7E-M | Cortex-M4 | DSP extension for M |
| ARMv8-A | Cortex-A53, A72 | 64-bit **AArch64** state alongside 32-bit AArch32 |
| ARMv8-M | Cortex-M23, M33 | TrustZone for microcontrollers |
| ARMv9-A | Cortex-A510, A710 | SVE2 vectors, confidential computing |

### Profiles

| Profile | Meaning | Use |
| :--- | :--- | :--- |
| A | Application, has an MMU | Phones, servers |
| R | Real time, predictable | Car brakes, disk controllers |
| M | Microcontroller, low cost, fast interrupts | Sensors, IoT |

In **TDMI**: T Thumb, D debug, M long multiplier, I in circuit emulator.

## 3. Registers (32-bit ARM state)

| Register | Role |
| :--- | :--- |
| R0 to R3 | Arguments and results, scratch |
| R4 to R11 | Variables, preserved across calls |
| R12 | Scratch (IP) |
| R13 (SP) | Stack pointer |
| R14 (LR) | Link register: return address |
| R15 (PC) | Program counter |
| CPSR | Current program status register |
| SPSR | Saved status, one per exception mode |

AArch64 instead has 31 general registers X0 to X30 (X30 is the link register), a separate SP and PC, and no conditional execution of most instructions.

## 4. CPSR

```text
 31 30 29 28          7  6  5  4      0
| N| Z| C| V| ....... | I| F| T| M[4:0] |
```

| Flag | Set when |
| :--- | :--- |
| N | Result is negative (bit 31) |
| Z | Result is zero |
| C | Carry out; for subtraction, **no borrow** |
| V | Signed overflow |
| I, F | IRQ or FIQ disabled |
| T | Thumb state |

## 5. Processor Modes (classic)

| Mode | M[4:0] | Entered on |
| :--- | :---: | :--- |
| User | 10000 | Normal programs (unprivileged) |
| FIQ | 10001 | Fast interrupt |
| IRQ | 10010 | Ordinary interrupt |
| Supervisor | 10011 | Reset and SVC |
| Abort | 10111 | Memory access fault |
| Undefined | 11011 | Unknown instruction |
| System | 11111 | Privileged, uses User registers |

**Banked registers:** each exception mode has its own SP, LR and SPSR. FIQ also has its own R8 to R12, so its handler saves less.

Cortex-M cores are simpler: **Thread** and **Handler** modes.

## 6. Organisation and Pipeline

```mermaid
flowchart LR
    M["Memory"] <--> MDR["Data in and out"]
    AR["Address register and incrementer"] --> M
    MDR --> IR["Instruction decode and control"]
    RB["Register bank R0 to R15"] --> MUL["Multiplier"]
    RB --> BS["Barrel shifter"]
    BS --> ALU["ALU"]
    RB --> ALU
    MUL --> ALU
    ALU --> RB
    ALU --> AR
```

ARM7 uses a 3 stage pipeline: **Fetch, Decode, Execute**. So in ARM state, reading PC gives the current instruction address **+ 8**. ARM9 uses 5 stages.

## 7. Worked Example: Flags

```python
def flags(a, b, sub=False):
    m = 0xFFFFFFFF
    b2 = (~b & m) if sub else (b & m)
    total = (a & m) + b2 + (1 if sub else 0)
    r = total & m
    n, z, c = r >> 31, int(r == 0), total >> 32
    sa, sb, sr = (a & m) >> 31, b2 >> 31, r >> 31
    v = int(sa == sb and sr != sa)
    return f"result {r:08X}  N={n} Z={z} C={c} V={v}"

print("ADDS 0x7FFFFFFF + 1 :", flags(0x7FFFFFFF, 1))
print("ADDS 0xFFFFFFFF + 1 :", flags(0xFFFFFFFF, 1))
print("SUBS 5 - 5          :", flags(5, 5, True))
print("SUBS 3 - 5          :", flags(3, 5, True))
```

Output:

```text
ADDS 0x7FFFFFFF + 1 : result 80000000  N=1 Z=0 C=0 V=1
ADDS 0xFFFFFFFF + 1 : result 00000000  N=0 Z=1 C=1 V=0
SUBS 5 - 5          : result 00000000  N=0 Z=1 C=1 V=0
SUBS 3 - 5          : result FFFFFFFE  N=1 Z=0 C=0 V=0
```

## 8. Worked Example 2: Conditions After a Comparison

`CMP r0, r1` with r0 = 0xFFFFFFFF and r1 = 1. As unsigned, r0 is huge; as signed, r0 is -1.

```python
a, b, m = 0xFFFFFFFF, 1, 0xFFFFFFFF
r = (a - b) & m
n, z, c = r >> 31, int(r == 0), int(a >= b)
v = int(((a >> 31) != (b >> 31)) and ((r >> 31) != (a >> 31)))
print(f"N={n} Z={z} C={c} V={v}")
print("HI (unsigned higher):", c == 1 and z == 0)
print("GT (signed greater) :", z == 0 and n == v)
print("LT (signed less)    :", n != v)
```

Output:

```text
N=1 Z=0 C=1 V=0
HI (unsigned higher): True
GT (signed greater) : False
LT (signed less)    : True
```

The same flags answer both questions. The programmer picks the condition that matches the data type.

## Common Mistakes

- Saying C = 1 means borrow. In ARM, after subtraction C = 1 means **no** borrow.
- Confusing ARM7 with ARMv7.
- Saying ARM instructions can add memory operands directly.

## Exam notes

**Memorise:** R13, R14, R15, the NZCV flags, the seven modes, the A, R, M profiles.

**Likely questions**

- *Why is ARM low power?* Simple decode, fewer transistors, load/store design.
- *What is Thumb?* 16-bit encodings giving denser code.
- *Use of the link register?* Holds the return address without touching memory.
