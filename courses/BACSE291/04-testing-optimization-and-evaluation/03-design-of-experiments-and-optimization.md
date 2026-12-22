---
title: "Design of Experiments and Optimization"
summary: "Two level factorial experiments, main effects and interactions, constrained optimization and trade-offs with a worked design choice."
---

# Design of Experiments and Optimization

## The idea in plain language

**Design of experiments (DOE)** changes several factors together in a planned pattern, so that each effect and their interactions can be separated. **Optimization** then picks the best settings that respect all constraints.

Changing one factor at a time (OFAT) uses data poorly and misses **interactions**, where the effect of one factor depends on another.

## Vocabulary

| Term | Meaning |
| :--- | :--- |
| Factor | Input you set (vent area) |
| Level | A setting of a factor (small, large) |
| Response | Measured output (response time) |
| Run | One combination of levels |
| Replication | Repeating runs to estimate noise |
| Randomisation | Running in random order |

A **full factorial** with $k$ factors at two levels needs $2^k$ runs per replicate. Code the levels as $-1$ and $+1$.

$$\text{Effect} = \bar{y}_{+} - \bar{y}_{-}$$

For an interaction AB, use the sign column formed by multiplying columns A and B.

## Worked example 1: the enclosure experiment (invented data)

Response: time (s) for the unit to reach 90% of a step change. Lower is better.

| Factor | $-1$ | $+1$ |
| :--- | :--- | :--- |
| A vent area | Small | Large |
| B sensor position | Deep inside | Next to vent |
| C dust membrane | Absent | Present |

| Run | A | B | C | Replicate 1 | Replicate 2 | Mean |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | -1 | -1 | -1 | 178 | 184 | 181 |
| 2 | +1 | -1 | -1 | 150 | 146 | 148 |
| 3 | -1 | +1 | -1 | 139 | 145 | 142 |
| 4 | +1 | +1 | -1 | 121 | 117 | 119 |
| 5 | -1 | -1 | +1 | 216 | 208 | 212 |
| 6 | +1 | -1 | +1 | 176 | 180 | 178 |
| 7 | -1 | +1 | +1 | 168 | 174 | 171 |
| 8 | +1 | +1 | +1 | 148 | 142 | 145 |

**Main effect of A by hand:**

- Mean at A = +1: $(148 + 119 + 178 + 145)/4 = 147.5$.
- Mean at A = -1: $(181 + 142 + 212 + 171)/4 = 176.5$.
- Effect $= -29$ s: the large vent is 29 s faster on average.

```python
import numpy as np
from scipy import stats
levels = np.array([[-1,-1,-1],[1,-1,-1],[-1,1,-1],[1,1,-1],
                   [-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]])
y = np.array([[178,184],[150,146],[139,145],[121,117],
              [216,208],[176,180],[168,174],[148,142]], dtype=float)
means = y.mean(axis=1)
A, B, C = levels.T
terms = {"A": A, "B": B, "C": C, "AB": A*B, "AC": A*C, "BC": B*C, "ABC": A*B*C}
mse = ((y - means[:, None]) ** 2).sum() / 8      # 8 error degrees of freedom
print(f"grand mean {means.mean():.1f}, error mean square {mse:.1f}")
for name, col in terms.items():
    effect = (col * means).sum() / 4
    ss = 4 * effect ** 2                          # 16 runs: SS = N*effect^2/4
    F = ss / mse
    print(f"{name:3s} effect {effect:6.1f}  SS {ss:6.0f}  F {F:6.1f}  "
          f"p {stats.f.sf(F, 1, 8):.3f}")
```

```text
grand mean 162.0, error mean square 16.0
A   effect  -29.0  SS   3364  F  210.2  p 0.000
B   effect  -35.5  SS   5041  F  315.1  p 0.000
C   effect   29.0  SS   3364  F  210.2  p 0.000
AB  effect    4.5  SS     81  F    5.1  p 0.055
AC  effect   -1.0  SS      4  F    0.2  p 0.631
BC  effect   -1.5  SS      9  F    0.6  p 0.475
ABC effect   -0.5  SS      1  F    0.1  p 0.809
```

**Conclusions**

- A, B and C are large and clearly significant. B (sensor near the vent) is the strongest.
- AB is small (4.5 s) with $p \approx 0.055$, just above 0.05. ABC, AC and BC are noise.
- Predicted best: A $+1$, B $+1$, C $-1$, mean **119 s**.

Predicted value from a model with main effects only: $162 - 14.5 - 17.75 - 14.5 = 115.25$ s. The measured 119 s is higher mainly because of the AB term. Always run a **confirmation test** at the chosen setting.

## Larger problems

| Design | Use |
| :--- | :--- |
| Fractional factorial | Screen many factors in fewer runs, with some effects confounded |
| Taguchi orthogonal arrays | Robust design against noise |
| Response surface (3 or more levels) | Find a curved optimum |

**Robust design** chooses settings where performance barely changes with things you cannot control.

## Optimization

State it properly:

- **Decision variables:** what you may choose.
- **Objective:** what to maximise or minimise.
- **Constraints:** what must hold.

## Worked example 2: sampling interval

Variable: interval $T$ (s) and indicator current $I_{led}$. Objective: longest battery life. Constraints: life at least 30 days, worst-case alert delay at most 180 s.

Worst-case delay is taken as one interval plus the enclosure response: $T + 119$. This is a deliberately simple, conservative estimate.

$$T + 119 \le 180 \;\Rightarrow\; T \le 61 \text{ s}$$

With $I_{led} = 0.3$ mA the battery needs $I_{avg} \le 1768/720 = 2.456$ mA, so $0.45 + 100/T \le 2.456$, giving $T \ge 49.9$ s. With $I_{led} = 1.0$ mA it needs $T \ge 76.6$ s, which contradicts $T \le 61$: **infeasible**.

```python
cap = 2600 * 0.8 * 0.85
for led in (0.3, 1.0):
    for T in (30, 45, 60, 75, 90, 120):
        life = cap / (0.15 + led + 20 * 5 / T) / 24
        delay = T + 119
        ok = "feasible" if life >= 30 and delay <= 180 else ""
        print(f"led {led} mA  T {T:3d} s  life {life:5.1f} d  delay {delay} s {ok}")
```

```text
led 0.3 mA  T  30 s  life  19.5 d  delay 149 s 
led 0.3 mA  T  45 s  life  27.6 d  delay 164 s 
led 0.3 mA  T  60 s  life  34.8 d  delay 179 s feasible
led 0.3 mA  T  75 s  life  41.3 d  delay 194 s 
led 0.3 mA  T  90 s  life  47.2 d  delay 209 s 
led 0.3 mA  T 120 s  life  57.4 d  delay 239 s 
led 1.0 mA  T  30 s  life  16.4 d  delay 149 s 
led 1.0 mA  T  45 s  life  21.8 d  delay 164 s 
led 1.0 mA  T  60 s  life  26.2 d  delay 179 s 
led 1.0 mA  T  75 s  life  29.7 d  delay 194 s 
led 1.0 mA  T  90 s  life  32.6 d  delay 209 s 
led 1.0 mA  T 120 s  life  37.1 d  delay 239 s
```

**Choose** $T = 60$ s, $I_{led} = 0.3$ mA: 34.8 days, 179 s.

> [!WARNING]
> 179 s against a 180 s limit leaves no margin. A real team should seek a margin, for example by sampling faster only while CO2 is rising. It also explains why a 3-sample moving average was rejected: averaging adds delay that the budget cannot absorb.

With the membrane fitted (145 s), delay would require $T \le 35$ s, and the battery target fails. So the membrane is removed and angled louvres are used for dust, a trade-off to verify by test.

## Pareto trade-off

A design is **Pareto optimal** if no other design is better in one objective without being worse in another. Longer life and faster alert form such a frontier: the team chooses a point on it, using user priorities.

```mermaid
xychart-beta
  title "Battery life against interval (LED 0.3 mA)"
  x-axis ["30", "45", "60", "75", "90", "120"]
  y-axis "days" 0 --> 70
  line [19.5, 27.6, 34.8, 41.3, 47.2, 57.4]
```

## Common mistakes

- Varying one factor at a time and claiming an optimum.
- No replication, so noise looks like an effect.
- Running all low levels first and all high levels later.
- Optimizing an objective while forgetting a constraint.
- Skipping the confirmation run.

## Exam notes

**Memorise**

- $2^k$ runs; effect $= \bar{y}_+ - \bar{y}_-$; interaction.
- Randomise, replicate, confirm.
- Variables, objective, constraints. Pareto optimality.

**Likely review and viva questions**

1. **How many runs for a $2^4$ design with 2 replicates?**
   - 32.
2. **What is an interaction?**
   - The effect of one factor changes with the level of another.
3. **What did you optimize and under what constraints?**
   - State all three parts with numbers.
4. **Why not maximise battery life alone?**
   - It would make the alert too slow; constraints protect the other needs.
5. **Factorial versus one factor at a time?**
   - Factorial uses every run for every effect and reveals interactions.
