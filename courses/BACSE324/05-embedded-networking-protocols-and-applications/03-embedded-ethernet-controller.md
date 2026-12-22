---
title: "Embedded Ethernet Controller"
summary: "Covers why embedded systems use Ethernet, the MCU, MAC, PHY and magnetics architecture, controller chips and MII or RMII, frame format, DMA buffering, lightweight TCP/IP stacks, PoE, TSN and throughput calculations."
---

# Embedded Ethernet Controller

An **Ethernet controller** is the hardware that lets an embedded system join a wired **IEEE 802.3** network.

---

## 1. Why Ethernet in Embedded Systems

- **Bandwidth:** 10 Mbit/s to gigabit, far above UART, I2C or classic CAN.

- **Direct IP:** the device can reach servers and dashboards without protocol translation.

- **Reach:** up to 100 m per twisted-pair segment.

- **Electrical isolation** and good noise tolerance.

- **Power over the same cable** with PoE.

Typical users: industrial IoT nodes, robot controllers, IP cameras, smart meters, building controllers and protocol gateways (for example CAN to Ethernet).

The costs are more board space, more power, a connector and cable per node, and a larger software stack.

---

## 2. Hardware Architecture

```mermaid
flowchart LR
    MCU["MCU: application and TCP/IP stack"] --> MAC["MAC: frames, addresses, CRC, DMA"]
    MAC -- "MII or RMII" --> PHY["PHY: line coding and link"]
    PHY --> MAG["MagJack: isolation transformer and RJ45"]
    MAG --> LAN["Network"]
```

| Block | Job |
|---|---|
| **MCU** | Runs protocols and the application |
| **MAC** (data link) | Builds and checks frames, filters destination addresses, computes the FCS, handles CSMA/CD in half-duplex |
| **PHY** (physical) | Converts bits to line signals, auto-negotiates speed and duplex, detects link |
| **Magnetics** | Transformer isolation and common-mode noise rejection |
| **MagJack** | RJ45 connector with the magnetics built in |

- CSMA/CD matters only on half-duplex shared links. Modern switched full-duplex links have no collisions.

### 2.1 MAC to PHY Interface

| Feature | MII | RMII |
|---|---|---|
| Data width each way | 4 bits | 2 bits |
| Clock at 100 Mbit/s | 25 MHz (from the PHY) | 50 MHz shared reference |
| Pin count | Higher | About half |
| Speeds | 10/100 | 10/100 |

- Check: $4 \times 25 = 2 \times 50 = 100$ Mbit/s.

- **MDIO and MDC** are a separate two-wire management bus used to read and write PHY registers.

- Gigabit links use GMII or RGMII.

---

## 3. Three Ways to Add Ethernet

| Approach | Example | Who runs TCP/IP | Notes |
|---|---|---|---|
| **Integrated MAC + external PHY** | STM32F407, LPC1768 | MCU software | Fastest and most flexible; needs more pins and RAM |
| **SPI MAC + PHY chip** | Microchip **ENC28J60** | MCU software | 10BASE-T only, 8 KB packet buffer; suits small MCUs |
| **SPI chip with hardware TCP/IP** | WIZnet **W5500** | The chip | 10/100, 8 sockets, 32 KB buffer; very light on the MCU |

- With SPI devices, the **SPI clock can be the bottleneck**. At 20 MHz, moving a 1538-byte-time worth of data takes about 615 µs, against 123 µs on a 100 Mbit/s wire.

- A hardwired stack saves code and RAM but limits you to its sockets and protocols.

---

## 4. Ethernet Frame Recap

| Field | Bytes | Meaning |
|---|---|---|
| Preamble | 7 | `0x55` pattern for receiver synchronisation |
| SFD | 1 | Start frame delimiter `0xD5` |
| Destination MAC | 6 | Receiver address |
| Source MAC | 6 | Sender address |
| EtherType or length | 2 | 1536 (`0x0600`) or more means type: `0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6 |
| Payload | 46 to 1500 | Short payloads are padded to 46 |
| FCS | 4 | CRC-32 |
| Inter-frame gap | 12 byte times | Silence, not part of the frame |

- **Frame size** (destination MAC to FCS) is 64 to 1518 bytes. A VLAN tag raises the maximum to 1522.

- Values from 0 to 1500 in the type field mean a length (IEEE 802.3 form).

---

## 5. Throughput and Overhead Numerical

Every frame costs **38 bytes beyond the payload**: $8 + 14 + 4 + 12$.

$$\eta = \frac{\text{useful bytes}}{\max(\text{payload}, 46) + 38}$$

### 5.1 Full-Size Frames on 100 Mbit/s

- Wire bytes per frame: $1500 + 38 = 1538$.
- Frames per second: $100\times10^6 / (1538 \times 8) = 8127$.
- One frame takes **123.04 µs**.

| Payload carried | Useful bytes | Efficiency | Goodput at 100 Mbit/s |
|---|---|---|---|
| Raw Ethernet payload | 1500 | 97.53% | 97.53 Mbit/s |
| UDP over IPv4 | 1472 | 95.71% | 95.71 Mbit/s |
| TCP over IPv4 (no options) | 1460 | 94.93% | 94.93 Mbit/s |

These are upper limits. TCP ACKs, processing time and SPI limits reduce real figures.

### 5.2 Small Sensor Packets

A UDP message with **32 bytes** of data:

- Ethernet payload: $32 + 8 + 20 = 60$ bytes.
- Wire bytes: $60 + 38 = 98$.
- Efficiency: $32/98 = 32.7\%$.

A minimum-size frame occupies 84 byte times (6.72 µs), so a 100 Mbit/s link can carry up to **148,810 frames per second**. A small MCU cannot take one interrupt for each of these.

---

## 6. DMA Ring Buffers and Interrupt Coalescing

The MAC moves frames to RAM by **DMA**, using a circular list of **descriptors**. Each descriptor points to a buffer and has an **OWN** flag.

```mermaid
flowchart LR
    D0["Descriptor 0"] --> D1["Descriptor 1"]
    D1 --> D2["Descriptor 2"]
    D2 --> D3["Descriptor 3"]
    D3 --> D0
```

**Receive sequence:**

1. Software gives all descriptors to the DMA (OWN = DMA).
2. A frame arrives; DMA writes it to the next buffer.
3. DMA writes the length and status, then sets OWN = CPU.
4. An interrupt wakes the driver.
5. The driver passes the buffer to the stack.
6. The buffer (or a fresh one) is returned to the DMA.

- **Ring full:** new frames are dropped. Size the ring for the longest time the CPU may be away.

- **Sizing example:** 8 buffers of about 1.5 KB cost about 12 KB of RAM and hold roughly 1 ms of back-to-back full frames at 100 Mbit/s ($8 \times 123\ \mu\text{s} = 984\ \mu\text{s}$).

- **Interrupt coalescing:** interrupt after several frames or after a timeout. It lowers CPU load but adds latency.

- **Cache coherency:** on cores with a data cache, invalidate or use non-cached memory for DMA buffers.

---

## 7. Lightweight TCP/IP Stacks

| Feature | **lwIP** | **uIP** |
|---|---|---|
| Target | 32-bit MCUs | 8-bit and 16-bit MCUs |
| Footprint | Tens of KB of RAM and code | A few KB |
| Buffers | **pbuf** chains and fixed **memory pools** | Usually one global packet buffer |
| TCP | Sliding window, multiple segments | Essentially one unacknowledged segment |
| APIs | Raw callback, netconn, BSD-like sockets | Event-driven callbacks, protosockets |
| Throughput | Good | Low |

- **Static pools** give predictable memory use and no heap fragmentation.

- **Zero-copy:** pass a pointer to the DMA buffer through the stack instead of copying bytes.

- The **raw API** is fastest; **sockets** are easiest but need an RTOS.

Common application protocols: HTTP, MQTT, Modbus TCP, SNMP, and DHCP with DNS for configuration.

---

## 8. Power over Ethernet (PoE)

The switch or injector (**PSE**) powers the device (**PD**) over the network cable, after first detecting that it is PoE-capable.

| Standard | Common name | PSE output | Guaranteed at PD |
|---|---|---|---|
| 802.3af (Type 1) | PoE | 15.4 W | 12.95 W |
| 802.3at (Type 2) | PoE+ | 30 W | 25.5 W |
| 802.3bt (Type 3) | PoE++ | 60 W | 51 W |
| 802.3bt (Type 4) | PoE++ | 90 W | 71.3 W |

**Use:** IP cameras, access points, VoIP phones and door controllers need only one cable.

---

## 9. Time-Sensitive Networking (TSN)

Standard Ethernet is **best effort**: queueing delay is not bounded. **TSN** is a set of IEEE 802.1 additions for bounded latency.

| Standard | Function |
|---|---|
| 802.1AS | Shared time across the network |
| 802.1Qbv | Time-aware shaper: scheduled gates for traffic classes |
| 802.1Qbu with 802.3br | Frame preemption of low-priority frames |
| 802.1CB | Redundant copies over separate paths |

Related industrial Ethernet systems include **EtherCAT**, **PROFINET** and **EtherNet/IP**. Each uses its own method for determinism.

---

## 10. Common Mistakes

- **Confusing MAC and PHY.** MAC handles frames; PHY handles electrical signals.

- **Leaving out the magnetics** or connecting the PHY straight to the RJ45.

- **Quoting link speed as data rate.** Overhead and software reduce goodput.

- **Forgetting preamble and gap** in efficiency calculations.

- **Two devices with the same MAC address** on one LAN.

- **Assuming Ethernet is deterministic.** It needs TSN or an industrial protocol for guarantees.

---

## 11. Exam Notes

### Checklist

- [ ] MCU, MAC, PHY, magnetics, RJ45 diagram.
- [ ] MII and RMII; MDIO.
- [ ] ENC28J60 against W5500 against integrated MAC.
- [ ] Frame fields; 46 to 1500; 64 to 1518.
- [ ] 38 bytes of overhead; 97.5% best case.
- [ ] DMA descriptor ring; lwIP against uIP; PoE; TSN.

### Likely Questions

1. **Q: What is the difference between MAC and PHY?**
   **A:** MAC is the data-link block for framing and addressing; PHY is the physical-layer transceiver.

2. **Q: Why is the W5500 useful on an 8-bit MCU?**
   **A:** It implements TCP/IP in hardware, so the MCU only reads and writes sockets over SPI.

3. **Q: Find the efficiency for a 100-byte Ethernet payload.**
   **A:** $100/138 = 72.5\%$.

4. **Q: Why use a DMA ring buffer?**
   **A:** Frames are received without the CPU copying each byte, and several can queue while the CPU is busy.

5. **Q: What does TSN add to Ethernet?**
   **A:** Time synchronisation, scheduling, preemption and redundancy for bounded latency.
