---
title: "Internet of Vehicles: Architecture and Protocols"
summary: "What IoV is, its communication types, layered architectures and the radio and messaging protocols used."
---

# Internet of Vehicles: Architecture and Protocols

## The idea in plain language

The **Internet of Vehicles (IoV)** connects cars to each other, to roadside equipment, to pedestrians and to the Internet. It grew from **VANETs** (vehicular ad hoc networks), which were mostly vehicle-to-vehicle and local. IoV adds cloud and fog services, many radio types and big data.

## Communication types

| Type | Between | Example use |
|---|---|---|
| **V2V** | Vehicle and vehicle | Braking and lane-change warnings, cooperative cruise control |
| **V2I / V2R** | Vehicle and infrastructure or roadside unit (RSU) | Signal timing, road works |
| **V2P** | Vehicle and pedestrian | Crossing alerts |
| **V2C / V2N** | Vehicle and cloud or network | Maps, diagnostics, traffic analytics |
| **V2S** | Vehicle and its sensors | Engine, tyre, camera data |

All together: **V2X**, vehicle to everything.

## Basic three-layer architecture

| Layer | Role |
|---|---|
| Perception | Sensors, on-board units, cameras, GPS |
| Network | Wireless transport between entities |
| Application | Safety, traffic, infotainment services and analytics |

The seven-layer model in the next topic refines this.

## Data flow with fog

```mermaid
flowchart LR
    S["Vehicle sensors"] --> OBU["On-board unit"]
    OBU <-->|"V2V"| OBU2["Nearby vehicle"]
    OBU <-->|"V2I"| RSU["Roadside unit and fog node"]
    RSU <--> CL["Cloud"]
```

| Data | Processed at | Time scale |
|---|---|---|
| Obstacle distance, brake state | Vehicle and V2V | Milliseconds |
| Position and speed of nearby cars | RSU fog node | Tens of milliseconds |
| Congestion on a corridor | Regional fog | Seconds |
| Trip history, planning, model training | Cloud | Hours and more |

## Protocols and technologies

| Technology | Key properties | Typical use |
|---|---|---|
| **DSRC / WAVE** (IEEE 802.11p with IEEE 1609) | 5.9 GHz band, a few hundred metres, direct, very low setup delay | V2V and V2I safety |
| **C-V2X** (3GPP) | Direct link (PC5 sidelink) and network link (Uu), LTE and 5G NR | Safety and network services |
| **4G and 5G cellular** | Wide coverage; 5G offers uRLLC | V2N, V2C |
| **Wi-Fi** | High rate, short range | Downloads, hotspots |
| **Bluetooth, ZigBee** | Low power, very short range | In-vehicle devices |
| **CAN, Automotive Ethernet** | Wired in-vehicle networks | Sensors and controllers |
| **MQTT, CoAP, HTTP** | Application messaging | Telemetry to fog and cloud |

For **low latency and reliability** recommend: direct DSRC or C-V2X for safety messages, 5G uRLLC slices for network services, MEC or RSU processing, and redundant links.

## Worked example: distance travelled during delay

At 90 km/h a car moves $90 / 3.6 = 25$ m/s.

- Cloud path of 100 ms: the car travels $25 \times 0.1 = 2.5$ m before the warning arrives.
- Direct V2V path of 10 ms: $0.25$ m.

## Cooperative adaptive cruise control

Ordinary adaptive cruise control uses only on-board sensors to keep distance. **Cooperative** ACC also receives speed, position and intended manoeuvres from the vehicle ahead over V2V, so followers react almost at once and can safely keep smaller, smoother gaps.

## Choosing a technology for each message

| Message | Recommended path | Reason |
|---|---|---|
| Emergency braking | Direct V2V (DSRC or C-V2X sidelink) | No infrastructure delay |
| Signal phase and timing | V2I from the roadside unit | Local and authoritative |
| Hazard a kilometre ahead | Via RSU or 5G edge | Beyond direct radio range |
| Vehicle health report | Cellular to cloud with MQTT | Not urgent |
| Map update | Wi-Fi when parked | Large and delay tolerant |

## Adaptive cruise control scenario

Vehicles in a platoon broadcast speed, position, acceleration and intention several times a second. The roadside unit adds pedestrians seen by cameras, road closures and accidents. The follower's on-board unit fuses these with radar. If the radio messages stop, it must **fall back** to radar-only cruise control with a larger gap. Stating the fallback is an important safety point.

## Common mistakes

- Equating IoV with VANET.
- Sending safety-critical decisions through the cloud.
- Giving protocol names with no property that justifies the choice.

## Exam notes

**Memorise**

- [ ] V2V, V2I, V2P, V2C, V2S
- [ ] DSRC (802.11p, 5.9 GHz) and C-V2X
- [ ] Vehicle, RSU fog, cloud data flow

**Likely questions**

1. **Describe data flow in an IoV system.**
   Sensors to on-board unit, urgent data to nearby vehicles and RSUs, summaries to cloud.
2. **Which technologies give low latency?**
   DSRC, C-V2X sidelink and 5G uRLLC with edge processing.
3. **How does IoV differ from VANET?**
   IoV is Internet-connected with more entities, radios, and cloud and fog analytics.
