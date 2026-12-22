---
title: "Embedded System Case Studies"
summary: "Architecture, communication, constraints and safety for embedded systems in agriculture, automotive, consumer, industrial and medical applications, with worked numericals."
---

# Embedded System Case Studies

A good case-study answer follows one chain:

```mermaid
flowchart LR
    S["Sensors"] --> M["MCU and software"]
    M --> A["Actuators"]
    M <--> C["Communication"]
    P["Power"] --> M
    K["Constraints and safety"] --> M
```

State the sensors, processing, actuators, links, constraints and what happens when something fails.

---

## 1. Agriculture: Smart Irrigation and Greenhouse

### 1.1 Architecture

```mermaid
flowchart LR
    SM["Soil moisture"] --> N["Field node MCU"]
    TH["Temperature and humidity"] --> N
    RF["Rain and light"] --> N
    N --> V["Valve or pump relay"]
    N <--> R["LoRa or Zigbee radio"]
    R <--> G["Gateway"]
    G <--> CL["Cloud and farmer app"]
    SOL["Solar panel and battery"] --> N
```

- **Control:** pump ON below a low moisture threshold, OFF above a higher one. This **hysteresis** prevents rapid switching.

- **Greenhouse:** the same pattern drives fans, foggers, heaters and grow lights.

- **Link choice:** LoRa for long range; Zigbee mesh for a compact greenhouse.

### 1.2 Solar Budget Example

Assumed node, per hour: sleep 50 µA; sensing 20 mA for 5 s; radio 120 mA for 0.4 s.

$$I_{avg} = \frac{0.05 \times 3594.6 + 20 \times 5 + 120 \times 0.4}{3600} = 0.091\text{ mA}$$

(currents in mA). That is **2.18 mAh per day**. For 7 sunless days with 80% usable capacity: **about 19 mAh**.

- At 3.7 V the daily energy is about 8 mWh, so a very small panel suffices.

- This covers the **sensor node only**. A pump needs its own, far larger supply.

- A 20-byte LoRa packet (125 kHz, coding rate 4/5) takes about 57 ms at SF7, 371 ms at SF10 and 1.32 s at SF12. Longer range costs airtime and energy.

### 1.3 Reliability

- Valve closes on power loss or lost commands.
- Maximum pump run time and dry-run protection.
- Local control continues if the Internet fails.
- Waterproof enclosure, surge protection, corrosion-resistant probes.

---

## 2. Automotive Electronics

A car has many **ECUs** (electronic control units) connected by several networks.

```mermaid
flowchart LR
    WS["Wheel speed sensors"] --> ABS["ABS ECU"]
    ABS --> HY["Hydraulic valves and pump"]
    ACC["Crash sensors"] --> AB["Airbag ECU"]
    AB --> SQ["Squib igniters"]
    ABS <--> BUS["CAN bus"]
    AB <--> BUS
    BUS <--> GW["Gateway ECU"]
    GW <--> BODY["LIN body nodes"]
    GW <--> ETH["Automotive Ethernet: cameras and infotainment"]
```

| Network | Typical rate | Use |
|---|---|---|
| LIN | 20 kbit/s | Mirrors, seats, windows |
| CAN / CAN FD | 1 Mbit/s / faster data phase | Powertrain, chassis |
| FlexRay | 10 Mbit/s | Time-triggered, fault-tolerant control |
| Automotive Ethernet | 100 Mbit/s and above | Cameras, backbone |

### 2.1 Hard Real-Time: ABS and Airbag

- **ABS** senses that a wheel is about to lock, then releases and reapplies brake pressure many times per second so steering is kept.

- **Airbag** logic must detect a crash and fire within a few tens of milliseconds.

- **Numerical:** at 100 km/h a car moves 27.8 m/s, so a **30 ms** delay is **0.83 m** of travel.

- **Sensor rate:** a 48-tooth ring on a 0.3 m radius wheel at 100 km/h gives $48 \times 27.8 / (2\pi \times 0.3) \approx 707$ pulses per second.

### 2.2 Safety: ISO 26262

- The **functional safety** standard for road vehicles.

- Hazards are rated by severity, exposure and controllability into **ASIL A** (lowest) to **ASIL D** (highest). QM means no special safety requirement.

- Measures: redundant sensors, lockstep cores, watchdogs, ECC memory, plausibility checks and a defined **safe state**. A failed ABS should switch itself off and leave normal braking working, with a warning lamp.

- **AUTOSAR** is a common software architecture. **ISO/SAE 21434** covers cybersecurity.

- Constraints: wide temperature range, vibration, EMI, long service life, cost.

---

## 3. Consumer Electronics

Priorities: **low cost, small size, long battery life, easy UI and short time to market.**

| Product | Sensors | Control | Actuators and UI | Link |
|---|---|---|---|---|
| **Smartwatch** | Accelerometer, optical heart rate | Low-power MCU, RTOS | Display, vibration motor | BLE |
| **Washing machine** | Water level, door, temperature, speed | MCU running an FSM | Valves, pump, heater, motor | Buttons; optional Wi-Fi |
| **Smart thermostat** | Temperature, humidity, occupancy | Schedule and control loop | Relay to HVAC, display | Wi-Fi, Thread or Zigbee |

### 3.1 Washing Machine State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Fill : start and door locked
    Fill --> Wash : level reached
    Wash --> Drain : timer done
    Drain --> Spin : tub empty
    Spin --> Done : timer done
    Fill --> Fault : fill timeout
    Drain --> Fault : drain timeout
    Done --> [*]
```

A real cycle adds rinse stages.

### 3.2 Smartwatch Power

A 300 mAh battery at an average 1.5 mA lasts $300/1.5 = 200$ h, about **8.3 days**. Design work therefore targets the average: sleep the CPU, batch sensor data, dim the display.

- **Fail-safe examples:** door lock stays engaged while the drum turns; a thermal fuse protects the heater independently of software.

---

## 4. Industrial Controls

### 4.1 Hierarchy

```mermaid
flowchart TB
    SCADA["SCADA and HMI"] <-->|"OPC UA or Modbus TCP over Ethernet"| PLC["PLC"]
    PLC <-->|"Modbus RTU over RS-485"| IO["Remote I/O and drives"]
    IO --> ACT["Motors and valves"]
    SEN["Sensors"] --> IO
```

- **PLC:** rugged controller running a repeated **scan**: read inputs, run logic, write outputs.

- **SCADA:** supervisory monitoring, alarms and logging across sites.

- **Modbus RTU** over RS-485 and **Modbus TCP** over Ethernet are simple master-slave (client-server) protocols. **OPC UA** adds structured information models and security.

### 4.2 Deterministic PID Loop

$$u[k] = K_p e[k] + K_i T_s \sum_{j=0}^{k} e[j] + K_d \frac{e[k] - e[k-1]}{T_s}$$

- Run it from a **timer** at a fixed $T_s$; jitter changes the effective gains.

- Limit the integrator (**anti-windup**) and clamp the output.

### 4.3 Modbus RTU Timing

Read two holding registers from slave 1: `01 03 00 00 00 02 C4 0B`, with the CRC sent low byte first.

```c
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

static uint16_t modbus_crc(const uint8_t *p, size_t n)
{
    uint16_t crc = 0xFFFF;
    while (n--) {
        crc ^= *p++;
        for (int i = 0; i < 8; i++)
            crc = (crc & 1) ? (uint16_t)((crc >> 1) ^ 0xA001) : (uint16_t)(crc >> 1);
    }
    return crc;
}

int main(void)
{
    /* slave 1, function 3, start register 0, quantity 2 */
    const uint8_t req[] = {0x01, 0x03, 0x00, 0x00, 0x00, 0x02};
    uint16_t c = modbus_crc(req, sizeof req);
    printf("CRC bytes on wire: %02X %02X\n", c & 0xFF, c >> 8);
    return 0;
}
```

Compiled with GCC and run on a PC; output: `CRC bytes on wire: C4 0B`.

- At 9600 baud with 11-bit characters, one character takes 1.146 ms.
- Request 8 bytes: 9.17 ms. Response 9 bytes: 10.31 ms.
- With a 3.5-character silent gap after each frame, one exchange takes **at least 27.5 ms**, ignoring slave processing time.

So polling 20 such slaves takes over half a second. Fast loops must stay local.

### 4.4 EMI Hardening and Safety

- Opto-isolated or transformer-isolated I/O, shielded twisted pairs, surge and reverse-polarity protection.
- Flyback suppression on relays and solenoids.
- Watchdog, brown-out reset, outputs driven to a safe state on fault.
- Emergency stop hard-wired, not dependent on network software.
- **IEC 61508** is the general functional safety standard (SIL 1 to 4).

---

## 5. Medical Electronics

| Device | Sensing | Actuation | Key concern |
|---|---|---|---|
| **Pacemaker** | Heart electrical activity | Pacing pulses | Years on one cell, never fail silently |
| **Patient monitor** | ECG, SpO₂, pressure, temperature | Display and alarms | Patient isolation, alarm accuracy |
| **Infusion pump** | Pressure, air bubble, motor position | Stepper-driven syringe | Correct dose, occlusion detection |

```mermaid
flowchart LR
    EL["Electrodes"] --> IA["Isolated analog front end"]
    IA --> F["Filtering"]
    F --> ADC["ADC"]
    ADC --> MCU["MCU"]
    MCU --> AL["Display and alarms"]
    MCU --> TX["Wireless to nurse station"]
    WD["Independent watchdog"] --> MCU
```

### 5.1 Numericals

- **Infusion pump:** 26.7 mm syringe bore, 1 mm lead screw, 200-step motor, 16 microsteps. One microstep delivers $\pi(13.35)^2 \times 1 / 3200 = 0.175$ µL. A rate of 10 mL/h needs **15.9 microsteps per second**.

- **Pacemaker (assumed figures):** 1 Ah cell, 90% usable, 15 µA average gives $900{,}000/15 = 60{,}000$ h, about **6.8 years**.

- **ECG data:** 12-bit samples at 500 samples/s is **6 kbit/s** per channel, before protocol overhead.

### 5.2 Safety

- **IEC 60601-1:** electrical safety of medical equipment, including patient **isolation** and tiny leakage-current limits.

- **IEC 62304:** medical software life cycle. **ISO 14971:** risk management.

- **Fail-safe:** on fault the pump stops and alarms; a pacemaker falls back to a basic pacing mode.

- Independent watchdog, self-tests, redundant monitoring, battery backup, data privacy and regulatory approval.

---

## 6. Cross-Sector Comparison

| Sector | Real-time need | Power | Typical links | Main standard or concern |
|---|---|---|---|---|
| Agriculture | Soft (seconds to minutes) | Solar and battery | LoRa, Zigbee | Weather, cost |
| Automotive | Hard (milliseconds) | Vehicle battery | CAN, LIN, Ethernet | ISO 26262 |
| Consumer | Mostly soft | Battery or mains | BLE, Wi-Fi | Cost, usability |
| Industrial | Hard or firm | Mains, 24 V | RS-485, Ethernet | IEC 61508, EMI |
| Medical | Often hard, safety-critical | Implant cell to mains | Isolated wired, BLE | IEC 60601, IEC 62304 |

Consumer products can still have safety deadlines, such as motor or heater cut-off.

---

## 7. Common Mistakes

- **Listing parts without the control logic** or data flow.
- **No failure behaviour.** Always state the safe state.
- **Single threshold** causing relay chatter.
- **Sending a safety-critical loop through the cloud.**
- **Saying hard real-time means fast.** It means the deadline must not be missed.

---

## 8. Exam Notes

### Checklist

- [ ] Draw sensor, MCU, actuator, link, power, safety.
- [ ] One example per sector with protocol justification.
- [ ] ISO 26262 and ASIL; IEC 61508; IEC 60601.
- [ ] PLC scan, SCADA, Modbus, OPC UA.

### Likely Questions

1. **Q: Design a smart irrigation system in brief.**
   **A:** Moisture sensor to MCU, hysteresis control of a valve, low-power radio to a gateway, solar supply, valve closed on fault.

2. **Q: Why is CAN used in cars?**
   **A:** Priority arbitration, noise immunity, error confinement and less wiring.

3. **Q: Why is an airbag controller hard real-time?**
   **A:** A late deployment can injure instead of protect.

4. **Q: What is SCADA?**
   **A:** Supervisory control and data acquisition: central monitoring of field controllers.

5. **Q: Name two safety features of an infusion pump.**
   **A:** Occlusion detection and air-bubble detection, both stopping the pump and alarming.
