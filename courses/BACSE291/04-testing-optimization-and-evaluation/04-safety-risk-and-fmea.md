---
title: "Safety Evaluation, Hazards and FMEA"
summary: "Hazard identification, risk assessment, the hierarchy of controls, failure mode and effects analysis, standards and design ethics."
---

# Safety Evaluation, Hazards and FMEA

## The idea in plain language

Ask early: **how could this hurt someone or fail badly?** Then change the design so it cannot, or is very unlikely to.

| Term | Meaning |
| :--- | :--- |
| Hazard | Source of possible harm (a lithium cell) |
| Risk | Combination of how likely and how severe the harm is |
| Failure mode | The way something fails |
| Effect | What the failure causes |
| Cause | Why it happens |

## Hierarchy of controls (strongest first)

1. **Eliminate** the hazard (no mains voltage inside).
2. **Substitute** something safer.
3. **Engineering control** (protection circuit, fuse, guard).
4. **Administrative control** (instructions, labels, training).
5. **Protective equipment**.

A warning label is weak. Design the hazard out first.

## Hazard checklist for a student product

| Area | Questions | AirCue |
| :--- | :--- | :--- |
| Electrical | Shock, short circuit? | Low voltage only; fuse or protection on cell |
| Thermal | Overheating, fire? | Lithium cell charging |
| Mechanical | Falling, sharp edges? | Wall mounting, rounded corners |
| Chemical | Leaks, fumes? | Cell damage, soldering during build |
| Radiation | Lasers, strong light? | LED brightness is modest |
| Software | What if it shows green wrongly? | False reassurance |
| Data and privacy | Does it record people? | No camera or microphone |

## Risk matrix

| Likelihood / Severity | Minor | Serious | Critical |
| :--- | :---: | :---: | :---: |
| Frequent | Medium | High | High |
| Occasional | Low | Medium | High |
| Rare | Low | Low | Medium |

## FMEA step by step

1. List components or functions.
2. For each, list failure modes, effects and causes.
3. Rate 1 to 10: **S** severity, **O** occurrence, **D** detection (10 means very **hard** to detect).
4. Compute the **risk priority number**: $RPN = S \times O \times D$ (range 1 to 1000).
5. Act on the worst, then rate again.

## Worked example 1: FMEA for AirCue (ratings invented)

| Failure mode | Effect | Cause | S | O | D | RPN |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| Sensor drifts low | False green | Ageing, no recalibration | 6 | 6 | 7 | 252 |
| Firmware hangs | State frozen | Bug, supply dip | 7 | 4 | 8 | 224 |
| Vent blocked | Slow or wrong reading | Poster, dust | 6 | 5 | 7 | 210 |
| Cell short circuit | Heat, fire | Damaged cell or wiring | 10 | 2 | 6 | 120 |
| Unit falls | Injury | Weak adhesive | 8 | 3 | 4 | 96 |
| LED fails | No signal | Component fault | 5 | 2 | 3 | 30 |

## Worked example 2: actions and new ratings

| Failure mode | Action | S | O | D | New RPN |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Sensor drift | Periodic calibration reminder and outdoor air check | 6 | 6 | 3 | 108 |
| Firmware hang | Watchdog timer and heartbeat blink | 7 | 4 | 2 | 56 |
| Vent blocked | Vents on two sides, label | 6 | 3 | 4 | 72 |
| Cell short | Protected cell, fuse, strain relief | 10 | 1 | 4 | 40 |

Severity usually stays the same: a fire is as bad as before. Actions mainly lower occurrence or improve detection.

> [!IMPORTANT]
> RPN is a rough ranking: the ratings are ordinal, and very different risks can give the same product. **Examine every high severity item (9 or 10) regardless of RPN.** By RPN alone the cell short ranks only fourth, yet it is the most dangerous.

## Fault tree (top down view)

FMEA works upward from parts. A **fault tree** works downward from an unwanted event.

```mermaid
flowchart TD
  T["False green indication"] --> O{"OR"}
  O --> A["Sensor drift"]
  O --> B["Firmware frozen"]
  O --> C["Vent blocked"]
```

For independent basic events with probabilities $p_i$, an OR gate gives $1 - \prod(1 - p_i)$ and an AND gate gives $\prod p_i$. With assumed yearly probabilities 0.05, 0.02 and 0.03:

$$P = 1 - (0.95)(0.98)(0.97) = 1 - 0.90307 = 0.0969$$

## Standards and rules to check

| Topic | Examples |
| :--- | :--- |
| Electronic equipment safety | IEC 62368-1 |
| Lithium cell safety | IEC 62133-2 and the matching Indian standard IS 16046 (Part 2) |
| E-waste in India | E-Waste (Management) Rules, 2022 |
| Batteries in India | Battery Waste Management Rules, 2022 |

> [!WARNING]
> Standards are revised and apply differently by product. Check the current edition and whether certification (for example by BIS) is required. A student prototype is **not** certified, so do not claim compliance. Say "designed with reference to".

## Ethics

- Report test failures and limits honestly.
- Do not overstate: AirCue shows ventilation through CO2; it does **not** measure infection risk or all pollutants.
- Respect privacy and consent in trials.
- Credit others' work.

## Common mistakes

- Doing FMEA after the design is frozen.
- Listing only hardware failures and ignoring software and users.
- "Be careful" as the only control.
- Lowering ratings without any design change.
- Ignoring misuse: covering vents, charging with a wrong adapter.

## Exam notes

**Memorise**

- Hazard versus risk. Hierarchy of controls.
- $RPN = S \times O \times D$; high D means hard to detect.
- FMEA is bottom up; fault tree is top down.

**Likely review and viva questions**

1. **What is the most dangerous failure in your project?**
   - Name it by severity and show the control.
2. **Compute RPN for S=8, O=3, D=4.**
   - 96.
3. **Why is RPN alone not enough?**
   - Ordinal scales, and severe rare events can score low.
4. **Which standards apply?**
   - Name them carefully and say whether you have tested to them.
5. **How does your system behave on failure?**
   - It should show a fault, not a false safe state.
