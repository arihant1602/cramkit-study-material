---
title: "Multicycle Datapath and Control"
summary: "Splitting instructions into short clock steps that share hardware, the control state machine, CPI calculation and hardwired versus microprogrammed control."
---

# Multicycle Datapath and Control

A **multicycle** datapath breaks each instruction into steps. Each step takes one **short** clock, and different instructions take different numbers of steps.

## 1. What Changes

- **One memory** for instructions and data (used in different cycles).
- **One ALU**, which also computes PC + 4 and the branch target.
- **Temporary registers** hold results between cycles.

| Register | Holds |
| :--- | :--- |
| IR | Fetched instruction |
| MDR | Data read from memory |
| A, B | Register file outputs |
| ALUOut | ALU result |

```mermaid
flowchart LR
    PC["PC"] --> MA["MUX IorD"]
    AO["ALUOut"] --> MA
    MA --> M["Memory"]
    M --> IR["IR"]
    M --> MDR["MDR"]
    IR --> RF["Registers"]
    RF --> AB["A and B"]
    AB --> SRC["ALU input MUXes"]
    PC --> SRC
    IR -->|"constant 4 and immediates"| SRC
    SRC --> ALU["ALU"]
    ALU --> AO
    ALU --> PC
    AO --> RF
    MDR --> RF
```

## 2. The Steps

| Step | Name | R format | LDUR | STUR | CBZ |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | Fetch | IR ← M[PC], PC ← PC+4 | same | same | same |
| 2 | Decode | A, B ← registers, ALUOut ← branch target | same | same | same |
| 3 | Execute | ALUOut ← A op B | ALUOut ← A + offset | ALUOut ← A + offset | if B = 0, PC ← ALUOut |
| 4 | Memory or R end | Rd ← ALUOut | MDR ← M[ALUOut] | M[ALUOut] ← B | |
| 5 | Write back | | Rt ← MDR | | |
| Cycles | | **4** | **5** | **4** | **3** |

Note: the branch target is relative to the branch's **own** address, but PC has already advanced, so a real design keeps the old PC for this calculation.

## 3. Control as a State Machine

```mermaid
stateDiagram-v2
    [*] --> Fetch
    Fetch --> Decode
    Decode --> Execute: R format
    Decode --> Address: LDUR or STUR
    Decode --> Branch: CBZ
    Execute --> RWrite
    RWrite --> Fetch
    Address --> MemRead: LDUR
    Address --> MemWrite: STUR
    MemRead --> LoadWrite
    LoadWrite --> Fetch
    MemWrite --> Fetch
    Branch --> Fetch
```

## 4. Worked Example: CPI and Execution Time

Clock = 200 ps. Mix: 25% loads, 10% stores, 45% R format, 20% branches.

$$\text{CPI} = 5(0.25) + 4(0.10) + 4(0.45) + 3(0.20) = 4.05$$

```python
mix = {"load": (0.25, 5), "store": (0.10, 4), "R": (0.45, 4), "branch": (0.20, 3)}
cpi = sum(f * c for f, c in mix.values())
n = 1_000_000
single = n * 1 * 800e-12
multi = n * cpi * 200e-12
print(f"CPI = {cpi:.2f}")
print(f"single cycle {single*1e6:.0f} us, multicycle {multi*1e6:.0f} us")
```

Output:

```text
CPI = 4.05
single cycle 800 us, multicycle 810 us
```

> [!IMPORTANT]
> Multicycle is **not automatically faster**. Here it is slightly slower because the steps are unbalanced (a 100 ps register read still takes a full 200 ps clock). It wins when instruction times differ widely, and it saves hardware. It also leads to pipelining.

## 5. Single Cycle Versus Multicycle

| Point | Single cycle | Multicycle |
| :--- | :--- | :--- |
| CPI | 1 | 3 to 5 |
| Clock | Long | Short |
| Memories | Two | One |
| ALU and adders | ALU plus adders | One ALU |
| Extra registers | None | IR, MDR, A, B, ALUOut |
| Control | Combinational | Sequential (FSM) |

## 6. Hardwired Versus Microprogrammed Control

- **Hardwired:** control signals come from gates and a state register.
- **Microprogrammed:** each step is a **microinstruction** read from a **control memory**. A micro program counter sequences them.

| Point | Hardwired | Microprogrammed |
| :--- | :--- | :--- |
| Speed | Faster | Slower (control memory read) |
| Change | Redesign logic | Rewrite microcode |
| Complex instruction sets | Hard | Easy |
| Typical use | RISC | CISC |

**Horizontal** microinstructions have one bit per signal (wide, parallel). **Vertical** ones encode signals in fields (narrow, need decoding).

## 7. Worked Example 2: A Microprogram

For the accumulator machine of the instruction cycle, control memory holds one microinstruction per step.

| Address | Label | Micro-operations | Next |
| :---: | :--- | :--- | :--- |
| 0 | FETCH | MAR ← PC | 1 |
| 1 | | MBR ← M, PC ← PC + 1 | 2 |
| 2 | | IR ← MBR | decode (map opcode) |
| 3 | LOAD | MAR ← IR address | 4 |
| 4 | | MBR ← M | 5 |
| 5 | | AC ← MBR | FETCH |
| 6 | ADD | MAR ← IR address | 7 |
| 7 | | MBR ← M | 8 |
| 8 | | AC ← AC + MBR | FETCH |

LOAD and ADD each take 6 microinstructions. Adding an instruction means adding rows, not gates.

**Control word size:** 20 independent signals need 20 bits in horizontal form. If they form 4 groups of 5 mutually exclusive signals, each group needs 3 bits (5 signals plus "none"), 12 bits in all, at the cost of 4 decoders.

## Common Mistakes

- Adding up all delays for the multicycle clock. The clock is the **slowest step**.
- Assuming every instruction takes 5 cycles.
- Writing the register file in the same step that computes the result.

## Exam notes

**Memorise:** step table, cycle counts, CPI formula.

**Likely questions**

- *Why temporary registers?* Values must survive to the next clock.
- *Compute average CPI.* Sum of frequency times cycles.
- *Which control suits CISC?* Microprogrammed.
