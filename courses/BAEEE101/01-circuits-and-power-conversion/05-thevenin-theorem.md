---
title: "Thevenin's Theorem"
summary: "Replacing a linear network by one voltage source and series resistance, finding Vth and Rth, and maximum power transfer."
---

# Thevenin's Theorem

When only one part of a circuit matters (the load), everything else can be squeezed into **one source and one resistor**. Then changing the load needs one line of arithmetic instead of a fresh analysis.

## 1. Statement

Any linear two-terminal network of sources and resistances can be replaced, as far as its terminals a and b are concerned, by a voltage source $V_{th}$ in series with a resistance $R_{th}$.

```text
                               Rth
 +----------------+           /\/\/---------o a ---+
 | linear network |--o a    +                      |
 | with sources   |    ==> (Vth)                   RL
 |                |--o b    +                      |
 +----------------+           +-------------o b ---+
```

- $V_{th}$: the **open-circuit** voltage between a and b (load removed).
- $R_{th}$: resistance seen into a and b with independent sources killed.

$$I_L = \frac{V_{th}}{R_{th} + R_L}$$

## 2. Procedure

1. Remove the load. Mark a and b.
2. Find $V_{th} = V_{ab}$ with a-b open.
3. Short voltage sources, open current sources, find $R_{th}$ from a-b.
4. Draw the equivalent, reconnect the load.

Other ways to get $R_{th}$:

- $R_{th} = V_{oc}/I_{sc}$, where $I_{sc}$ is the current in a short from a to b.
- With dependent sources: keep them, apply a test source at a-b and compute $V_{test}/I_{test}$.

**Norton's equivalent** is the same thing as a current source $I_N = V_{th}/R_{th}$ in parallel with $R_{th}$.

## 3. Worked example 1

```text
        R1 = 6                        R3 = 4
 +------/\/\/----------+--------------/\/\/-------o a
 |+                    |                              |
(36 V)               R2 = 3                        RL = 6
 |                     |                              |
 +---------------------+--------------------------o b
```

**$V_{th}$:** with a open, no current flows in $R_3$, so it drops nothing.

$$V_{th} = 36 \times \frac{3}{6+3} = 12\ \text{V}$$

**$R_{th}$:** short the 36 V source. Then $R_1 \parallel R_2 = 2$ ohm, in series with $R_3$.

$$R_{th} = 4 + 2 = 6\ \Omega$$

**Load:** $I_L = \dfrac{12}{6+6} = 1$ A and $V_L = 6$ V.

## 4. Worked example 2: two sources

```text
        5 ohm              x              6 ohm
 +------/\/\/----------+---+----+---------/\/\/------o a
 |+                    |        |                        |
(20 V)              20 ohm  (up) 2 A                 RL = 10
 |                     |        |                        |
 +---------------------+--------+---------------------o b
```

**$V_{th}$:** no current in the 6 ohm resistor, so $V_{th} = V_x$.

$$\frac{V_x - 20}{5} + \frac{V_x}{20} = 2 \;\Rightarrow\; 4V_x - 80 + V_x = 40 \;\Rightarrow\; V_x = 24\ \text{V}$$

**$R_{th}$:** short 20 V, open 2 A: $R_{th} = 6 + (5 \parallel 20) = 6 + 4 = 10\ \Omega$.

**Load:** $I_L = \dfrac{24}{10+10} = 1.2$ A.

**Short-circuit check:** $I_{sc} = V_{th}/R_{th} = 2.4$ A.

## 5. Worked example 3: unbalanced bridge

Find the current in the 5 ohm resistor between a and b.

```text
              +------------- s -------------+
              |              |+             |
              |           (10 V)            |
            2 ohm            |            6 ohm
              |              |              |
              a ----------- 5 ohm --------- b
              |              |              |
            4 ohm            |            3 ohm
              |              |              |
              +------------- g -------------+
```

The 10 V source is between s (top) and g (bottom). Its vertical line passes the 5 ohm branch without connecting to it.

Remove the 5 ohm. Each side is now a voltage divider:

$$V_a = 10 \times \frac{4}{2+4} = 6.667\ \text{V}, \qquad V_b = 10 \times \frac{3}{6+3} = 3.333\ \text{V}$$

$$V_{th} = V_a - V_b = 3.333\ \text{V}$$

Short the source (s joins g):

$$R_{th} = (2 \parallel 4) + (6 \parallel 3) = 1.333 + 2 = 3.333\ \Omega$$

$$I = \frac{3.333}{3.333 + 5} = 0.4\ \text{A, from a to b}$$

A full three-node analysis gives the same 0.4 A. A bridge is **balanced** ($V_{th} = 0$) when the two side ratios are equal.

## 6. Maximum power transfer

Power in the load:

$$P_L = \left(\frac{V_{th}}{R_{th}+R_L}\right)^2 R_L$$

Differentiate with respect to $R_L$ and set to zero:

$$\frac{dP_L}{dR_L} = V_{th}^2 \frac{(R_{th}+R_L) - 2R_L}{(R_{th}+R_L)^3} = 0 \;\Rightarrow\; R_L = R_{th}$$

$$P_{max} = \frac{V_{th}^2}{4R_{th}}$$

For example 1, $R_L = 6\ \Omega$ already, so $P_{max} = 144/24 = 6$ W.

Efficiency of the equivalent circuit at this point is only 50%. Communication circuits want maximum power; power grids want high efficiency, so they keep source resistance far below load resistance.

For AC, maximum average power needs $Z_L = Z_{th}^{*}$ (complex conjugate).

## 7. Norton equivalent of example 2

The network of example 2 had $V_{th} = 24$ V and $R_{th} = 10$ ohm.

```text
          +--------+---------o a ----+
          |        |                 |
   (up) 2.4 A    10 ohm              RL = 10
          |        |                 |
          +--------+---------o b ----+
```

$I_N = 24/10 = 2.4$ A. With the 10 ohm load the current divides equally, giving 1.2 A, the same as before.

| Change the load | $I_L = 24/(10+R_L)$ | Load power |
| :--- | ---: | ---: |
| 2 ohm | 2.0 A | 8.0 W |
| 10 ohm | 1.2 A | 14.4 W |
| 30 ohm | 0.6 A | 10.8 W |

Power peaks at $R_L = R_{th} = 10$ ohm: $24^2/40 = 14.4$ W.

## 8. Common mistakes

- Leaving the load connected while finding $V_{th}$.
- Opening a voltage source when finding $R_{th}$.
- Dropping voltage across a series resistor that carries no current.
- Using $R_{th}$ to compute the power lost **inside** the original network. The equivalence holds only at the terminals.

## Exam notes

**Memorise:** $V_{th} = V_{oc}$; $R_{th}$ with sources killed; $I_L = V_{th}/(R_{th}+R_L)$; $P_{max} = V_{th}^2/4R_{th}$ at $R_L = R_{th}$.

**Likely questions**

1. **State Thevenin's theorem.** See section 1.
2. **How are Thevenin and Norton related?** $V_{th} = I_N R_{th}$, same resistance.
3. **Condition for maximum power transfer?** $R_L = R_{th}$.
4. **A network has $V_{oc} = 10$ V and $I_{sc} = 2$ A. $R_{th}$?** 5 ohm.
5. **Why is the theorem useful?** The load can be changed without re-analysing the whole circuit.
