---
title: "Operational Amplifiers"
summary: "The ideal op-amp, virtual short, and the inverting, non-inverting, buffer, summing, difference, integrator, differentiator and comparator circuits."
---

# Operational Amplifiers

An **operational amplifier** is a very high gain, direct coupled differential amplifier. With a few external resistors and capacitors it can add, subtract, integrate and compare signals.

## 1. Symbol and basic relation

```text
            +Vcc
             |
   V1 o----|-\
           |   >------o Vo
   V2 o----|+/
             |
            -Vcc
   "-" is the inverting input, "+" the non-inverting input
```

$$V_o = A_{OL}(V_+ - V_-)$$

The output can never go beyond the supply rails.

## 2. Ideal and practical (741)

| Property | Ideal | 741 (typical) |
| :--- | :--- | :--- |
| Open loop gain | Infinite | About $2\times10^5$ |
| Input resistance | Infinite | About 2 M ohm |
| Output resistance | 0 | About 75 ohm |
| Bandwidth | Infinite | Gain-bandwidth about 1 MHz |
| CMRR | Infinite | About 90 dB |
| Slew rate | Infinite | About 0.5 V/microsecond |
| Offset voltage | 0 | A few mV |

- **CMRR:** how well it rejects a signal common to both inputs.
- **Slew rate:** maximum rate of change of output.

### The two golden rules (ideal, with negative feedback)

1. **No current** enters either input.
2. **The two inputs are at the same voltage** (virtual short). If one is grounded, the other is a **virtual ground**.

## 3. Inverting amplifier

```text
              +-----/\/\/ Rf -----+
              |                   |
  Vi o--/\/\/--+----|-\            |
          R1        |   >---------+----o Vo
              +----|+/
              |
             GND
```

Node at "-" is at 0 V. KCL: $\dfrac{V_i - 0}{R_1} = \dfrac{0 - V_o}{R_f}$, so

$$V_o = -\frac{R_f}{R_1}V_i$$

## 4. Non-inverting amplifier and buffer

```text
  Vi o--------------|+\
                    |   >--------+----o Vo
              +----|-/           |
              |                  |
              +------/\/\/ Rf ---+
              |
             R1
              |
             GND
```

$V_- = V_i = V_o\dfrac{R_1}{R_1+R_f}$, so

$$V_o = \left(1 + \frac{R_f}{R_1}\right)V_i$$

**Voltage follower:** $R_f = 0$, $R_1$ open, so $V_o = V_i$. It isolates a weak source from a heavy load.

## 5. Summing and difference amplifiers

**Summing (inverting):** several inputs through their own resistors into the virtual ground.

$$V_o = -R_f\left(\frac{V_1}{R_1} + \frac{V_2}{R_2} + \frac{V_3}{R_3}\right)$$

**Difference:** $R_1$ on both inputs, $R_f$ as feedback and from "+" to ground.

$$V_o = \frac{R_f}{R_1}(V_2 - V_1)$$

## 6. Integrator and differentiator

| Circuit | Input element | Feedback element | Output |
| :--- | :--- | :--- | :--- |
| Integrator | R | C | $-\dfrac{1}{RC}\int V_i\,dt$ |
| Differentiator | C | R | $-RC\,\dfrac{dV_i}{dt}$ |

A square wave gives a triangle wave from an integrator, and spikes from a differentiator.

## 7. Comparator

No feedback (open loop). $V_+ > V_-$ gives $+V_{sat}$, otherwise $-V_{sat}$. The golden rule of equal inputs does **not** apply. With positive feedback it becomes a **Schmitt trigger** with two thresholds, which resists noise.

## 8. Worked examples

### Example 1: inverting and non-inverting

$R_f = 47$ k, $R_1 = 10$ k, $V_i = 0.5$ V.

- Inverting: gain $-4.7$, $V_o = -2.35$ V.
- Non-inverting: gain $5.7$, $V_o = 2.85$ V.

### Example 2: summer

$R_f = 10$ k; inputs 0.1 V, 0.2 V, $-0.5$ V through 1 k, 2 k, 5 k.

$$V_o = -(10 \times 0.1 + 5 \times 0.2 + 2 \times (-0.5)) = -(1 + 1 - 1) = -1\ \text{V}$$

### Example 3: difference

$R_f = 100$ k, $R_1 = 10$ k, $V_1 = 1.0$ V, $V_2 = 1.2$ V: $V_o = 10 \times 0.2 = 2$ V.

### Example 4: integrator

$R = 10$ k, $C = 0.1$ microfarad, so $RC = 1$ ms. A constant 1 V for 1 ms gives $V_o = -1$ V.

### Example 5: slew rate limit

For a 10 V peak sine on a 741: $f_{max} = \dfrac{SR}{2\pi V_m} = \dfrac{0.5\times10^6}{2\pi \times 10} \approx 7.96$ kHz.

### Example 6: design

Need $V_o = -(2V_1 + 5V_2)$. Choose $R_f = 100$ k. Then $R_1 = 50$ k and $R_2 = 20$ k.

## 9. Why negative feedback fixes the gain

For the non-inverting amplifier, a fraction $\beta = R_1/(R_1+R_f)$ of the output returns to the input:

$$A_f = \frac{A_{OL}}{1 + A_{OL}\beta} \approx \frac{1}{\beta} = 1 + \frac{R_f}{R_1}$$

**Worked example 7.** For $R_1 = 10$ k and $R_f = 90$ k, $\beta = 0.1$ and the ideal gain is 10.

| $A_{OL}$ | 1 000 | 100 000 | 200 000 |
| :--- | ---: | ---: | ---: |
| $A_f$ | 9.901 | 9.999 | 9.9995 |

Even a 200 times change in open loop gain barely changes the result. The price of the stability is lower gain, and the reward is wider bandwidth: with a 1 MHz gain-bandwidth product, a gain of 10 gives about 100 kHz.

## 10. Common mistakes

- Applying the virtual short to a comparator.
- Dropping the minus sign of the inverting stage.
- Using $R_f/R_1$ for the non-inverting gain.
- Predicting an output beyond the supply rails. It clips.

## Exam notes

**Memorise:** ideal properties, golden rules, all gain formulas.

**Likely questions**

1. **What is virtual ground?** A node held at 0 V by feedback without being connected to ground.
2. **Why is negative feedback used?** Stable, predictable gain and wider bandwidth.
3. **Gain of a voltage follower and its use?** 1; buffering.
4. **Define CMRR.** Differential gain divided by common mode gain.
5. **Define slew rate.** Maximum $dV_o/dt$, usually in volts per microsecond.
