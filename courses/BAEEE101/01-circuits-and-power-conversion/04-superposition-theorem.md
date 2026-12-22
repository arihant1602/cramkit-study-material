---
title: "Superposition Theorem"
summary: "Analysing a linear circuit one independent source at a time and adding the results, with worked examples and limits."
---

# Superposition Theorem

A circuit with several sources can be studied **one source at a time**. The separate answers are then added.

## 1. Statement

In a **linear** circuit with more than one independent source, the current through (or voltage across) any element equals the algebraic sum of the currents (or voltages) produced by each independent source acting alone, with all other independent sources replaced by their internal resistances.

## 2. Turning sources off

| Source | Replace by | Reason |
| :--- | :--- | :--- |
| Ideal voltage source | **Short circuit** | Zero volts across it |
| Ideal current source | **Open circuit** | Zero current through it |
| Practical source | Its internal resistance | The resistance stays |
| Dependent source | **Leave it in** | It follows the circuit |

## 3. Why it works

A linear circuit obeys a matrix equation $\mathbf{G}\mathbf{v} = \mathbf{s}$, where $\mathbf{s}$ holds the source terms. The solution is $\mathbf{v} = \mathbf{G}^{-1}\mathbf{s}$. If $\mathbf{s} = \mathbf{s}_1 + \mathbf{s}_2$, then:

$$\mathbf{v} = \mathbf{G}^{-1}\mathbf{s}_1 + \mathbf{G}^{-1}\mathbf{s}_2 = \mathbf{v}_1 + \mathbf{v}_2$$

Each term is the response to one source alone.

## 4. Procedure

1. Keep one independent source. Kill the others.
2. Redraw the circuit and find the wanted current or voltage, **keeping the same reference direction**.
3. Repeat for every source.
4. Add algebraically.

## 5. Worked example 1: voltage source and current source

Find the current $I$ downward through the 6 ohm resistor.

```text
        3 ohm            x
 +------/\/\/------------+---------+
 |+                      |         |
(18 V)                 6 ohm   (up) 3 A
 |                       | I       |
 +-----------------------+---------+
```

**18 V alone** (open the 3 A source):

```text
        3 ohm            x
 +------/\/\/------------+
 |+                      |
(18 V)                 6 ohm
 |                       | I'
 +-----------------------+
```

$$I' = \frac{18}{3+6} = 2\ \text{A}$$

**3 A alone** (short the 18 V source):

```text
        3 ohm            x
 +------/\/\/------------+---------+
 |                       |         |
 |                     6 ohm   (up) 3 A
 |                       | I''     |
 +-----------------------+---------+
```

Current divider: $I'' = 3 \times \dfrac{3}{3+6} = 1$ A.

**Total:** $I = I' + I'' = 3$ A, downward. So $V_x = 18$ V.

**Check by node equation:** $\dfrac{V_x - 18}{3} + \dfrac{V_x}{6} = 3$ gives $V_x = 18$ V.

Interesting: with $V_x = 18$ V, no current flows in the 3 ohm resistor. The current source supplies the whole load.

## 6. Worked example 2: two voltage sources, and a power warning

Find the voltage and current of the 8 ohm load from node x to ground.

```text
        4 ohm            x            8 ohm
 +------/\/\/------------+------------/\/\/------+
 |+                      |                       |+
(12 V)                 8 ohm (load)            (6 V)
 |                       |                       |
 +-----------------------+-----------------------+
```

**12 V alone** (short the 6 V source): load is in parallel with the right 8 ohm, giving 4 ohm.

$$V' = 12 \times \frac{4}{4+4} = 6\ \text{V}$$

**6 V alone** (short the 12 V source): the load is in parallel with 4 ohm, giving $8 \parallel 4 = 2.667$ ohm.

$$V'' = 6 \times \frac{2.667}{8 + 2.667} = 1.5\ \text{V}$$

**Total:** $V = 7.5$ V and $I = 7.5/8 = 0.9375$ A.

Now look at power:

| Quantity | Value |
| :--- | ---: |
| True load power $V^2/R = 7.5^2/8$ | 7.03 W |
| $6^2/8 + 1.5^2/8$ | 4.78 W |

The two are **not** equal. Power depends on the square of current, so it is not linear:

$$(I' + I'')^2 R \ne I'^2R + I''^2R$$

Always superpose current or voltage first, then compute power.

## 7. Limits

| Superposition applies to | It does not apply to |
| :--- | :--- |
| Currents and voltages in linear circuits | Power and energy (directly) |
| DC and AC sources (phasors for one frequency) | Non-linear elements such as diodes |
| Sources of different frequencies, added in time domain | Adding phasors of different frequencies |

## 8. Sources of different frequency

A DC source and an AC source can be superposed in the **time domain**. This is exactly how a transistor amplifier is analysed (bias first, then signal).

**Worked example 3.** A 10 V DC source and a sine source of RMS 5 V are in series with two 5 ohm resistors.

- DC alone: $I_{dc} = 10/10 = 1$ A.
- AC alone: RMS current $= 5/10 = 0.5$ A, peak $0.707$ A.
- Total: $i(t) = 1 + 0.707\sin\omega t$ A.

For power in one 5 ohm resistor, DC and AC **of different frequencies** do add, because the cross term averages to zero:

$$P = (1^2 + 0.5^2)\times 5 = 6.25\ \text{W}$$

This is a special case. Two sources of the **same** frequency must be added as phasors before squaring.

## 9. Common mistakes

- Opening a voltage source or shorting a current source (the reverse of the rule).
- Killing dependent sources.
- Ignoring direction. If one partial current flows upward and another downward, subtract.
- Adding powers.

## Exam notes

**Memorise:** the statement; voltage source becomes short; current source becomes open; not valid for power.

**Likely questions**

1. **State the superposition theorem.** See section 1; mention linearity and independent sources.
2. **Why can it not be used for power?** Power is proportional to the square of voltage or current.
3. **How is an ideal current source deactivated?** Replaced by an open circuit.
4. **Is it valid for a circuit with a diode?** Not directly, because a diode is non-linear.
5. **A source gives 2 A down and another gives 0.5 A up in the same branch. Net?** 1.5 A down.
