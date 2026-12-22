---
title: "Concept Generation and Selection"
summary: "Generating alternative designs, screening them with must-haves, a weighted decision matrix, sensitivity analysis and a Pugh matrix."
---

# Concept Generation and Selection

A **concept** is one possible way of solving the problem, described well enough to compare: what it senses, how it decides, what it moves, what powers it.

Do not build your first idea. Produce several, then choose with reasons you can show a reviewer.

---

## 1. Generating concepts

- **Split the function** into parts, then list options for each.
- Let each member sketch alone first, then pool the ideas.
- Include a very simple option and a "do what people do now" option.

| Function | Options |
| :--- | :--- |
| Decide when to water | Fixed timer, soil probe, weather forecast, no decision (wick) |
| Move water | Gravity, small pump |
| Power | Mains adapter, battery, battery with solar |
| Report | Nothing, LED, local log, cloud |

Four concepts for the DripMate example:

| Concept | Description |
| :--- | :--- |
| C1 | Timer opens a valve at fixed times |
| C2 | Soil moisture probe, microcontroller, valve, solar battery |
| C3 | Cloud service uses the weather forecast to set watering |
| C4 | Wicks draw water from a container, filled by hand |

---

## 2. Screen first, then score

1. **Must-haves (pass or fail):** a concept failing any of these is out, however high it scores.
2. **Weighted scoring:** rank the survivors.

Weights must be fixed **before** scoring, and scores need a one-line reason each.

### Worked example 1: the weighted decision matrix

| Criterion | Weight | C1 | C2 | C3 | C4 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Water saving | 0.30 | 2 | 4 | 4 | 3 |
| Cost | 0.25 | 4 | 3 | 2 | 5 |
| Buildable in time | 0.20 | 5 | 4 | 2 | 5 |
| Reliability | 0.15 | 4 | 3 | 2 | 4 |
| Team scope | 0.10 | 2 | 5 | 4 | 1 |

(5 is best. For cost, 5 means cheapest.)

```python
# Weighted decision matrix for the DripMate example, with a sensitivity check.
criteria = ["water saving", "cost", "buildable", "reliability", "team scope"]
weights  = [0.30, 0.25, 0.20, 0.15, 0.10]
concepts = {
    "C1 timer + valve":            [2, 4, 5, 4, 2],
    "C2 moisture sensor + solar":  [4, 3, 4, 3, 5],
    "C3 weather-forecast cloud":   [4, 2, 2, 2, 4],
    "C4 manual wick system":       [3, 5, 5, 4, 1],
}

def total(w, s):
    return sum(a*b for a, b in zip(w, s))

for name, s in concepts.items():
    parts = " + ".join(f"{w:.2f}x{x}" for w, x in zip(weights, s))
    print(f"{name:28} {parts} = {total(weights, s):.2f}")

# Must-haves are checked first: acts on measured soil moisture AND
# needs real work from at least three disciplines.
passes = {"C1 timer + valve": False, "C2 moisture sensor + solar": True,
          "C3 weather-forecast cloud": True, "C4 manual wick system": False}
print("\nPass the must-haves:", ", ".join(n[:2] for n in concepts if passes[n]))

print("\nSensitivity: move one weight by +/-0.10, rescale the rest")
for i, c in enumerate(criteria):
    for d in (-0.10, +0.10):
        new = weights[i] + d
        if new < 0:
            continue
        scale = (1 - new) / (1 - weights[i])
        w = [new if j == i else v*scale for j, v in enumerate(weights)]
        ranked = sorted(concepts, key=lambda n: -total(w, concepts[n]))
        a, b = ranked[0], ranked[1]
        ok = [n for n in ranked if passes[n]][0]
        print(f"{c:13}{d:+.2f}: {a[:2]} {total(w, concepts[a]):.2f}"
              f"  then {b[:2]} {total(w, concepts[b]):.2f}"
              f"  | best that passes: {ok[:2]}")
```

Output:

```text
C1 timer + valve             0.30x2 + 0.25x4 + 0.20x5 + 0.15x4 + 0.10x2 = 3.40
C2 moisture sensor + solar   0.30x4 + 0.25x3 + 0.20x4 + 0.15x3 + 0.10x5 = 3.70
C3 weather-forecast cloud    0.30x4 + 0.25x2 + 0.20x2 + 0.15x2 + 0.10x4 = 2.80
C4 manual wick system        0.30x3 + 0.25x5 + 0.20x5 + 0.15x4 + 0.10x1 = 3.85

Pass the must-haves: C2, C3

Sensitivity: move one weight by +/-0.10, rescale the rest
water saving -0.10: C4 3.97  then C2 3.66  | best that passes: C2
water saving +0.10: C2 3.74  then C4 3.73  | best that passes: C2
cost         -0.10: C2 3.79  then C4 3.70  | best that passes: C2
cost         +0.10: C4 4.00  then C2 3.61  | best that passes: C2
buildable    -0.10: C4 3.71  then C2 3.66  | best that passes: C2
buildable    +0.10: C4 3.99  then C2 3.74  | best that passes: C2
reliability  -0.10: C4 3.83  then C2 3.78  | best that passes: C2
reliability  +0.10: C4 3.87  then C2 3.62  | best that passes: C2
team scope   -0.10: C4 4.17  then C1 3.56  | best that passes: C2
team scope   +0.10: C2 3.84  then C4 3.53  | best that passes: C2
```

**What this tells us**

- On raw totals the **wick system C4 wins** (3.85 against 3.70). That is an honest result: it is cheap and reliable.
- C4 does not act on measured moisture and gives three disciplines little to do, so it **fails the must-haves**. So does the timer C1.
- Among the survivors, C2 (3.70) is well ahead of C3 (2.80), and stays the best passing concept in every sensitivity case.
- The team therefore picks **C2**, and writes in the report that a wick is the better choice for someone who only wants cheap watering.

> [!WARNING]
> Never edit scores or weights until your favourite wins. A reviewer can spot it, and it is a form of falsifying your reasoning.

---

## 3. Sensitivity analysis

**Sensitivity analysis** asks whether the winner changes when an uncertain weight changes. To move weight $k$ to $w_k'$ and keep the total at 1, rescale all the others:

$$w_j' = w_j \times \frac{1 - w_k'}{1 - w_k}, \qquad j \ne k$$

For example, raising water saving from 0.30 to 0.40 multiplies every other weight by $0.60/0.70$.

In the full set, C2 and C4 swap places when weights move by 0.10, so the raw ranking is **not robust**. Say so. The must-have screen, not a 0.15 point gap, is what decides.

---

## 4. Pugh matrix

A **Pugh matrix** compares each concept with one **datum** (a reference design) using better (+1), same (0) or worse (-1). It needs no weights and is useful early, when numbers are guesses.

### Worked example 2: timer as datum

| Criterion | C2 | C3 | C4 |
| :--- | :---: | :---: | :---: |
| Water saving | +1 | +1 | +1 |
| Cost | -1 | -1 | +1 |
| Buildable | -1 | -1 | 0 |
| Reliability | -1 | -1 | 0 |
| Team scope | +1 | +1 | -1 |

```python
# Pugh matrix: compare each concept with a datum (C1, the timer)
# using +1 (better), 0 (same), -1 (worse).
criteria = ["water saving", "cost", "buildable", "reliability", "team scope"]
scores = {
    "C2": [+1, -1, -1, -1, +1],
    "C3": [+1, -1, -1, -1, +1],
    "C4": [+1, +1,  0,  0, -1],
}
for name, s in scores.items():
    print(f"{name}: plus={s.count(1)} same={s.count(0)} "
          f"minus={s.count(-1)} net={sum(s):+d}")
```

Output:

```text
C2: plus=2 same=0 minus=3 net=-1
C3: plus=2 same=0 minus=3 net=-1
C4: plus=2 same=2 minus=1 net=+1
```

The useful output is the list of **minus signs**: C2 loses on cost, build effort and reliability. These become the risks to work on.

---

## 5. Recording risks of the chosen concept

| Risk | Likelihood | Effect | Action |
| :--- | :---: | :---: | :--- |
| Probe reads differently in another soil | High | High | Calibrate in the actual soil |
| Valve does not open at low water pressure | Medium | High | Buy a **direct-acting** valve, test it in week one |
| Water enters the enclosure | Medium | High | Cable glands, mount above splash height |
| Parts arrive late | Medium | Medium | Order early, list a second supplier |

> [!TIP]
> Many solenoid valves are pilot operated and need a minimum pressure that a terrace tank may not give. Read the datasheet for "0 bar" or "direct acting" operation before buying.

---

## 6. Common mistakes

- Comparing only your idea with obviously bad alternatives.
- Choosing weights after seeing scores.
- Mixing must-haves into the weighted sum, so a failing design can still win.
- Treating a small score difference as proof.

---

## Exam notes

**Memorise**

- Order: generate, screen with must-haves, score, check sensitivity, record risks.
- Decision matrix: $S=\sum w_i s_i$, $\sum w_i = 1$.
- Pugh: datum, +1, 0, -1, no weights.

**Likely review and viva questions**

1. *Why this concept?* It passes the must-haves and has the highest score among those that do.
2. *Did any concept score higher?* Yes in the example, C4; explain why it was screened out.
3. *How were weights chosen?* From user needs and course constraints, fixed before scoring.
4. *What are the weaknesses of your choice?* The Pugh minus signs: cost, effort, reliability.
5. *Decision matrix against Pugh matrix?* Weighted numeric scores against simple comparison with a datum.
