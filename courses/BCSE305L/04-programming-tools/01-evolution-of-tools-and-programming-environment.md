---
title: "Embedded Programming Tools and Environment"
summary: "Evolution from machine code to modern IDEs, the build process from source to hex file, and the host and target environment."
---

# Embedded Programming Tools and Environment

## The idea

An embedded target usually has no keyboard, screen or compiler. You write and build programs on a PC (the **host**) and load the result into the device (the **target**). The set of tools for doing so has grown steadily.

## Evolution

| Stage | How programs were made | Debugging |
| --- | --- | --- |
| Machine code | Hex typed into a kit or burned into PROM | LEDs, guesswork |
| Assembly | Assembler on a host | Simulators, monitor programs |
| High level (C, C++) | Cross compiler, linker, libraries | In-circuit emulator |
| IDE | Editor, build and debugger in one tool | Simulator, on-chip debug |
| Model based and frameworks | Code generated from models, RTOS, vendor libraries | JTAG and SWD, trace |

## Assembly versus high level language

| Point | Assembly | C |
| --- | --- | --- |
| Relation to hardware | One statement per instruction | One statement, many instructions |
| Portability | Tied to one processor | Largely portable |
| Development speed | Slow | Fast |
| Size and speed control | Full | Good with a compiler |
| Maintenance | Hard | Easier |

## From source to hex file

```mermaid
flowchart LR
    C["main.c"] --> PP["Preprocessor"] --> CC["Cross compiler"] --> AS["Assembly"]
    A["start.asm"] --> ASM["Assembler"]
    AS --> ASM
    ASM --> OBJ["Object files"]
    LIB["Libraries"] --> LK["Linker"]
    OBJ --> LK
    SCR["Memory map or linker script"] --> LK
    LK --> ABS["Executable with addresses"]
    ABS --> HX["Object to hex converter"]
    HX --> HEX["HEX file"]
    HEX --> PRG["Programmer or bootloader"] --> FL["Flash in target"]
```

| Phase | What it does |
| --- | --- |
| Preprocessor | Expands `#include` and `#define` |
| Compiler | Translates C to assembly, optimises |
| Assembler | Produces relocatable object code and a symbol table |
| Linker | Joins objects and libraries, resolves references |
| Locator | Assigns final addresses to code and data |
| Hex converter | Writes an Intel HEX text file |
| Loader or programmer | Writes it into memory |

A two-pass assembler collects label addresses in pass one and generates code in pass two.

### Worked example: reading an Intel HEX record

`:03000000020030CB`

| Field | Value | Meaning |
| --- | --- | --- |
| Start | `:` | Record mark |
| Length | 03 | 3 data bytes |
| Address | 0000 | Load at 0000H |
| Type | 00 | Data |
| Data | 02 00 30 | `LJMP 0030H` |
| Checksum | CB | Two's complement of the sum |

Check: $03+00+00+00+02+00+30 = 35H$. Two's complement: $100H - 35H = CBH$. The end of file record is `:00000001FF`.

## Programming environment

| Tool | Purpose |
| --- | --- |
| Editor | Write source |
| Cross compiler or assembler | Build for a different processor than the host |
| Linker and locator | Produce the image |
| Simulator | Run the program on the host without hardware |
| Emulator (ICE) | Replace the target processor for full control |
| On-chip debugger | Breakpoints through JTAG or SWD |
| Programmer | Burn flash |
| Version control, static analyser | Manage and check code |

Examples: Keil uVision (8051, ARM), MPLAB X with XC8 (PIC), GCC toolchains, Arduino IDE.

```mermaid
flowchart LR
    H["Host PC: IDE, compiler, debugger"] <-->|"USB to debug probe"| T["Target board"]
    T --> IO["Sensors and actuators"]
```

**Cross development** is needed because the target lacks the memory and OS to host the tools.

## Software tools versus hardware tools

| Software tools | Hardware tools |
| --- | --- |
| Compiler, assembler, simulator, profiler | Oscilloscope, logic analyser, multimeter, ICE, programmer |
| Check logic of the program | Check real signals and timing |

## Common mistakes

- Calling the compiler a cross compiler when host and target are the same.
- Skipping the linker step in the flow.
- Trusting simulation for timing with real peripherals.

## Exam notes

**Memorise:** the translation flow, host and target, simulator versus emulator, HEX record fields.

**Likely questions**

1. *What is a cross compiler?* It runs on one machine and produces code for another.
2. *Role of the linker?* Combines object files and resolves symbols.
3. *Simulator versus emulator?* A simulator is software that imitates the processor; an emulator is hardware that stands in its place.
4. *What is a bootloader?* A small resident program that loads new firmware.
