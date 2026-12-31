---
title: "Automotive Electronics"
summary: "Vehicle ECUs and networks, engine management, ABS, airbags, parking assistance and safety requirements."
---

# Automotive Electronics

## The idea

A modern car is a network of dozens of small computers called **electronic control units (ECUs)**. Each senses something, decides and actuates, and they share data over buses.

## Domains

| Domain | Examples | Timing |
| --- | --- | --- |
| Powertrain | Engine and transmission control | Hard |
| Chassis and safety | ABS, stability control, airbag, power steering | Hard |
| Body | Lights, wipers, windows, locks, climate | Soft |
| Infotainment | Audio, navigation | Soft |
| Driver assistance | Parking aid, lane keeping, emergency braking | Hard or firm |

## In-vehicle networks

| Bus | Speed | Use |
| --- | --- | --- |
| LIN | 20 kbit/s | Cheap switches, mirrors, seats |
| CAN | up to 1 Mbit/s | Powertrain, body |
| FlexRay | 10 Mbit/s | Time triggered, safety critical |
| MOST | 25 to 150 Mbit/s | Multimedia |
| Automotive Ethernet | 100 Mbit/s and up | Cameras, diagnostics |

```mermaid
flowchart TD
    GW["Gateway ECU"]
    GW --- P["High speed CAN: engine, transmission, ABS"]
    GW --- B["Body CAN: doors, lights, climate"]
    B --- L["LIN: window and mirror motors"]
    GW --- I["Infotainment: Ethernet or MOST"]
    GW --- D["Diagnostic port OBD-II"]
```

## Case studies

**Engine management:** reads crank position, air flow, oxygen and temperature sensors; computes fuel quantity and ignition time for every cylinder; drives injectors and coils.

**Anti-lock braking (ABS):** wheel speed sensors detect a wheel locking; the ECU releases and reapplies brake pressure many times a second so the driver can still steer.

**Airbag:** accelerometers detect a crash; within a few tens of milliseconds the ECU decides and fires the igniter. Hard real time, self-tested, with stored energy in case the battery is cut.

**Adaptive cruise control:** radar measures the gap and relative speed, and the controller adjusts throttle and brake.

## Worked example 1: slip and crank timing

Wheel slip $= (v_{car} - v_{wheel})/v_{car}$. With the car at 20 m/s and the wheel surface at 14 m/s, slip $= 0.30$. If ABS aims for about 0.1 to 0.2, it **releases** pressure.

At 6000 rpm the crankshaft turns 100 times a second, so one revolution takes 10 ms and **one degree takes 27.8 microseconds**. Ignition timing therefore needs hardware timers.

## Worked example 2: reverse parking assistant

An ultrasonic sensor on the bumper, an 8051, buzzer and display.

```mermaid
flowchart TD
    A["Trigger sensor"] --> B["Measure echo time"]
    B --> C["distance = time x 17150 cm"]
    C --> D{"distance"}
    D -->|"over 100 cm"| E["silent"]
    D -->|"30 to 100"| F["slow beeps"]
    D -->|"under 30"| G["continuous tone"]
    E --> A
    F --> A
    G --> A
```

An echo of 4 ms means $0.004 \times 17150 = 68.6$ cm, so slow beeps. During that time the car at 0.5 m/s moves only 2 mm, so the measurement is current. Connections: TRIG and ECHO on two port pins, buzzer through a transistor.

## Autonomous features

Sensors (camera, radar, lidar, ultrasonic, GPS, inertial) are fused; software detects obstacles, plans a path and sends commands to steering, brake and motor. A simple **FSM**: Drive, then Slow or Stop on obstacle or red signal, Turn at a waypoint, Arrived at the goal.

## Requirements and challenges

| Requirement | Approach |
| --- | --- |
| Functional safety | ISO 26262, redundancy, watchdogs, fail safe states |
| Temperature, vibration, EMI | Automotive grade parts, shielded cables |
| Real time | OSEK or AUTOSAR based OS, priorities |
| Security | Gateway filtering, message authentication, signed updates |
| Long life and diagnostics | Fault codes through OBD-II |

## Common mistakes

- Putting every function on one bus or one ECU.
- Treating the airbag as soft real time.
- Forgetting fail safe behaviour: ABS failure must leave normal braking.
- Using LIN for brake control.

## Exam notes

**Memorise:** domains, buses with speeds, ABS and airbag working, gateway diagram.

**Likely questions**

1. *What is an ECU?* An embedded controller for one vehicle function or group.
2. *Which bus for window switches?* LIN.
3. *Why a gateway?* It passes messages between buses and isolates them.
4. *Name the safety standard.* ISO 26262.
