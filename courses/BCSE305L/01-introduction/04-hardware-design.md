---
title: "Hardware Design"
summary: "The embedded design flow, IC and design technologies, and a worked design of a custom single-purpose processor."
---

# Hardware Design

## The idea

Hardware design turns a description of what the system must do into circuits: first a block diagram, then chips and connections, and sometimes custom logic. Working from a clear specification towards detail avoids expensive redesign.

## Design flow

```mermaid
flowchart TD
    R["Requirements"] --> S["Specification"]
    S --> A["Architecture: hardware and software partition"]
    A --> C["Component design: circuits, boards, code"]
    C --> I["System integration"]
    I --> T["Testing and validation"]
    T -->|"faults found"| A
```

| Step | Output |
| --- | --- |
| Requirements | What the user needs, in plain terms, functional and non-functional |
| Specification | Precise behaviour and limits |
| Architecture | Block diagram, which functions go in hardware |
| Components | Schematic, PCB, drivers, application code |
| Integration and test | Working, verified product |

**Hardware steps in practice:** pick the processor, work out memory size, list sensors and actuators, allocate port pins, design power, clock and reset circuits, draw the schematic, lay out the PCB, then bring up the board block by block.

## IC technology

| Technology | Who customises | NRE | Performance | Use |
| --- | --- | --- | --- | --- |
| Full custom (VLSI) | Designer lays out every layer | Very high | Best | Very high volume |
| Semi-custom (gate array, standard cell) | Designer places and wires ready cells | High | Good | High volume ASIC |
| Programmable logic (PLD, FPGA) | Designer programs a finished chip | Very low | Lower | Prototypes, low volume |

**Design technology** is how the description is turned into the implementation: compilation or synthesis from high-level descriptions, reusing libraries and intellectual property (IP) cores, and testing by simulation and verification.

## Custom single-purpose processor

It consists of a **controller** (a state machine) and a **datapath** (registers, functional units, multiplexers), connected by control and status signals.

```mermaid
flowchart LR
    CI["Control inputs: go"] --> CT["Controller: state register and next-state logic"]
    CT -->|"load and select signals"| DP["Datapath: registers, subtractors, comparators"]
    DP -->|"status signals"| CT
    DI["Data inputs"] --> DP
    DP --> DO["Data output"]
```

### Worked example: greatest common divisor

**Step 1: write the algorithm**

```c
int gcd(int x, int y)
{
    while (x != y) {
        if (x > y)
            x = x - y;
        else
            y = y - x;
    }
    return x;
}
```

**Step 2: draw the state machine with data (FSMD)**

```mermaid
stateDiagram-v2
    [*] --> Wait
    Wait --> Load : go = 1
    Load --> Test
    Test --> SubX : x greater than y
    Test --> SubY : x less than y
    Test --> Done : x equals y
    SubX --> Test
    SubY --> Test
    Done --> Wait
```

**Step 3: build the datapath**

| Need in the algorithm | Hardware |
| --- | --- |
| Variables x and y | Two registers with load enables |
| Load inputs or new difference | A 2-to-1 multiplexer on each register |
| $x - y$ and $y - x$ | Two subtractors |
| $x \ne y$ and $x > y$ | Two comparators |
| Result | Output register d |

**Step 4: derive the controller.** Replace each data operation by control signals (x_sel, y_sel, x_load, y_load, d_load) and each condition by a status signal (x_neq_y, x_gt_y). Then build the state register and combinational logic.

**Trace** with x = 48, y = 18:

| Step | x | y | Action |
| --- | --- | --- | --- |
| Load | 48 | 18 | |
| 1 | 30 | 18 | x - y |
| 2 | 12 | 18 | x - y |
| 3 | 12 | 6 | y - x |
| 4 | 6 | 6 | x - y, then equal |

Output **6** after four subtractions.

## Hardware/software co-design

Put a function in **hardware** when it is time critical, runs very often or is highly parallel. Put it in **software** when it changes often, is complex decision logic or volume is low. Designing both together lets the split be revised early.

## Common mistakes

- Starting with circuit details before the specification is fixed.
- Confusing the controller (decides) with the datapath (computes and stores).
- Forgetting power supply decoupling, reset and clock circuits in a schematic.
- Treating IC technology and processor technology as the same axis. Any processor type can be built with any IC technology.

## Exam notes

**Memorise:** the design flow; three IC technologies; controller plus datapath; the four steps of custom processor design.

**Likely questions**

1. *What is an FSMD?* A finite state machine whose states and transitions also operate on stored data.
2. *Why use an FPGA for prototypes?* It is programmed in minutes with almost no NRE and can be changed.
3. *What is hardware/software partitioning?* Deciding which functions are built as circuits and which as programs.
4. *What are status and control signals?* Control signals go from controller to datapath; status signals report conditions back.
