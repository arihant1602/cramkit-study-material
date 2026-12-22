---
title: "Circuit Components and Basic Laws"
summary: "Active and passive elements, Ohm's law, Kirchhoff's laws, series and parallel combinations, dividers and sources."
---

# Circuit Components and Basic Laws

An **electric circuit** is a closed path (or several paths) through which current can flow. Every later method in this module (mesh, node, superposition, Thevenin) is just Ohm's law plus Kirchhoff's two laws, used cleverly.

## 1. Basic quantities

| Quantity | Symbol | Unit | Meaning |
| :--- | :---: | :---: | :--- |
| Charge | $q$ | coulomb (C) | Property that causes electric force |
| Current | $i = dq/dt$ | ampere (A) | Rate of flow of charge |
| Voltage | $v = dw/dq$ | volt (V) | Energy per unit charge between two points |
| Power | $p = vi$ | watt (W) | Rate of energy transfer |
| Energy | $w = \int p\,dt$ | joule (J) | Total energy transferred |

**Passive sign convention:** take current as entering the terminal marked $+$. Then $p = vi$ is the power **absorbed**. A negative result means the element is **delivering** power.

## 2. Circuit elements

| Classification | Meaning | Examples |
| :--- | :--- | :--- |
| Active | Can supply energy to the circuit | Battery, generator, controlled source |
| Passive | Only absorbs or stores energy | R, L, C |
| Linear | Output proportional to input | Ideal R, L, C |
| Non-linear | Not proportional | Diode, transistor |
| Bilateral | Same behaviour in both current directions | Resistor |
| Unilateral | Different in the two directions | Diode |

### R, L and C

| Element | Voltage and current | Stores | Power or energy | Behaviour in steady DC |
| :--- | :--- | :--- | :--- | :--- |
| Resistor | $v = Ri$ | Nothing | $P = I^2R = V^2/R$ | Resists current |
| Inductor | $v = L\,di/dt$ | Magnetic field | $W = \tfrac12 Li^2$ | Short circuit |
| Capacitor | $i = C\,dv/dt$ | Electric field | $W = \tfrac12 Cv^2$ | Open circuit |

- The current in an inductor cannot jump instantly.
- The voltage across a capacitor cannot jump instantly.

Resistance of a wire: $R = \rho l / A$, with resistivity $\rho$, length $l$ and cross-section $A$.

### Sources

- **Independent voltage source:** keeps a fixed voltage whatever current is drawn.
- **Independent current source:** keeps a fixed current whatever voltage appears.
- **Dependent source:** its value depends on a voltage or current elsewhere (VCVS, VCCS, CCVS, CCCS).

**Source transformation:** a voltage source $V$ in series with $R$ behaves, at its terminals, like a current source $V/R$ in parallel with the same $R$.

```text
      R                            +-------+----o a
 +--/\/\/--o a                     |       |
 |                  same as     (^) V/R    R
(V)                                |       |
 |                                 +-------+----o b
 +---------o b
```

## 3. Ohm's law and Kirchhoff's laws

**Ohm's law:** $V = IR$ for an ohmic conductor at constant temperature.

**Kirchhoff's current law (KCL):** the algebraic sum of currents at a node is zero (current in = current out). It comes from conservation of charge.

**Kirchhoff's voltage law (KVL):** the algebraic sum of voltages round any closed loop is zero. It comes from conservation of energy.

Terms you need:

- **Node:** a point where two or more elements join.
- **Branch:** a path containing one element.
- **Loop:** any closed path.
- **Mesh:** a loop with no other loop inside it.

For a planar circuit with $b$ branches and $n$ nodes, the number of meshes is $b - n + 1$.

## 4. Series and parallel

| | Series (same current) | Parallel (same voltage) |
| :--- | :--- | :--- |
| Resistance | $R_1 + R_2$ | $\dfrac{R_1R_2}{R_1+R_2}$ |
| Inductance (no coupling) | $L_1+L_2$ | $\dfrac{L_1L_2}{L_1+L_2}$ |
| Capacitance | $\dfrac{C_1C_2}{C_1+C_2}$ | $C_1+C_2$ |
| Divider | $V_1 = V\dfrac{R_1}{R_1+R_2}$ | $I_1 = I\dfrac{R_2}{R_1+R_2}$ |

In the current divider, the **other** resistor is on top.

## 5. Worked example 1: series-parallel reduction

```text
       R1 = 2 ohm        node x
 +------/\/\/------------+---------+
 |                       |         |
(12 V)                 R2 = 6    R3 = 3
 |                       |         |
 +-----------------------+---------+
```

1. $6 \parallel 3 = \dfrac{6 \times 3}{9} = 2\ \Omega$.
2. Total $R = 2 + 2 = 4\ \Omega$, so $I = 12/4 = 3$ A.
3. Voltage at x: $3 \times 2 = 6$ V.
4. $I_2 = 6/6 = 1$ A and $I_3 = 6/3 = 2$ A.

**KCL check:** $3 = 1 + 2$. **KVL check:** $12 = (3)(2) + 6$.

**Power check:**

| Element | Power |
| :--- | ---: |
| Source delivers | $12 \times 3 = 36$ W |
| $R_1$ absorbs | $3^2 \times 2 = 18$ W |
| $R_2$ absorbs | $1^2 \times 6 = 6$ W |
| $R_3$ absorbs | $2^2 \times 3 = 12$ W |

Delivered = absorbed = 36 W.

## 6. Worked example 2: KVL with two sources

A loop contains a 24 V source, a 9 V source that opposes it, and resistors of 2, 3 and 5 ohm in series.

```text
        2 ohm            3 ohm
 +------/\/\/------------/\/\/------+
 |+                                 |+
(24 V)                             (9 V)
 |                                  |
 +--------------/\/\/---------------+
                5 ohm
```

Go clockwise with current $I$:

$$-24 + 2I + 3I + 9 + 5I = 0 \quad\Rightarrow\quad 10I = 15 \quad\Rightarrow\quad I = 1.5\ \text{A}$$

- The 24 V source delivers $24 \times 1.5 = 36$ W.
- The 9 V source **absorbs** $9 \times 1.5 = 13.5$ W (it is being charged).
- Resistors absorb $1.5^2 \times 10 = 22.5$ W.
- Check: $13.5 + 22.5 = 36$ W.

## 7. Common mistakes

- Using the parallel formula for elements that do not share **both** nodes.
- Changing the sign convention halfway round a KVL loop.
- Treating a negative current as an error. It only means the true direction is opposite to the assumed one.
- Assuming the voltage across a current source is zero.
- Forgetting that capacitors combine the opposite way to resistors.

## Exam notes

**Memorise:** Ohm's law, KCL (charge), KVL (energy), the two dividers, series and parallel rules, $\tfrac12 Li^2$ and $\tfrac12 Cv^2$.

**Likely questions**

1. **What conservation laws do KCL and KVL express?** Charge and energy.
2. **Difference between a loop and a mesh?** A mesh is a loop that encloses no other loop.
3. **How does a capacitor behave in steady DC?** As an open circuit. An inductor behaves as a short circuit.
4. **Active or passive: battery, inductor?** Battery active, inductor passive.
5. **Two 10 ohm resistors in parallel, then in series with 5 ohm, on 20 V. Current?** $R = 5 + 5 = 10\ \Omega$, so 2 A.
