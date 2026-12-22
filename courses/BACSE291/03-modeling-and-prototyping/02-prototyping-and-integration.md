---
title: "Prototyping and System Integration"
summary: "Prototype types and purposes, product architecture and interfaces, staged integration, design for manufacture and a firmware example."
---

# Prototyping and System Integration

## The idea in plain language

A **prototype** is an approximation of the product built to **answer a question**. If you cannot state the question, do not build it yet.

## Types

| Axis | Ends | Example |
| :--- | :--- | :--- |
| Form | **Physical** to **analytical** | Breadboard vs spreadsheet model |
| Scope | **Comprehensive** to **focused** | Full working unit vs only the enclosure shape |

Common names:

| Name | Question it answers |
| :--- | :--- |
| Proof of concept | Does the principle work at all? |
| Looks-like | Is the size and appearance acceptable? |
| Works-like | Does the function work, whatever it looks like? |
| Engineering prototype | Do parts chosen for production meet specifications? |
| Pre-production | Can it be made repeatedly by the intended process? |

**Four purposes:** learning, communication, integration, milestones.

## A prototyping plan

| No. | Prototype | Question | Pass if | Week |
| :--- | :--- | :--- | :--- | :---: |
| P1 | Sensor on a development board | Can we read CO2 reliably? | Readings repeat within 30 ppm | 10 |
| P2 | Cardboard shells | Which size mounts well and is visible? | Users prefer one | 12 |
| P3 | Battery and sleep firmware | What is the real current? | Average at most 2.4 mA | 14 |
| P4 | Printed enclosure with board | Does air reach the sensor quickly? | Response within budget | 17 |
| P5 | Integrated unit | Does it meet the specifications? | All tests pass | 20 |

## Product architecture

Group functions into **chunks** (modules) and define how they connect. A **modular** architecture gives each module one job with clean interfaces. An **integral** architecture shares jobs across parts, which can be smaller or cheaper but harder to change.

```mermaid
flowchart LR
  BAT["Battery and charger"] --> REG["Regulator"]
  REG --> MCU["Controller"]
  REG --> SEN["CO2 sensor"]
  SEN -->|"serial data"| MCU
  MCU --> LED["Indicator LEDs"]
  AIR["Enclosure louvres"] --> SEN
```

### Interface table

| Interface | From, to | Specification to agree |
| :--- | :--- | :--- |
| Power | Regulator to sensor | Voltage, peak current |
| Data | Sensor to controller | Protocol, rate, error handling |
| Mechanical | Board to enclosure | Hole positions, clearances |
| Thermal | Regulator to sensor | Keep heat away from the sensor |

Most integration failures happen at interfaces, so agree them **before** members build separately.

## Integration

- **Big bang:** join everything at once. Hard to find faults.
- **Incremental:** add one module at a time and test. Preferred.

Order for AirCue: power alone, then controller, then sensor, then LEDs, then sleep mode, then enclosure.

## Build choices

| Need | Options |
| :--- | :--- |
| Circuits | Breadboard, perfboard, custom PCB |
| Parts and shells | Cardboard, foam, 3D printing, laser cutting, machining |
| Software | Stubs and simulated sensors before hardware arrives |

Keep a **design change log** and label each version.

## Design for manufacture and assembly

- Fewer parts; standard screws and connectors.
- Parts that fit only one way (mistake proofing).
- Loose tolerances wherever function allows.
- Access to the battery and programming pins.

## Worked example 1: firmware logic with hysteresis

A single threshold makes the light flicker when readings hover near it. **Hysteresis** uses one level to switch up and a lower level to switch down.

```python
def next_state(state, ppm):
    if state == "GREEN" and ppm >= 800:
        state = "AMBER"
    if state == "AMBER" and ppm >= 1000:
        return "RED"
    if state == "RED" and ppm < 950:
        state = "AMBER"
    if state == "AMBER" and ppm < 750:
        return "GREEN"
    return state

def run(readings, rule):
    state, out = "GREEN", []
    for r in readings:
        state = rule(state, r)
        out.append(state[0])
    changes = sum(a != b for a, b in zip(out, out[1:]))
    return "".join(out), changes

def plain(_, ppm):
    return "RED" if ppm >= 1000 else "AMBER" if ppm >= 800 else "GREEN"

data = [700, 790, 810, 790, 820, 990, 1005, 995, 1010, 990, 960, 940, 760, 740]
print("plain     ", *run(data, plain))
print("hysteresis", *run(data, next_state))
```

```text
plain      GGAGAARARAAAGG 8
hysteresis GGAAAARRRRRAAG 4
```

The second number is how many times the light changed. Hysteresis removes the flicker at both boundaries.

```mermaid
stateDiagram-v2
  [*] --> Green
  Green --> Amber: ppm at least 800
  Amber --> Red: ppm at least 1000
  Red --> Amber: ppm below 950
  Amber --> Green: ppm below 750
```

## Worked example 2: a tolerance stack

A board and its spacer go inside a cavity. Lengths in mm: board assembly $18.0 \pm 0.3$, spacer $5.0 \pm 0.2$, cavity $24.0 \pm 0.4$.

Nominal gap $= 24.0 - 18.0 - 5.0 = 1.0$ mm.

- **Worst case:** tolerances add: $0.3 + 0.2 + 0.4 = 0.9$. Gap from 0.1 to 1.9 mm. Always fits.
- **Root sum square** (independent, random variations): $\sqrt{0.3^2 + 0.2^2 + 0.4^2} = \sqrt{0.29} = 0.54$. Gap typically 0.46 to 1.54 mm.

Worst case is safe but demanding; RSS is realistic only if the variations are independent and centred.

## When a prototype fails

1. Reproduce the failure.
2. Change **one** thing at a time.
3. Divide the system: which module is healthy?
4. Measure; do not guess.
5. Write the cause and the fix in the notebook.

## Safety while building

- Never charge an unprotected lithium cell. Use a protection circuit.
- Ventilate when soldering and wear eye protection when cutting.
- Do not work on mains voltage unless trained and permitted.

## Common mistakes

- Making one large final prototype with no earlier learning.
- Ordering parts late. Delivery time is part of the schedule.
- Members building modules with no agreed interfaces.
- Calling a breadboard demo "validated".
- No version control for firmware.

## Exam notes

**Memorise**

- Physical versus analytical, focused versus comprehensive.
- Purposes: learning, communication, integration, milestones.
- Modular versus integral. Incremental integration.
- RSS $= \sqrt{\sum t_i^2}$; worst case $= \sum t_i$.

**Likely review and viva questions**

1. **What question did each prototype answer?**
   - Give the plan table with results.
2. **Proof of concept versus engineering prototype?**
   - The first checks the principle; the second checks near-final parts against specifications.
3. **What problem does hysteresis solve?**
   - Rapid switching when the signal is near a threshold.
4. **What failed and what did you learn?**
   - Have one real example with cause and fix.
5. **Why incremental integration?**
   - A new fault is most likely in the module just added.
