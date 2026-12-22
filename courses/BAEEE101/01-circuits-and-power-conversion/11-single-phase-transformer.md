---
title: "Single Phase Transformer"
summary: "Principle, construction, EMF equation, turns ratio, losses, efficiency and regulation of a single phase transformer."
---

# Single Phase Transformer

A **transformer** is a static device that transfers AC power from one circuit to another through a shared magnetic field, usually changing the voltage level. **Frequency stays the same**, and there is no electrical connection between the two windings (except in an autotransformer).

## 1. Principle: mutual induction

1. AC in the **primary** sets up an alternating flux in the iron core.
2. The flux links the **secondary**.
3. The changing flux induces an EMF in the secondary (Faraday's law).
4. With a load connected, secondary current flows and power is transferred.

A transformer does **not** work on steady DC: the flux would not change, and the low winding resistance would draw a destructive current.

```text
            +=================== laminated core ===================+
            ||                                                    ||
   o-------(( )))                                              ((( ))-------o
  V1       (( )))  N1 turns        flux ---->        N2 turns  ((( ))      V2 --> load
   o-------(( )))                                              ((( ))-------o
            ||                                                    ||
            +====================================================+
```

## 2. Construction

- **Core:** thin insulated silicon steel laminations, to give a low reluctance path and cut eddy currents.
- **Core type:** windings surround two limbs. **Shell type:** core surrounds the windings, with windings on the centre limb.
- **Windings:** insulated copper or aluminium, often placed one over the other to reduce leakage flux.
- Cooling: air for small units, oil for large ones.

## 3. EMF equation

Let $\phi = \phi_m \sin\omega t$. Then:

$$e = -N\frac{d\phi}{dt} = -N\omega\phi_m\cos\omega t$$

Peak EMF is $E_m = 2\pi f N\phi_m$, so the RMS value is:

$$E = \frac{2\pi}{\sqrt2} fN\phi_m = 4.44\, f N \phi_m$$

with $\phi_m = B_mA$. The EMF **lags the flux by 90 degrees**.

## 4. Turns ratio

For an ideal transformer (no losses, no leakage):

$$\frac{V_1}{V_2} = \frac{E_1}{E_2} = \frac{N_1}{N_2} = \frac{I_2}{I_1} = a$$

- Step down: $N_2 < N_1$. Voltage down, current up.
- Step up: $N_2 > N_1$. Voltage up, current down.
- A load $Z_L$ on the secondary appears as $a^2Z_L$ from the primary.

## 5. Losses

| Loss | Where | Depends on | Reduced by | Found by |
| :--- | :--- | :--- | :--- | :--- |
| Hysteresis (iron) | Core | Voltage, frequency | Silicon steel | Open circuit test |
| Eddy current (iron) | Core | Voltage, frequency | Laminations | Open circuit test |
| Copper $I^2R$ | Windings | Load current squared | Thicker conductors | Short circuit test |

Iron loss $P_i$ is **constant** at rated voltage and frequency. Copper loss at fraction $x$ of full load is $x^2 P_{cu}$.

## 6. Efficiency and regulation

$$\eta = \frac{x S \cos\phi}{xS\cos\phi + P_i + x^2P_{cu}}$$

Setting $d\eta/dx = 0$ gives **maximum efficiency when copper loss equals iron loss**: $x = \sqrt{P_i/P_{cu}}$.

**Voltage regulation** is the change in secondary voltage from no load to full load:

$$\text{Regulation} = \frac{V_{NL} - V_{FL}}{V_{NL}} \times 100\%$$

Some books divide by $V_{FL}$. State which you use. Small is good.

## 7. Worked examples

### Example 1: EMF equation

500 primary turns, 50 secondary turns, core area 60 cm², $B_m = 1.2$ T, 50 Hz.

- $\phi_m = 1.2 \times 60\times10^{-4} = 7.2$ mWb
- $E_1 = 4.44 \times 50 \times 500 \times 0.0072 = 799.2$ V
- $E_2 = 79.9$ V

### Example 2: currents of a 5 kVA, 230/115 V transformer

- $a = 2$
- Full load $I_1 = 5000/230 = 21.74$ A, $I_2 = 5000/115 = 43.48$ A

### Example 3: efficiency

The same 5 kVA unit has $P_i = 60$ W and full load $P_{cu} = 100$ W.

| Load | pf | Output (W) | Losses (W) | Efficiency |
| :--- | :---: | ---: | ---: | ---: |
| Full | 0.8 | 4000 | 160 | 96.15% |
| Half | 0.8 | 2000 | $60 + 25 = 85$ | 95.92% |
| Full | 1.0 | 5000 | 160 | 96.90% |

Maximum efficiency occurs at $x = \sqrt{60/100} = 0.775$ (3873 VA). At unity pf it is 96.99%.

### Example 4: regulation

No load 120 V, full load 115 V: regulation $= 5/120 = 4.17\%$ (or 4.35% on the full load base).

## 8. Tests that find the losses

| Test | How | Measures |
| :--- | :--- | :--- |
| Open circuit | Rated voltage on the low voltage side, other side open | Iron loss (current is tiny, so copper loss is negligible) |
| Short circuit | Other side shorted, small voltage raised until rated current flows | Full load copper loss (flux is tiny, so iron loss is negligible) |

**Worked example 5: referring a resistance.** With $a = 2$, a secondary resistance of 5 ohm appears from the primary as $a^2 \times 5 = 20$ ohm.

**Autotransformer:** one winding with a tap, used as both primary and secondary. It saves copper but gives **no isolation**.

**Uses of transformers:** stepping up for transmission (less current, less $I^2R$ loss), stepping down for distribution and chargers, isolation, impedance matching.

## 9. Common mistakes

- Using area in cm² without converting to m².
- Thinking a step-up transformer increases power.
- Making copper loss proportional to load instead of load squared.
- Saying frequency changes between primary and secondary.
- Putting kW instead of kVA for the rating.

## Exam notes

**Memorise:** $E = 4.44fN\phi_m$, turns ratio, two iron losses plus copper loss, maximum efficiency condition.

**Likely questions**

1. **On what principle does a transformer work?** Mutual induction (Faraday's law).
2. **Why is the core laminated?** To reduce eddy current loss.
3. **Why rated in kVA?** Losses depend on $V$ and $I$, not on the load power factor.
4. **What happens on DC?** No induced EMF; a large current burns the winding.
5. **A 230/12 V transformer has 920 primary turns. Secondary turns?** $920 \times 12/230 = 48$.
