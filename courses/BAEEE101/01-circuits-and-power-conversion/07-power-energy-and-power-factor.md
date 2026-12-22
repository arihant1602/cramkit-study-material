---
title: "Power, Energy and Power Factor"
summary: "Instantaneous, active, reactive and apparent power, energy billing, power factor correction and the three voltmeter method."
---

# Power, Energy and Power Factor

In AC, not all the current drawn does useful work. Some energy just sloshes back and forth between the source and the inductors or capacitors. **Power factor** measures how much is useful.

## 1. Instantaneous and average power

Let $v = V_m\sin\omega t$ and $i = I_m \sin(\omega t - \phi)$.

$$p = vi = VI\cos\phi - VI\cos(2\omega t - \phi)$$

($V$, $I$ are RMS values; use $\sin A\sin B = \tfrac12[\cos(A-B) - \cos(A+B)]$.)

The second term averages to zero, so the **average power** is:

$$P = VI\cos\phi$$

## 2. The three powers

| Power | Formula | Unit | Meaning |
| :--- | :--- | :---: | :--- |
| Active (real) $P$ | $VI\cos\phi = I^2R$ | W | Converted to heat, light, motion |
| Reactive $Q$ | $VI\sin\phi = I^2X$ | VAR | Exchanged with L and C |
| Apparent $S$ | $VI = I^2 Z$ | VA | What cables and transformers must carry |

$$S = \sqrt{P^2 + Q^2}, \qquad \text{pf} = \cos\phi = \frac{P}{S} = \frac{R}{Z}$$

```text
                        /|
                    S  / |
                      /  |  Q
                     /phi|
                    /____|
                       P
```

Complex power: $\mathbf{S} = \mathbf{V}\mathbf{I}^{*} = P + jQ$. $Q > 0$ for an inductive (lagging) load, $Q < 0$ for capacitive (leading).

## 3. Energy

$$E = P \times t$$

The billing unit is the **kilowatt hour**: $1\ \text{kWh} = 3.6 \times 10^6$ J, also called one "unit".

### Worked example 1: monthly consumption

| Appliance | Calculation | Energy per day |
| :--- | :--- | ---: |
| 5 lamps, 60 W each, 6 h | $5 \times 60 \times 6$ | 1.80 kWh |
| 4 fans, 75 W, 10 h | $4 \times 75 \times 10$ | 3.00 kWh |
| 1 iron, 1500 W, 0.5 h | $1500 \times 0.5$ | 0.75 kWh |
| 1 fridge, 150 W, 24 h at 40% duty | $150 \times 24 \times 0.4$ | 1.44 kWh |
| **Total** | | **6.99 kWh** |

For 30 days: $209.7$ units. At an assumed tariff of 7 rupees per unit, the bill is 1467.90 rupees.

## 4. Why low power factor is bad

For the same useful power, $I = P/(V\cos\phi)$. Lower pf means:

- more current for the same work;
- more $I^2R$ loss in lines;
- bigger cables, switchgear and transformers;
- larger voltage drop;
- penalties from the utility for industrial users.

Common causes: induction motors (especially lightly loaded), welding sets, arc lamps with chokes, transformers at light load.

## 5. Power factor correction

Connect a **capacitor in parallel** with the inductive load. It supplies the reactive power locally. $P$ does not change.

```text
  o----+------------+-----------+
       |            |           |
   (~) V          ===  C      [R + L load]
       |            |           |
  o----+------------+-----------+
```

$$Q_C = P(\tan\phi_1 - \tan\phi_2), \qquad C = \frac{Q_C}{\omega V^2}$$

### Worked example 2

A 4 kW load on 230 V, 50 Hz has pf 0.7 lagging. Raise it to 0.95 lagging.

| Quantity | Before (pf 0.7) | After (pf 0.95) |
| :--- | ---: | ---: |
| Current | 24.84 A | 18.31 A |
| $Q$ | 4081 VAR | 1315 VAR |
| $S$ | 5714 VA | 4211 VA |

$$Q_C = 4081 - 1315 = 2766\ \text{VAR}$$

$$C = \frac{2766}{2\pi(50)(230^2)} = 166.4\ \mu\text{F}$$

## 6. Worked example 3: three voltmeter method

A way to find the power and pf of a load using three voltmeters and a known resistor $R$ in series.

```text
  o----/\/\/----+----[ load ]----o
        R       |
  |<-- V2 -->|<------ V3 ------->|
  |<------------ V1 ------------>|
```

Since $\mathbf V_1 = \mathbf V_2 + \mathbf V_3$ and $\mathbf V_2$ is in phase with the current:

$$V_1^2 = V_2^2 + V_3^2 + 2V_2V_3\cos\phi \;\Rightarrow\; \cos\phi = \frac{V_1^2 - V_2^2 - V_3^2}{2V_2V_3}$$

$$P = \frac{V_1^2 - V_2^2 - V_3^2}{2R}$$

With $V_1 = 230$ V, $V_2 = 100$ V, $V_3 = 160$ V, $R = 50\ \Omega$:

- $\cos\phi = (52900 - 10000 - 25600)/32000 = 0.5406$, so $\phi = 57.27^\circ$
- $I = V_2/R = 2$ A
- $P = 17300/100 = 173$ W, which equals $V_3 I\cos\phi = 160 \times 2 \times 0.5406$

## 7. Worked example 4: powers of an RL load

For R = 30 ohm, L = 0.1 H on 230 V, 50 Hz ($I = 5.295$ A, $\phi = 46.32^\circ$):

- $P = 230 \times 5.295 \times 0.6906 = 841.0$ W
- $Q = 230 \times 5.295 \times \sin 46.32^\circ = 880.7$ VAR
- $S = 1217.8$ VA

## 8. Common mistakes

- Writing $P = VI$ for an AC circuit with reactance.
- Confusing units: W, VAR, VA.
- Putting the correction capacitor in series.
- Over-correcting, which makes pf leading and raises current again.
- Adding apparent powers of different pf arithmetically. Add $P$ and $Q$ separately.

## Exam notes

**Memorise:** $P$, $Q$, $S$, the power triangle, $Q_C = P(\tan\phi_1 - \tan\phi_2)$, $1$ kWh $= 3.6$ MJ.

**Likely questions**

1. **Define power factor.** Cosine of the angle between voltage and current, $P/S$.
2. **Methods to improve it?** Static capacitor banks, synchronous condensers, phase advancers.
3. **Power consumed by a pure inductor?** Zero on average.
4. **Why are transformers rated in kVA?** Losses depend on voltage and current, not on load pf.
5. **A load takes 10 A at 230 V with pf 0.8. Find $P$.** 1840 W.
