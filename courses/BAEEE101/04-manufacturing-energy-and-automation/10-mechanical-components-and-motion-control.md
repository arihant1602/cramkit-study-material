---
title: "Mechanical Components and Motion Control"
summary: "Shafts, bearings, gears, belts, chains, screws, cams and couplings, and open and closed loop motion control."
---

# Mechanical Components and Motion Control

A mechanical system **supports**, **transmits** and **controls** motion. A few standard components do most of this work.

## 1. Power transmission components

| Component | Function | Notes |
| :--- | :--- | :--- |
| Shaft | Carries torque | Axle carries load but no torque |
| Bearing | Supports rotation, reduces friction | Ball, roller, journal (sliding), thrust |
| Coupling | Joins two shafts | Rigid, flexible, universal joint |
| Clutch | Connects or disconnects drive | |
| Brake | Stops or holds motion | |
| Key and spline | Locks hub to shaft | |
| Flywheel | Smooths speed by storing energy | |
| Spring | Stores energy, absorbs shock | |

## 2. Gears, belts, chains

| Gear | Shaft arrangement |
| :--- | :--- |
| Spur | Parallel, straight teeth |
| Helical | Parallel, smoother and quieter, axial thrust |
| Bevel | Intersecting |
| Worm and wheel | Perpendicular, non-intersecting; large ratio, often self-locking |
| Rack and pinion | Rotary to linear |

$$\frac{N_2}{N_1} = \frac{T_1}{T_2}, \qquad \text{output torque} = \text{input torque} \times \frac{T_2}{T_1} \times \eta$$

**Belts** are quiet and cheap but can slip (timing belts do not). **Chains** give a positive drive at moderate distance.

**Cam and follower:** the cam's profile gives any desired follower motion (engine valves). **Ratchet:** one way motion. **Geneva:** intermittent indexing.

**Screws:** lead screw and ball screw convert rotation to accurate linear motion: $v = l \times N$, where $l$ is the lead.

## 3. Motion conversion

| From and to | Mechanism |
| :--- | :--- |
| Rotary to reciprocating | Slider crank, cam, Scotch yoke |
| Rotary to linear | Rack and pinion, screw |
| Rotary to oscillating | Four bar crank rocker |
| Continuous to intermittent | Geneva, ratchet |

## 4. Motion control

```mermaid
flowchart LR
    R["Desired position or speed"] --> S(("compare")) --> C["Controller"] --> D["Drive amplifier"] --> M["Motor or actuator"] --> L["Load"]
    L --> F["Sensor: encoder, potentiometer"]
    F --> S
```

| Open loop | Closed loop |
| :--- | :--- |
| No measurement | Measures and corrects |
| Stepper motor driving a printer axis | Servo motor on a robot joint |
| Simple, cheap, can lose position | Accurate, needs tuning |

**PID control:** proportional (present error), integral (accumulated error, removes offset), derivative (rate of change, damps).

| Actuator | Behaviour |
| :--- | :--- |
| Stepper motor | Moves in fixed steps (commonly 1.8 degrees) |
| Servo motor | Motor, gearbox and feedback |
| DC and BLDC motor | Continuous rotation |
| Solenoid | Short linear push |
| Pneumatic and hydraulic cylinders | Linear force |

## 5. Worked examples

### Example 1: gear pair

20 tooth gear at 1500 rpm drives a 60 tooth gear: $N_2 = 1500 \times 20/60 = 500$ rpm, direction reversed, ideal torque three times.

### Example 2: compound train

1500 rpm through 20 to 40, then 15 to 45: $1500 \times \frac{20}{40} \times \frac{15}{45} = 250$ rpm, same direction as input.

### Example 3: screw

Lead 5 mm, 600 rpm: $v = 5 \times 600/60 = 50$ mm/s.

### Example 4: stepper resolution

1.8 degree step gives 200 steps per revolution. With a 5 mm lead screw, one step moves 0.025 mm; 80 mm travel needs 3200 steps.

### Example 5: proportional control

A P controller with gain 4 and a position error of 2.5 degrees commands $4 \times 2.5 = 10$ units of drive.

## 6. Bearings and friction

| Bearing | Contact | Friction | Good for |
| :--- | :--- | :--- | :--- |
| Ball | Point | Low | High speed, light to medium load |
| Roller | Line | Low | Heavier radial load |
| Thrust | Ball or roller | Low | Axial load |
| Journal (plain) | Surface with oil film | Low when lubricated | Engine crankshafts, shock loads |

**Worked example 6: torque and power.** A shaft transmitting 2 kW at 500 rpm carries

$$T = \frac{60P}{2\pi N} = \frac{60 \times 2000}{2\pi \times 500} = 38.2\ \text{N m}$$

A 3:1 reduction with 90% efficiency delivers $38.2 \times 3 \times 0.9 = 103$ N m at 167 rpm.

## 7. Common mistakes

- Dividing teeth the wrong way round.
- Forgetting that each external gear mesh reverses direction.
- Confusing lead with pitch on multi-start screws (lead = starts x pitch).
- Calling a stepper system closed loop without a sensor.

## Exam notes

**Memorise:** gear types with shaft arrangement, ratio formula, open versus closed loop.

**Likely questions**

1. **Which gear for perpendicular non-intersecting shafts?** Worm and wheel.
2. **Why use ball screws?** Low friction and accurate positioning.
3. **Axle against shaft?** An axle does not transmit torque.
4. **What is feedback for?** To correct the difference between desired and actual motion.
5. **Belt against gear drive?** Belt suits long centre distance and absorbs shock; gears give exact ratio compactly.
