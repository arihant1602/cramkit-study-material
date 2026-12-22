---
title: "PN Junction Diode and Zener Diode"
summary: "Semiconductor basics, the depletion region, biasing, V-I characteristics, breakdown, and the Zener diode."
---

# PN Junction Diode and Zener Diode

A **diode** lets current flow easily one way and blocks it the other way. That one property gives us rectifiers, clippers, protection circuits and regulators.

## 1. Semiconductor basics

| Type | How made | Majority carriers | Minority carriers |
| :--- | :--- | :--- | :--- |
| Intrinsic | Pure Si or Ge | Electrons = holes | none |
| N type | Pentavalent dopant (P, As) | Electrons | Holes |
| P type | Trivalent dopant (B, Al) | Holes | Electrons |

Both doped types are **electrically neutral** overall.

## 2. The PN junction

Join P and N material. Then:

1. Electrons diffuse from N to P, and holes from P to N, because of the concentration difference.
2. They recombine near the junction, leaving **fixed ions**: negative on the P side, positive on the N side.
3. This region has no free carriers: the **depletion region**.
4. The ions create an electric field that opposes further diffusion. Its voltage is the **barrier potential**: about 0.7 V for silicon, 0.3 V for germanium.

```text
        P side            depletion region          N side
   +  +  +  +  +    |  -  -  -   |   +  +  +  |   -  -  -  -  -
   (mobile holes)   |  fixed ions |  fixed ions|   (mobile electrons)
                         <------- electric field (N to P)
```

**Symbol:** the arrow points in the direction of conventional current.

```text
    anode (P) o----|>|----o cathode (N)
```

## 3. Biasing

| | Forward bias | Reverse bias |
| :--- | :--- | :--- |
| Connection | P to +, N to - | P to -, N to + |
| Depletion region | Narrows | Widens |
| Barrier | Lowered | Raised |
| Current | Large, after the knee | Very small (saturation current) |
| Ideal model | Closed switch | Open switch |

## 4. V-I characteristic

```text
                          I
                          |          /
                          |         /
                          |        |
                          |       /
        reverse           |     _/
   -----------------------+----'----------- V
     |   _________________|   0.7 V (Si knee)
     |  |  small reverse  |
     |                    |
   breakdown              |
```

The **Shockley equation**:

$$I = I_S\left(e^{V/\eta V_T} - 1\right), \qquad V_T = \frac{kT}{q} \approx 25.9\ \text{mV at 300 K}$$

$I_S$ is the reverse saturation current and $\eta$ lies between 1 and 2.

### Worked example 1: how steep the curve is

With $I_S = 1$ nA, $\eta = 2$, $V_T = 25.85$ mV:

| $V$ | 0.5 V | 0.6 V | 0.7 V |
| :--- | ---: | ---: | ---: |
| $I$ | 0.016 mA | 0.110 mA | 0.759 mA |

Each extra 0.1 V multiplies the current by about 7.

### Models used in calculations

| Model | Forward diode is |
| :--- | :--- |
| Ideal | A short circuit |
| Constant drop | A 0.7 V source |
| Piecewise linear | 0.7 V plus a small resistance |

### Worked example 2

5 V source, 1 kilo-ohm resistor, silicon diode, all in series.

- Forward: $I = (5 - 0.7)/1000 = 4.3$ mA.
- Diode reversed: $I \approx 0$ and the full 5 V appears across the diode.

**PIV (peak inverse voltage)** is the largest reverse voltage a diode can stand without breakdown.

## 5. Zener diode

A **Zener diode** is a heavily doped PN diode built to work safely in **reverse breakdown**, where its voltage stays almost constant at $V_Z$ while current varies widely.

```text
    symbol:   anode o----|>/----o cathode      (bent cathode bar)
```

| Mechanism | Voltage range | Cause | Temperature coefficient |
| :--- | :--- | :--- | :--- |
| Zener breakdown | Below about 5 V | Strong field pulls electrons out of bonds (tunnelling), heavy doping | Negative |
| Avalanche breakdown | Above about 6 V | Fast carriers knock out more carriers, lighter doping | Positive |

### Characteristic limits

- $I_{ZK}$: knee current, minimum to stay in regulation.
- $I_{ZM}$: maximum current, $I_{ZM} = P_{Z,max}/V_Z$.
- $r_Z$: small dynamic resistance, $\Delta V_Z/\Delta I_Z$.
- In forward bias it behaves like an ordinary diode.

### Worked example 3

5.1 V Zener, 12 V input, series resistor 220 ohm, load 1 kilo-ohm.

```text
       Rs = 220
 +-----/\/\/------+---------+
 |+               |         |
(12 V)          Zener (cathode up)   RL = 1 k
 |                |         |
 +----------------+---------+
```

- Is the Zener on? Open circuit divider: $12 \times 1000/1220 = 9.84$ V, above 5.1 V, so yes.
- $I_S = (12-5.1)/220 = 31.36$ mA
- $I_L = 5.1/1000 = 5.10$ mA
- $I_Z = 31.36 - 5.10 = 26.26$ mA
- Zener power $= 5.1 \times 26.26 = 133.9$ mW
- Resistor power $= 6.9^2/220 = 216.4$ mW

## 6. PN diode and Zener compared

| Feature | PN diode | Zener |
| :--- | :--- | :--- |
| Doping | Lighter | Heavy |
| Used in | Forward bias | Reverse breakdown |
| Breakdown | Avoided | Normal operation |
| Depletion width | Wider | Narrower |
| Use | Rectification | Voltage regulation, clipping, protection |

Other special diodes: LED (emits light), photodiode (reverse biased light detector), Schottky (metal-semiconductor, low drop, fast), varactor (voltage controlled capacitance).

## 7. Common mistakes

- Drawing the Zener forward biased in a regulator. The cathode goes to the positive side.
- Assuming the Zener regulates without checking that it is in breakdown.
- Omitting the series resistor, which destroys the Zener.
- Saying a P type material is positively charged.

## Exam notes

**Memorise:** 0.7 V and 0.3 V, forward and reverse bias behaviour, two breakdown mechanisms, $I_Z = I_S - I_L$.

**Likely questions**

1. **What is the depletion region?** The carrier free region of fixed ions at the junction.
2. **Effect of reverse bias on it?** It widens.
3. **Why is a Zener heavily doped?** To give a thin depletion region and sharp breakdown at a low voltage.
4. **Why does a reverse current exist?** Thermally generated minority carriers cross the junction.
5. **Difference between Zener and avalanche breakdown?** Field ionisation versus impact ionisation.
