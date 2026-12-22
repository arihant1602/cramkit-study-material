---
title: "Robotics, Automation and Fluid Actuators"
summary: "Robot anatomy and configurations, types of automation, and pneumatic and hydraulic actuators with force and speed calculations."
---

# Robotics, Automation and Fluid Actuators

A **robot** is a reprogrammable machine that senses, decides and acts. The ISO definition of an industrial robot stresses that it is automatically controlled, reprogrammable, multipurpose and has three or more axes.

**Automation** is doing a process with little human help.

## 1. Parts of a robot

```mermaid
flowchart LR
    S["Sensors"] --> C["Controller"] --> A["Actuators"] --> M["Manipulator: links and joints"] --> E["End effector"]
    M --> S
```

| Part | Role |
| :--- | :--- |
| Manipulator | Arm of links and joints |
| End effector | Gripper, welding torch, spray gun |
| Actuators | Electric, pneumatic or hydraulic |
| Sensors | Position, force, vision, proximity |
| Controller and program | The brain |
| Power supply | Energy |

**Degrees of freedom:** 6 are needed to place a tool at any position (3) and orientation (3). The **work envelope** is the space it can reach.

### Configurations

| Type | Joints (R rotary, P sliding) | Envelope | Use |
| :--- | :--- | :--- | :--- |
| Cartesian | PPP | Box | 3D printers, pick and place |
| Cylindrical | RPP | Cylinder | Machine loading |
| Polar (spherical) | RRP | Partial sphere | Welding |
| SCARA | RRP (parallel axes) | Flat, kidney shaped | Fast assembly |
| Articulated | RRR plus wrist | Large | Car plants |
| Delta (parallel) | Parallel arms | Dome | Fast packing |

**Types of automation**

| Type | Feature | Suits |
| :--- | :--- | :--- |
| Fixed | Sequence set by equipment | Very high volume |
| Programmable | Reprogrammed between batches | Batch production |
| Flexible | Changes with almost no downtime | Mixed products |

### Worked example 1: two link arm

Links 0.3 m and 0.2 m, shoulder angle 30 degrees, elbow 45 degrees relative.

$$x = l_1\cos\theta_1 + l_2\cos(\theta_1+\theta_2) = 0.312\ \text{m}, \qquad y = l_1\sin\theta_1 + l_2\sin(\theta_1+\theta_2) = 0.343\ \text{m}$$

Finding $(x,y)$ from angles is **forward kinematics**; the reverse is **inverse kinematics**.

## 2. Fluid actuators

Both use **Pascal's law**: pressure in a confined fluid acts equally in all directions.

$$F = pA, \qquad v = \frac{Q}{A}, \qquad \text{Power} = pQ$$

```text
 double acting cylinder
        port A (extend)                 port B (retract)
          |                                |
   +------v--------+---+-------------------v------+
   |               | P |==========rod=============|=====> load
   |               |   |                          |
   +---------------+---+--------------------------+
```

- **Single acting:** fluid moves one way, a spring returns.
- **Double acting:** fluid drives both strokes.
- Also rotary actuators, air motors and hydraulic motors.

| System chain | Components |
| :--- | :--- |
| Pneumatic | Compressor, receiver, filter-regulator-lubricator, direction control valve, cylinder, exhaust to air |
| Hydraulic | Tank, filter, pump, relief valve, direction control valve, cylinder, return to tank |

| Point | Pneumatic | Hydraulic | Electric |
| :--- | :--- | :--- | :--- |
| Medium | Compressed air | Oil | Current |
| Typical pressure | About 5 to 8 bar | About 100 to 350 bar | none |
| Force | Low to medium | Very high | Medium |
| Speed | High | Moderate | Good |
| Precision | Low (air compresses) | Good | Best |
| Cleanliness | Clean | Leaks possible | Clean |
| Use | Grippers, packaging | Presses, excavators | Robot joints |

### Worked example 2: pneumatic cylinder

6 bar, bore 50 mm, rod 20 mm.

- Extend: $F = 6\times10^5 \times \pi(0.025)^2 = 1178$ N
- Retract (rod side area is smaller): $F = 990$ N

### Worked example 3: hydraulic cylinder

150 bar, bore 80 mm, flow 20 L/min.

- Force $= 75.4$ kN
- Speed $= 66.3$ mm/s
- Fluid power $= pQ = 5$ kW

## 3. Valves, sensors and simple automation

A **5/2 direction control valve** has 5 ports and 2 positions, and is the usual way to drive a double acting cylinder. A **solenoid** shifts it electrically, and a **flow control valve** sets the speed.

```mermaid
flowchart LR
    S["Sensor detects box"] --> P["PLC"] --> V["5/2 solenoid valve"] --> C["Cylinder pushes box"]
    C --> R["Limit switch: stroke complete"] --> P
```

| Sensor | Detects |
| :--- | :--- |
| Limit switch | Contact |
| Proximity | Nearby metal or object |
| Encoder | Position and speed |
| Force and torque | Contact forces |
| Camera | Shape and position |

A **PLC** (programmable logic controller) is a rugged industrial computer that reads inputs, runs logic and switches outputs.

## 4. Common mistakes

- Using gauge pressure in bar without converting: 1 bar $= 10^5$ Pa.
- Using full bore area for the retract stroke.
- Saying hydraulics multiplies energy. It multiplies force at the cost of distance.
- Calling every automatic machine a robot.

## Exam notes

**Memorise:** robot parts, configurations, $F = pA$, pneumatic versus hydraulic.

**Likely questions**

1. **What is an end effector?** The tool at the end of the arm.
2. **Why is SCARA used for assembly?** Stiff vertically, compliant horizontally, fast.
3. **Why is pneumatic positioning inaccurate?** Air is compressible.
4. **Why is retraction force smaller but speed higher for the same flow?** The rod reduces the piston area.
5. **Degrees of freedom needed for any pose in space?** Six.
