---
title: "Bluetooth and Zigbee"
summary: "Bluetooth piconets, stack and BLE, Zigbee roles, topologies and stack, module interfacing and comparison."
---

# Bluetooth and Zigbee

## The idea

Cables are a nuisance for wearables and sensors. Both Bluetooth and Zigbee are short range, low power radio standards. Bluetooth links personal devices; Zigbee builds large, slow, long lived sensor networks.

## Bluetooth

Operates in the **2.4 GHz ISM band** and uses **frequency hopping spread spectrum** to resist interference.

| Feature | Classic (BR/EDR) | Low Energy (BLE) |
| --- | --- | --- |
| Channels | 79 of 1 MHz | 40 of 2 MHz |
| Rate | 1 to 3 Mbit/s | 1 Mbit/s (2 Mbit/s from version 5) |
| Power | Moderate | Very low |
| Use | Audio, serial links | Sensors, wearables, beacons |

Classic Bluetooth hops **1600 times per second**. Typical range about 10 m (more in higher power classes).

**Piconet:** one master (central) and up to **7 active slaves**, with more parked. A device in two piconets joins them into a **scatternet**.

```mermaid
flowchart TD
    A["Application and profiles: SPP, A2DP, HFP, GATT"] --> L["L2CAP"]
    L --> H["Host controller interface"]
    H --> M["Link manager"]
    M --> B["Baseband"]
    B --> R["Radio"]
```

**Connection:** inquiry (discover), paging (connect), pairing (exchange keys), then data.

### Interfacing an HC-05 module

HC-05 presents classic Bluetooth as a serial port, so the 8051 UART code works unchanged (default data mode 9600 baud).

| HC-05 | 8051 |
| --- | --- |
| TXD | P3.0 (RXD) |
| RXD | P3.1 (TXD) through a divider, since the pin expects 3.3 V |
| VCC, GND | Supply |

```c
#include <reg51.h>
sbit LAMP = P1^0;

void main(void)
{
    char c;
    TMOD = 0x20; TH1 = 0xFD; SCON = 0x50; TR1 = 1;
    LAMP = 0;
    while (1) {
        while (RI == 0);
        c = SBUF; RI = 0;
        if (c == '1') LAMP = 1;
        if (c == '0') LAMP = 0;
    }
}
```

## Zigbee

Built on **IEEE 802.15.4** (physical and MAC layers); the Zigbee Alliance (now Connectivity Standards Alliance) defines the network and application layers. Aims: low rate, very low power, low cost, many nodes.

| Band | Rate | Channels |
| --- | --- | --- |
| 868 MHz (Europe) | 20 kbit/s | 1 |
| 915 MHz (Americas) | 40 kbit/s | 10 |
| 2.4 GHz (worldwide) | 250 kbit/s | 16 |

### Device roles

| Role | Job |
| --- | --- |
| Coordinator | One per network; starts it, assigns addresses, security |
| Router | Forwards messages, extends range, stays powered |
| End device | Sensor or actuator; sleeps most of the time; talks only to its parent |

Full function devices can route; reduced function devices cannot.

### Topologies

```mermaid
flowchart LR
    C["Coordinator"] --- R1["Router"]
    C --- R2["Router"]
    R1 --- R2
    R1 --- E1["End device"]
    R2 --- E2["End device"]
    R2 --- E3["End device"]
```

**Star** (all to coordinator), **tree** and **mesh** (multiple paths; the network heals around a failed router). Access uses **CSMA/CA**; a 16 bit short address allows about 65,000 nodes.

## Comparison

| Point | Bluetooth Classic | BLE | Zigbee | Wi-Fi |
| --- | --- | --- | --- | --- |
| Standard | Bluetooth SIG | Bluetooth SIG | 802.15.4 | 802.11 |
| Rate | 1 to 3 Mbit/s | 1 to 2 Mbit/s | 250 kbit/s | Tens to hundreds of Mbit/s or more |
| Range (typical) | 10 m | 10 to 50 m | 10 to 100 m per hop | 50 m |
| Power | Medium | Very low | Very low | High |
| Topology | Piconet | Star, mesh | Star, tree, mesh | Star |
| Nodes | 8 active | Many | Thousands | Tens to hundreds |

## Worked example: battery life of a Zigbee sensor

A node sleeps at 3 microamps and wakes every 60 s for 20 ms at 30 mA.

$$I_{avg} = \frac{30 \times 0.02 + 0.003 \times 59.98}{60} = 0.013\ \text{mA}$$

On a 1000 mAh cell the calculation gives about 76,900 hours, nearly 9 years. In practice self-discharge limits it to less. Waking often or routing traffic would cut it drastically, which is why routers are mains powered.

## Case studies

- **Bluetooth:** a fitness band sends heart rate to a phone over BLE.
- **Zigbee:** street lights or farm soil sensors form a mesh reporting to one gateway.

## Common mistakes

- Saying Zigbee is faster than Bluetooth.
- Saying end devices route messages.
- Counting more than 7 active slaves in a piconet.
- Assuming BLE and classic devices talk directly.

## Exam notes

**Memorise:** piconet size, hopping rate, BLE versus classic, Zigbee roles, rates, topologies.

**Likely questions**

1. *What is a scatternet?* Interconnected piconets.
2. *Which standard underlies Zigbee?* IEEE 802.15.4.
3. *Why does Zigbee suit sensors?* Low duty cycle, mesh coverage and long battery life.
4. *Who starts a Zigbee network?* The coordinator.
