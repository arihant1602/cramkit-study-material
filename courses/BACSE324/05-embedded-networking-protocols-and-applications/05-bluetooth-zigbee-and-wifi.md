---
title: "Bluetooth, Zigbee and Wi-Fi"
summary: "Covers Bluetooth Classic and BLE, Zigbee over IEEE 802.15.4 and Wi-Fi, their topologies, stacks, security, power behaviour, a three-way comparison and how to choose a wireless protocol."
---

# Bluetooth, Zigbee and Wi-Fi

All three can use the **2.4 GHz** ISM band, but they are built for different jobs.

- **Bluetooth:** short-range link between personal devices.

- **Zigbee:** large, low-power mesh of small sensors and actuators.

- **Wi-Fi:** high-speed IP network access.

---

## 1. Bluetooth

Managed by the Bluetooth SIG; the classic radio and link layers were originally also published as IEEE 802.15.1. It is used for personal area networks.

### 1.1 Classic (BR/EDR) and Low Energy (BLE)

The two are **different radio protocols**. A BLE-only chip cannot talk to a Classic-only chip.

| Feature | Classic BR/EDR | Bluetooth Low Energy |
|---|---|---|
| Use | Audio, streaming, serial port | Sensors, wearables, beacons |
| Raw rate | 1 Mbit/s (BR), 2 or 3 Mbit/s (EDR) | 1 or 2 Mbit/s; 125 or 500 kbit/s coded (long range) |
| Channels | 79, each 1 MHz | 40, each 2 MHz |
| Power | Higher | Very low |
| Data model | Profiles such as SPP, A2DP, HFP, HID | GATT services and characteristics |

Application throughput is well below the raw rate.

### 1.2 Frequency Hopping

- **Classic** hops over 79 channels, nominally **1600 times per second** (625 µs slots).

- **Adaptive frequency hopping** avoids channels that are busy, for example with Wi-Fi.

- **BLE** uses 37 data channels plus 3 **advertising channels** (37, 38, 39 at 2402, 2426 and 2480 MHz), placed to dodge the common Wi-Fi channels.

### 1.3 Piconet and Scatternet

```mermaid
flowchart TB
    C1["Central 1"] --- P1["Peripheral A"]
    C1 --- P2["Peripheral B"]
    C1 --- BR["Bridge device"]
    BR --- C2["Central 2"]
    C2 --- P3["Peripheral C"]
```

- **Piconet (Classic):** one central (master) and up to **7 active** peripherals. The central sets the clock and hop sequence.

- **Scatternet:** piconets joined by a device that takes part in more than one.

- BLE connection counts are limited by the implementation, not by the 7 rule.

- **Bluetooth Mesh** is a separate many-to-many layer on BLE advertising.

### 1.4 BLE Advertising, Connections and GATT

- A **peripheral advertises**; a **central scans** and connects.

- **Advertising interval:** from 20 ms up to 10.24 s for legacy advertising. Longer saves power but is found more slowly.

- **Connection interval:** 7.5 ms to 4 s in 1.25 ms steps. Data moves at these connection events, and the radio sleeps between them.

> [!WARNING]
> These are the long-standing Core Specification limits. Recent revisions add shorter connection intervals, so check the version your chip supports.

- **ATT** is the protocol for reading and writing attributes. **GATT** organises them.

```text
Profile
  Service          (e.g. Heart Rate, 0x180D)
    Characteristic (e.g. Heart Rate Measurement, 0x2A37)
      Value and descriptors
```

A characteristic can be read, written, **notified** or indicated. Notifications let a sensor push new values without being polled.

### 1.5 Stack

| Layer | Role |
|---|---|
| Radio and Link Layer / Baseband | RF, packets, hopping |
| HCI | Boundary between controller and host |
| L2CAP | Multiplexing and segmentation |
| SMP (BLE) or LMP (Classic) | Pairing and link control |
| ATT and GATT (BLE); RFCOMM and SDP (Classic) | Data access and services |

**Module example:** an HC-05 is a UART-to-Classic-Bluetooth bridge using the serial port profile. An MCU writes to its UART and a phone receives the bytes. Check the module's logic-level limits before wiring a 5 V MCU to its RXD.

---

## 2. Zigbee

A low-rate **mesh** standard. **IEEE 802.15.4** defines PHY and MAC. The Zigbee network and application layers come from the Connectivity Standards Alliance (formerly the Zigbee Alliance).

### 2.1 Bands

| Band | Region | Channels | Raw rate |
|---|---|---|---|
| 2.4 GHz | Worldwide | 16 | 250 kbit/s |
| 915 MHz | Americas | 10 | 40 kbit/s |
| 868 MHz | Europe | 1 | 20 kbit/s |

- A maximum PHY payload of 127 bytes takes about **4.06 ms** at 250 kbit/s, excluding the preamble and header.

- Range is often 10 to 100 m per hop, depending on walls and antennas.

- Channel access is **CSMA/CA** with acknowledgements.

- **AES-128** encryption protects frames.

- 16-bit short addresses allow more than 65,000 nodes in theory; practical networks are much smaller.

### 2.2 Device Roles

| Role | Job | Sleeps? |
|---|---|---|
| **Coordinator** | One per network: picks channel and PAN ID, forms the network | No |
| **Router** | Relays packets and lets others join | No |
| **End Device** | Sensor or switch; talks only through its parent | Yes |

A **Full Function Device** can take any role. A **Reduced Function Device** can only be an end device.

### 2.3 Topologies

```mermaid
flowchart TB
    ZC["Coordinator"] --- R1["Router 1"]
    ZC --- R2["Router 2"]
    R1 --- R2
    R1 --- E1["End device"]
    R2 --- E2["End device"]
    R2 --- E3["End device"]
```

- **Star:** everything connects to the coordinator. Simple, but a single point of failure.

- **Tree:** hierarchy of routers.

- **Mesh:** routers have several paths, so the network **self-heals** around a failed router.

### 2.4 Power: Why Batteries Last Years

Average current with a short active burst:

$$I_{avg} = \frac{I_{act}t_{act} + I_{sleep}(T - t_{act})}{T}$$

**Assumed figures:** 2 µA sleep, 8 mA active for 5 ms, ideal 220 mAh coin cell.

| Wake period $T$ | Average current | Ideal life |
|---|---|---|
| 1 s | 41.99 µA | 218 days |
| 10 s | 6.00 µA | 4.2 years |
| 60 s | 2.67 µA | 9.4 years |

Real life is shorter because of self-discharge, peak-current limits, retries and temperature. The same arithmetic applies to BLE.

---

## 3. Wi-Fi (IEEE 802.11)

Wi-Fi connects devices directly to **IP networks** at high speed.

| Standard | Name | Bands | Peak PHY rate |
|---|---|---|---|
| 802.11b | | 2.4 GHz | 11 Mbit/s |
| 802.11a / g | | 5 / 2.4 GHz | 54 Mbit/s |
| 802.11n | Wi-Fi 4 | 2.4 and 5 GHz | 600 Mbit/s |
| 802.11ac | Wi-Fi 5 | 5 GHz | about 6.9 Gbit/s |
| 802.11ax | Wi-Fi 6 and 6E | 2.4, 5, and 6 GHz (6E) | about 9.6 Gbit/s |
| 802.11be | Wi-Fi 7 | 2.4, 5, 6 GHz | about 46 Gbit/s |
| 802.11ah | HaLow | Below 1 GHz | Low rate, long range |

Peak figures need wide channels and many antennas. A small embedded module usually has one antenna and achieves far less.

- **Modes:** station (joins an access point), access point (SoftAP, useful for first-time setup), and Wi-Fi Direct.

- **Security:** WEP is broken; use **WPA2** or **WPA3**. WPA3-Personal uses SAE, which resists offline password guessing.

- **Power:** radio bursts draw hundreds of milliamps on typical modules. Use modem sleep, deep sleep or wake-on-event, and size the supply for the peaks.

- **Software:** the module runs TCP/IP, so HTTP, MQTT and TLS work directly.

**Module example:** an ESP32 has Wi-Fi and Bluetooth on one chip and runs FreeRTOS. An ESP8266 can also serve as a UART Wi-Fi modem driven by AT commands.

---

## 4. Three-Way Comparison

| Feature | BLE | Zigbee | Wi-Fi |
|---|---|---|---|
| Base standard | Bluetooth Core | IEEE 802.15.4 | IEEE 802.11 |
| Band | 2.4 GHz | 2.4 GHz, 868, 915 MHz | 2.4, 5, 6 GHz |
| Raw rate | Up to 2 Mbit/s | 250 kbit/s | Tens of Mbit/s to Gbit/s |
| Typical range | About 10 to 100 m | 10 to 100 m per hop | About 30 to 100 m |
| Topology | Star; mesh via Bluetooth Mesh | Star, tree, mesh | Star around an AP |
| Power | Very low | Very low for end devices | High |
| Phone support | Native | Needs a hub | Native |
| Internet access | Through phone or gateway | Through gateway | Direct IP |
| Security | AES-CCM, pairing | AES-128 | WPA2, WPA3 |
| Best for | Wearables, phone accessories | Sensor networks, lighting | Video, OTA, cloud |

### 4.1 Related Technologies

| Technology | In one line |
|---|---|
| **Thread** | IPv6 mesh over IEEE 802.15.4 |
| **Matter** | Smart-home application standard running over Wi-Fi, Thread and Ethernet; BLE is used for setup |
| **LoRaWAN** | Kilometre-range, very low-rate, sub-GHz star-of-stars network |

---

## 5. Choosing a Protocol

```mermaid
flowchart TD
    A["Wireless requirement"] --> B{"High data rate, e.g. video?"}
    B -- "Yes" --> W["Wi-Fi"]
    B -- "No" --> C{"Range in kilometres?"}
    C -- "Yes" --> L["LoRaWAN or cellular IoT"]
    C -- "No" --> D{"Talks directly to a phone?"}
    D -- "Yes" --> E["BLE"]
    D -- "No" --> F{"Many battery nodes needing mesh?"}
    F -- "Yes" --> Z["Zigbee or Thread"]
    F -- "No" --> G{"Mains powered and needs Internet?"}
    G -- "Yes" --> W2["Wi-Fi"]
    G -- "No" --> E2["BLE"]
```

Also weigh cost, certification, interoperability and interference.

| Product | Choice | Reason |
|---|---|---|
| Heart-rate band | BLE | Phone link, coin cell |
| 100 building sensors | Zigbee or Thread | Mesh, low power |
| Video doorbell | Wi-Fi | Bandwidth |
| Sensors across a large farm | LoRaWAN | Range |

---

## 6. Common Mistakes

- **"Bluetooth and BLE are the same."** They are not interoperable at the radio level.

- **Making a battery end device a Zigbee router.** Routers must stay awake.

- **"Zigbee connects to the Internet by itself."** It needs a gateway.

- **Confusing Zigbee with IEEE 802.15.4.** 802.15.4 is only the lower layers.

- **Quoting peak rate or range** as guaranteed performance.

- **Ignoring 2.4 GHz coexistence** between Wi-Fi, Bluetooth and Zigbee.

---

## 7. Exam Notes

### Checklist

- [ ] BLE: 40 channels, GATT, advertising, connection interval.
- [ ] Classic: 79 channels, 1600 hops/s, piconet of 1 + 7.
- [ ] Zigbee: 802.15.4, 250 kbit/s, three roles, three topologies, AES-128.
- [ ] Wi-Fi: 802.11, STA and AP, WPA3, high power.
- [ ] Comparison table and choice reasoning.

### Likely Questions

1. **Q: Differentiate a piconet and a scatternet.**
   **A:** A piconet is one central with its peripherals; a scatternet links piconets through a shared device.

2. **Q: Name the Zigbee device types.**
   **A:** Coordinator, router and end device.

3. **Q: Why is Zigbee suited to sensors?**
   **A:** Low data rate and power, sleeping end devices and self-healing mesh.

4. **Q: Why is Wi-Fi a poor choice for a coin-cell sensor?**
   **A:** Its radio current peaks and connection overhead are high.

5. **Q: What is GATT?**
   **A:** The BLE structure that exposes data as services and characteristics.
