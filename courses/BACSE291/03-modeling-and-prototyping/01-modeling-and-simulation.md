---
title: "Modeling and Simulation"
summary: "Analytical and numerical models, a room CO2 mass balance, a power budget, simulation code, parameter estimation and model checking."
---

# Modeling and Simulation

## The idea in plain language

A **model** is a simplified stand-in for the real thing that answers a specific question. A **simulation** runs the model over time or over many inputs. Models are cheap to change; hardware is not.

| Kind | Example | Use |
| :--- | :--- | :--- |
| Physical | Foam mock-up | Size, handling |
| Analytical | Equation solved by hand | Insight, quick limits |
| Numerical | Time-stepping, finite element | Complex shapes and behaviour |
| Statistical | Curve fitted to data | When physics is unclear |
| Logical | State machine | Software behaviour |

## Steps

1. State the **question** the model must answer.
2. Draw the system boundary; list inputs and outputs.
3. List **assumptions**.
4. Write the equations.
5. Solve or simulate.
6. **Verify** (are the equations solved correctly?) and **validate** (do they match reality?).
7. Use it to decide, and record the limits.

## Model 1: CO2 in a classroom

**Question:** how fast does a full room cross 1000 ppm, and how much fresh air holds it there?

**Assumptions:** air is well mixed; occupants and ventilation are constant; outdoor level $C_o$ is constant.

CO2 mass balance, with $C$ as a volume fraction, room volume $V$, fresh air flow $Q$, $N$ people each producing $G$:

$$V\frac{dC}{dt} = N G - Q\,(C - C_o)$$

Rate of storage = generation inside - net removal by ventilation.

**Solution.** At steady state $dC/dt = 0$:

$$C_{ss} = C_o + \frac{NG}{Q}$$

Let $u = C - C_{ss}$. Then $du/dt = -(Q/V)\,u$, so $u(t) = u(0)e^{-Qt/V}$:

$$C(t) = C_{ss} - (C_{ss} - C_0)\,e^{-Qt/V}$$

The time to reach a level $C^*$ is

$$t^* = \frac{V}{Q}\ln\frac{C_{ss} - C_0}{C_{ss} - C^*}$$

The rate $Q/V$ per hour is the **air changes per hour** (ACH).

**Assumed values:** $V = 180$ m³, $N = 40$, $G = 0.0052$ L/s per seated person, $C_o = C_0 = 420$ ppm.

## Worked example 1: closed windows

With 0.5 ACH: $Q = 0.5 \times 180 \times 1000 / 3600 = 25$ L/s.

$$C_{ss} = 420 + \frac{40 \times 0.0052}{25}\times 10^6 = 420 + 8320 = 8740 \text{ ppm}$$

$V/Q = 180000/25 = 7200$ s, so

$$t^* = 7200 \ln\frac{8320}{8740-1000} = 7200\ln(1.0749) = 520 \text{ s} \approx 8.7 \text{ min}$$

The alert level is reached **within the first ten minutes** of a class. So the product is needed, and a few minutes of alert delay is acceptable compared with a 50 minute period.

**Ventilation needed to stay at 1000 ppm:**

$$Q = \frac{NG}{(1000-420)\times10^{-6}} = \frac{0.208}{580\times 10^{-6}} = 359 \text{ L/s}$$

That is about 9 L/s per person, or 7.2 ACH.

## Simulating it

Euler's method steps forward: $C_{k+1} = C_k + \Delta t\,\dfrac{NG - Q(C_k - C_o)}{V}$.

```python
import math
V, N, G, Co = 180_000.0, 40, 0.0052, 420.0      # litres, people, L/s, ppm

def simulate(ach, minutes, dt=10.0):
    Q = ach * V / 3600.0
    C, t = Co, 0.0
    while t < minutes * 60 - 1e-9:
        C += dt * (N * G * 1e6 - Q * (C - Co)) / V
        t += dt
    return C, Q

for ach in (0.5, 2, 4):
    C_num, Q = simulate(ach, 30)
    Css = Co + N * G * 1e6 / Q
    exact = Css - (Css - Co) * math.exp(-Q * 1800 / V)
    t_star = V / Q * math.log((Css - Co) / (Css - 1000)) / 60
    print(f"ACH {ach}: Css {Css:6.0f}  C(30 min) euler {C_num:6.1f} "
          f"exact {exact:6.1f}  reaches 1000 at {t_star:5.2f} min")
```

```text
ACH 0.5: Css   8740  C(30 min) euler 2261.5 exact 2260.4  reaches 1000 at  8.67 min
ACH 2: Css   2500  C(30 min) euler 1736.9 exact 1734.8  reaches 1000 at  9.81 min
ACH 4: Css   1460  C(30 min) euler 1320.8 exact 1319.3  reaches 1000 at 12.24 min
```

The small gap between Euler and exact values is **discretisation error**. Halving the step roughly halves it. This comparison is a **verification** of the code.

## Estimating a parameter from data

After people leave, $G = 0$ and $C - C_o$ decays as $e^{-(Q/V)t}$. So $\ln(C - C_o)$ against $t$ is a straight line with slope $-Q/V$.

### Worked example 2: decay test (invented readings)

| $t$ (min) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $C$ (ppm) | 1800 | 1560 | 1370 | 1205 | 1085 | 965 | 880 |
| $\ln(C-420)$ | 7.230 | 7.039 | 6.856 | 6.666 | 6.500 | 6.301 | 6.131 |

```python
import numpy as np
from scipy import stats
t = np.array([0, 5, 10, 15, 20, 25, 30])
C = np.array([1800, 1560, 1370, 1205, 1085, 965, 880])
fit = stats.linregress(t, np.log(C - 420))
print(f"slope {fit.slope:.4f} per min, intercept {fit.intercept:.3f}")
print(f"R squared {fit.rvalue**2:.4f}, ACH {-fit.slope * 60:.2f}")
```

```text
slope -0.0366 per min, intercept 7.224
R squared 0.9997, ACH 2.20
```

The room has about **2.2 air changes per hour** in that condition. The model now has a measured input instead of a guess.

## Model 2: power budget

Average current of a duty-cycled device:

$$I_{avg} = I_{sleep} + I_{led} + \frac{I_{meas}\,t_{meas}}{T}, \qquad \text{life (h)} = \frac{\text{usable mAh}}{I_{avg}}$$

Assumed: $I_{sleep} = 0.15$ mA, $I_{meas} = 20$ mA for $t_{meas} = 5$ s every $T$ seconds, cell 2600 mAh with 80% usable and 85% regulator efficiency, giving $2600 \times 0.8 \times 0.85 = 1768$ mAh.

| $T$ (s) | $I_{led}$ (mA) | $I_{avg}$ (mA) | Life (days) | Meets 30 days? |
| :---: | :---: | :---: | :---: | :---: |
| 60 | 1.0 | 2.817 | 26.2 | No |
| 120 | 1.0 | 1.983 | 37.1 | Yes, but slow to alert |
| 60 | 0.3 | 2.117 | 34.8 | Yes |

> [!WARNING]
> Real current draw depends on the sensor, its warm-up and its averaging needs. Some NDIR sensors cannot be powered down between readings without losing accuracy. Check the datasheet and **measure**.

## Sensitivity and limits

Change one input at a time and see which matters. Here the measurement term $100/T$ dominates, so the sensor's measurement energy is the first thing to reduce.

The room model ignores imperfect mixing, so the sensor's **position** matters: not next to a window, not in front of someone's breath.

## Common mistakes

- Mixing units (L/s with m³, ppm with fractions).
- Trusting a simulation that was never compared with a hand calculation or a measurement.
- Adding detail that does not change the decision.
- Hiding assumptions.
- Quoting six decimals from inputs known to 20%.

## Exam notes

**Memorise**

- $V\,dC/dt = NG - Q(C - C_o)$ and its exponential solution.
- $C_{ss} = C_o + NG/Q$, time constant $V/Q$.
- $I_{avg} = I_{sleep} + I_{led} + I_{meas}t_{meas}/T$.
- Verification: solved right. Validation: right model.

**Likely review and viva questions**

1. **What assumptions does your model make?**
   - List them and say which is weakest.
2. **How did you validate it?**
   - Comparison with measurement, with the size of the disagreement.
3. **What is the time constant of the room at 2 ACH?**
   - $V/Q = 1/2$ hour = 30 minutes.
4. **Why simulate if an exact solution exists?**
   - To check the code, then extend to changing occupancy where no simple solution exists.
5. **Which parameter is most sensitive?**
   - Answer from a one-at-a-time or designed study.
