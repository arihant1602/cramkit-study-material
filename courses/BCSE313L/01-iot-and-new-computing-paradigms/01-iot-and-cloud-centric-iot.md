---
title: "IoT and the Limits of Cloud-Centric IoT"
summary: "What the Internet of Things is, how cloud-centric IoT works, and why it struggles with bandwidth, latency and reliability."
---

# IoT and the Limits of Cloud-Centric IoT

## The idea in plain language

The **Internet of Things (IoT)** means everyday objects (sensors, machines, cameras, meters, wearables) that can sense, communicate and sometimes act without a person typing anything. In the first generation of IoT systems, the objects were kept simple and everything intelligent happened in a distant cloud data centre. That arrangement is called **Cloud-centric IoT (CIoT)**. It is easy to build, but it breaks down when there are too many devices, too much data or too little time.

## Definition

IoT is a network of uniquely identifiable physical things, embedded with sensing, computing and communication ability, that collect and exchange data so that the environment can be monitored and controlled.

**CIoT** is an IoT architecture in which things act as sensors and actuators, gateways forward their data over the Internet, and a central cloud does the storage, processing and decision making.

## How CIoT works

```mermaid
flowchart LR
    T["Things: sensors and actuators"] --> G["Gateway or router"]
    G --> I["Internet core network"]
    I --> C["Cloud: store, analyse, decide"]
    C --> I
    I --> G
    G --> T
```

1. A sensor measures something (temperature, image, heart rate).
2. A gateway relays the reading to the cloud over the Internet.
3. The cloud stores and analyses it.
4. A command or alert travels all the way back.

Every decision therefore needs a full round trip.

## The challenges: BLURS

| Letter | Challenge | What goes wrong |
|---|---|---|
| B | **Bandwidth** | Billions of devices stream raw data through the same links, especially video |
| L | **Latency** | Control loops in vehicles or factories cannot wait for a distant server |
| U | **Uninterrupted** | A lost Internet link stops the whole service |
| R | **Resource constraint** | Small devices cannot run heavy processing or strong protocols on their own |
| S | **Security** | Many weak devices are hard to protect and update from far away |

The growth of these problems raises the question that drives the whole course: what can be moved **closer to the things**? The answer is fog and edge computing.

## Worked example: bandwidth and storage of a camera network

A city has 400 cameras, each producing 4 Mbps.

**Cloud-centric:** the total uplink load is $400 \times 4 = 1600$ Mbps. Data per day:

$$\frac{1600 \times 10^6}{8} \times 86400 = 1.728 \times 10^{13} \text{ bytes} = 17.28 \text{ TB}$$

**With local filtering:** suppose a nearby node keeps only the clips that contain motion, about 2% of the data. The uplink drops to $0.02 \times 1600 = 32$ Mbps, or 345.6 GB per day. The cloud still receives everything that matters, at one fiftieth of the traffic.

## CIoT compared with fog-assisted IoT

| Aspect | Cloud-centric IoT | Fog and edge assisted IoT |
|---|---|---|
| Where data is processed | Distant data centre | Near the source first, cloud later |
| Latency | High and variable | Low and more predictable |
| Core network traffic | Raw data | Filtered or summarised data |
| Internet outage | Service stops | Local functions can continue |
| Privacy | Raw personal data leaves the site | Can be anonymised locally |
| Management | Simple, one place | Harder, many distributed nodes |
| Capacity | Practically unlimited | Limited per node |

## Where IoT is used

Smart homes, smart cities, healthcare monitoring, connected vehicles, industrial automation, agriculture and environmental monitoring. The applications differ, but each follows the same loop: **sense, communicate, process, act**.

## The layers of an IoT system

It helps to separate the jobs that any IoT system performs, whatever the paradigm.

| Layer | Job | Typical parts | Typical failure |
|---|---|---|---|
| Perception | Measure and act | Sensors, actuators, tags | Faulty or drifting sensor |
| Network | Carry data | Radios, gateways, routers | Lost or congested link |
| Processing | Turn data into decisions | Fog nodes, cloud servers | Overload |
| Application | Deliver value to users | Dashboards, alerts, control apps | Wrong or late action |

In CIoT the processing layer lives entirely in the cloud. Fog computing spreads it between the network and the cloud, which changes where failures matter: losing the Internet link no longer removes all processing.

## Applying BLURS to a scenario

For a long answer, take each letter and tie it to the system in the question. For a remote farm: **bandwidth** is limited because the only link is a weak cellular one; **latency** matters for pump control; **uninterrupted** service is at risk during storms; **resource constraint** applies to battery soil probes; **security** matters because unattended devices can be tampered with. One sentence each is enough to show understanding.

## Common mistakes

- Saying that fog replaces the cloud. It **complements** it; long-term storage and heavy training still suit the cloud.
- Treating latency and bandwidth as the same problem. A fast link can still have high latency over a long distance.
- Listing BLURS without saying why each one matters for a given scenario.

## Exam notes

**Memorise**

- [ ] IoT definition and the loop sense, communicate, process, act
- [ ] CIoT definition and its four-step data path
- [ ] BLURS: bandwidth, latency, uninterrupted, resource constraint, security

**Likely questions**

1. **What is cloud-centric IoT?**
   IoT in which devices only sense and actuate, and the central cloud processes data and takes decisions.
2. **Why is CIoT unsuitable for a braking system?**
   The round trip to the cloud is long and unpredictable, and the link may drop.
3. **Expand BLURS.**
   Bandwidth, latency, uninterrupted, resource constraint, security.
4. **Compare CIoT with a fog-based design for health monitoring.**
   CIoT sends every vital sign to the cloud; the fog design detects emergencies at a nearby node, raises alerts even without Internet, and uploads summaries.
