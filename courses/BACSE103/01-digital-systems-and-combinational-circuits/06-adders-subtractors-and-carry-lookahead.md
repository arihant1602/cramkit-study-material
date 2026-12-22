---
title: "Adders, Subtractors and Carry Look-Ahead"
summary: "Half and full adders and subtractors, the ripple carry adder, the adder subtractor circuit and the carry look-ahead adder with its delay analysis."
---

# Adders, Subtractors and Carry Look-Ahead

A **combinational circuit** has outputs that depend only on the present inputs. To design one:

1. State the problem and name inputs and outputs.
2. Write the truth table.
3. Minimise each output.
4. Draw the logic diagram.

## 1. Half Adder

Adds two bits.

| A | B | Sum | Carry |
| :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

$$S = A \oplus B, \qquad C = AB$$

## 2. Full Adder

Adds two bits and a carry in.

| A | B | Cin | S | Cout |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |

$$S = A \oplus B \oplus C_{in}, \qquad C_{out} = AB + C_{in}(A \oplus B) = AB + BC_{in} + AC_{in}$$

A full adder is two half adders plus an OR gate:

```mermaid
flowchart LR
    A["A"] --> H1["Half adder 1"]
    B["B"] --> H1
    H1 -->|"A xor B"| H2["Half adder 2"]
    Ci["Cin"] --> H2
    H2 --> S["Sum"]
    H1 -->|"carry AB"| OR["OR"]
    H2 -->|"carry"| OR
    OR --> Co["Cout"]
```

## 3. Subtractors

Half subtractor, $A - B$: $D = A \oplus B$, $B_{out} = A'B$.

Full subtractor, $A - B - B_{in}$:

| A | B | Bin | D | Bout |
| :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

$$D = A \oplus B \oplus B_{in}, \qquad B_{out} = A'B + A'B_{in} + BB_{in}$$

## 4. Ripple Carry Adder (Binary Parallel Adder)

$n$ full adders in a chain: the carry out of stage $i$ is the carry in of stage $i+1$.

```text
      A3 B3         A2 B2         A1 B1         A0 B0
       |  |          |  |          |  |          |  |
C4 <-[ FA3 ]<- C3 -[ FA2 ]<- C2 -[ FA1 ]<- C1 -[ FA0 ]<- C0
        |              |             |             |
        S3             S2            S1            S0
```

### Worked Example 1: the mall counter problem

Two counters read 2 (`0010`) and 3 (`0011`). Their total comes from a 4-bit parallel adder with $C_0 = 0$.

| Stage | $A_i$ | $B_i$ | $C_i$ | $S_i$ | $C_{i+1}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 | 1 | 0 |
| 3 | 0 | 0 | 0 | 0 | 0 |

Sum = `0101` = 5.

### Adder-subtractor

Pass each $B_i$ through an XOR with a mode bit $M$, and set $C_0 = M$.

- $M = 0$: B unchanged, result $A + B$.
- $M = 1$: B inverted and 1 added, result $A - B$ (twos complement).
- Signed overflow: $V = C_3 \oplus C_4$.

### Delay problem

Each stage waits for the previous carry. With two gate levels per carry, an $n$-bit ripple adder needs about $2n$ gate delays for the final carry: **delay grows linearly**.

## 5. Carry Look-Ahead Adder

Define per bit, using only A and B:

$$G_i = A_iB_i \quad (\text{generate}), \qquad P_i = A_i \oplus B_i \quad (\text{propagate})$$

Then $C_{i+1} = G_i + P_iC_i$ and $S_i = P_i \oplus C_i$. Expanding the recursion:

$$C_1 = G_0 + P_0C_0$$

$$C_2 = G_1 + P_1G_0 + P_1P_0C_0$$

$$C_3 = G_2 + P_2G_1 + P_2P_1G_0 + P_2P_1P_0C_0$$

$$C_4 = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0 + P_3P_2P_1P_0C_0$$

No carry depends on another carry, so all are produced together by two-level logic.

```mermaid
flowchart LR
    IN["A and B"] --> PG["P and G generators: 1 gate level"]
    PG --> CLA["Look-ahead carry logic: 2 gate levels"]
    C0["C0"] --> CLA
    CLA --> SUM["Sum XORs: 1 gate level"]
    PG --> SUM
    SUM --> S["S and C4"]
```

Counting each gate (XOR included) as one delay, all sums are ready after about **4** delays, independent of the 4-bit width.

Cost: gates need more inputs as $n$ grows (fan-in). So build 4-bit CLA blocks and add a second level of look-ahead using group signals $G^* = G_3 + P_3G_2 + P_3P_2G_1 + P_3P_2P_1G_0$ and $P^* = P_3P_2P_1P_0$.

| Point | Ripple carry | Carry look-ahead |
| :--- | :--- | :--- |
| Carry delay | $O(n)$ | Constant within a block, $O(\log n)$ hierarchical |
| Hardware | Small, regular | Larger, high fan-in |
| Use | Small or low cost | Fast ALUs |

### Worked Example 2: A = 1011, B = 0110, C0 = 0

```python
def cla(a, b, c0=0, n=4):
    g = [(a >> i & 1) & (b >> i & 1) for i in range(n)]
    p = [(a >> i & 1) ^ (b >> i & 1) for i in range(n)]
    c = [c0]
    for i in range(n):
        c.append(g[i] | (p[i] & c[i]))
    s = [p[i] ^ c[i] for i in range(n)]
    return g, p, c, s

g, p, c, s = cla(0b1011, 0b0110)
print("i G P C S")
for i in range(4):
    print(i, g[i], p[i], c[i], s[i])
print("C4 =", c[4], " result =", c[4] * 16 + sum(bit << i for i, bit in enumerate(s)))
ok = all(cla(a, b, k)[2][4] * 16 + sum(x << i for i, x in enumerate(cla(a, b, k)[3])) == a + b + k
         for a in range(16) for b in range(16) for k in (0, 1))
print("all 512 input cases correct:", ok)
```

Output:

```text
i G P C S
0 0 1 0 1
1 1 0 0 0
2 0 1 1 0
3 0 1 1 0
C4 = 1  result = 17
all 512 input cases correct: True
```

## Common Mistakes

- Writing $C_{out} = A \oplus B \oplus C_{in}$. That is the sum.
- Forgetting $C_0 = 1$ when subtracting with XOR gates.
- Using the subtractor borrow formula with $B'$ where $A'$ is needed.
- Claiming CLA has zero delay. It is constant per block, not zero.

## Exam notes

**Memorise:** full adder and subtractor equations, $G_i$, $P_i$ and $C_4$.

**Likely questions**

- *Build a full adder from half adders.* Two half adders and one OR.
- *Why is CLA faster?* Carries come directly from inputs and $C_0$, not from the previous stage.
- *How does one circuit add and subtract?* XOR B with M and feed M into $C_0$.
- *Gate count of a 4-bit ripple adder?* Each full adder has 2 XOR, 2 AND, 1 OR, so 20 gates.
