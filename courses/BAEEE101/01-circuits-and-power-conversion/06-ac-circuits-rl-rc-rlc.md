---
title: "Single Phase AC Circuits: RL, RC and RLC"
summary: "Sinusoids, RMS values, phasors, impedance, series and parallel RL, RC and RLC circuits, resonance and the RL transient."
---

# Single Phase AC Circuits: RL, RC and RLC

In AC, voltage and current vary as sine waves. Inductors and capacitors make the current **shift in time** relative to the voltage, so simple addition of magnitudes no longer works. Phasors fix this.

## 1. Sinusoid basics

$$v(t) = V_m \sin(\omega t + \theta), \qquad \omega = 2\pi f, \qquad T = 1/f$$

```plot
y = sin(x)
y = sin(x - pi/4)
x: 0, 12.6
y: -1.2, 1.2
```

The second curve **lags** the first by 45 degrees.

| Value | Definition | For a sine |
| :--- | :--- | :--- |
| Peak | $V_m$ | $V_m$ |
| RMS | $\sqrt{\frac1T\int_0^T v^2 dt}$ | $V_m/\sqrt2 = 0.707V_m$ |
| Average (half cycle) | mean over half period | $2V_m/\pi = 0.637V_m$ |
| Form factor | RMS / average | 1.11 |
| Peak factor | peak / RMS | 1.414 |

**RMS** is the DC value that gives the same heating in a resistor. Mains "230 V" is RMS; its peak is about 325 V.

## 2. Phasors and impedance

A phasor is a complex number carrying RMS magnitude and phase. **Impedance** $Z = V/I = R + jX$, in ohms.

| Element | Reactance | Impedance | Phase of current |
| :--- | :--- | :--- | :--- |
| R | none | $R$ | In phase with voltage |
| L | $X_L = 2\pi fL$ | $jX_L$ | Lags by 90 degrees |
| C | $X_C = 1/(2\pi fC)$ | $-jX_C$ | Leads by 90 degrees |

Memory aid: **ELI the ICE man.** In an inductor (L), E comes before I. In a capacitor (C), I comes before E.

## 3. Series circuits

```text
          R              L              C
 +------/\/\/----------UUUUU-----------| |------+
 |                                              |
(~) V, f                                        |
 |                                              |
 +----------------------------------------------+
```

(Remove C for an RL circuit, remove L for RC.)

$$Z = R + j(X_L - X_C), \quad \lvert Z\rvert = \sqrt{R^2 + (X_L-X_C)^2}, \quad \phi = \tan^{-1}\frac{X_L - X_C}{R}$$

The supply voltage is the **phasor** sum: $V = \sqrt{V_R^2 + (V_L - V_C)^2}$.

Impedance triangle (inductive case):

```text
                      /|
                |Z|  / |
                    /  |  X = XL - XC
                   /phi|
                  /____|
                     R
```

| Condition | Circuit behaves | Current |
| :--- | :--- | :--- |
| $X_L > X_C$ | Inductive | Lags |
| $X_L < X_C$ | Capacitive | Leads |
| $X_L = X_C$ | Resistive (resonance) | In phase |

## 4. Worked examples (230 V, 50 Hz supply)

### RL: R = 30 ohm, L = 0.1 H

- $X_L = 2\pi(50)(0.1) = 31.42\ \Omega$
- $Z = \sqrt{30^2 + 31.42^2} = 43.44\ \Omega$, $\phi = 46.32^\circ$
- $I = 230/43.44 = 5.295$ A, **lagging** by $46.32^\circ$
- $V_R = 158.84$ V, $V_L = 166.34$ V
- Power factor $= \cos\phi = 0.691$ lagging

Note $158.84 + 166.34 > 230$, but $\sqrt{158.84^2 + 166.34^2} = 230$.

### RC: R = 40 ohm, C = 100 microfarad

- $X_C = 1/(2\pi \times 50 \times 100\times10^{-6}) = 31.83\ \Omega$
- $Z = \sqrt{40^2 + 31.83^2} = 51.12\ \Omega$, $\phi = -38.51^\circ$
- $I = 4.499$ A, **leading** by $38.51^\circ$
- $V_R = 179.97$ V, $V_C = 143.22$ V
- Power factor $= 0.782$ leading

### RLC: R = 20 ohm, L = 0.2 H, C = 100 microfarad

- $X_L = 62.83$, $X_C = 31.83$, net $X = 31.00\ \Omega$
- $Z = \sqrt{20^2 + 31^2} = 36.89\ \Omega$, $\phi = 57.17^\circ$
- $I = 6.234$ A, lagging
- $V_R = 124.69$ V, $V_L = 391.71$ V, $V_C = 198.45$ V
- Power factor $= 0.542$ lagging

$V_L$ is bigger than the supply. That is normal because $V_L$ and $V_C$ oppose each other.

```python
import cmath, math
w = 2 * math.pi * 50
for name, Z in [("RL", complex(30, w*0.1)),
                ("RC", complex(40, -1/(w*100e-6))),
                ("RLC", complex(20, w*0.2 - 1/(w*100e-6)))]:
    I = 230 / Z
    print(f"{name:3s} |Z|={abs(Z):.2f} |I|={abs(I):.3f} "
          f"angle(I)={math.degrees(cmath.phase(I)):.2f} pf={math.cos(cmath.phase(Z)):.3f}")
```

```text
RL  |Z|=43.44 |I|=5.295 angle(I)=-46.32 pf=0.691
RC  |Z|=51.12 |I|=4.499 angle(I)=38.51 pf=0.782
RLC |Z|=36.89 |I|=6.234 angle(I)=-57.17 pf=0.542
```

## 5. Series resonance

Resonance is when $X_L = X_C$:

$$f_0 = \frac{1}{2\pi\sqrt{LC}}$$

At $f_0$: impedance is minimum ($= R$), current is maximum, power factor is 1.

$$Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}, \qquad \text{Bandwidth} = \frac{f_0}{Q}$$

For R = 20, L = 0.2 H, C = 100 microfarad:

- $f_0 = 35.59$ Hz, $Q = 2.236$, bandwidth $= 15.92$ Hz
- At resonance $I = 230/20 = 11.5$ A and $V_L = V_C = 514.3$ V

## 6. Parallel RLC

All three elements share the voltage, so add **currents** as phasors. With R = 50 ohm, L = 0.2 H, C = 100 microfarad on 230 V, 50 Hz:

| Branch | Current | Phase |
| :--- | ---: | :--- |
| $I_R = V/R$ | 4.600 A | In phase |
| $I_L = V/X_L$ | 3.661 A | Lags 90 degrees |
| $I_C = V/X_C$ | 7.226 A | Leads 90 degrees |

$$I = \sqrt{4.6^2 + (7.226 - 3.661)^2} = 5.820\ \text{A, leading by } 37.78^\circ$$

At parallel resonance the line current is **minimum**, the opposite of the series case.

## 7. RL transient (time response)

Switch a DC voltage $V$ onto a series RL circuit at $t=0$ with zero initial current. KVL gives $V = Ri + L\,di/dt$, whose solution is:

$$i(t) = \frac{V}{R}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{L}{R}$$

Example: 24 V, 10 ohm, 0.5 H. Final current 2.4 A, $\tau = 0.05$ s.

| $t$ | $1\tau$ | $2\tau$ | $3\tau$ | $4\tau$ | $5\tau$ |
| :--- | ---: | ---: | ---: | ---: | ---: |
| $i$ (A) | 1.517 | 2.075 | 2.281 | 2.356 | 2.384 |

The circuit is effectively settled after $5\tau$.

For RC charging: $v_C = V(1 - e^{-t/RC})$, with $\tau = RC$. With 10 kilo-ohm and 100 microfarad on 12 V, $\tau = 1$ s, $v_C(\tau) = 7.585$ V, and $v_C$ reaches 9 V at $t = 1.386$ s.

## 8. Common mistakes

- Adding $V_R$ and $V_L$ arithmetically.
- Using mH or microfarad without converting to H and F.
- Mixing peak and RMS values.
- Calculator in radian mode when reading degrees.
- Saying the current leads in an inductor.

## Exam notes

**Memorise:** $X_L = 2\pi fL$, $X_C = 1/2\pi fC$, $Z$ formula, $\cos\phi = R/Z$, $f_0$, $\tau = L/R$ and $RC$.

**Likely questions**

1. **Define RMS value.** The equivalent DC value for the same heating effect.
2. **Effect of doubling frequency on $X_L$ and $X_C$?** $X_L$ doubles, $X_C$ halves.
3. **State the conditions at series resonance.** $X_L = X_C$, $Z = R$, maximum current, unity power factor.
4. **Why can capacitor voltage exceed supply voltage?** $V_L$ and $V_C$ are in antiphase and can each be large.
5. **Define time constant of RL.** Time to reach 63.2% of final current, $L/R$.
