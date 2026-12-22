---
title: "Multiplexers and Demultiplexers"
summary: "Data selectors and distributors, building larger multiplexers and implementing Boolean functions with them, including the four bit prime checker."
---

# Multiplexers and Demultiplexers

A **multiplexer (MUX)** selects one of $2^n$ data inputs and passes it to a single output, chosen by $n$ select lines. A **demultiplexer (DEMUX)** sends one input to one of $2^n$ outputs.

## 1. 4-to-1 MUX

| S1 | S0 | Y |
| :---: | :---: | :---: |
| 0 | 0 | I0 |
| 0 | 1 | I1 |
| 1 | 0 | I2 |
| 1 | 1 | I3 |

$$Y = S_1'S_0'I_0 + S_1'S_0I_1 + S_1S_0'I_2 + S_1S_0I_3$$

```mermaid
flowchart LR
    I0["I0"] --> M["4 to 1 MUX"]
    I1["I1"] --> M
    I2["I2"] --> M
    I3["I3"] --> M
    S["S1 S0"] --> M
    M --> Y["Y"]
```

**Bigger from smaller:** an 8-to-1 MUX is two 4-to-1 MUXes feeding a 2-to-1 MUX controlled by $S_2$. A 16-to-1 MUX needs five 4-to-1 MUXes.

## 2. DEMUX 1-to-4

$$Y_0 = DS_1'S_0', \quad Y_1 = DS_1'S_0, \quad Y_2 = DS_1S_0', \quad Y_3 = DS_1S_0$$

It is the same circuit as a 2-to-4 decoder with D on the enable.

## 3. Implementing Functions With a MUX

An $n$-variable function fits a $2^{n-1}$-to-1 MUX:

1. Choose $n - 1$ variables as select lines.
2. For each select combination, look at the two rows of the last variable $z$.
3. The data input is one of $0, 1, z, z'$.

| F at z=0 | F at z=1 | Data input |
| :---: | :---: | :---: |
| 0 | 0 | 0 |
| 0 | 1 | $z$ |
| 1 | 0 | $z'$ |
| 1 | 1 | 1 |

## 4. Worked Example 1: Prime Checker With an 8-to-1 MUX

Input $A_3A_2A_1A_0$, output 1 for 2, 3, 5, 7, 11, 13. Selects $A_3A_2A_1$, data in terms of $A_0$.

| Input | Select value | Rows | F for A0 = 0, 1 | Connect |
| :---: | :---: | :---: | :---: | :---: |
| I0 | 000 | 0, 1 | 0, 0 | 0 |
| I1 | 001 | 2, 3 | 1, 1 | 1 |
| I2 | 010 | 4, 5 | 0, 1 | $A_0$ |
| I3 | 011 | 6, 7 | 0, 1 | $A_0$ |
| I4 | 100 | 8, 9 | 0, 0 | 0 |
| I5 | 101 | 10, 11 | 0, 1 | $A_0$ |
| I6 | 110 | 12, 13 | 0, 1 | $A_0$ |
| I7 | 111 | 14, 15 | 0, 0 | 0 |

No extra gates are needed.

## 5. Worked Example 2: Prime Checker With One 4-to-1 MUX

Now only two selects. Choose $S_1 = A_3$, $S_0 = A_2$. Each data input is a function of $A_1, A_0$. Only AND, OR and NOT gates are allowed.

| A3 A2 | Rows | F for A1A0 = 00, 01, 10, 11 | Data input |
| :---: | :---: | :---: | :--- |
| 00 | 0 to 3 | 0, 0, 1, 1 | $I_0 = A_1$ |
| 01 | 4 to 7 | 0, 1, 0, 1 | $I_1 = A_0$ |
| 10 | 8 to 11 | 0, 0, 0, 1 | $I_2 = A_1A_0$ |
| 11 | 12 to 15 | 0, 1, 0, 0 | $I_3 = A_1'A_0$ |

Extra hardware: one NOT and two AND gates (one AND for $I_2$, one for $I_3$).

```text
             +--------------+
   A1 -------| I0           |
   A0 -------| I1   4 to 1  |
A1 AND A0 ---| I2    MUX    |---- F
A1' AND A0 --| I3           |
             |   S1    S0   |
             +---+-----+----+
                 A3    A2
```

```python
def mux(inputs, *sel):
    index = 0
    for s in sel:
        index = 2 * index + s
    return inputs[index]

primes = {2, 3, 5, 7, 11, 13}
ok4 = ok8 = True
for n in range(16):
    a3, a2, a1, a0 = (n >> i & 1 for i in (3, 2, 1, 0))
    f4 = mux([a1, a0, a1 & a0, (1 - a1) & a0], a3, a2)
    f8 = mux([0, 1, a0, a0, 0, a0, a0, 0], a3, a2, a1)
    ok4 &= f4 == (n in primes)
    ok8 &= f8 == (n in primes)
    print(n, f4, end="; ")
print()
print("4-to-1 design correct:", bool(ok4), " 8-to-1 design correct:", bool(ok8))
```

Output:

```text
0 0; 1 0; 2 1; 3 1; 4 0; 5 1; 6 0; 7 1; 8 0; 9 0; 10 0; 11 1; 12 0; 13 1; 14 0; 15 0; 
4-to-1 design correct: True  8-to-1 design correct: True
```

> [!TIP]
> The choice of select variables changes the extra gate count. If a problem lets you choose, try different pairs and keep the cheapest.

## 6. MUX Versus Decoder

| Point | MUX | Decoder + OR |
| :--- | :--- | :--- |
| Functions per chip | One output | Many functions share it |
| Changing the function | Rewire data inputs | Change OR connections |
| Extra gates | Few or none | One OR per function |

**MUX and DEMUX pair:** a MUX at one end and a DEMUX at the other, with the same select count, share a single line among many sources (time division multiplexing).

## Common Mistakes

- Reading select lines in the wrong order. State which is the MSB.
- Writing data inputs from a truth table whose variable order differs from the select order.
- Using XOR when the question allows only AND, OR, NOT.
- Forgetting to label every data pin, including those tied to 0 or 1.

## Exam notes

**Memorise:** the 4-to-1 equation and the four-case table (0, $z$, $z'$, 1).

**Likely questions**

- *Implement $F = \Sigma m(1,2,4,7)$ with a 4-to-1 MUX, selects A B.* $I_0 = C$, $I_1 = C'$, $I_2 = C'$, $I_3 = C$.
- *Select lines for 32-to-1?* 5.
- *Difference between DEMUX and decoder?* The DEMUX has a data input; a decoder with enable can act as one.
