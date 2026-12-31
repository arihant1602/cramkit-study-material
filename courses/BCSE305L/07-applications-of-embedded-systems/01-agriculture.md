---
title: "Embedded Systems in Agriculture and the Case Study Method"
summary: "A method for any design case study, applied to a smart irrigation system and other agricultural uses."
---

# Embedded Systems in Agriculture

## The idea

Farming depends on soil, water and weather that change hourly. Embedded nodes measure them and act, saving water, fertiliser and labour. This topic also gives the **answer structure** for any design case study.

## How to answer a design question

1. **Requirements:** functional and non-functional.
2. **Block diagram:** sensors, controller, actuators, interface, communication, power.
3. **Hardware list** with a reason for each choice.
4. **Software:** tasks, flowchart or FSM, pseudocode.
5. **Operation** in words.
6. **Challenges** and remedies.

## Agricultural applications

| Application | Sensors | Actuators |
| --- | --- | --- |
| Smart irrigation | Soil moisture, rain, temperature | Pump, solenoid valves |
| Greenhouse control | Temperature, humidity, light, CO2 | Fans, vents, lamps, misters |
| Livestock monitoring | Collar motion, temperature, GPS | Alerts, automatic gates |
| Crop monitoring drone | Camera, multispectral, GPS | Motors, sprayer |
| Feed and milking machines | Weight, flow, identity tags | Dispensers, pumps |
| Grain storage | Temperature, humidity, gas | Aeration fans |

## Worked case study: smart irrigation

**Requirements:** water only when needed; work for months in a field; manual override; report data; stop safely on faults.

```mermaid
flowchart LR
    SM["Soil moisture sensors"] --> ADC["ADC"] --> MC["Microcontroller"]
    TH["Temperature and humidity"] --> MC
    RN["Rain sensor"] --> MC
    FL["Flow sensor"] --> MC
    MC --> RL["Relay or driver"] --> PU["Pump and valves"]
    MC --> LCD["LCD and keys"]
    MC <--> RF["Zigbee, LoRa or GSM"]
    SOL["Solar panel and battery"] --> MC
    WD["Watchdog"] --> MC
```

| Part | Choice and reason |
| --- | --- |
| Controller | Low power 8 or 32 bit microcontroller with ADC |
| Moisture | Capacitive probe: resists corrosion |
| Valve | Latching solenoid: draws power only when switching |
| Link | Long range low power radio or GSM |
| Power | Solar with battery |

**Control logic** with hysteresis: start below 30 percent moisture, stop above 45 percent, never water during rain, stop on no flow.

```mermaid
stateDiagram-v2
    [*] --> Sleep
    Sleep --> Measure : timer
    Measure --> Sleep : moist or raining
    Measure --> Water : dry and no rain / open valve, pump on
    Water --> Sleep : moisture above 45 or rain / pump off
    Water --> Fault : no flow / pump off, alert
    Fault --> Sleep : reset
```

```c
#include <stdio.h>

static int pump = 0;

static void control(int moisture, int raining)
{
    if (raining || moisture >= 45) pump = 0;
    else if (moisture < 30) pump = 1;
    /* between 30 and 45: keep the previous state */
}

int main(void)
{
    int m[] = {50, 33, 28, 36, 46, 40};
    int i;
    for (i = 0; i < 6; i++) {
        control(m[i], 0);
        printf("%d:%s ", m[i], pump ? "on" : "off");
    }
    printf("\n");
    return 0;
}
```

Output: `50:off 33:off 28:on 36:on 46:off 40:off`

Note 33 and 36 are in the same band but give different outputs: the band remembers the previous state and stops rapid switching.

## Worked example: water and pump time

A 500 square metre plot needs 4 mm of water. The pump delivers 40 litres per minute.

- Volume $= 500 \times 0.004 = 2$ cubic metres $= 2000$ litres.
- Run time $= 2000/40 = 50$ minutes.

A flow sensor confirms the delivery and detects a dry pump or burst pipe.

## Challenges

Outdoor moisture and corrosion (sealed enclosure), power (sleep and solar), radio coverage (mesh), sensor calibration for each soil, lightning and surges (protection), farmer friendliness (simple local display, SMS in local language) and cost.

## Common mistakes

- One threshold only, causing the pump to chatter.
- No manual override or fail safe state.
- Designing for mains power in a field.
- Drawing hardware with no software logic.

## Exam notes

**Memorise:** the six step method and the irrigation block diagram.

**Likely questions**

1. *Why hysteresis?* To avoid frequent switching near a threshold.
2. *Which link for a large farm?* Zigbee mesh or LoRa with a gateway, or GSM.
3. *Is irrigation hard real time?* No, soft: minutes of delay are harmless.
4. *How is a dry run detected?* Flow sensor or motor current.
