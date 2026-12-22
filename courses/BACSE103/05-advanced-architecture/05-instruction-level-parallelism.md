---
title: "Instruction Level Parallelism"
summary: "Pipelining, speed up, structural, data and control hazards, forwarding and stalls, superscalar, VLIW and out of order execution."
---

# Instruction Level Parallelism

**ILP** means overlapping or issuing together instructions from **one** instruction stream. The main technique is **pipelining**.

## 1. The Five Stage Pipeline

| Stage | Work |
| :--- | :--- |
| IF | Fetch instruction |
| ID | Decode and read registers |
| EX | ALU operation or address |
| MEM | Data memory access |
| WB | Write register |

Pipeline registers separate the stages. A new instruction can start every clock.

For n instructions on k stages of equal time $\tau$:

$$T_{pipe} = (k + n - 1)\tau, \qquad S = \frac{n k}{k + n - 1} \to k$$

With unequal stages the clock equals the **slowest** stage.

```python
for n in (1, 5, 100, 10**6):
    print(f"n={n:7d}  speedup={n * 5 / (5 + n - 1):.3f}")
print("LEGv8 stages: nonpipelined 800 ps, pipelined clock 200 ps, ideal speedup", 800 / 200)
```

Output:

```text
n=      1  speedup=1.000
n=      5  speedup=2.778
n=    100  speedup=4.808
n=1000000  speedup=5.000
LEGv8 stages: nonpipelined 800 ps, pipelined clock 200 ps, ideal speedup 4.0
```

Pipelining improves **throughput**, not the latency of one instruction.

## 2. Hazards

| Hazard | Cause | Cures |
| :--- | :--- | :--- |
| Structural | Two instructions need one resource | Duplicate it (separate instruction and data caches) |
| Data | Needs a result not yet written | Forwarding, stall, reordering |
| Control | Next PC unknown after a branch | Prediction, flush, delayed branch |

**Data dependences:** RAW (true), WAR (anti), WAW (output). In a simple in order pipeline only RAW causes trouble.

## 3. Worked Example 1: Data Hazard Without Forwarding

The register file writes in the first half and reads in the second half of a cycle.

| Instruction | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `ADD X1,X2,X3` | IF | ID | EX | MEM | WB |  |  |  |  |
| `SUB X4,X1,X5` |  | IF | ID | ID | ID | EX | MEM | WB |  |
| `AND X6,X1,X7` |  |  | IF | IF | IF | ID | EX | MEM | WB |

SUB waits in ID until ADD reaches WB: **2 stalls**, 9 cycles.

## 4. With Forwarding

The ALU result is passed from the pipeline registers straight to the next EX.

| Instruction | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `ADD X1,X2,X3` | IF | ID | EX | MEM | WB |  |  |
| `SUB X4,X1,X5` |  | IF | ID | EX | MEM | WB |  |
| `AND X6,X1,X7` |  |  | IF | ID | EX | MEM | WB |

No stalls, 7 cycles.

```mermaid
flowchart LR
    RF["Registers"] --> MX["MUX"]
    MX --> ALU["ALU (EX)"]
    ALU --> P1["EX/MEM"]
    P1 --> MEM["Data memory"]
    MEM --> P2["MEM/WB"]
    P1 -->|"forward"| MX
    P2 -->|"forward"| MX
```

## 5. Worked Example 2: Load Use Hazard

A load gets its data only after MEM, so even with forwarding one stall remains.

| Instruction | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `LDUR X1,[X2,#0]` | IF | ID | EX | MEM | WB |  |  |  |
| `SUB X4,X1,X5` |  | IF | ID | ID | EX | MEM | WB |  |
| `AND X6,X7,X8` |  |  | IF | IF | ID | EX | MEM | WB |

8 cycles. A compiler removes the stall by moving an independent instruction (here the AND) between LDUR and SUB.

## 6. Control Hazards

- **Stall** until the branch is decided.
- **Static prediction:** assume not taken (or backward taken).
- **Dynamic prediction:** a history table. A **2-bit** predictor changes its guess only after two wrong results.

```mermaid
stateDiagram-v2
    state "Strong taken" as ST
    state "Weak taken" as WT
    state "Weak not taken" as WN
    state "Strong not taken" as SN
    ST --> ST: T
    ST --> WT: N
    WT --> ST: T
    WT --> WN: N
    WN --> WT: T
    WN --> SN: N
    SN --> WN: T
    SN --> SN: N
```

**CPI with stalls:** $CPI = 1 + \text{stall cycles per instruction}$. With 20% branches, 30% of them mispredicted and a 2 cycle penalty: $1 + 0.2 \times 0.3 \times 2 = 1.12$.

## 7. Beyond One Instruction per Clock

| Technique | Who finds parallelism | Note |
| :--- | :--- | :--- |
| Superscalar | Hardware | Several issues per clock, several units |
| VLIW | Compiler | One long word holds several operations |
| Out of order | Hardware | Ready instructions run first, commit in order |
| Register renaming | Hardware | Removes WAR and WAW |
| Speculation | Both | Execute past a branch, undo if wrong |
| Loop unrolling | Compiler | Fewer branches, more independent work |

ILP is limited by dependences, branches and memory delays. Hence thread level parallelism.

## 8. Worked Example 3: Loop Unrolling

Adding a constant to 8 array elements. Each iteration has 3 body instructions (load, add, store) and 2 overhead instructions (update pointer, branch).

```python
body, overhead, n = 3, 2, 8
for factor in (1, 2, 4, 8):
    count = (n // factor) * (factor * body + overhead)
    print(f"unroll {factor}: {count} instructions, {n // factor} branches")
```

Output:

```text
unroll 1: 40 instructions, 8 branches
unroll 2: 32 instructions, 4 branches
unroll 4: 28 instructions, 2 branches
unroll 8: 26 instructions, 1 branches
```

Unrolling also gives the scheduler independent instructions to place after each load, which removes load use stalls. The price is larger code and more registers.

## Common Mistakes

- Saying a 5 stage pipeline makes each instruction 5 times faster.
- Claiming forwarding removes the load use stall.
- Confusing superscalar (hardware) with VLIW (compiler).

## Exam notes

**Memorise:** stages, speed up formula, three hazards with cures.

**Likely questions**

- *Cycles for 10 instructions on 5 stages without stalls?* 14.
- *What is forwarding?* Routing a result to a later instruction before write back.
- *Why 2-bit prediction?* A single loop exit does not flip the prediction.
