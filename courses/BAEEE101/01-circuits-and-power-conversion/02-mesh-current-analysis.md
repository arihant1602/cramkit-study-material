---
title: "Mesh Current Analysis"
summary: "Writing KVL mesh equations by inspection, solving them, and handling current sources with the supermesh."
---

# Mesh Current Analysis

Mesh analysis finds every current in a circuit by assigning one unknown **loop current** to each mesh and writing KVL for each. Branch currents then follow by adding or subtracting.

It works only for **planar** circuits (circuits that can be drawn without crossing wires).

## 1. Procedure

1. Identify the meshes (the "windows" of the drawing).
2. Assign a current to each, all **clockwise**.
3. Write KVL round each mesh. A shared resistor carries the difference, for example $R(I_1 - I_2)$ when walking round mesh 1.
4. Solve the simultaneous equations.
5. Find branch currents, voltages and powers. Check with KVL or a power balance.

## 2. The matrix form by inspection

With only independent voltage sources and all mesh currents clockwise:

$$\begin{bmatrix} R_{11} & -R_{12} & -R_{13} \\ -R_{12} & R_{22} & -R_{23} \\ -R_{13} & -R_{23} & R_{33} \end{bmatrix} \begin{bmatrix} I_1 \\ I_2 \\ I_3 \end{bmatrix} = \begin{bmatrix} V_1 \\ V_2 \\ V_3 \end{bmatrix}$$

- $R_{kk}$: sum of all resistances in mesh $k$.
- $R_{jk}$: resistance shared by meshes $j$ and $k$.
- $V_k$: net source **voltage rise** in mesh $k$ in the clockwise direction.

The matrix is symmetric when there are no dependent sources. That is a free error check.

## 3. Worked example 1: two meshes

```text
        R1 = 4                 R3 = 3
 +------/\/\/------+-----------/\/\/------+
 |+                |                      |+
(20 V)            R2 = 6                 (9 V)
 |                 |                      |
 +-----------------+----------------------+
        --> I1                 --> I2
```

Mesh 1: $-20 + 4I_1 + 6(I_1 - I_2) = 0$, so $10I_1 - 6I_2 = 20$.

Mesh 2: $6(I_2 - I_1) + 3I_2 + 9 = 0$, so $-6I_1 + 9I_2 = -9$.

Determinant $\Delta = (10)(9) - (6)(6) = 54$.

$$I_1 = \frac{(20)(9) - (-6)(-9)}{54} = \frac{126}{54} = 2.333\ \text{A}$$

$$I_2 = \frac{(10)(-9) - (-6)(20)}{54} = \frac{30}{54} = 0.556\ \text{A}$$

Current down through the 6 ohm resistor: $I_1 - I_2 = 1.778$ A.

**Check (outer loop):** $-20 + 4(2.333) + 3(0.556) + 9 = 0$.

## 4. Worked example 2: three meshes

```text
        2 ohm              3 ohm              5 ohm
 +------/\/\/------+-------/\/\/------+-------/\/\/------+
 |+                |                  |                  |+
(24 V)           4 ohm              6 ohm              (12 V)
 |                 |                  |                  |
 +-----------------+------------------+------------------+
       --> I1            --> I2             --> I3
```

By inspection:

- Mesh resistances: $R_{11} = 2+4 = 6$, $R_{22} = 4+3+6 = 13$, $R_{33} = 6+5 = 11$.
- Shared: $R_{12} = 4$, $R_{23} = 6$, $R_{13} = 0$.
- The 12 V source opposes clockwise current in mesh 3, so $V_3 = -12$.

$$\begin{bmatrix} 6 & -4 & 0 \\ -4 & 13 & -6 \\ 0 & -6 & 11 \end{bmatrix}\begin{bmatrix}I_1\\I_2\\I_3\end{bmatrix} = \begin{bmatrix}24\\0\\-12\end{bmatrix}$$

```python
import numpy as np
R = np.array([[6, -4, 0], [-4, 13, -6], [0, -6, 11]])
V = np.array([24, 0, -12])
I = np.linalg.solve(R, V)
print("det =", round(np.linalg.det(R)))
for k, i in enumerate(I, 1):
    print(f"I{k} = {i:.4f} A")
```

```text
det = 466
I1 = 4.8927 A
I2 = 1.3391 A
I3 = -0.3605 A
```

- $I_3$ is negative, so mesh 3 current really flows anticlockwise at 0.3605 A.
- Current down through 4 ohm: $I_1 - I_2 = 3.5536$ A.
- Current down through 6 ohm: $I_2 - I_3 = 1.6996$ A.

## 5. Current sources

| Where the current source sits | What to do |
| :--- | :--- |
| In an outer branch, in one mesh only | That mesh current is known directly |
| In a branch shared by two meshes | Form a **supermesh** |

**Supermesh:** skip the shared branch, write one KVL round the combined outer loop, then add a **constraint equation** from the current source.

### Worked example 3: supermesh

```text
        5 ohm              10 ohm
 +------/\/\/------+-------/\/\/------+
 |+                |                  |
(30 V)          (up) 3 A            15 ohm
 |                 |                  |
 +-----------------+------------------+
       --> I1            --> I2
```

The 3 A source points **up**. In the shared branch, $I_2$ flows up and $I_1$ flows down.

- Constraint: $I_2 - I_1 = 3$.
- Supermesh KVL (outer loop): $-30 + 5I_1 + 10I_2 + 15I_2 = 0$, so $5I_1 + 25I_2 = 30$.

Substitute $I_2 = I_1 + 3$: $30I_1 + 75 = 30$, so $I_1 = -1.5$ A and $I_2 = 1.5$ A.

**Power check:**

- Voltage across the current source (top node positive) $= (10+15)(1.5) = 37.5$ V.
- Current source delivers $37.5 \times 3 = 112.5$ W.
- 30 V source: current through it is $-1.5$ A, so it **absorbs** 45 W.
- Resistors: $1.5^2 (5 + 10 + 15) = 67.5$ W.
- $45 + 67.5 = 112.5$ W.

## 6. Common mistakes

- Writing $R(I_1 + I_2)$ for a shared resistor when both currents are clockwise. It is $I_1 - I_2$.
- Giving a source the wrong sign in the right-hand vector.
- Writing KVL through a current source without naming its unknown voltage.
- Forgetting the constraint equation for a supermesh.
- Calling a mesh current a branch current in a shared branch.

## Exam notes

**Memorise:** number of equations $= b - n + 1$; matrix entries by inspection; supermesh = one KVL plus one constraint.

**Likely questions**

1. **Which law does mesh analysis use?** KVL (with Ohm's law).
2. **What is a supermesh?** A combined mesh formed when a current source is shared by two meshes.
3. **What does a negative mesh current mean?** Actual direction is opposite to the assumed one.
4. **When is mesh analysis better than nodal?** When there are fewer meshes than non-reference nodes, or many voltage sources.
5. **Can mesh analysis be used on a non-planar circuit?** No. Use nodal or general loop analysis.
