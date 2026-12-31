---
title: "Hierarchy of Fog and Edge Computing"
summary: "Inner-edge, middle-edge and outer-edge layers, the equipment in each, and how to place functions across them."
---

# Hierarchy of Fog and Edge Computing

## The idea in plain language

"The edge" is not one place. Looking outwards from the central cloud, there are three rings. The farther out you go, the closer you are to the data and the weaker the hardware.

## The three layers

```mermaid
flowchart TB
    CC["Central cloud in the core network"] --> IE["Inner-edge: WAN and MAN, ISP and regional data centres"]
    IE --> ME["Middle-edge: LAN and cellular networks"]
    ME --> OE["Outer-edge or mist: gateways, integrated devices, constrained devices"]
```

### Inner-edge (near the cloud)

Country, state and regional wide area networks: ISP data centres, the Evolved Packet Core of mobile operators and metropolitan networks. Uses: geographically distributed caching and processing to improve quality of experience, and in-country local clouds.

### Middle-edge

The most common meaning of fog and edge computing. Two kinds of network:

- **LAN** (Ethernet, wireless LAN, campus network): gateway devices such as industrial routers with virtualisation, or local servers one hop away (local cloud or cloudlet).
- **Cellular network**: macrocell, microcell, picocell and femtocell base stations hosting FEC services, suited to vehicles, mobile health and augmented reality.

### Outer-edge (also extreme edge, far edge, mist)

The front end of the IoT network, with three device types:

| Device type | Description | Examples |
|---|---|---|
| **Constrained devices** | Microcontrollers with very little processing and memory; sense and actuate | Arduino Uno (ATmega328, up to 20 MHz, 32 kB flash) |
| **Integrated devices** | Decent processors, several radios, built-in sensors and storage | Smartphones, tablets |
| **IP gateway devices** | Hubs that translate low-power radio traffic (BLE, ZigBee, Z-Wave) into IP | Raspberry Pi running containers |

Constrained devices often do not speak IP over Wi-Fi because it costs too much energy, which is why gateways are needed.

## Comparison

| Property | Inner-edge | Middle-edge | Outer-edge | Central cloud |
|---|---|---|---|---|
| Distance to thing | Hundreds of km | Metres to a few km | Zero to metres | Often thousands of km |
| Capacity | High | Medium | Low | Very high |
| Mobility of nodes | None | Low | Often high | None |
| Reliability | High | Medium | Low | High |

## Worked example: propagation delay

Signals in optical fibre travel at about $2 \times 10^8$ m/s, which is $2 \times 10^5$ km/s.

- Data centre 2000 km away: $2000 / (2 \times 10^5) = 10$ ms one way, at least 20 ms round trip.
- Middle-edge server 10 km away: $0.05$ ms one way.

Real delays are higher because of queuing, routing and radio access, but distance sets a floor that no extra bandwidth can remove.

## Worked example: placing the functions of a smart factory

| Function | Deadline | Layer | Reason |
|---|---|---|---|
| Stop motor on overheating | about 10 ms | Outer-edge | Must work with no network |
| Vision inspection of parts | about 100 ms | Middle-edge | Needs a GPU server nearby |
| Compare factories in a region | seconds | Inner-edge | Regional aggregation |
| Train the defect model on a year of data | hours | Cloud | Needs large storage and compute |

The rule: **place each function at the highest layer that still meets its deadline and data constraints**, because higher layers are cheaper and more powerful.

## Moving work between layers

Placement is not fixed forever. Three movements have names that are useful in answers:

- **Offloading upward**: a constrained or integrated device sends heavy work to the middle or inner edge or the cloud.
- **Offloading downward**: the cloud pushes filtering or caching closer to users.
- **Peer cooperation**: nodes in the same layer share work, for example neighbouring gateways.

## Worked example: does the gateway have enough capacity?

A gateway receives messages from 300 constrained devices, each sending one message every 2 s, so 150 messages per second. Each message costs 4 ms of processor time on one core. The demand is $150 \times 0.004 = 0.6$ cores, so one core is 60% busy. If the number of devices doubles, demand is 1.2 cores: at least a second core is needed, or half the devices must attach to another gateway. This kind of check decides whether the outer edge can keep a function or whether it must move up a layer.

## Common mistakes

- Reading "inner" as closest to the user. Inner-edge is closest to the **core cloud**.
- Forgetting that smartphones are outer-edge (integrated) devices.
- Placing everything at the outer edge without checking compute and memory.

## Exam notes

**Memorise**

- [ ] Inner, middle, outer and one example of each
- [ ] Three outer-edge device types
- [ ] LAN and cellular split in the middle-edge

**Likely questions**

1. **What is another name for the outer edge?**
   Extreme edge, far edge or mist.
2. **Where would a femtocell server sit?**
   Middle-edge, cellular network.
3. **Why do constrained devices need gateways?**
   They use low-power non-IP radios, so a gateway must relay to IP networks.
4. **Draw the hierarchy.**
   Cloud, inner-edge, middle-edge, outer-edge, as in the diagram.
