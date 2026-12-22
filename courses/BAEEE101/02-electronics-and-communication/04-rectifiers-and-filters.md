---
title: "Rectifiers and Filters"
summary: "Half wave, centre tapped and bridge rectifiers, their DC and RMS values, ripple factor, efficiency, PIV and the capacitor filter."
---

# Rectifiers and Filters

A **rectifier** converts AC into DC that flows in one direction only. It is the first stage of almost every power supply.

```mermaid
flowchart LR
    A["AC mains"] --> B["Transformer"] --> C["Rectifier"] --> D["Filter"] --> E["Regulator"] --> F["Load"]
```

## 1. Half wave rectifier

```text
            D
  o---------|>|--------+
  AC                   R_L
  o--------------------+
```

The diode conducts only in the positive half cycle.

## 2. Full wave: centre tapped

```text
      A            D1
  +---o------------|>|------+-------+
  S                         |       |
  S                         |      R_L
  S  CT                     |       |
  +---o---------------------|-------+
  S                         |
  S                         |
  S                D2       |
  +---o------------|>|------+
      B
```

The secondary winding is the column of S. The load sits between the joined cathodes and the centre tap (CT). The vertical wire from D2 crosses the CT wire without connecting.

D1 conducts in one half cycle and D2 in the other. Both push current through the load in the same direction.

## 3. Full wave: bridge

```text
                 (+) output
                   o
                 /   \
           D1 ^ /     \ ^ D2
              /         \
     AC (1) o             o AC (2)
              \         /
           D3 ^ \     / ^ D4
                 \   /
                   o
                 (-) output
      each arrow shows the direction the diode conducts (upward)
```

- AC (1) positive: current goes D1, load (from + to -), D4.
- AC (2) positive: current goes D2, load, D3.

## 4. Waveforms

```text
 input      /\          /\
          _/  \        /  \
               \______/    \______
 half wave   /\          /\
          __/  \________/  \________
 full wave   /\    /\    /\    /\
          __/  \__/  \__/  \__/  \__
```

## 5. Key formulas (ideal diodes, peak $V_m$)

For the half wave output:

$$V_{dc} = \frac1{2\pi}\int_0^\pi V_m\sin\theta\,d\theta = \frac{V_m}{\pi}, \qquad V_{rms} = \sqrt{\frac1{2\pi}\int_0^\pi V_m^2\sin^2\theta\,d\theta} = \frac{V_m}{2}$$

For full wave the integral repeats twice per period, giving $2V_m/\pi$ and $V_m/\sqrt2$.

$$\text{Ripple factor } r = \sqrt{\left(\frac{V_{rms}}{V_{dc}}\right)^2 - 1}, \qquad \eta = \frac{P_{dc}}{P_{ac}} = \left(\frac{V_{dc}}{V_{rms}}\right)^2$$

| Quantity | Half wave | Centre tapped | Bridge |
| :--- | :---: | :---: | :---: |
| Diodes | 1 | 2 | 4 |
| $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ | $2V_m/\pi$ |
| $V_{rms}$ | $V_m/2$ | $V_m/\sqrt2$ | $V_m/\sqrt2$ |
| Ripple factor | 1.21 | 0.482 | 0.482 |
| Max efficiency | 40.6% | 81.2% | 81.2% |
| PIV per diode | $V_m$ | $2V_m$ | $V_m$ |
| Ripple frequency | $f$ | $2f$ | $2f$ |
| Centre tap needed | No | Yes | No |

For the centre tapped circuit, $V_m$ is the peak of **one half** of the secondary.

The efficiency figures assume an ideal diode. With diode forward resistance $r_f$ and load $R_L$, multiply by $R_L/(R_L + r_f)$.

## 6. Worked example 1: 12 V RMS secondary, 1 k load

$V_m = 12\sqrt2 = 16.97$ V.

| Quantity | Half wave | Full wave (12 V per half, or ideal bridge) |
| :--- | ---: | ---: |
| $V_{dc}$ | 5.40 V | 10.80 V |
| $V_{rms}$ | 8.49 V | 12.00 V |
| $I_{dc}$ | 5.40 mA | 10.80 mA |

```python
import numpy as np
Vm = 12 * np.sqrt(2)
t = np.linspace(0, 2*np.pi, 200000, endpoint=False)
for name, v in [("half", np.maximum(Vm*np.sin(t), 0)),
                ("full", np.abs(Vm*np.sin(t)))]:
    dc, rms = v.mean(), np.sqrt((v**2).mean())
    print(f"{name}: Vdc={dc:.3f} Vrms={rms:.3f} "
          f"ripple={np.sqrt((rms/dc)**2-1):.3f} eff={100*(dc/rms)**2:.1f}%")
```

```text
half: Vdc=5.402 Vrms=8.485 ripple=1.211 eff=40.5%
full: Vdc=10.804 Vrms=12.000 ripple=0.483 eff=81.1%
```

(The often quoted 40.6% and 81.2% are the same values, $4/\pi^2$ and $8/\pi^2$, rounded slightly differently.)

## 7. Capacitor filter

Put a large capacitor across the load. It charges to the peak and discharges slowly through the load between peaks.

```text
  voltage
     |   _        _        _
     |  / '-._   / '-._   / '-.     <- capacitor voltage (small ripple)
     | /      '-/      '-/
     +------------------------------ time
```

For small ripple:

$$V_{r(pp)} \approx \frac{I_{dc}}{f_r C}, \qquad V_{dc} \approx V_{peak} - \frac{V_{r(pp)}}{2}$$

with $f_r = 2f$ for full wave.

### Worked example 2

Bridge from the same secondary, silicon diodes (two in the path), $f = 50$ Hz, $R_L = 1$ k.

- $V_{peak} = 16.97 - 1.4 = 15.57$ V
- $I_{dc} \approx 15.57$ mA
- With 470 microfarad: $V_r = 0.01557/(100 \times 470\times10^{-6}) = 0.331$ V, $V_{dc} = 15.40$ V
- With 1000 microfarad: $V_r = 0.156$ V
- For a 0.5 V ripple: $C \approx 311\ \mu$F

Bigger $C$ means less ripple but larger charging current spikes in the diodes. With a capacitor filter, a half wave rectifier diode must withstand about $2V_m$.

## 8. Choosing a diode: worked example 3

A supply needs $V_{dc} = 24$ V from a full wave rectifier with no filter (ideal diodes).

- $V_m = \pi V_{dc}/2 = 37.7$ V, so the secondary RMS voltage is $37.7/\sqrt2 = 26.7$ V for a bridge.
- Bridge PIV $= V_m = 37.7$ V. A centre tapped circuit would need $2V_m = 75.4$ V per diode.
- With $I_{dc} = 1$ A, each diode carries current for half the time, so its **average** current is 0.5 A.

Choose ratings with a safety margin, typically at least 1.5 to 2 times these values.

## 9. Common mistakes

- Using $V_{rms}$ where $V_m$ is needed.
- Using $2V_m$ PIV for a bridge.
- Forgetting two diode drops in a bridge.
- Using $f$ instead of $2f$ for full wave ripple.

## Exam notes

**Memorise:** the formula table, bridge current paths, $V_r = I/(f_rC)$.

**Likely questions**

1. **Why is a bridge preferred over centre tapped?** No centre tap, smaller transformer, half the PIV.
2. **Ripple factor meaning?** Ratio of AC content to DC content of the output.
3. **Output frequency of a full wave rectifier on 50 Hz?** 100 Hz.
4. **Disadvantage of a bridge?** Two diode drops and four diodes.
5. **Why add a capacitor?** To reduce ripple and raise the average voltage.
