---
title: "Analysis of Clocked Sequential Circuits"
summary: "Going from a circuit diagram to flip-flop input equations, state equations, a state table, a state diagram and a timing trace."
---

# Analysis of Clocked Sequential Circuits

**Analysis** means: given a circuit, find out what it does. It is design run backwards.

## 1. Steps

1. Write the **flip-flop input equations** from the gates.
2. Write the **output equations**.
3. Substitute into the flip-flop characteristic equation to get **state equations**.
4. Fill the **state table** for every state and input.
5. Draw the **state diagram**.
6. Describe the behaviour.

## 2. Worked Example 1: Two D Flip-Flops

Circuit: input x, flip-flops A and B, output y.

$$D_A = Ax + Bx, \qquad D_B = A'x, \qquad y = (A + B)x'$$

```mermaid
flowchart LR
    X["x"] --> G1["AND-OR: Ax + Bx"]
    X --> G2["AND: A'x"]
    X --> G3["output gate: (A+B)x'"]
    G1 --> FA["D flip-flop A"]
    G2 --> FB["D flip-flop B"]
    FA --> G1
    FA --> G2
    FA --> G3
    FB --> G1
    FB --> G3
    G3 --> Y["y"]
```

State equations: $A^+ = D_A$, $B^+ = D_B$.

```python
def step(a, b, x):
    return a & x | b & x, (1 - a) & x, (a | b) & (1 - x)

print("AB x | A+B+ y")
for a in (0, 1):
    for b in (0, 1):
        for x in (0, 1):
            na, nb, y = step(a, b, x)
            print(f"{a}{b} {x} |  {na}{nb}  {y}")
a = b = 0
out = ""
for x in map(int, "0111011110"):
    na, nb, y = step(a, b, x)
    out += str(y)
    a, b = na, nb
print("x = 0111011110")
print("y =", out)
```

Output:

```text
AB x | A+B+ y
00 0 |  00  0
00 1 |  01  0
01 0 |  00  1
01 1 |  11  0
10 0 |  00  1
10 1 |  10  0
11 0 |  00  1
11 1 |  10  0
x = 0111011110
y = 0000100001
```

```mermaid
stateDiagram-v2
    S00 --> S00: 0 / 0
    S00 --> S01: 1 / 0
    S01 --> S00: 0 / 1
    S01 --> S11: 1 / 0
    S11 --> S00: 0 / 1
    S11 --> S10: 1 / 0
    S10 --> S00: 0 / 1
    S10 --> S10: 1 / 0
```

Edge labels are **input / output**. The circuit gives a 1 when the input returns to 0 after one or more 1s: it detects the **end of a run of ones**. The output depends on x, so this is a **Mealy** machine.

## 3. Worked Example 2: Two JK Flip-Flops

$$J_A = B, \quad K_A = Bx', \quad J_B = x', \quad K_B = A \oplus x$$

Use $Q^+ = JQ' + K'Q$:

$$A^+ = BA' + (Bx')'A = A'B + AB' + Ax$$

$$B^+ = x'B' + (A \oplus x)'B = B'x' + ABx + A'Bx'$$

```python
def jk(q, j, k):
    return j & (1 - q) | (1 - k) & q

print("AB x | JA KA JB KB | next")
for a in (0, 1):
    for b in (0, 1):
        for x in (0, 1):
            ja, ka, jb, kb = b, b & (1 - x), 1 - x, a ^ x
            na, nb = jk(a, ja, ka), jk(b, jb, kb)
            assert na == ((1-a) & b | a & (1-b) | a & x)
            assert nb == ((1-b) & (1-x) | a & b & x | (1-a) & b & (1-x))
            print(f"{a}{b} {x} |  {ja}  {ka}  {jb}  {kb} |  {na}{nb}")
```

Output:

```text
AB x | JA KA JB KB | next
00 0 |  0  0  1  0 |  01
00 1 |  0  0  0  1 |  00
01 0 |  1  1  1  0 |  11
01 1 |  1  0  0  1 |  10
10 0 |  0  0  1  1 |  11
10 1 |  0  0  0  0 |  10
11 0 |  1  1  1  1 |  00
11 1 |  1  0  0  0 |  11
```

```mermaid
stateDiagram-v2
    S00 --> S01: x=0
    S00 --> S00: x=1
    S01 --> S11: x=0
    S01 --> S10: x=1
    S10 --> S11: x=0
    S10 --> S10: x=1
    S11 --> S00: x=0
    S11 --> S11: x=1
```

The outputs here are the states themselves, so there are no output labels.

## 4. Analysis of T Flip-Flop Circuits

Same method with $Q^+ = T \oplus Q$. Example: $T_A = Bx$, $T_B = x$ gives $B^+ = B \oplus x$ and $A^+ = A \oplus Bx$, which is a 2-bit counter enabled by x.

## Worked Example 3: Trace a T Flip-Flop Circuit

With $T_A = Bx$ and $T_B = x$, start at 00 and feed $x = 1,1,0,1,1,1$.

```python
a = b = 0
print("x  TA TB  next AB")
for x in (1, 1, 0, 1, 1, 1):
    ta, tb = b & x, x
    a, b = a ^ ta, b ^ tb
    print(f"{x}   {ta}  {tb}    {a}{b}")
```

Output:

```text
x  TA TB  next AB
1   0  1    01
1   1  1    10
0   0  0    10
1   0  1    11
1   1  1    00
1   0  1    01
```

The state advances only when x = 1, which confirms an enabled 2-bit up counter.

## Common Mistakes

- Computing B+ from the **new** A. All flip-flops use the **present** state.
- Using $Q^+ = J$ for a JK flip-flop.
- Labelling a Moore output on the arrows.
- Leaving out some state and input combinations.

## Exam notes

**Memorise:** the six steps and the characteristic equations.

**Likely questions**

- *Define state table and state diagram.* Tabular and graphical lists of transitions and outputs.
- *How many rows for m flip-flops and n inputs?* $2^{m+n}$.
- *How to tell Mealy from Moore from the equations?* Mealy if the output equation contains an input.
