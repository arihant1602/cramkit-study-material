---
title: "Power Electronics and Industrial Drives"
summary: "Power semiconductor switches, the four converter types, and qualitative operation and applications of electrical drives."
---

# Power Electronics and Industrial Drives

**Power electronics** controls and converts electrical power using semiconductor **switches**. A switch that is fully on has nearly no voltage across it, and fully off has nearly no current, so it wastes very little power. That is why it replaces resistor-based control.

## 1. Power semiconductor devices

| Device | Control | Turn off | Speed | Typical use |
| :--- | :--- | :--- | :--- | :--- |
| Power diode | None | Reverse voltage | Fast to moderate | Rectifiers |
| SCR (thyristor) | Gate pulse turns on | Current must fall below holding value | Slow | High power rectifiers, AC control |
| TRIAC | Gate, both directions | Current zero | Slow | Fan regulators, light dimmers |
| Power BJT | Base current | Remove base current | Moderate | Older converters |
| Power MOSFET | Gate voltage | Remove gate voltage | Very fast | Low voltage, high frequency (SMPS) |
| IGBT | Gate voltage | Remove gate voltage | Fast | Motor drives, traction, EVs |
| GTO | Gate pulse on and off | Negative gate pulse | Slow | Very high power |

## 2. The four conversions

| Converter | From to | Also called | Example |
| :--- | :--- | :--- | :--- |
| AC to DC | Fixed AC to DC | Rectifier | Phone charger front end |
| DC to DC | DC to different DC | Chopper | Buck or boost regulator |
| DC to AC | DC to variable AC | Inverter | UPS, solar inverter, VFD |
| AC to AC | AC to AC | AC voltage controller, cycloconverter | Dimmer |

```mermaid
flowchart LR
    AC1["AC supply"] --> R["Rectifier"] --> DC["DC link"] --> I["Inverter"] --> M["Motor: variable V and f"]
    DC --> CH["Chopper"] --> D["DC motor"]
```

## 3. DC to DC converters

A switch is turned on and off rapidly. **Duty cycle** $D = t_{on}/T$.

| Converter | Ideal output | |
| :--- | :--- | :--- |
| Buck | $V_o = DV_s$ | Steps down |
| Boost | $V_o = V_s/(1-D)$ | Steps up |
| Buck-boost | $\lvert V_o\rvert = DV_s/(1-D)$ | Either, inverted |

```text
  Buck converter
        switch      x     L
 +-------/ ---------+---UUUUU------+------+
 |                  |              |      |
(Vs)              diode           === C   load
 |             (cathode at x)      |      |
 +------------------+--------------+------+
```

### Worked example 1: PMDC motor speed control with a buck converter

$V_s = 24$ V, load resistance 10 ohm (ideal, continuous conduction).

| $D$ | $V_o$ | Current |
| :---: | ---: | ---: |
| 0.25 | 6 V | 0.6 A |
| 0.50 | 12 V | 1.2 A |
| 0.75 | 18 V | 1.8 A |

A motor's speed rises roughly in proportion to the average voltage, so $D$ sets the speed.

### Worked example 2: boost

12 V input with $D = 0.6$ gives $V_o = 12/0.4 = 30$ V.

## 4. Controlled rectification

Replacing diodes by SCRs lets us delay the turn-on by a **firing angle** $\alpha$. For a single phase full converter with continuous current:

$$V_{dc} = \frac{2V_m}{\pi}\cos\alpha$$

### Worked example 3 (230 V RMS, $V_m = 325.3$ V)

| $\alpha$ | 0 | 30 | 60 | 90 |
| :--- | ---: | ---: | ---: | ---: |
| $V_{dc}$ (V) | 207.1 | 179.3 | 103.5 | 0 |

## 5. Electrical drives

An **electric drive** is a system that controls the motion of a machine: source, power converter, motor, load, sensors and controller.

```mermaid
flowchart LR
    S["Power source"] --> P["Power converter"] --> M["Motor"] --> L["Load"]
    L --> F["Sensors: speed, current, position"]
    F --> C["Controller"]
    C --> P
```

### Kinds of drive

| By arrangement | Meaning |
| :--- | :--- |
| Group drive | One motor turns many machines through a shaft |
| Individual drive | One motor per machine |
| Multi-motor drive | Separate motors for each motion of one machine |

| By motor | Converter | Strength |
| :--- | :--- | :--- |
| DC drive | Controlled rectifier or chopper | Simple, smooth control |
| Induction motor drive | Inverter with V/f control (VFD) | Rugged motor, energy saving |
| BLDC or PMSM drive | Inverter with position feedback | High efficiency, precise |
| Stepper or servo | Pulse or closed loop driver | Accurate positioning |

**Four quadrant operation:** forward motoring, forward braking, reverse motoring, reverse braking. **Regenerative braking** returns energy to the supply.

### Industrial applications

| Application | Typical drive | Why |
| :--- | :--- | :--- |
| Pumps, fans | VFD with induction motor | Flow control by speed saves large energy |
| Conveyors | Induction motor with VFD or soft starter | Smooth start |
| Lifts and cranes | Regenerative AC drive | High torque, braking |
| Electric vehicles | PMSM, BLDC or induction with inverter | Efficiency, wide speed range |
| Rolling mills | Large AC or DC drive | Precise speed and torque |
| CNC and robots | Servo drives | Accurate position |

For a centrifugal fan or pump, power varies roughly as speed cubed. Running at 80% speed needs about $0.8^3 = 0.512$, roughly half the power. This is the main reason VFDs save energy (the law is ideal; static head reduces the saving in pumps).

## 6. Common mistakes

- Calling an inverter a converter from AC to DC. It is DC to AC.
- Thinking an SCR can be turned off by removing the gate signal.
- Using $V_o = DV_s$ for a boost converter.
- Ignoring that switching creates harmonics, which need filtering.

## Exam notes

**Memorise:** the four converter types, buck and boost formulas, drive block diagram, two applications each.

**Likely questions**

1. **What is a chopper?** A DC to DC converter using a high speed switch.
2. **Why are power electronic converters efficient?** Devices operate only fully on or off.
3. **Which device in an EV inverter?** Commonly IGBT or SiC MOSFET.
4. **Define duty cycle.** On time divided by switching period.
5. **Advantages of an electric drive?** Controllable, clean, efficient, easy to start, brake and automate.
