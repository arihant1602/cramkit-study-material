---
title: "Instruction Cycle"
summary: "The fetch, decode, execute and interrupt phases written as register transfers, with a simulated accumulator machine."
---

# Instruction Cycle

The processor repeats one loop for ever. Each pass runs one instruction: the **instruction cycle**.

```mermaid
flowchart TD
    F["Fetch instruction"] --> D["Decode"]
    D --> I{"Indirect address?"}
    I -->|"yes"| EA["Read effective address"]
    I -->|"no"| O["Fetch operands"]
    EA --> O
    O --> E["Execute"]
    E --> W["Store result"]
    W --> Q{"Interrupt pending?"}
    Q -->|"yes"| INT["Save PC, load ISR address"]
    Q -->|"no"| F
    INT --> F
```

An instruction cycle is made of **machine cycles** (one bus transfer each), which are made of **clock cycles** (T states).

## 1. Micro-operations

A **micro-operation** is one register transfer done in one clock.

**Fetch**

| Time | Transfer |
| :---: | :--- |
| T0 | MAR ← PC |
| T1 | MBR ← M[MAR], PC ← PC + 1 |
| T2 | IR ← MBR |

**Decode:** T3: decode the opcode in IR, MAR ← address field.

**Indirect (if needed):** MBR ← M[MAR], then MAR ← MBR.

**Execute**, for an accumulator machine:

| Instruction | Transfers |
| :--- | :--- |
| LOAD X | MBR ← M[MAR]; AC ← MBR |
| ADD X | MBR ← M[MAR]; AC ← AC + MBR |
| STORE X | MBR ← AC; M[MAR] ← MBR |
| JMP X | PC ← MAR |
| JZ X | If AC = 0 then PC ← MAR |

**Interrupt**

| Time | Transfer |
| :---: | :--- |
| T0 | MBR ← PC |
| T1 | MAR ← save address, PC ← ISR address |
| T2 | M[MAR] ← MBR |

**Grouping rules:** keep the order of dependent transfers, and do not use the same bus or register twice in one time slot.

## 2. Worked Example: Run a Program

Opcodes: 1 = LOAD, 2 = STORE, 5 = ADD, 0 = HALT. Each word is 4 hex digits: opcode, then a 3-digit address.

```python
mem = {0x300: 0x1940, 0x301: 0x5941, 0x302: 0x2941, 0x303: 0x0000,
       0x940: 0x0003, 0x941: 0x0002}
PC, AC = 0x300, 0
while True:
    MAR = PC                      # fetch
    MBR = mem[MAR]; PC += 1
    IR = MBR
    op, addr = IR >> 12, IR & 0xFFF   # decode
    if op == 0:
        break
    MAR = addr                    # execute
    if op == 1:
        AC = mem[MAR]
    elif op == 5:
        AC = (AC + mem[MAR]) & 0xFFFF
    elif op == 2:
        mem[MAR] = AC
    print(f"IR={IR:04X} PC={PC:03X} AC={AC:04X} M[941]={mem[0x941]:04X}")
```

Output:

```text
IR=1940 PC=301 AC=0003 M[941]=0002
IR=5941 PC=302 AC=0005 M[941]=0002
IR=2941 PC=303 AC=0005 M[941]=0005
```

The program computes M[941] = M[941] + M[940], giving 3 + 2 = 5.

## 3. Second Example: Indirect ADD

`ADD @X` where M[X] = 640 and M[640] = 7, with AC = 10:

1. MAR ← X, MBR ← M[X] = 640.
2. MAR ← 640.
3. MBR ← M[640] = 7.
4. AC ← 10 + 7 = 17.

Three memory reads in total, counting the instruction fetch.

## 4. Worked Example 3: Counting Cycles and Time

A memory access takes one machine cycle of 4 T states, and decode plus register execute take 3 T states. Clock 4 MHz (T = 250 ns).

| Instruction | Machine activity | T states |
| :--- | :--- | :---: |
| Register add | Fetch + decode and execute | 4 + 3 = 7 |
| Direct LOAD | Fetch + operand read + decode | 4 + 4 + 3 = 11 |
| Indirect LOAD | Fetch + address read + operand read + decode | 4 + 4 + 4 + 3 = 15 |

The indirect load therefore takes $15 \times 0.25 = 3.75$ microseconds. These counts are for this example machine only.

## 5. Conditional Jump Trace

`JZ 340` fetched from 300: after fetch PC = 301. If AC = 0, the execute phase sets PC ← 340. Otherwise PC stays 301 and the program falls through. A jump changes **only** the PC.

## Common Mistakes

- Incrementing PC after execution. It is incremented during fetch, so jumps can overwrite it.
- Writing MBR ← PC and MBR ← M in the same time slot.
- Checking interrupts in the middle of an instruction. Ordinary interrupts are taken between instructions.

## Exam notes

**Memorise:** the three fetch micro-operations and the interrupt sequence.

**Likely questions**

- *What happens in decode?* The control unit identifies the operation and operand locations.
- *Role of MAR and MBR?* Address and data buffers to memory.
- *Why save the PC on interrupt?* To resume the interrupted program.
