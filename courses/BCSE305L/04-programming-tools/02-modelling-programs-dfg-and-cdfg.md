---
title: "Program Models: DFG and CDFG"
summary: "Basic blocks, data flow graphs, control data flow graphs for if, switch, while and for, and their uses."
---

# Program Models: DFG and CDFG

## The idea

To analyse or optimise a program you need a picture that does not depend on any language. Two graphs do this: one for **calculations** and one for **decisions**.

## Basic block

A **basic block** is a straight run of statements with one entry and one exit: no jumps in or out in the middle.

## Data flow graph (DFG)

A DFG models one basic block. Nodes are **operators** (round) and values or variables; edges show which result feeds which operation. It has no cycles.

It requires **single assignment form**: each variable assigned once. Rename repeats.

### Worked example

```text
x = a + b;
y = x * c;
x = y - d;
z = x + y;
```

Single assignment form:

```text
x1 = a + b;
y  = x1 * c;
x2 = y - d;
z  = x2 + y;
```

```mermaid
flowchart TD
    a["a"] --> p["+"]
    b["b"] --> p
    p -->|"x1"| m["*"]
    c["c"] --> m
    m -->|"y"| s["-"]
    d["d"] --> s
    s -->|"x2"| q["+"]
    m -->|"y"| q
    q --> z["z"]
```

The graph shows the **partial order**: each operation needs only its inputs ready. Independent nodes can run in either order or in parallel.

## Control data flow graph (CDFG)

A CDFG adds control. It has:

- **data flow nodes** (rectangles), each a basic block with its own DFG,
- **decision nodes** (diamonds), which choose the next node.

### if-else

```c
if (t > 30) fan = 1; else fan = 0;
show(t);
```

```mermaid
flowchart TD
    D{"t greater than 30"} -->|"T"| A["fan = 1"]
    D -->|"F"| B["fan = 0"]
    A --> C["show t"]
    B --> C
```

### switch

```c
switch (mode) {
    case 0: stop();  break;
    case 1: wash();  break;
    case 2: spin();  break;
}
```

```mermaid
flowchart TD
    D{"mode"} -->|"0"| A["stop"]
    D -->|"1"| B["wash"]
    D -->|"2"| C["spin"]
    D -->|"other"| E["exit"]
    A --> E
    B --> E
    C --> E
```

### while

```c
while (level < 90)
    level = read_level();
```

```mermaid
flowchart TD
    D{"level less than 90"} -->|"T"| A["level = read_level"]
    A --> D
    D -->|"F"| E["exit"]
```

### for

`for (i = 0; i < N; i++) sum += a[i];` is the same as an initialisation followed by a while loop.

```mermaid
flowchart TD
    I["i = 0"] --> D{"i less than N"}
    D -->|"T"| B["sum = sum + a[i]"]
    B --> U["i = i + 1"]
    U --> D
    D -->|"F"| E["exit"]
```

## Worked example: CDFG of a fire alarm

```c
while (1) {
    t = read_temp();
    s = read_smoke();
    if (t > 60 || s > 300) { siren(1); send_alert(); }
    else siren(0);
}
```

```mermaid
flowchart TD
    R["t = read_temp, s = read_smoke"] --> C1{"t greater than 60"}
    C1 -->|"T"| A["siren on, send alert"]
    C1 -->|"F"| C2{"s greater than 300"}
    C2 -->|"T"| A
    C2 -->|"F"| O["siren off"]
    A --> R
    O --> R
```

The `||` becomes two decision nodes because of short circuit evaluation.

## Uses

- Compiler optimisation and instruction scheduling.
- Estimating execution time: find the longest path.
- **Test coverage:** cyclomatic complexity $M = E - N + 2$ gives the number of independent paths, equal to the number of binary decisions plus 1. The fire alarm loop has two decisions, so **3** paths to test.
- High level synthesis of hardware.

## DFG versus CDFG

| Point | DFG | CDFG |
| --- | --- | --- |
| Models | One basic block | Whole program or function |
| Branches and loops | No | Yes |
| Cycles | None | Allowed (loops) |
| Use | Scheduling, register allocation | Path analysis, testing |

## Common mistakes

- Putting decisions inside a DFG.
- Not renaming reassigned variables.
- Forgetting the true and false labels on decision edges.
- Drawing a flowchart and calling every box a DFG without showing data dependencies when asked.

## Exam notes

**Memorise:** basic block, single assignment, node shapes, diagrams of the four control structures.

**Likely questions**

1. *Why single assignment?* So each edge refers to exactly one value and the graph stays acyclic.
2. *What does a diamond mean?* A decision node.
3. *Which model finds worst case execution time?* The CDFG.
4. *Can a DFG have a loop?* No.
