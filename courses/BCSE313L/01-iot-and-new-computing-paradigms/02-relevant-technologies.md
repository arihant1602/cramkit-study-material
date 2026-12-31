---
title: "Relevant Technologies: Cloudlet, MEC, MCC, Mist, Fog and Edge"
summary: "The family of near-user computing paradigms, what each means, and how they differ."
---

# Relevant Technologies: Cloudlet, MEC, MCC, Mist, Fog and Edge

## The idea in plain language

Many research groups and companies had the same idea, "put computing near the user", and gave it different names. The names differ mainly in **who runs the servers**, **where exactly they sit** and **what they were designed for**.

## Definitions

| Term | Short definition |
|---|---|
| **Cloud computing** | On-demand, pay-per-use computing from large centralised data centres |
| **Edge computing** | Processing at or near the edge of the network, close to where data is produced |
| **Fog computing** | A system-level layer that extends the cloud towards the things, using nodes anywhere between them (routers, gateways, small servers) |
| **Cloudlet** | A small, VM-based server cluster one wireless hop from the user, for offloading from mobile devices |
| **MEC** | Multi-access Edge Computing (formerly Mobile Edge Computing): an ETSI standard for computing inside the telecom access network, such as at base stations |
| **MCC** | Mobile Cloud Computing: mobile devices offload storage and computation to a cloud |
| **Mist computing** | Computing pushed to the extreme edge, on or right beside the sensors and actuators |

## A short timeline of the ideas

1. **Edge computing** appears in the mid 2000s for distributing program methods and data to the network edge.
2. **Cloudlets** (2009) give mobile apps a nearby substitute for the distant cloud.
3. **Fog computing** (introduced by Cisco, 2012) aims to complete the cloud by extending it to the network gateways; the OpenFog Consortium later defined a reference architecture.
4. **MEC** is standardised by ETSI for telecom operators, building on Network Function Virtualisation (NFV) equipment already in base stations.

The textbook uses **Fog and Edge Computing (FEC)** for the whole domain, because fog cannot be deployed or managed without edge technologies.

## Comparison

| Feature | Cloudlet | MEC | Fog | Mist |
|---|---|---|---|---|
| Location | Same Wi-Fi network | Radio access network | Anywhere between things and cloud | On or next to devices |
| Typical owner | Venue or enterprise | Telecom operator | ISP, enterprise, individuals | Device owner |
| Virtualisation | Virtual machines | VMs and containers via NFV | Containers, VMs | Lightweight code on microcontrollers |
| Main aim | Offload heavy mobile tasks | Low-latency telecom services | Complete the cloud for IoT | Device self-awareness and autonomy |

```mermaid
flowchart TB
    CL["Cloud"] --- F["Fog: routers, gateways, micro data centres"]
    F --- M["MEC servers at base stations"]
    F --- CLT["Cloudlets in the local network"]
    M --- D["Mobile and IoT devices"]
    CLT --- D
    D --- MI["Mist: sensors and actuators"]
```

## Enabling technologies

- **Virtualisation**: virtual machines, containers (for example Docker) and unikernels allow isolated, movable applications.
- **Software Defined Networking (SDN)**: a software controller programs how traffic is forwarded.
- **NFV**: network functions such as firewalls run as software on general hardware.
- **Lightweight protocols**: MQTT, CoAP, AMQP, XMPP; short-range radios such as Bluetooth Low Energy, ZigBee and Z-Wave.

## Worked example: choosing a paradigm

| Scenario | Choice | Reason |
|---|---|---|
| Augmented reality guide inside one museum | Cloudlet | Heavy rendering, one local Wi-Fi network |
| Hazard warnings to cars on a highway | MEC | Cellular coverage and mobility |
| Water network across a whole district | Fog | Many layers of gateways and regional nodes |
| Soil sensor that opens a valve by itself | Mist | Must act even with no network |

Data rate check for the soil sensor: one 20-byte reading every 10 minutes is $20 \times 6 \times 24 = 2880$ bytes a day, so the reason for local action is **availability**, not bandwidth.

## How they fit together in one application

Take a smart ambulance. A **mist** function on the patient monitor raises an alarm from the raw signal. A **cloudlet-like** computer inside the ambulance analyses the ECG without any network. An **MEC** server at the base station helps with traffic-aware routing while the vehicle moves. **Fog** nodes of the city coordinate signals along the route. The **cloud** stores the record and trains better models. These paradigms are therefore **complementary layers**, not competitors.

## Questions that separate them

1. **Who owns the node?** A telecom operator points to MEC; a venue owner to a cloudlet.
2. **How many hops away is it?** Zero is mist, one wireless hop is a cloudlet.
3. **Does it need the Internet to work?** Mist and cloudlet functions can be designed not to.
4. **Which access network does it rely on?** MEC is tied to the operator's radio access network; fog is not tied to any.

## Common mistakes

- Calling MEC and fog identical. MEC is a telecom standard and one practical way to realise fog.
- Saying mist is above fog. Mist is the lowest, closest to the things.
- Confusing MCC with MEC: MCC traditionally offloads to a remote cloud; MEC provides computing within the access network.

## Exam notes

**Memorise**

- [ ] One-line definitions of cloudlet, MEC, MCC, mist, edge, fog
- [ ] MEC is from ETSI; fog was introduced by Cisco; OpenFog Consortium
- [ ] Textbook term FEC

**Likely questions**

1. **What is a cloudlet?**
   A small virtualised server placed one hop from mobile users for offloading.
2. **Differentiate fog and mist.**
   Fog nodes are network intermediaries above the devices; mist runs on the devices themselves.
3. **What does MEC stand for and who standardised it?**
   Multi-access Edge Computing, ETSI.
4. **Name three enabling technologies.**
   Virtualisation, SDN and NFV.
