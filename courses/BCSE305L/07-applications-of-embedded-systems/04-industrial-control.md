---
title: "Industrial Controls"
summary: "Closed loop control, PID, PLCs, SCADA, and case studies of temperature control and a sorting robot."
---

# Industrial Controls

## The idea

Factories need machines that hold temperature, speed, level or position exactly, all day. Embedded controllers measure, compare with a **set point** and correct.

## Open and closed loop

```mermaid
flowchart LR
    SP["Set point"] --> E["Error = set point - measurement"]
    E --> C["Controller"] --> A["Actuator"] --> P["Process"]
    P --> S["Sensor"]
    S --> E
```

Open loop control has no sensor feedback; closed loop corrects for disturbances.

| Method | Action |
| --- | --- |
| On-off with hysteresis | Fully on or off around the set point |
| P | Proportional to error; leaves a small offset |
| I | Removes the offset by summing past error |
| D | Damps overshoot using rate of change |

$$u = K_p e + K_i \int e\,dt + K_d \frac{de}{dt}$$

## Industrial equipment

| Item | Role |
| --- | --- |
| PLC | Rugged controller running a repeated scan: read inputs, execute logic, write outputs |
| SCADA | Supervisory software that monitors many controllers |
| Field buses | RS485 Modbus, CAN, industrial Ethernet |
| Motor drives | Speed and torque control |

## Case study 1: temperature control with alarm

**Requirements:** measure accurately, display continuously, heat or cool around 70 degrees, alarm above 85 and below 40, fail safe.

```mermaid
flowchart LR
    T["RTD or thermocouple and amplifier"] --> ADC["ADC"] --> M["Microcontroller"]
    K["Keys: set point"] --> M
    M --> LCD["LCD"]
    M --> H["Heater via relay or SSR"]
    M --> F["Cooling fan"]
    M --> AL["Siren and lamp"]
    M <--> N["Modbus or CAN to control room"]
```

```mermaid
stateDiagram-v2
    [*] --> Heating
    Heating --> Holding : temp at or above 72 / heater off
    Holding --> Heating : temp below 68 / heater on
    Holding --> Alarm : temp above 85 / heater off, fan and siren on
    Heating --> Alarm : sensor fault or temp above 85 / heater off, siren on
    Alarm --> Holding : temp normal and acknowledged
```

The below-40 alarm is raised only after the warm-up period, so a cold start does not trigger it.

### Worked example: proportional heater drive

Set point 70, measured 62, $K_p = 8$ percent per degree. Error $= 8$, output $= 64$ percent PWM duty. At 69 the output is 8 percent; at 70 it is zero, so heat losses leave the temperature a little low (the offset that the I term removes).

## Case study 2: fruit sorting robot

A conveyor brings fruit; a camera or colour sensor and a load cell classify it; a robot arm (servos) places it in one of five baskets; counts appear on an LCD.

```mermaid
flowchart LR
    CV["Conveyor motor"] --- IR["IR arrival sensor"]
    IR --> C["Controller"]
    CAM["Camera or colour sensor"] --> C
    W["Load cell"] --> C
    C --> ARM["Arm servos and gripper"]
    C --> D["LCD: count per basket"]
```

```text
on object at pick point:
    stop conveyor
    type = classify(colour, size, weight)
    move arm: pick, go to basket[type], release, return
    count[type] = count[type] + 1
    display counts
    start conveyor
```

## Gas monitoring

Sample the sensor every few milliseconds, filter, compare with limits, close valves and ventilate on danger. A missed reading of a leak is costly, so it is a high priority periodic task.

## Challenges

Electrical noise (isolation, filtering), heat and dust, 24 hour reliability (watchdog, redundancy), determinism, safety standards, network security and long service life. **Security** matters as plants connect to IT networks: segment networks, authenticate and update securely.

## Common mistakes

- No fail safe (heater stays on if the sensor breaks).
- Switching a mains load without isolation.
- Confusing PLC with SCADA.
- A single threshold for on-off control.

## Exam notes

**Memorise:** closed loop diagram, PID terms, PLC scan cycle, temperature controller FSM.

**Likely questions**

1. *Why closed loop?* It corrects disturbances automatically.
2. *Effect of the I term?* Removes steady state error.
3. *PLC scan cycle?* Read inputs, execute, update outputs.
4. *What is fail safe?* Failure leads to a safe condition.
