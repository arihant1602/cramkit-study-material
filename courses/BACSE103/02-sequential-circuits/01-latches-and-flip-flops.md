---
title: "Latches and Flip-Flops"
summary: "Storage elements from the SR latch to edge triggered SR, D, JK and T flip-flops, the race around problem, master slave operation and timing parameters."
---

# Latches and Flip-Flops

A **sequential circuit** has memory: its output depends on present inputs **and** on the past, held as a **state**. The smallest memory is a circuit that stores one bit.

```mermaid
flowchart LR
    X["Inputs"] --> C["Combinational logic"]
    C --> Z["Outputs"]
    C -->|"next state"| M["Memory elements"]
    M -->|"present state"| C
    CLK["Clock"] --> M
```

| Point | Combinational | Sequential |
| :--- | :--- | :--- |
| Output depends on | Present inputs | Inputs and state |
| Memory, feedback | No | Yes |
| Clock | Not needed | Usually needed |
| Examples | Adder, MUX | Counter, register |

- **Synchronous:** state changes only at clock edges.
- **Asynchronous:** state changes as soon as inputs change.
- **Latch:** level sensitive (transparent while enabled). **Flip-flop:** edge triggered.

## 1. SR Latch

Two cross-coupled NOR gates:

```mermaid
flowchart LR
    R["R"] --> N1["NOR 1"]
    S["S"] --> N2["NOR 2"]
    N1 --> Q["Q"]
    N2 --> QB["Q'"]
    Q -->|"cross coupled"| N2
    QB -->|"cross coupled"| N1
```

| S | R | Q(next) | Meaning |
| :---: | :---: | :---: | :--- |
| 0 | 0 | Q | Hold |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | invalid | Both outputs forced to 0 |

The **NAND** version has active-low inputs: $S' R' = 11$ holds and $00$ is invalid.

A **gated SR latch** adds NAND gates so S and R act only while the enable (clock) is 1. A **D latch** makes $S = D$, $R = D'$, which removes the invalid case.

## 2. The Four Flip-Flops

| Type | Characteristic equation | Behaviour |
| :--- | :--- | :--- |
| SR | $Q^+ = S + R'Q$, with $SR = 0$ | Set, reset, hold |
| D | $Q^+ = D$ | Copies the input (data or delay) |
| JK | $Q^+ = JQ' + K'Q$ | Like SR, but 11 toggles |
| T | $Q^+ = T \oplus Q$ | Toggles when T = 1 |

| J | K | Q(next) | | T | Q(next) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | Q | | 0 | Q |
| 0 | 1 | 0 | | 1 | Q' |
| 1 | 0 | 1 | | | |
| 1 | 1 | Q' | | | |

**T flip-flop** = JK with J and K tied together.

## 3. Race Around Condition

In a **level triggered** JK flip-flop with $J = K = 1$, the output toggles. The new output feeds back while the clock is still high, so it toggles again and again. The final value is unpredictable.

It happens when clock pulse width $t_w$ is greater than the propagation delay $t_{pd}$.

**Remedies**

1. Keep $t_w < t_{pd} < T$ (hard to guarantee).
2. **Edge triggering**: sample only at the clock transition.
3. **Master-slave** arrangement.

## 4. Master-Slave JK Flip-Flop

Two latches in series on opposite clock levels.

```mermaid
flowchart LR
    J["J"] --> M["Master latch: enabled when CLK is 1"]
    K["K"] --> M
    M -->|"Y and Y'"| S["Slave latch: enabled when CLK is 0"]
    S --> Q["Q"]
    S --> QB["Q'"]
    Q -->|"feedback to K gate"| M
    QB -->|"feedback to J gate"| M
    CLK["CLK"] --> M
    CLK -->|"inverted"| S
```

NAND construction (8 gates plus an inverter):

- Gate 1: NAND(J, CLK, Q'). Gate 2: NAND(K, CLK, Q).
- Gates 3 and 4: master SR latch driven by gates 1 and 2.
- Gates 5 and 6: NAND the master outputs with CLK'.
- Gates 7 and 8: slave SR latch giving Q and Q'.

**Why it stops racing:** while CLK = 1, only the master changes and Q is frozen, so the feedback cannot change. When CLK = 0, the master is frozen and the slave copies it. Q changes **at most once per clock pulse**.

> [!NOTE]
> A pulse triggered master-slave JK can still "catch" a glitch on J or K while the clock is high. True edge triggered flip-flops avoid this.

## 5. Worked Example 1: D Latch Versus D Flip-Flop

The same D input is given to both. The latch follows D whenever CLK = 1. The flip-flop samples D only at a rising edge.

```python
clk = [0, 1, 1, 1, 0, 0, 1, 1, 0, 1]
d   = [1, 1, 0, 1, 1, 0, 0, 1, 1, 0]
latch = ff = 0
prev = 0
L, F = [], []
for c, x in zip(clk, d):
    if c:
        latch = x
    if c and not prev:
        ff = x
    prev = c
    L.append(latch)
    F.append(ff)
for name, seq in (("CLK", clk), ("D", d), ("Latch", L), ("FF", F)):
    print(f"{name:6s}", *seq)
```

Output:

```text
CLK    0 1 1 1 0 0 1 1 0 1
D      1 1 0 1 1 0 0 1 1 0
Latch  0 1 0 1 1 1 0 1 1 0
FF     0 1 1 1 1 1 0 0 0 0
```

## 6. Worked Example 2: JK Sequence

Start with $Q = 0$. Apply (J,K) on successive edges: (1,0), (0,0), (1,1), (1,1), (0,1).

| Edge | J | K | Action | Q after |
| :---: | :---: | :---: | :--- | :---: |
| 1 | 1 | 0 | Set | 1 |
| 2 | 0 | 0 | Hold | 1 |
| 3 | 1 | 1 | Toggle | 0 |
| 4 | 1 | 1 | Toggle | 1 |
| 5 | 0 | 1 | Reset | 0 |

## 7. Timing Parameters

| Term | Meaning |
| :--- | :--- |
| Setup time $t_{su}$ | Data must be stable this long **before** the edge |
| Hold time $t_h$ | Data must stay stable this long **after** the edge |
| Clock to Q delay $t_{pcq}$ | Edge to new output |

Violating setup or hold can leave the output **metastable** (between 0 and 1 for an unpredictable time).

**Asynchronous inputs:** PRESET and CLEAR force Q to 1 or 0 regardless of the clock, used at power-up.

## Common Mistakes

- Saying SR = 11 toggles. That is JK.
- Treating latch and flip-flop as the same thing.
- Drawing master and slave on the same clock level.
- Writing the JK equation as $JQ + KQ'$.

## Exam notes

**Memorise:** the four characteristic equations, the race around condition and the master-slave explanation.

**Likely questions**

- *What is race around?* Repeated toggling in a level triggered JK with J = K = 1 and a wide pulse.
- *Why is D called a delay flip-flop?* Output equals the input one clock later.
- *Draw master-slave JK with NAND gates.* Use the 8-gate list above.
- *Define setup and hold time.* See the table.
