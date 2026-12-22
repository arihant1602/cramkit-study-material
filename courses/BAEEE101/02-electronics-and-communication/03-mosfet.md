---
title: "MOSFET"
summary: "Structure, enhancement and depletion types, operating regions, characteristics, and comparison with the BJT."
---

# MOSFET

A **MOSFET** (metal oxide semiconductor field effect transistor) is a transistor controlled by **voltage**. The gate is insulated from the channel by a thin oxide, so almost no gate current flows. It is the building block of nearly all digital chips.

## 1. Terminals and types

Terminals: **Gate (G)**, **Source (S)**, **Drain (D)**, and Body (B), usually tied to the source.

| | Enhancement | Depletion |
| :--- | :--- | :--- |
| Channel at $V_{GS} = 0$ | None | Already exists |
| State at $V_{GS} = 0$ | OFF | ON |
| To operate (n-channel) | Positive $V_{GS}$ above $V_T$ | Negative $V_{GS}$ reduces current; positive increases it |

Each comes as n-channel (electron flow) or p-channel (hole flow). n-channel is faster because electrons are more mobile.

## 2. Structure of an n-channel enhancement MOSFET

```text
              S              G              D
              |        +-----------+        |
              |        |   metal   |        |
              |        +===========+  <- SiO2 insulator
          +---+---+                     +---+---+
          |  n+   | ....... channel ....|  n+   |
          +-------+                     +-------+
          |               p substrate           |
          +-------------------+-----------------+
                              |
                              B
```

## 3. How it works

1. $V_{GS} = 0$: source and drain are two back to back PN junctions. No current.
2. Positive $V_{GS}$ pushes holes away and pulls electrons to the surface under the oxide.
3. When $V_{GS} > V_T$ (**threshold voltage**), an n-type **inversion layer** forms: the channel.
4. A voltage $V_{DS}$ then drives current $I_D$ from drain to source.
5. As $V_{DS}$ rises, the channel narrows near the drain and **pinches off** at $V_{DS} = V_{GS} - V_T$. Beyond this, $I_D$ is nearly constant.

## 4. Regions and equations

With $k = \mu_nC_{ox}W/L$:

| Region | Condition | Drain current | Behaves as |
| :--- | :--- | :--- | :--- |
| Cut-off | $V_{GS} < V_T$ | 0 | Open switch |
| Triode (ohmic) | $V_{DS} < V_{GS} - V_T$ | $k\left[(V_{GS}-V_T)V_{DS} - \dfrac{V_{DS}^2}{2}\right]$ | Voltage controlled resistor, closed switch |
| Saturation | $V_{DS} \ge V_{GS} - V_T$ | $\dfrac{k}{2}(V_{GS}-V_T)^2$ | Current source, amplifier |

> [!IMPORTANT]
> "Saturation" means opposite things. A BJT switch is closed in saturation. A MOSFET **amplifies** in saturation; its closed switch state is the triode region.

### Characteristics

```text
  ID                                 transfer curve (saturation)
   |       ______________  VGS=5      ID
   |      /                            |            /
   |     /   ____________  VGS=4       |           /
   |    /   /                          |         _/
   |   /   /   __________  VGS=3       |      _-'
   |__/___/___/__________ VDS          +-----'------------ VGS
                                             VT
```

## 5. Worked examples

### Example 1

$k = 2$ mA/V², $V_T = 2$ V, in saturation.

| $V_{GS}$ | 3 V | 4 V | 5 V |
| :--- | ---: | ---: | ---: |
| $I_D = \frac k2 (V_{GS}-V_T)^2$ | 1 mA | 4 mA | 9 mA |

The relation is square law, not linear.

### Example 2: operating point

$V_{DD} = 12$ V, $R_D = 1$ k, $V_{GS} = 4$ V, same device.

- Assume saturation: $I_D = 4$ mA.
- $V_{DS} = 12 - (4)(1) = 8$ V.
- Check: $8 \ge 4 - 2 = 2$ V. The assumption holds.

### Example 3: identify the region

$V_T = 2$ V, $V_{GS} = 5$ V, $V_{DS} = 1$ V, $k = 2$ mA/V².

- $V_{DS} = 1 < 3$, so **triode**.
- $I_D = 2[(3)(1) - 0.5] = 5$ mA.

## 6. MOSFET against BJT

| Feature | BJT | MOSFET |
| :--- | :--- | :--- |
| Control | Base current | Gate voltage |
| Carriers | Bipolar | Unipolar |
| Input impedance | Low to medium | Very high |
| Switching speed | Slower (stored charge) | Fast |
| Gate or base drive power | Continuous | Only to charge and discharge the gate |
| Thermal behaviour | Can run away | More stable when paralleled |
| Static sensitivity | Lower | Oxide easily damaged by ESD |
| Gain (transconductance) | Higher | Lower |

**CMOS** pairs an n-channel and a p-channel device so that one is always off. It draws almost no static power, which is why processors use it.

```text
        VDD
         |
      p-MOS  (on when input is low)
         |
 in -----+------ out
         |
      n-MOS  (on when input is high)
         |
        GND
```

The input drives both gates; the output is the junction of the two drains. It is an inverter.

**Applications:** digital logic, memory, SMPS, motor drives, amplifiers, analog switches.

## 7. The MOSFET as a switch

A power MOSFET that is fully on behaves like a small resistance $R_{DS(on)}$.

**Worked example 4.** A MOSFET with $R_{DS(on)} = 0.05$ ohm (assumed) carries 5 A.

- Conduction loss $= 5^2 \times 0.05 = 1.25$ W
- Voltage across it $= 0.25$ V

A BJT switch carrying the same current with $V_{CE,sat} = 0.5$ V would lose $2.5$ W, and would also need continuous base current.

| Gate voltage | Channel | Switch |
| :--- | :--- | :--- |
| Below $V_T$ | None | Off |
| Well above $V_T$ | Strong | On (triode region) |

Switching losses grow with frequency, because the gate capacitance must be charged and discharged every cycle.

## 8. Common mistakes

- Applying the saturation formula without checking $V_{DS}$.
- Forgetting that $V_T$ must be exceeded.
- Saying gate current flows in steady state.
- Mixing up enhancement and depletion at $V_{GS} = 0$.

## Exam notes

**Memorise:** the three regions, square law, enhancement versus depletion, BJT comparison.

**Likely questions**

1. **Why is the input impedance so high?** The gate is insulated by oxide.
2. **What is threshold voltage?** The minimum $V_{GS}$ that creates a channel.
3. **What is pinch-off?** The channel closes at the drain end when $V_{DS} = V_{GS} - V_T$.
4. **Which dominates in VLSI and why?** MOSFET (CMOS): small, low power, easy to fabricate.
5. **Unipolar or bipolar?** Unipolar.
