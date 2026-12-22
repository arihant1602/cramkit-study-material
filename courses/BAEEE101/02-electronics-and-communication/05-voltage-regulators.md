---
title: "Voltage Regulators"
summary: "Line and load regulation, the Zener shunt regulator design, series pass and IC regulators, and switching regulators."
---

# Voltage Regulators

A rectifier and filter output still changes when the mains voltage or the load changes. A **voltage regulator** holds the output nearly constant.

## 1. Performance measures

$$\text{Line regulation} = \frac{\Delta V_o}{\Delta V_{in}} \times 100\%$$

$$\text{Load regulation} = \frac{V_{NL} - V_{FL}}{V_{FL}} \times 100\%$$

Smaller is better. An ideal regulator has zero for both.

**Example:** output 5.05 V at no load, 5.00 V at full load: load regulation $= 1.0\%$.

## 2. Zener shunt regulator

```text
        Rs          IS -->
 +-----/\/\/------+---------+
 |+               | IZ      | IL
(Vi)            Zener      RL      Vo = VZ
 |                |         |
 +----------------+---------+
```

$$I_S = \frac{V_i - V_Z}{R_S} = I_Z + I_L$$

- Input rises: $I_S$ rises and the **Zener takes the extra**.
- Load draws less: the Zener takes the current the load gives up.
- Output stays at $V_Z$ as long as $I_{ZK} \le I_Z \le I_{ZM}$.

### Design conditions

$$R_{S,max} = \frac{V_{i,min} - V_Z}{I_{ZK} + I_{L,max}}, \qquad R_{S,min} = \frac{V_{i,max} - V_Z}{I_{ZM} + I_{L,min}}$$

### Worked example 1: allowed load range

$V_Z = 5.1$ V, $V_i = 12$ V, $R_S = 220$, $I_{ZK} = 5$ mA, $I_{ZM} = 70$ mA.

- $I_S = 6.9/220 = 31.36$ mA (fixed).
- Maximum load current $= 31.36 - 5 = 26.36$ mA, so $R_{L,min} = 5.1/26.36\text{m} = 193.4\ \Omega$.
- Minimum load current: $31.36 < 70$, so the load may even be removed.

### Worked example 2: allowed input range

Same Zener and $R_S$, fixed $R_L = 1$ k ($I_L = 5.1$ mA).

- $V_{i,min} = 5.1 + 220 (5.1 + 5)\text{mA} = 7.32$ V
- $V_{i,max} = 5.1 + 220 (5.1 + 70)\text{mA} = 21.62$ V

**Limits of the Zener regulator:** fixed output, low current, wastes power.

## 3. Series pass regulator

A transistor in series with the load acts as an adjustable resistor.

```text
 Vi o---------+-----[C  Q  E]-------+------o Vo
              |          | B        |
              R          |          RL
              +----------+          |
                         |          |
                       Zener        |
 0 V o-------------------+----------+------o
```

$$V_o = V_Z - V_{BE}$$

If $V_o$ drops, $V_{BE}$ rises, the transistor conducts more, and $V_o$ recovers. This is negative feedback. Better regulators compare a sample of $V_o$ with a reference using an op-amp.

## 4. IC regulators

| IC | Output |
| :--- | :--- |
| 78xx (7805, 7812) | Fixed positive: 5 V, 12 V |
| 79xx | Fixed negative |
| LM317 | Adjustable positive |
| LM337 | Adjustable negative |

Three pins: input, ground (or adjust), output. They include current limit and thermal shutdown. The 7805 input should be at least about 7 V.

### Worked example 3: LM317

$$V_o \approx 1.25\left(1 + \frac{R_2}{R_1}\right)$$

With $R_1 = 240$, $R_2 = 1.5$ k: $V_o = 9.06$ V.

### Worked example 4: linear regulator heat

A 7805 with 12 V input at 0.5 A:

- Power wasted $= (12-5)(0.5) = 3.5$ W (needs a heat sink)
- Efficiency $\approx 5/12 = 41.7\%$

## 5. Linear against switching

| Feature | Linear | Switching (SMPS) |
| :--- | :--- | :--- |
| Method | Transistor drops excess voltage | Switch chops, L and C smooth |
| Efficiency | Low to moderate | High (often 80 to 95%) |
| Output noise | Very low | Higher |
| Size and heat | Bulky for high power | Compact |
| Step up or invert | No | Yes |

## 6. Protection and practical circuit

A fixed IC supply needs very few parts:

```text
 bridge out o---+-------[ 7805 ]--------+----o +5 V
                |          |            |
             C1 (large)    |         C2 (small)
                |          |            |
 0 V o----------+----------+------------+----o 0 V
```

- **C1** is the rectifier filter. **C2** improves transient response.
- **Current limiting** protects against a shorted output; **thermal shutdown** protects against overheating.
- **Dropout voltage:** the minimum $V_i - V_o$ for regulation, about 2 V for a 7805. A **low dropout (LDO)** regulator needs much less.

**Worked example 5.** A filtered input averages 9 V with 1.5 V peak to peak ripple, so it swings from 8.25 V to 9.75 V. The minimum is above the 7 V needed by a 7805, so it regulates throughout. At 0.2 A it dissipates $(9-5)(0.2) = 0.8$ W.

## 7. Common mistakes

- Omitting the minimum Zener current in design.
- Choosing $R_S$ using typical rather than worst case values.
- Running a 78xx with input equal to output.
- Ignoring power rating of $R_S$ and the Zener.

## Exam notes

**Memorise:** regulation definitions, $I_S = I_Z + I_L$, series pass $V_o = V_Z - V_{BE}$, 78xx and 79xx meaning.

**Likely questions**

1. **Why is the Zener connected in reverse?** It regulates only in breakdown.
2. **What does 7812 give?** Fixed +12 V.
3. **Advantage of series over shunt regulator?** Handles larger load current with less waste.
4. **Why is SMPS efficient?** The switch is fully on or fully off.
5. **What if $R_S$ is too large?** Zener current falls below the knee and regulation is lost.
