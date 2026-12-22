---
title: "Test Planning, Verification and Validation"
summary: "Verification versus validation, test methods, writing test cases, test levels, sample size and recording results."
---

# Test Planning, Verification and Validation

## The idea in plain language

Testing is how you replace "we think it works" with evidence. Plan the tests **when you write the specifications**, not the week before the review.

| Term | Question | Compared against |
| :--- | :--- | :--- |
| **Verification** | Did we build the product right? | Specifications |
| **Validation** | Did we build the right product? | User needs in real use |

A unit can pass every specification and still fail validation, for example if nobody opens a window when it turns red.

## Methods of verification

| Method | What it means | Example |
| :--- | :--- | :--- |
| Inspection | Look or measure a physical property | No mains wiring inside |
| Analysis | Calculate or simulate | Thermal estimate |
| Demonstration | Operate and observe pass or fail | State changes from green to red |
| Test | Measure under controlled conditions | CO2 error against a reference |

## Levels of testing

```mermaid
flowchart LR
  U["Component tests"] --> I["Integration tests"]
  I --> S["System tests"]
  S --> A["User acceptance in a real room"]
```

## What a test case must contain

1. ID and the requirement it verifies.
2. Equipment and its calibration state.
3. Setup and environment (temperature, humidity).
4. Steps that another person can repeat.
5. **Pass criterion written before the test**.
6. Number of samples and repeats.
7. Safety precautions.
8. Results, date, tester, version of hardware and software.

## Worked example 1: the AirCue test plan

| ID | Requirement | Method | Pass criterion | Samples |
| :--- | :--- | :--- | :--- | :--- |
| T1 | Error at most 75 ppm | Test against reference meter | Every validation point within 75 ppm | 1 unit, 5 levels |
| T2 | Alert within 180 s | Test with step change in a chamber | Every run within 180 s | 6 runs |
| T3 | Battery at least 30 days | Test average current, then analysis | Computed life at least 30 days | 24 h log |
| T4 | Mount within 5 min, no drilling | Demonstration with new users | Every user within 5 min | 5 users |
| T5 | Parts cost at most ₹3500 | Inspection of bill of materials | Total at most 3500 | 1 list |
| T6 | Readable at 8 m | Test with observers | At least 9 of 10 read correctly | 10 observers |

**T3 worked:** suppose the measured average current is 2.3 mA (invented). Life $= 1768 / 2.3 = 769$ h $= 32.0$ days. **Pass**, though the model predicted 34.8 days. Report both and explain the difference (for example, regulator losses).

## Controlling a test

- **Independent variable:** what you change. **Dependent:** what you measure. **Controlled:** what you hold fixed.
- **Randomise** the order so drift does not look like an effect.
- **Repeat** to estimate variation.
- Use a **reference** instrument that is clearly better than the device under test, and state its uncertainty.

## Boundary and failure testing

Test at limits, not only in comfortable conditions: low battery, high humidity, sensor unplugged, restart during a reading, reading outside the range. The unit should fail **safely and visibly**, for instance a distinct fault blink and never a false green.

## Sample size for a pass rate

If $n$ units or trials are all tested with **zero failures**, then to claim reliability $R$ with confidence $C$:

$$R^n \le 1 - C \quad\Rightarrow\quad n \ge \frac{\ln(1-C)}{\ln R}$$

Reason: if the true success probability were only $R$, the chance of $n$ successes in a row would be $R^n$; we want that chance to be small.

## Worked example 2

To claim 90% reliability with 90% confidence: $n \ge \ln 0.10 / \ln 0.90 = 21.85$, so **22** successful trials with no failure.

| Reliability | Confidence | Trials needed |
| :---: | :---: | :---: |
| 0.90 | 0.90 | 22 |
| 0.90 | 0.95 | 29 |
| 0.95 | 0.95 | 59 |

So "it worked 5 times" shows very little: $0.9^5 = 0.59$.

```python
import math
for R, C in [(0.90, 0.90), (0.90, 0.95), (0.95, 0.95)]:
    n = math.log(1 - C) / math.log(R)
    print(f"R={R} C={C}: n >= {n:.2f} -> {math.ceil(n)}")
print("chance of 5 passes if R is 0.9:", round(0.9 ** 5, 3))
```

```text
R=0.9 C=0.9: n >= 21.85 -> 22
R=0.9 C=0.95: n >= 28.43 -> 29
R=0.95 C=0.95: n >= 58.40 -> 59
chance of 5 passes if R is 0.9: 0.59
```

## Recording and acting on results

| ID | Result | Status | Action |
| :--- | :--- | :---: | :--- |
| T1 | Largest error 9.7 ppm against reference | Pass | State reference uncertainty |
| T2 | Invented first run: 215 s | **Fail** | Redesign enclosure, retest |

- Keep failed results. They justify the redesign.
- After a change, run **regression tests** on things that used to pass.

## User trials

- Get consent; explain the device and that data is anonymous.
- Observe whether people actually act on the signal.
- Do not test on anyone who could be harmed by a fault, and do not make health claims the data cannot support.

## Common mistakes

- Choosing the pass criterion after seeing the data.
- Testing only the happy path.
- One reading reported as "the accuracy".
- Using the calibration data again to claim accuracy. Validation points must be **new**.
- Not recording firmware version, so results cannot be reproduced.

## Exam notes

**Memorise**

- Verification: against specifications. Validation: against user needs.
- Inspection, analysis, demonstration, test.
- Test case fields. Regression testing.
- $n \ge \ln(1-C)/\ln R$ for zero failures.

**Likely review and viva questions**

1. **Verification versus validation, with your example.**
   - Meter comparison is verification; a classroom trial is validation.
2. **What was your pass criterion and when did you set it?**
   - Before testing, taken from the specification.
3. **How many times did you test and why?**
   - Tie the number to variation or the confidence wanted.
4. **What happens when your system fails?**
   - Describe the safe state and fault indication.
5. **Trials for 90% reliability at 90% confidence, no failures?**
   - 22.
