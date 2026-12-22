---
title: "Single Cycle Datapath Design"
summary: "Building a LEGv8 datapath where every instruction finishes in one clock, with control signals, ALU control and timing."
---

# Single Cycle Datapath Design

- The **datapath** holds and moves data: PC, memories, register file, ALU, multiplexers.
- The **control unit** tells the datapath what to do.

In a **single cycle** design every instruction takes exactly one clock, so CPI = 1.

Instruction subset: `LDUR`, `STUR`, `ADD`, `SUB`, `AND`, `ORR`, `CBZ`.

## 1. Building Blocks

| Block | Purpose |
| :--- | :--- |
| PC | Address of current instruction |
| Instruction memory | Read only during execution |
| Adder (PC + 4) | Next instruction address |
| Register file | 32 registers, two read ports, one write port |
| Sign extend | Widens the immediate to 64 bits |
| ALU | Arithmetic, logic, address calculation, zero test |
| Data memory | Loads and stores |
| Shift left 2 and adder | Branch target |

Nothing can be used twice in one cycle, so instruction and data memory are separate and there are extra adders.

## 2. The Datapath

```mermaid
flowchart LR
    PC["PC"] --> IM["Instruction memory"]
    PC --> A4["Add 4"]
    IM --> RF["Register file"]
    IM --> SE["Sign extend"]
    IM --> CU["Control"]
    RF -->|"data 1"| ALU["ALU"]
    RF -->|"data 2"| M1["MUX ALUSrc"]
    SE --> M1
    M1 --> ALU
    ALU -->|"address"| DM["Data memory"]
    RF -->|"store data"| DM
    ALU --> M2["MUX MemtoReg"]
    DM --> M2
    M2 -->|"write data"| RF
    SE --> SL["Shift left 2"]
    SL --> BA["Branch adder"]
    PC --> BA
    A4 --> M3["MUX PCSrc"]
    BA --> M3
    M3 --> PC
    ALU -->|"Zero"| AG["AND with Branch"]
    AG --> M3
```

A fourth multiplexer (**Reg2Loc**) picks which instruction field names the second read register: Rm for R format, Rt for STUR and CBZ.

## 3. Instruction by Instruction

| Instruction | Path used |
| :--- | :--- |
| `ADD X1,X2,X3` | Fetch, read X2 and X3, ALU adds, write X1, PC + 4 |
| `LDUR X1,[X2,#8]` | Fetch, read X2, ALU adds 8, read memory, write X1 |
| `STUR X1,[X2,#8]` | Fetch, read X2 and X1, ALU adds, write memory |
| `CBZ X1,label` | Fetch, read X1, ALU tests zero, adder forms target, choose PC |

## 4. Control Signals

| Instruction | Reg2Loc | ALUSrc | MemtoReg | RegWrite | MemRead | MemWrite | Branch | ALUOp |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| R format | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 10 |
| LDUR | X | 1 | 1 | 1 | 1 | 0 | 0 | 00 |
| STUR | 1 | 1 | X | 0 | 0 | 1 | 0 | 00 |
| CBZ | 1 | 0 | X | 0 | 0 | 0 | 1 | 01 |

$$\text{PCSrc} = \text{Branch} \cdot \text{Zero}$$

### ALU control

| ALUOp | Instruction | ALU control | Action |
| :---: | :--- | :---: | :--- |
| 00 | LDUR, STUR | 0010 | add |
| 01 | CBZ | 0111 | pass input b |
| 10 | ADD | 0010 | add |
| 10 | SUB | 0110 | subtract |
| 10 | AND | 0000 | AND |
| 10 | ORR | 0001 | OR |

Splitting control into a main unit and a small ALU control keeps both simple.

## 5. Worked Example 1: Clock Period

Delays: memory 200 ps, ALU 200 ps, register read or write 100 ps.

```python
T = dict(IF=200, RR=100, ALU=200, MEM=200, WB=100)
paths = {"R format": ["IF", "RR", "ALU", "WB"],
         "LDUR": ["IF", "RR", "ALU", "MEM", "WB"],
         "STUR": ["IF", "RR", "ALU", "MEM"],
         "CBZ": ["IF", "RR", "ALU"]}
for name, p in paths.items():
    print(f"{name:9s} {sum(T[s] for s in p)} ps")
period = max(sum(T[s] for s in p) for p in paths.values())
print("clock period", period, "ps, frequency", 1000 / period, "GHz")
```

Output:

```text
R format  600 ps
LDUR      800 ps
STUR      700 ps
CBZ       500 ps
clock period 800 ps, frequency 1.25 GHz
```

The **slowest** instruction (LDUR) sets the clock for all.

## 6. Worked Example 2: Signals for `SUB X5, X6, X7`

Reg2Loc = 0 (read X7 from Rm), ALUSrc = 0, ALU control = 0110, MemtoReg = 0, RegWrite = 1, memory signals 0, Branch = 0, so PC becomes PC + 4. If X6 = 20 and X7 = 8, then X5 = 12.

## Advantages and Drawbacks

| Advantage | Drawback |
| :--- | :--- |
| Simple control (pure combinational) | Long clock period |
| CPI = 1 | Fast instructions wait |
| Easy to understand | Duplicated hardware |

## 7. Worked Example 3: Improving One Unit

Using the delays of Example 1, a faster ALU (150 ps instead of 200 ps) cuts the LDUR path from 800 ps to 750 ps, a speed up of $800/750 = 1.067$. Making register write faster by 50 ps gives the same gain. Speeding up a unit **not** on the longest path gains nothing.

## 8. Worked Example 4: Tracing `LDUR X9, [X22, #64]`

Let X22 = 0x1000 and the memory doubleword at 0x1040 = 99.

1. Instruction memory returns `0xF84402C9`; PC + 4 is computed.
2. Register file reads X22 = 0x1000.
3. Sign extend produces 64. ALUSrc = 1 selects it.
4. ALU adds: 0x1000 + 0x40 = 0x1040.
5. Data memory reads 99. MemtoReg = 1.
6. X9 receives 99 at the clock edge, and PC receives PC + 4.

## Common Mistakes

- Setting RegWrite for STUR or CBZ.
- Forgetting the shift left by 2 on the branch offset (it counts instructions).
- Using one memory for both instructions and data.
- Writing dont cares as 1 for write signals. MemWrite and RegWrite must never be X.

## Exam notes

**Memorise:** the datapath diagram and the control table.

**Likely questions**

- *Why two memories?* Both are needed in the same cycle.
- *Which instruction sets the clock?* The load.
- *Purpose of sign extension?* To preserve the value of a negative offset.
