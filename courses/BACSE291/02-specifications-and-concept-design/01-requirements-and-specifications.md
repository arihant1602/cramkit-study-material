---
title: "Requirements and Specifications"
summary: "Turning needs into measurable metrics with target values, the needs-metrics matrix, benchmarking, constraints and traceability."
---

# Requirements and Specifications

## The idea in plain language

"Long battery life" cannot be tested. "At least 30 days on one charge at a 60 s sampling interval" can. Specifications turn wishes into numbers.

**Definitions**

- **Metric:** the quantity to be measured, with a unit (battery life, days).
- **Value:** the target for that metric (30 or more).
- **Specification:** metric plus value.
- **Requirement:** a statement the design must satisfy. **Constraint:** a limit that is not traded (budget cap, law, safety).

| Type | Says | Example |
| :--- | :--- | :--- |
| Functional | What it does | Shows one of three air states |
| Performance | How well | CO2 error within 75 ppm |
| Constraint | Limit that must hold | No mains voltage inside the unit |
| Interface | How it connects | Charges through a USB connector |

## A good requirement is

- **Verifiable:** there is a test with a pass or fail answer.
- **Unambiguous:** one reading only. Avoid "user friendly", "fast", "robust".
- **Solution neutral** where possible.
- **Atomic:** one requirement per line.
- **Traceable:** linked to a need above and a test below.

Writing pattern: *The unit shall [function] [value and unit] [under stated conditions].*

## Step 1: needs-metrics matrix

For each need, choose metrics that reflect it. Rate the link: 9 strong, 3 medium, 1 weak, blank none.

| Need (importance) | M1 CO2 error (ppm) | M2 response time (s) | M3 battery life (days) | M4 mounting time (min) | M5 unit cost (₹) | M6 viewing distance (m) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| N1 trust (5) | 9 | 3 | | | | |
| N2 battery (4) | | | 9 | | | |
| N3 glance (4) | | | | | | 9 |
| N4 mounting (3) | | | | 9 | | |
| N5 cost (3) | | | | | 9 | |
| N6 safety (2) | | | | | | |

> [!NOTE]
> The importance-weighted scoring below comes from Quality Function Deployment (the "house of quality"). A plain needs-metrics matrix only marks which metric serves which need.

> [!TIP]
> Review every cell. A common slip is to link a glance need to sensor accuracy, or a safety need to viewing distance, just to fill an empty row.

Safety (N6) has no metric in this set. It becomes a **constraint**, checked by a hazard analysis and inspection.

## Worked example 1: technical importance of metrics

Importance of a metric = sum over needs of (need importance x link strength).

| Metric | Calculation | Score | Share |
| :--- | :--- | :---: | :---: |
| M1 error | 5 x 9 | 45 | 24.2% |
| M2 response | 5 x 3 | 15 | 8.1% |
| M3 battery | 4 x 9 | 36 | 19.4% |
| M4 mounting | 3 x 9 | 27 | 14.5% |
| M5 cost | 3 x 9 | 27 | 14.5% |
| M6 distance | 4 x 9 | 36 | 19.4% |
| **Total** | | **186** | |

Note that 45 + 15 + 36 + 27 + 27 + 36 = 186. CO2 error gets the most engineering attention.

```python
import numpy as np
importance = np.array([5, 4, 4, 3, 3, 2])          # needs N1..N6
links = np.array([
    [9, 3, 0, 0, 0, 0],
    [0, 0, 9, 0, 0, 0],
    [0, 0, 0, 0, 0, 9],
    [0, 0, 0, 9, 0, 0],
    [0, 0, 0, 0, 9, 0],
    [0, 0, 0, 0, 0, 0],
])
score = importance @ links
for i, s in enumerate(score, 1):
    print(f"M{i}: {s:3d}  {100 * s / score.sum():5.1f}%")
print("total", score.sum())
```

```text
M1:  45   24.2%
M2:  15    8.1%
M3:  36   19.4%
M4:  27   14.5%
M5:  27   14.5%
M6:  36   19.4%
total 186
```

## Step 2: benchmarking

Record what existing products achieve on each metric, so targets are neither trivial nor impossible. Values below are **invented** for the example.

| Metric | Unit | Product X | Product Y |
| :--- | :--- | :---: | :---: |
| CO2 error | ppm | 50 | 100 |
| Battery life | days | 3 | 90 |
| Cost | ₹ | 9000 | 2200 |

## Step 3: ideal and marginal values

- **Marginal value:** the worst that is still acceptable.
- **Ideal value:** the best you hope for.

| No. | Metric | Unit | Marginal | Ideal |
| :--- | :--- | :--- | :---: | :---: |
| M1 | CO2 error, 400 to 2000 ppm | ppm | at most 75 | at most 50 |
| M2 | Time from crossing 1000 ppm to alert | s | at most 180 | at most 90 |
| M3 | Battery life per charge | days | at least 30 | at least 60 |
| M4 | Mounting time, no drilling | min | at most 5 | at most 2 |
| M5 | Unit parts cost | ₹ | at most 3500 | at most 2500 |
| M6 | Distance at which state is readable | m | at least 8 | at least 12 |

The 1000 ppm alert level is a **design choice** for this example, a commonly quoted rule of thumb, not a legal limit.

## Step 4: final specifications

After a concept is chosen and modelled, values are fixed, accepting trade-offs. A trade-off means improving one metric hurts another: faster alerts need more frequent sampling, which shortens battery life.

## Worked example 2: rewriting weak requirements

| Weak | Problem | Better |
| :--- | :--- | :--- |
| "Should be accurate" | No number, no condition | Error at most 75 ppm between 400 and 2000 ppm, at 20 to 35 °C |
| "Long battery" | No duty cycle | At least 30 days at one reading every 60 s |
| "Uses Arduino and is cheap" | Two ideas, one is a solution | Parts cost at most ₹3500 at quantity 1 |
| "Easy to install" | Not testable | An untrained adult mounts it in at most 5 minutes without drilling |

## Traceability

```mermaid
flowchart LR
  N["Need N1: trust"] --> S["Spec M1: error at most 75 ppm"]
  S --> D["Design: NDIR sensor and calibration"]
  D --> T["Test T1: compare with reference meter"]
  T --> E["Evidence: results table in report"]
```

Keep a **requirements traceability matrix**: each requirement, its source need, design element, test, and status. A requirement with no test cannot be claimed; a feature with no requirement is possibly wasted effort.

## Changing requirements

Changes are allowed but controlled: write what changed, why, who agreed and what else is affected.

## Common mistakes

- Metrics with no unit or no test condition.
- Writing the targets after testing, to match the results. This is dishonest and reviewers can tell.
- Too many requirements to test in the time available.
- Forgetting environment: temperature, humidity, light, noise.
- Confusing accuracy (closeness to truth) with precision (repeatability).

## Exam notes

**Memorise**

- Metric, value, specification, constraint.
- Qualities: verifiable, unambiguous, atomic, traceable.
- Four steps: list metrics, benchmark, set ideal and marginal, finalise.
- Importance score = sum of need importance x link strength.

**Likely review and viva questions**

1. **Give one of your specifications and how you will test it.**
   - State metric, value, condition and method.
2. **Why both ideal and marginal values?**
   - They give a target and a floor, leaving room for trade-offs.
3. **What is a needs-metrics matrix for?**
   - To check that every need is measured and every metric is justified.
4. **Accuracy versus precision?**
   - Accuracy is closeness to the true value; precision is closeness of repeated readings to each other.
5. **Did any requirement change?**
   - Explain the evidence and the approval.
