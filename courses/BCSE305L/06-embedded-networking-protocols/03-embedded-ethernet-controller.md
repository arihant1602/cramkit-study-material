---
title: "Embedded Ethernet Controller"
summary: "Ethernet frame, CSMA/CD, MAC and PHY, controller architecture, interfacing over SPI and performance calculations."
---

# Embedded Ethernet Controller

## The idea

To put a device on a wired LAN or the internet it needs Ethernet. A small microcontroller cannot produce the signals itself, so an **Ethernet controller** chip handles the framing and electrical side and hands whole packets to software.

## Ethernet basics

Ethernet (IEEE 802.3) works at the physical and data link layers.

| Field | Bytes |
| --- | --- |
| Preamble and start delimiter | 8 |
| Destination MAC | 6 |
| Source MAC | 6 |
| Type or length | 2 |
| Data | 46 to 1500 |
| Frame check sequence (CRC-32) | 4 |

Frame size is 64 to 1518 bytes (excluding preamble). A 12 byte time gap separates frames.

Shared half duplex Ethernet uses **CSMA/CD**: listen, send, detect a collision, send a jam signal and wait a random, doubling backoff. Modern switched full duplex links have no collisions.

## Controller architecture

```mermaid
flowchart LR
    MCU["Microcontroller: TCP/IP stack"] <-->|"SPI or parallel bus, INT pin"| IF["Host interface and registers"]
    IF <--> BUF["Transmit and receive buffer RAM"]
    BUF <--> MAC["MAC: framing, CRC, address filter"]
    MAC <--> PHY["PHY: line coding"]
    PHY <--> MAG["Magnetics and RJ45"]
```

| Block | Job |
| --- | --- |
| MAC | Frames, addresses, CRC, medium access |
| PHY | Converts bits to line signals, link detection, auto negotiation |
| Buffer RAM | Holds packets so the slow host can keep up |
| Filters | Drop frames not for this device |
| Magnetics | Isolation |

## Common controllers

| Part | Interface | Note |
| --- | --- | --- |
| ENC28J60 (Microchip) | SPI | 10 Mbit/s, MAC and PHY; software runs TCP/IP |
| W5500 (WIZnet) | SPI | 10/100, TCP/IP built into hardware |
| On-chip MAC in ARM microcontrollers | MII or RMII to external PHY | High performance |

## Operation

**Initialise:** reset, set MAC address, buffer sizes and filters, enable reception and interrupt.

**Transmit:** copy destination, source, type and data into the buffer, set length, start; controller adds preamble, padding and CRC, then raises done.

**Receive:** controller checks address and CRC, stores the frame, raises an interrupt; software reads it and frees the space.

```text
ethernet_isr:
    while packets pending:
        read length and frame from controller buffer
        if type = ARP: answer
        else if type = IPv4: pass to IP, then TCP or UDP
        release buffer space
```

## Protocol stack on the device

```mermaid
flowchart TD
    A["Application: HTTP, MQTT"] --> T["TCP or UDP"]
    T --> I["IP, ICMP, ARP"]
    I --> M["Ethernet MAC"]
    M --> P["PHY"]
```

Small systems use compact stacks such as lwIP or uIP.

## Worked example 1: efficiency and padding

A sensor sends 10 bytes over UDP. Payload $= 20$ (IP) $+ 8$ (UDP) $+ 10 = 38$ bytes, below 46, so 8 bytes of padding are added.

On the wire: $8 + 14 + 46 + 4 + 12 = 84$ byte times. Efficiency $= 10/84 = 11.9$ percent. At 10 Mbit/s, one frame takes $84 \times 8 / 10^7 = 67.2$ microseconds, about 14,880 frames per second.

With 1472 bytes of data: on the wire 1538 bytes, efficiency $= 1472/1538 = 95.7$ percent.

## Worked example 2: SPI bottleneck

Reading a 1500 byte packet over an 8 MHz SPI takes $1500 \times 8 / 8 \times 10^6 = 1.5$ ms, while it arrived at 10 Mbit/s in 1.2 ms. Back to back full frames can overflow the buffer, so flow control or a faster interface is needed.

## Ethernet versus CAN

| Point | Ethernet | CAN |
| --- | --- | --- |
| Speed | 10 Mbit/s to Gbit/s | Up to 1 Mbit/s |
| Payload | 1500 bytes | 8 bytes |
| Addressing | MAC address | Message ID |
| Timing | Not guaranteed by basic Ethernet | Priority based |
| Cost and software | Higher | Lower |

## Common mistakes

- Confusing MAC and PHY.
- Forgetting the 46 byte minimum payload.
- Assuming the controller always implements TCP/IP.
- Using a non unique MAC address.

## Exam notes

**Memorise:** frame format and limits, block diagram, transmit and receive steps.

**Likely questions**

1. *Minimum and maximum frame?* 64 and 1518 bytes.
2. *Role of the PHY?* Electrical signalling on the cable.
3. *Why buffer memory?* The host cannot take data at line speed.
4. *MAC address length?* 48 bits.
