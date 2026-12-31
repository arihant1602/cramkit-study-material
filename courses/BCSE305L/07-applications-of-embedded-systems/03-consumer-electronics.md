---
title: "Consumer Electronics"
summary: "Design features of consumer products, with washing machine, smart vending machine and smart home case studies."
---

# Consumer Electronics

## The idea

Televisions, washing machines, microwave ovens, cameras and smart speakers are embedded systems built in millions. So **unit cost**, ease of use, safety and time to market dominate.

## Typical features

| Feature | Meaning |
| --- | --- |
| Low cost | Single chip microcontroller |
| Simple interface | Buttons, knob, small display, app |
| Safety | Interlocks, overheating and leak protection |
| Power | Low standby consumption |
| Connectivity | Wi-Fi or Bluetooth in smart models |

## Case study 1: washing machine

| Inputs | Outputs |
| --- | --- |
| Keys and programme knob | Display and buzzer |
| Water level sensor | Inlet valve, drain pump |
| Temperature sensor | Heater |
| Lid or door switch | Door lock |
| Speed and vibration sensor | Drum motor (PWM) |

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Fill : start and door closed
    Fill --> Wash : level reached
    Wash --> Drain : wash time over
    Drain --> Rinse : empty
    Rinse --> Spin : rinse done
    Spin --> Done : spin time over
    Done --> Idle : door opened
    Fill --> Fault : fill timeout
    Drain --> Fault : drain timeout
```

```text
loop:
    wait for start and door closed
    lock door
    open inlet until level reached (timeout means fault)
    agitate motor forward and reverse for the programme time
    pump out until empty
    refill, agitate, pump out      (rinse)
    spin at high speed (stop if vibration is high)
    unlock, beep
```

## Case study 2: smart vending machine

```mermaid
flowchart LR
    UI["Touch screen and payment reader"] --> C["Controller"]
    IR["Drop sensor"] --> C
    T["Temperature sensor"] --> C
    C --> M["Spiral motors via drivers"]
    C --> F["Cooling relay"]
    C --> CL["Cloud: sales and stock reports"]
    DB["Flash: menu, prices, stock"] <--> C
```

**Operation:** choose item, check stock, take payment, run the motor, confirm the fall with the drop sensor, reduce stock and record the sale. If nothing drops, refund.

### Worked example: inventory report

| Item | Price | Opening | Sold | Closing | Revenue |
| --- | --- | --- | --- | --- | --- |
| Bar A | 40 | 30 | 18 | 12 | 720 |
| Bar B | 60 | 20 | 15 | 5 | 900 |
| Bar C | 25 | 40 | 9 | 31 | 225 |

Total revenue $= 720 + 900 + 225 = 1845$. With a reorder level of 8, Bar B needs restocking.

The same pattern (counters per product, per terminal totals, a low stock alert) serves fuel stations and auto-ordering refrigerators: the refrigerator senses weight or scans items and sends an order and a message when stock is low.

## Case study 3: smart home

Sensors (temperature, humidity, gas, motion, door, light) report to a central controller over Zigbee or Wi-Fi; relays and dimmers act; a phone app is the user interface.

```mermaid
flowchart TD
    S["Sensors"] --> H["Home hub"]
    H --> A["Lights, fan, AC, lock, siren"]
    APP["Phone app"] <--> CL["Cloud"] <--> H
```

Rules: motion at night turns on a light; gas above a limit closes the valve, starts the exhaust and alerts the owner. Safety rules must run **locally** so they work without internet.

## Challenges

Cost against features, security and privacy of connected products, updates over the air, interoperability between brands and rough use.

## Common mistakes

- No interlock on moving or heating parts.
- Relying on the cloud for safety functions.
- Forgetting a timeout in every waiting state.
- Listing parts without the operating sequence.

## Exam notes

**Memorise:** washing machine inputs, outputs and FSM; vending machine flow.

**Likely questions**

1. *Sensors in a washing machine?* Level, temperature, door, speed or vibration.
2. *Why a door lock?* Safety while the drum turns.
3. *Is it real time?* Soft, except safety interlocks.
4. *How is a failed delivery detected?* A drop sensor.
