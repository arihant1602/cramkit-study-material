---
title: "Modeling Programs: DFG, CDFG, and FSM"
summary: "Covers embedded program modeling with Data Flow Graphs (DFG), Control/Data Flow Graphs (CDFG), and Finite State Machines (Mealy vs. Moore, state encoding, C implementation), plus comparison and control-path WCET intuition."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 3 lecture PDF is present in the course vault; this topic follows Marilyn Wolf's *Computers as Components* (Chapter 5) and the official BACSE324 syllabus.

Before optimizing firmware, proving deadlines, or mapping algorithms onto hardware/software, compilers and architects need **clean mathematical pictures of a program**. **DFGs**, **CDFGs**, and **FSMs** capture data dependencies, branching/loops, and reactive state behavior respectively.

---

## 1. Data Flow Graph (DFG)

A **DFG** represents a **basic block** — a straight-line sequence of instructions with **one entry point, one exit point, and zero branches inside**.

- **Nodes:** Operations (e.g., `+`, `-`, `*`, shift) and inputs/outputs.

- **Directed edges:** **Data values** flowing from producer node to consumer node (capturing **true read-after-write dependencies**).

- **Single-assignment form (SSA):** Each variable is assigned **only once** (renaming overwrites like `x = a + b; x = x + c;` to `x1 = a + b; x2 = x1 + c;`) so the graph has **no cycles (DAG)**!

### Worked Example: Basic Block → Single-Assignment → DFG

Original C basic block:

```c
x = a + b;
y = c - d;
z = x * y;
y = z + x;     /* Overwrites y! Rename to y2 in single-assignment */
```

Single-assignment form:

```c
x1 = a + b;
y1 = c - d;
z1 = x1 * y1;
y2 = z1 + x1;
```

```mermaid
flowchart TB
    A["a"] --> ADD1["+ (x1)"]
    B["b"] --> ADD1
    C["c"] --> SUB1["- (y1)"]
    D["d"] --> SUB1
    ADD1 --> MUL1["* (z1)"]
    SUB1 --> MUL1
    MUL1 --> ADD2["+ (y2)"]
    ADD1 --> ADD2
```

- **Key compiler insight:** `x1` and `y1` share **no dependency**, so a dual-ALU CPU or FPGA executes `+` and `-` **in parallel**! Meanwhile, `z1` must wait for *both* `x1` and `y1` (critical path length = **3 operations**).

- **Limitation:** A pure DFG **cannot represent `if/else`, `switch`, or loops**!

---

## 2. Control / Data Flow Graph (CDFG)

A **CDFG** merges **control flow** (decisions and loops) with **data flow** (DFG basic blocks) so an entire real C function can be modeled!

- **Two node types:**
  - **Data-flow nodes:** Rounded/rectangle boxes containing an entire **basic block (DFG)**.
  - **Decision nodes:** Diamond shapes evaluating a Boolean condition (`if`, `while`, `for`, `switch`) with labeled outgoing branches (`T`/`F`, `case 0`/`1`).

### Worked Example: C Function with Branch + Loop → CDFG

```c
int sum_positive(int *arr, int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] > 0) {
            sum += arr[i];
        }
    }
    return sum;
}
```

```mermaid
flowchart TD
    B0["Block 0: sum = 0; i = 0"] --> D1{"i < n ?"}
    D1 -->|"False"| RET["Block 4: return sum"]
    D1 -->|"True"| D2{"arr[i] > 0 ?"}
    D2 -->|"True"| B1["Block 1 (DFG): sum = sum + arr[i]"]
    D2 -->|"False"| B2["Block 2: nop / skip"]
    B1 --> B3["Block 3: i = i + 1"]
    B2 --> B3
    B3 --> D1
```

- **Why CDFGs matter in compilers & WCET:**
  - Matches how **LLVM/GCC Intermediate Representation (IR)** represents code for optimizations!
  - Reveals **all feasible execution paths** so analyzers can compute **Worst-Case Execution Time (WCET)** (here, the loop iterates at most `n` times along the `True → True` longest path!).

---

## 3. Finite State Machine (FSM)

An **FSM** models **reactive, event-driven embedded behavior** (traffic lights, elevator controllers, keypad locks, protocol parsers, motor states) using a finite set of **states** $S$, **inputs** $\Sigma$, **outputs** $\Lambda$, **transition function** $\delta$, and **output function** $\lambda$.

### 3.1 Mealy Machine vs. Moore Machine

| Feature | **Moore Machine** | **Mealy Machine** |
| :--- | :--- | :--- |
| **Output depends on** | **Current state ONLY**: $y = \lambda(S)$ | **Current state AND current input**: $y = \lambda(S, x)$ |
| **Output location on diagram** | Written **inside state circle** | Written **on transition arrow (`in / out`)** |
| **Response to input change** | **1 clock slower** (waits for next state) | **Immediate (same cycle)** — asynchronous risk! |
| **Number of states** | Typically **more states** | Typically **fewer states** |
| **Noise / glitch immunity** | **Higher** (outputs registered w/ state) | Lower (input glitches pass to output!) |

### 3.2 State Encoding Strategies (Hardware / Firmware)

For an FSM with $N$ states:

| Encoding | Flip-Flops / Bits | Code Example (4 States) | Main Strength |
| :--- | :--- | :--- | :--- |
| **Binary** | $\lceil \log_2 N \rceil$ (**2 bits**) | `00, 01, 10, 11` | Minimum registers / RAM |
| **One-Hot** | **$N$ bits** (**4 bits**) | `0001, 0010, 0100, 1000` | Fastest decoding (**preferred in FPGAs!**) |
| **Gray** | $\lceil \log_2 N \rceil$ (**2 bits**) | `00, 01, 11, 10` | Only **1 bit changes** per transition (low glitch/power!) |

### 3.3 Worked Example: Smart Keypad Door-Lock FSM (Moore Model)

- **Requirement:** Enter 2-digit PIN **`3` then `7`** to unlock. Any wrong key returns to `LOCKED`; pressing `LOCK` (or timeout) re-locks from `UNLOCKED`.

```mermaid
stateDiagram-v2
    [*] --> LOCKED
    LOCKED --> GOT_3 : key == 3
    LOCKED --> LOCKED : other key
    GOT_3 --> UNLOCKED : key == 7
    GOT_3 --> GOT_3 : key == 3
    GOT_3 --> LOCKED : other key
    UNLOCKED --> LOCKED : key == L or timeout
```

**State Transition Table:**

| Current State | Output (`door_open`) | Input `3` | Input `7` | Input `L` | Other Key |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **`LOCKED`** | `0` | `GOT_3` | `LOCKED` | `LOCKED` | `LOCKED` |
| **`GOT_3`** | `0` | `GOT_3` | **`UNLOCKED`** | `LOCKED` | `LOCKED` |
| **`UNLOCKED`** | **`1`** | `UNLOCKED` | `UNLOCKED` | `LOCKED` | `UNLOCKED` |

*(Spot the edge case caught cleanly by the table: typing `3, 3, 7` stays in `GOT_3` on the second `3`, so the trailing `3, 7` still unlocks!)*

**Clean Embedded C Implementation (`switch-case` FSM Pattern):**

```c
#include <stdint.h>

typedef enum {
    ST_LOCKED = 0,
    ST_GOT_3,
    ST_UNLOCKED
} lock_state_t;

static lock_state_t state = ST_LOCKED;

uint8_t lock_step(char key) {
    switch (state) {
        case ST_LOCKED:
            if (key == '3') state = ST_GOT_3;
            break;

        case ST_GOT_3:
            if (key == '7')      state = ST_UNLOCKED;
            else if (key == '3') state = ST_GOT_3;
            else                 state = ST_LOCKED;
            break;

        case ST_UNLOCKED:
            if (key == 'L') state = ST_LOCKED;
            break;

        default:
            state = ST_LOCKED;   /* Fault-safe recovery */
            break;
    }
    return (state == ST_UNLOCKED) ? 1U : 0U; /* Moore output */
}
```

---

## 4. DFG vs. CDFG vs. FSM Comparison

| Model | Primary Capture | Has Loops / Branches? | Best Used For |
| :--- | :--- | :--- | :--- |
| **DFG** | Data dependencies in 1 basic block | **No** (DAG only) | Scheduling, parallelism, register allocation |
| **CDFG** | Full control + data flow of a function | **Yes** (decision nodes) | Compiler IR, code optimization, **WCET path analysis** |
| **FSM** | Discrete reactive modes & event transitions | Implicit via cyclic states | Control logic, UI, protocol parsers, RTL hardware |

### Program-Level Path & WCET Intuition

- **Path explosion problem:** A sequence of $k$ independent `if/else` blocks has **$2^k$ possible execution paths**! Testing every path dynamically quickly becomes impossible.

- **WCET analysis using CDFGs:** Finds the **longest feasible path** through the CDFG (requiring programmers to specify **static loop bounds** and avoid recursion/unbounded `while` loops).

---

## 5. Common Mistakes and Misconceptions

- **Skipping single-assignment renaming in a DFG.**
  - Reusing variable `y` twice creates fake cycles; always rename (`y1`, `y2`) so true dataflow forms a clean DAG.

- **Confusing Mealy and Moore diagrams.**
  - Memory trick: **M**oore puts outputs **in the middle (state)**; **M**ealy puts outputs **on the move (transition arrow)**.

- **Forgetting a `default:` safe state in C FSMs.**
  - Memory corruption or EMI bit flips could land `state` on an invalid enum value—always reset to a safe state in `default:`.

- **Using DFG to model `while` loops.**
  - Pure DFGs represent single straight-line basic blocks; use **CDFG** once branches or loops enter.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] **DFG:** basic block (1 entry, 1 exit, no branches), SSA renaming → DAG, reveals instruction-level parallelism.
- [ ] **CDFG:** data-flow blocks + decision diamonds → represents full functions (`if`, `for`, `switch`) + WCET path analysis.
- [ ] **Moore vs. Mealy:** state-only (safer, +1 cycle) vs. state + input (fewer states, faster, glitch-prone).
- [ ] **Encodings:** Binary ($\lceil\log_2 N\rceil$), One-Hot ($N$ bits, FPGA), Gray (1-bit transitions).
- [ ] **`switch-case` FSM pattern** with `enum` states + `default:` safety recovery.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Why must we convert a basic block into single-assignment form before drawing its DFG?**
   **A:** Reassigning the same variable name creates false write-after-write or cycle dependencies. Renaming each assignment uniquely (`y1`, `y2`) exposes true read-after-write dataflow and yields a clean Directed Acyclic Graph (DAG).

2. **Q: Differentiate between Moore and Mealy finite state machines.**
   **A:** A **Moore** machine's output depends solely on the **current state** (glitch-free, typically needs more states, responds one cycle later). A **Mealy** machine's output depends on **both current state and input** (fewer states, faster immediate response, susceptible to input glitches).

3. **Q: How does a CDFG improve upon a DFG?**
   **A:** A DFG cannot represent control structures like `if-else`, `switch`, or loops. A CDFG connects DFG basic blocks with decision nodes, enabling complete modeling of functions, compiler optimizations, and WCET longest-path analysis.

4. **Q: Why is one-hot encoding popular in FPGA FSM implementations even though it uses more flip-flops?**
   **A:** FPGAs are already rich in flip-flops, and one-hot encoding simplifies next-state and output decoding logic (fewer LUT levels), enabling higher clock frequencies.

5. **Q: A program contains 10 sequential independent `if/else` statements. How many total execution paths exist?**
   **A:** $2^{10} = \mathbf{1{,}024}$ paths—illustrating why exhaustive dynamic testing fails and static CDFG-based WCET analysis is required.
