---
title: "Induction Motors and BLDC Motors"
summary: "Rotating magnetic field, slip, construction and starting of induction motors, and the operation and uses of brushless DC motors."
---

# Induction Motors and BLDC Motors

## Part A: Induction motor

The **induction motor** is the workhorse of industry. Its rotor needs no electrical connection: current is **induced** in it by a rotating magnetic field, exactly as in a transformer secondary.

### 1. Construction

| Part | Description |
| :--- | :--- |
| Stator | Laminated iron with a distributed AC winding |
| Squirrel cage rotor | Copper or aluminium bars shorted by end rings. Simple, rugged, cheap |
| Wound (slip ring) rotor | Three-phase winding brought out to slip rings, so external resistance can be added |

### 2. Rotating magnetic field

Three windings spaced 120 degrees apart, fed with three currents 120 degrees apart in time, produce a field of constant size that **rotates** at the **synchronous speed**:

$$N_s = \frac{120f}{P}\ \text{rpm}$$

### 3. Principle and slip

1. The rotating field sweeps past the rotor bars.
2. An EMF is induced (Faraday), and current flows because the bars are shorted.
3. Current in a field feels a force, so the rotor turns, **following** the field (Lenz: it tries to reduce the relative motion).
4. The rotor can never reach $N_s$: there would be no relative motion, no EMF and no torque.

$$s = \frac{N_s - N_r}{N_s}, \qquad f_r = sf$$

$s = 1$ at standstill. At full load $s$ is typically a few percent.

### 4. Single phase induction motor

One winding gives a **pulsating**, not rotating, field. By double revolving field theory it is two equal fields turning in opposite directions, so the net starting torque is zero. Once pushed, it keeps running.

To self-start, a second (auxiliary) winding with a phase shift is added:

| Type | Starting method | Use |
| :--- | :--- | :--- |
| Split phase | Auxiliary winding of higher resistance | Small fans, blowers |
| Capacitor start | Capacitor in auxiliary, switched out later | Compressors, pumps |
| Capacitor run | Capacitor stays in | Ceiling fans |
| Shaded pole | Copper ring on part of each pole | Tiny fans, toys |

### 5. Power flow

```mermaid
flowchart LR
    A["Stator input"] --> B["Air gap power Pag"]
    B --> C["Rotor copper loss = s Pag"]
    B --> D["Mechanical power = (1 - s) Pag"]
    D --> E["Shaft output after friction and windage"]
    A --> F["Stator copper and iron loss"]
```

### 6. Worked examples

**Example 1.** A 4-pole, 50 Hz motor runs at 1440 rpm.

- $N_s = 120 \times 50/4 = 1500$ rpm
- $s = (1500-1440)/1500 = 0.04$ (4%)
- Rotor frequency $= 0.04 \times 50 = 2$ Hz

**Example 2.** A 6-pole, 50 Hz motor has 4% slip.

- $N_s = 1000$ rpm, $N_r = 1000(0.96) = 960$ rpm, $f_r = 2$ Hz

**Example 3.** Air gap power 20 kW, slip 3%, 4 poles, 50 Hz.

- Rotor copper loss $= 0.03 \times 20000 = 600$ W
- Mechanical power $= 19400$ W
- Torque $= P_{ag}/\omega_s = 20000/157.08 = 127.3$ N m

### Starting and speed control

- Starting current is several times rated. Methods: direct on line (small motors), star-delta, autotransformer, soft starter, variable frequency drive.
- Speed control: change frequency with $V/f$ constant (VFD), change pole number, change stator voltage, add rotor resistance (slip ring only).
- To reverse a three-phase motor, swap any two supply leads.

## Part B: BLDC motor

A **brushless DC motor** is turned inside out compared with a DC motor: **permanent magnets on the rotor**, **windings on the stator**. Electronic switches do the job of the commutator.

### 1. How it works

```mermaid
flowchart LR
    A["DC supply"] --> B["Three phase inverter: six switches"]
    B --> C["Stator windings"]
    C --> D["PM rotor turns"]
    D --> E["Hall sensors or back EMF sensing"]
    E --> F["Controller"]
    F --> B
```

1. Sensors report the rotor position.
2. The controller energises two of the three phases so the stator field pulls the magnets forward.
3. As the rotor moves, the controller switches to the next pair. This happens six times per electrical cycle (**six-step commutation**, every 60 electrical degrees).
4. Speed is set by the applied average voltage, usually by **PWM**.

The back EMF of an ideal BLDC motor is **trapezoidal**. A PMSM is similar in build but has sinusoidal back EMF.

### 2. BLDC against brushed DC and induction

| Feature | Brushed DC | BLDC | Induction (squirrel cage) |
| :--- | :--- | :--- | :--- |
| Commutation | Mechanical | Electronic | None needed |
| Field source | Winding or magnet | Rotor magnets | Induced |
| Maintenance | Brush wear | Very low | Very low |
| Efficiency | Moderate | High | Good |
| Controller | Simple | Essential | Optional |
| Cost | Low | Higher (magnets, electronics) | Low |
| Sparking | Yes | No | No |

**BLDC uses:** drones, electric two-wheelers, computer fans, energy-saving ceiling fans, hard drives, medical tools.

**Induction motor uses:** pumps, compressors, conveyors, machine tools, lifts, many EVs.

### Worked example 4: BLDC commutation frequency

A rotor with 8 poles (4 pole pairs) turns at 3000 rpm.

- Mechanical frequency $= 50$ rev/s
- Electrical frequency $= 4 \times 50 = 200$ Hz
- Commutation steps per second $= 6 \times 200 = 1200$

## Common mistakes

- Using pole **pairs** in $N_s = 120f/P$. $P$ is the number of poles.
- Saying an induction motor can run at synchronous speed.
- Calling BLDC an AC supply machine. It is fed from DC through an inverter.
- Saying a single phase motor has a rotating field by itself.

## Exam notes

**Memorise:** $N_s = 120f/P$, $s$, $f_r = sf$, rotor copper loss $= sP_{ag}$, BLDC block diagram.

**Likely questions**

1. **Why can an induction motor not run at synchronous speed?** No relative motion means no induced current and no torque.
2. **Why is a single phase induction motor not self-starting?** The pulsating field equals two opposite rotating fields whose torques cancel at standstill.
3. **What replaces the commutator in a BLDC motor?** Position sensors and an electronic inverter.
4. **Slip at standstill and at synchronous speed?** 1 and 0.
5. **Two advantages of BLDC?** High efficiency and low maintenance.
