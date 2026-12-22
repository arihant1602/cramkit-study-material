---
title: "Finite State Machines: Mealy and Moore"
summary: "The finite state machine model, Mealy versus Moore outputs and complete overlapping sequence detector designs for both."
---

# Finite State Machines: Mealy and Moore

A **finite state machine (FSM)** has a finite set of states, a start state, inputs, outputs, a **next state function** and an **output function**. It remembers only which state it is in.

| Model | Output function |
| :--- | :--- |
| **Mealy** | output = f(state, input) |
| **Moore** | output = f(state) |

```mermaid
flowchart LR
    X["Input"] --> N["Next state logic"]
    N --> R["State register"]
    R --> N
    R --> O["Output logic"]
    X -.->|"Mealy only"| O
    O --> Z["Output"]
```

| Point | Mealy | Moore |
| :--- | :--- | :--- |
| Output shown | On arrows (input/output) | Inside states |
| States needed | Fewer or equal | More or equal |
| Output timing | Reacts in the same cycle | Changes after the clock edge |
| Glitches | Input glitches reach output | Output clean and synchronous |

## 1. Worked Example 1: Moore Detector for 101 (overlapping)

States record how much of `101` has been matched.

| State | Meaning | x=0 | x=1 | Output z |
| :---: | :--- | :---: | :---: | :---: |
| S0 | Nothing | S0 | S1 | 0 |
| S1 | Seen 1 | S2 | S1 | 0 |
| S2 | Seen 10 | S0 | S3 | 0 |
| S3 | Seen 101 | S2 | S1 | 1 |

```mermaid
stateDiagram-v2
    state "S0 z=0" as S0
    state "S1 z=0" as S1
    state "S2 z=0" as S2
    state "S3 z=1" as S3
    [*] --> S0
    S0 --> S0: 0
    S0 --> S1: 1
    S1 --> S2: 0
    S1 --> S1: 1
    S2 --> S0: 0
    S2 --> S3: 1
    S3 --> S2: 0
    S3 --> S1: 1
```

**Overlapping** means the last 1 of one match can start the next, so from S3 on a 0 we go to S2, not S0.

### D flip-flop design

Encode S0=00, S1=01, S2=10, S3=11 as bits A B. Reading the table:

$$D_A = A'Bx' + AB'x + ABx', \qquad D_B = x, \qquad z = AB$$

(For $D_B$: every next state on x = 1 is S1 or S3, both with B = 1.)

## 2. Worked Example 2: Mealy Detector for 101

Three states are enough, because the output can use the current input.

| State | x=0 next / z | x=1 next / z |
| :---: | :---: | :---: |
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S0 / 0 | S1 / 1 |

```mermaid
stateDiagram-v2
    [*] --> S0
    S0 --> S0: 0 / 0
    S0 --> S1: 1 / 0
    S1 --> S2: 0 / 0
    S1 --> S1: 1 / 0
    S2 --> S0: 0 / 0
    S2 --> S1: 1 / 1
```

With S0=00, S1=01, S2=10 and 11 as a dont care:

$$D_A = Bx', \qquad D_B = x, \qquad z = Ax$$

## 3. Simulate Both Against a Direct Check

```python
import random

def moore(bits):
    a = b = 0
    out = []
    for x in bits:
        na = (1-a) & b & (1-x) | a & (1-b) & x | a & b & (1-x)
        a, b = na, x
        out.append(a & b)          # output of the state just entered
    return out

def mealy(bits):
    a = b = 0
    out = []
    for x in bits:
        out.append(a & x)
        a, b = b & (1-x), x
    return out

def truth(bits):
    s = "".join(map(str, bits))
    return [int(s[max(0, i-2):i+1] == "101") for i in range(len(s))]

sample = [int(c) for c in "1101010110"]
print("x     ", *sample)
print("Mealy ", *mealy(sample))
print("Moore ", *moore(sample))
random.seed(1)
ok = True
for _ in range(2000):
    s = [random.randint(0, 1) for _ in range(20)]
    ok &= mealy(s) == truth(s) and moore(s) == truth(s)
print("both designs correct on 2000 random streams:", ok)
```

Output:

```text
x      1 1 0 1 0 1 0 1 1 0
Mealy  0 0 0 1 0 1 0 1 0 0
Moore  0 0 0 1 0 1 0 1 0 0
both designs correct on 2000 random streams: True
```

> [!NOTE]
> The Moore row lists the output **after** the edge that captured each bit. In a waveform the Moore output therefore appears one cycle later than the Mealy output.

## 4. Designing Any FSM

1. Understand the words. Decide Mealy or Moore.
2. Choose states by asking "what must I remember?".
3. Draw the state diagram. Every state needs an arrow for **every** input value.
4. Make the state table and reduce states.
5. Assign binary codes, choose flip-flops, minimise.

State encodings: **binary** (fewest flip-flops), **Gray** (one bit changes), **one-hot** (one flip-flop per state, simple logic).

## Worked Example 3: Non-Overlapping Mealy Detector

After a match the machine starts afresh. Only one entry changes: from S2 on input 1 go to **S0** instead of S1.

| State | x=0 next / z | x=1 next / z |
| :---: | :---: | :---: |
| S0 | S0 / 0 | S1 / 0 |
| S1 | S2 / 0 | S1 / 0 |
| S2 | S0 / 0 | S0 / 1 |

```python
def detect(bits, after_match):
    table = {0: ((0, 0), (1, 0)), 1: ((2, 0), (1, 0)), 2: ((0, 0), (after_match, 1))}
    s, out = 0, ""
    for c in bits:
        s, z = table[s][int(c)]
        out += str(z)
    return out

x = "1010101101"
print("input          ", x)
print("overlapping    ", detect(x, 1))
print("non-overlapping", detect(x, 0))
```

Output:

```text
input           1010101101
overlapping     0010101001
non-overlapping 0010001001
```

## Common Mistakes

- Returning to S0 after a match in an overlapping detector.
- Sending every mismatch to S0. A wrong bit may still be the start of a new match.
- Mixing Mealy and Moore notation in one diagram.
- Missing arrows for some input value.

## Exam notes

**Memorise:** the Mealy and Moore difference table and both 101 diagrams.

**Likely questions**

- *Which needs fewer states?* Mealy, usually.
- *Flip-flops for n states?* $\lceil \log_2 n \rceil$ with binary encoding, $n$ with one-hot.
- *Difference between overlapping and non-overlapping?* Non-overlapping returns to the start after a match.
