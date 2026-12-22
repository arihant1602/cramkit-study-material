---
title: "Node Voltage Analysis"
summary: "Writing KCL equations in node voltages, the conductance matrix, and the supernode for floating voltage sources."
---

# Node Voltage Analysis

Node analysis takes the **voltages of nodes** (measured from a chosen reference) as the unknowns and writes KCL at each node. Once the node voltages are known, every branch current follows from Ohm's law.

## 1. Procedure

1. Mark all nodes. Choose one as **reference** (ground, 0 V), usually the one with most connections.
2. Label the other $n-1$ node voltages.
3. At each node write: sum of currents **leaving** through resistors = current **injected** by sources.
4. Current leaving node $a$ towards node $b$ through $R$ is $(V_a - V_b)/R$.
5. Solve, then find branch currents.

## 2. Matrix form by inspection

With only current sources:

$$\begin{bmatrix} G_{11} & -G_{12} \\ -G_{12} & G_{22} \end{bmatrix}\begin{bmatrix}V_1\\V_2\end{bmatrix} = \begin{bmatrix}I_1\\I_2\end{bmatrix}$$

- $G = 1/R$ is conductance, in siemens (S).
- $G_{kk}$: sum of conductances touching node $k$.
- $G_{jk}$: conductance directly between nodes $j$ and $k$.
- $I_k$: net current source current **into** node $k$.

A voltage source in series with a resistor can be source-transformed: it injects $V/R$ and adds $1/R$ to $G_{kk}$.

## 3. Worked example 1: two current sources

```text
              V1          8 ohm          V2
         +----+-----------/\/\/----------+----+
         |    |                          |    |
     (up) 6 A 4 ohm                    6 ohm (down) 2 A
         |    |                          |    |
         +----+--------------------------+----+
                           ground
```

6 A enters node 1. 2 A leaves node 2.

Node 1: $\dfrac{V_1}{4} + \dfrac{V_1 - V_2}{8} = 6$

Node 2: $\dfrac{V_2}{6} + \dfrac{V_2 - V_1}{8} = -2$

Multiply node 1 by 8: $3V_1 - V_2 = 48$.
Multiply node 2 by 24: $-3V_1 + 7V_2 = -48$.

Adding: $6V_2 = 0$, so $V_2 = 0$ V and $V_1 = 16$ V.

| Branch | Current |
| :--- | ---: |
| 4 ohm (down) | 4 A |
| 8 ohm (node 1 to node 2) | 2 A |
| 6 ohm (down) | 0 A |

**KCL check:** node 1: $6 = 4 + 2$. Node 2: $2$ A arrives and the 2 A source takes it away.

## 4. Worked example 2: voltage sources in series with resistors

```text
             4 ohm        A        6 ohm        B        2 ohm
        +----/\/\/--------+--------/\/\/--------+--------/\/\/----+
        |+                |                     |                 |+
      (24 V)            12 ohm                8 ohm             (10 V)
        |                 |                     |                 |
        +-----------------+---------------------+-----------------+
                                     ground
```

Node A: $\dfrac{V_A - 24}{4} + \dfrac{V_A}{12} + \dfrac{V_A - V_B}{6} = 0$

Node B: $\dfrac{V_B - V_A}{6} + \dfrac{V_B}{8} + \dfrac{V_B - 10}{2} = 0$

```python
import numpy as np
G = np.array([[1/4 + 1/12 + 1/6, -1/6],
              [-1/6, 1/6 + 1/8 + 1/2]])
I = np.array([24/4, 10/2])
VA, VB = np.linalg.solve(G, I)
print(f"VA = {VA:.4f} V, VB = {VB:.4f} V")
print(f"I(4)  = {(24-VA)/4:.4f} A")
print(f"I(12) = {VA/12:.4f} A")
print(f"I(6)  = {(VA-VB)/6:.4f} A")
print(f"I(8)  = {VB/8:.4f} A")
print(f"I(2)  = {(10-VB)/2:.4f} A")
```

```text
VA = 15.1698 V, VB = 9.5094 V
I(4)  = 2.2075 A
I(12) = 1.2642 A
I(6)  = 0.9434 A
I(8)  = 1.1887 A
I(2)  = 0.2453 A
```

KCL at B: $0.9434 + 0.2453 = 1.1887$ A.

## 5. Voltage source between nodes

| Case | What to do |
| :--- | :--- |
| Source between a node and ground | That node voltage is known |
| Source between two non-reference nodes | **Supernode** |

**Supernode:** draw a boundary round both nodes and the source. Write one KCL for the boundary, plus the constraint $V_+ - V_- = V_s$.

### Worked example 3: supernode

```text
               V1        - 6 V +         V2
          +----+-----------(=)-----------+----+
          |    |                         |    |
      (up) 4 A 2 ohm                   4 ohm  |
          |    |                         |    |
          +----+-------------------------+----+
                            ground
```

- Constraint: $V_2 - V_1 = 6$.
- Supernode KCL: $\dfrac{V_1}{2} + \dfrac{V_2}{4} = 4$.

Substitute $V_2 = V_1 + 6$: $\dfrac{V_1}{2} + \dfrac{V_1+6}{4} = 4$, so $3V_1 = 10$.

$$V_1 = 3.333\ \text{V}, \qquad V_2 = 9.333\ \text{V}$$

Check: $1.667 + 2.333 = 4$ A.

## 6. Mesh or node?

| Point | Mesh | Node |
| :--- | :--- | :--- |
| Unknowns | Mesh currents | Node voltages |
| Law | KVL | KCL |
| Easy with | Voltage sources | Current sources |
| Awkward case | Shared current source (supermesh) | Floating voltage source (supernode) |
| Equations | $b - n + 1$ | $n - 1$ |
| Non-planar circuits | No | Yes |

## 7. Worked example 4: a source in series with a current source

A 2 A current source in series with a 7 ohm resistor feeds node A, and node A has 10 ohm to ground.

The 7 ohm resistor carries 2 A whatever $V_A$ is, so it does **not** appear in the node equation:

$$\frac{V_A}{10} = 2 \;\Rightarrow\; V_A = 20\ \text{V}$$

The resistor still matters for the source: it drops 14 V, so the current source has $20 + 14 = 34$ V across it and delivers 68 W. The resistors absorb $2^2 \times 7 + 2^2 \times 10 = 68$ W.

## 8. Common mistakes

- Writing $(V_b - V_a)/R$ for current leaving node $a$.
- Adding resistances where conductances are needed.
- Forgetting to subtract the source voltage: the branch current is $(V_A - V_s)/R$.
- Ignoring the constraint equation of a supernode.
- Putting a resistor that is in series with a current source into $G$. It does not affect the node equations.

## Exam notes

**Memorise:** $n-1$ equations, the conductance matrix rules, supernode = one KCL plus one constraint.

**Likely questions**

1. **Which law is nodal analysis based on?** KCL.
2. **What is a supernode?** Two non-reference nodes joined by a voltage source, treated as one for KCL.
3. **Unit of conductance?** Siemens.
4. **How many node equations for a circuit with 5 nodes?** 4, fewer if some node voltages are already fixed by sources.
5. **Why is a reference node needed?** Voltage is only defined as a difference between two points.
