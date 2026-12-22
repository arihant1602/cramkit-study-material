---
title: "Synchronous Counters"
summary: "Design of binary up and up down counters, modulus counters and a bidirectional queue occupancy counter with JK and T flip-flops."
---

# Synchronous Counters

All flip-flops share the **same clock**. Combinational logic decides which ones change.

## 1. 3-bit Up Counter With JK Flip-Flops

| Present CBA | Next CBA | JC KC | JB KB | JA KA |
| :---: | :---: | :---: | :---: | :---: |
| 000 | 001 | 0 X | 0 X | 1 X |
| 001 | 010 | 0 X | 1 X | X 1 |
| 010 | 011 | 0 X | X 0 | 1 X |
| 011 | 100 | 1 X | X 1 | X 1 |
| 100 | 101 | X 0 | 0 X | 1 X |
| 101 | 110 | X 0 | 1 X | X 1 |
| 110 | 111 | X 0 | X 0 | 1 X |
| 111 | 000 | X 1 | X 1 | X 1 |

K-maps give:

$$J_A = K_A = 1, \quad J_B = K_B = Q_A, \quad J_C = K_C = Q_AQ_B$$

```mermaid
flowchart LR
    ONE["logic 1"] --> F0["JK FF A"]
    F0 -->|"QA"| F1["JK FF B"]
    F0 -->|"QA"| G["AND"]
    F1 -->|"QB"| G
    G --> F2["JK FF C"]
    CLK["Common clock"] --> F0
    CLK --> F1
    CLK --> F2
```

**Pattern for n bits:** bit i toggles when all lower bits are 1: $T_i = Q_0 Q_1 \cdots Q_{i-1}$.

**Down counter:** use the complements: $T_i = Q_0' Q_1' \cdots Q_{i-1}'$.

**Up/down** with control U: $T_i = U \cdot (\text{all lower } Q) + U' \cdot (\text{all lower } Q')$.

## 2. Worked Example 1: Mod-6 Counter (0 to 5)

Using T flip-flops with 6 and 7 as dont cares:

| Q2 Q1 Q0 | Next | T2 T1 T0 |
| :---: | :---: | :---: |
| 000 | 001 | 0 0 1 |
| 001 | 010 | 0 1 1 |
| 010 | 011 | 0 0 1 |
| 011 | 100 | 1 1 1 |
| 100 | 101 | 0 0 1 |
| 101 | 000 | 1 0 1 |

$$T_0 = 1, \qquad T_1 = Q_2'Q_0, \qquad T_2 = Q_1Q_0 + Q_2Q_0$$

```python
def step(s):
    q2, q1, q0 = s >> 2 & 1, s >> 1 & 1, s & 1
    t2 = q1 & q0 | q2 & q0
    t1 = (1 - q2) & q0
    return s ^ (t2 << 2 | t1 << 1 | 1)

s, seq = 0, []
for _ in range(14):
    seq.append(s)
    s = step(s)
print(*seq)
print("unused:", "6 ->", step(6), " 7 ->", step(7))
```

Output:

```text
0 1 2 3 4 5 0 1 2 3 4 5 0 1
unused: 6 -> 7  7 -> 2
```

The unused states 6 and 7 lead back into the loop, so it is self-starting.

## 3. Worked Example 2: Bank Queue Counter (0 to 5 customers)

Sensors: **J** = a customer joins, **L** = a customer leaves. The count shows on 3 LEDs. The capacity is 5.

Rules:

- Join only: count up, unless already 5.
- Leave only: count down, unless already 0.
- Both or neither: hold.

Define internal enables. Within states 0 to 5, "full" (101) is detected by $Q_2Q_0$ and "empty" by $Q_2'Q_1'Q_0'$.

$$U = J \, L' \, (Q_2Q_0)', \qquad D = L \, J' \, (Q_2 + Q_1 + Q_0)$$

Up/down counter with T flip-flops:

$$T_0 = U + D, \quad T_1 = UQ_0 + DQ_0', \quad T_2 = UQ_1Q_0 + DQ_1'Q_0'$$

```mermaid
stateDiagram-v2
    direction LR
    S0 --> S1: join
    S1 --> S2: join
    S2 --> S3: join
    S3 --> S4: join
    S4 --> S5: join
    S5 --> S4: leave
    S4 --> S3: leave
    S3 --> S2: leave
    S2 --> S1: leave
    S1 --> S0: leave
```

```python
def step(s, j, l):
    q2, q1, q0 = s >> 2 & 1, s >> 1 & 1, s & 1
    u = j & (1 - l) & (1 - (q2 & q0))
    d = l & (1 - j) & (q2 | q1 | q0)
    t0 = u | d
    t1 = u & q0 | d & (1 - q0)
    t2 = u & q1 & q0 | d & (1 - q1) & (1 - q0)
    return s ^ (t2 << 2 | t1 << 1 | t0)

ok = all(step(n, j, l) == min(5, max(0, n + j - l))
         for n in range(6) for j in (0, 1) for l in (0, 1))
print("all 24 cases correct:", ok)
s = 0
for j, l in [(1,0),(1,0),(1,0),(0,1),(1,1),(1,0),(1,0),(1,0),(1,0),(0,1),(0,1),(0,1),(0,1),(0,1),(0,1)]:
    s = step(s, j, l)
    print(f"J={j} L={l} LEDs={s:03b}")
```

Output:

```text
all 24 cases correct: True
J=1 L=0 LEDs=001
J=1 L=0 LEDs=010
J=1 L=0 LEDs=011
J=0 L=1 LEDs=010
J=1 L=1 LEDs=010
J=1 L=0 LEDs=011
J=1 L=0 LEDs=100
J=1 L=0 LEDs=101
J=1 L=0 LEDs=101
J=0 L=1 LEDs=100
J=0 L=1 LEDs=011
J=0 L=1 LEDs=010
J=0 L=1 LEDs=001
J=0 L=1 LEDs=000
J=0 L=1 LEDs=000
```

In hardware each sensor pulse must be synchronised and made exactly one clock wide, otherwise one customer is counted many times.

## 4. Counter With Parallel Load

A loadable counter gives any modulus: load the start value when the terminal count is detected. For a 4-bit counter to count 6 to 15, load `0110` when the carry out is 1. Modulus $= 16 - 6 = 10$.

## Common Mistakes

- Connecting a flip-flop clock to another output in a "synchronous" design.
- Treating J = K = 1 for all bits.
- Forgetting the full and empty limits in an up/down queue counter.
- Ignoring the unused states.

## Exam notes

**Memorise:** $T_i$ = AND of all lower bits, the JK up counter equations.

**Likely questions**

- *Design a 3-bit synchronous up counter.* Table, K-maps, $J_C = K_C = Q_AQ_B$.
- *How to convert it to a down counter?* Take the AND inputs from Q'.
- *Advantage over ripple?* All bits change together, so it runs faster.
