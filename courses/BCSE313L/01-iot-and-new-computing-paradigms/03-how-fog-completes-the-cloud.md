---
title: "Fog and Edge Completing the Cloud: SCALE and SCANC"
summary: "The five advantages of fog and edge computing (SCALE) and the five mechanisms that deliver them (SCANC)."
---

# Fog and Edge Computing Completing the Cloud

## The idea in plain language

The cloud is far away and the things are weak. Fog and edge computing fill the gap so that there is a **continuum of service** from cloud to thing. Remember two words: **SCALE** tells you *why* it helps, and **SCANC** tells you *how*.

## SCALE: the five advantages

| Letter | Advantage | Meaning | Example |
|---|---|---|---|
| S | **Security** | Extra protection close to devices | A nearby node pushes a security patch to field sensors over the best local path |
| C | **Cognition** | Nodes understand the client's objectives and decide where and when to compute, store and control | A gateway reorganises itself when a neighbour fails |
| A | **Agility** | Faster, wider deployment, even by small providers through open interfaces and SDKs | A shop rents spare capacity on its own router |
| L | **Latency** | Rapid response for time-critical applications | Emergency stop on a robot arm |
| E | **Efficiency** | Better performance and less wasted cost, mostly bandwidth | Health gateway analyses data and uploads only results |

## SCANC: the five mechanisms of a fog node

| Letter | Mechanism | What it covers |
|---|---|---|
| S | **Storage** | Temporary storage and caching near users |
| C | **Compute** | Infrastructure or Platform as a Service (VMs, containers) and Software as a Service |
| A | **Acceleration** | Network acceleration (programmable routing, SDN) and compute acceleration (GPU, FPGA) |
| N | **Networking** | Vertical and horizontal connectivity |
| C | **Control** | Deployment, actuation, mediation and security control |

```mermaid
flowchart LR
    T["Things"] --> N["Fog node: Storage, Compute, Acceleration, Networking, Control"]
    N --> C["Cloud"]
```

### Details worth a mark

- **Compute as SaaS** has two forms: **on-demand data processing (ODP)**, where preinstalled methods process data sent in request and response style, and **Context as a Service (CaaS)**, where the node collects data and turns it into meaningful information.
- **Vertical networking** links things to cloud over IP: TCP or UDP sockets, HTTP, CoAP (request and response); MQTT, AMQP, XMPP (publish and subscribe).
- **Horizontal networking** links nearby devices with varied radios: Bluetooth, ZigBee (IEEE 802.15.4), Z-Wave.
- **Control** types: *deployment* (which program runs where and when), *actuation* (the node drives devices directly), *mediation* (interworking between different owners), *security* (authentication, authorisation, identity, protecting runtimes).

## Worked example: latency of one request

A device sends 200 kB of data for a task needing $4 \times 10^8$ CPU cycles. Ignore the tiny reply.

| Quantity | Cloud | Fog |
|---|---|---|
| Uplink rate | 10 Mbps (over the WAN) | 100 Mbps (local) |
| Round-trip propagation and queuing | 80 ms | 4 ms |
| CPU speed | 20 GHz equivalent | 4 GHz |

Time = transmission + round trip + computation.

- Transmission: $200 \times 8000 / (10 \times 10^6) = 160$ ms for cloud; 16 ms for fog.
- Computation: $4 \times 10^8 / (20 \times 10^9) = 20$ ms for cloud; 100 ms for fog.
- **Cloud total:** $160 + 80 + 20 = 260$ ms.
- **Fog total:** $16 + 4 + 100 = 120$ ms.

The fog node is five times slower at computing yet more than twice as fast overall. For a task with far more computation and little data, the answer could reverse.

## Mapping advantages to mechanisms

A good answer connects the two lists, because every advantage is delivered by some mechanism.

| Advantage | Mainly delivered by |
|---|---|
| Security | Control (authentication, isolation) and Networking (fast update paths) |
| Cognition | Control and Compute |
| Agility | Compute through open virtualised platforms and Control for deployment |
| Latency | Storage, Compute and Acceleration near the data |
| Efficiency | Storage and Compute, which keep raw data off the long link |

## Worked scenario: eldercare

A home gateway **stores** a day of sensor history, **computes** fall detection, uses its **networking** to talk ZigBee to sensors and IP to the cloud, and **controls** a door lock for paramedics. The family sees low **latency** alerts, the provider saves bandwidth (**efficiency**), and raw movement data stays at home (**security**). The same gateway can be reconfigured with new services (**agility**) and can change its behaviour at night (**cognition**).

## Common mistakes

- Mixing up the two acronyms. SCALE are benefits; SCANC are functions.
- Claiming fog is always faster. It depends on data size, computation and link speeds.
- Writing "Control" as only actuation. It has four types.

## Exam notes

**Memorise**

- [ ] SCALE: Security, Cognition, Agility, Latency, Efficiency
- [ ] SCANC: Storage, Compute, Acceleration, Networking, Control
- [ ] Four control types; ODP and CaaS

**Likely questions**

1. **How does fog complete the cloud?**
   It fills the gap between cloud and things, offering the SCALE advantages through SCANC mechanisms.
2. **Give an example of cognition.**
   A node deciding by itself to move a filtering service when load changes.
3. **What is network acceleration?**
   Using network virtualisation and SDN so that clients can choose better routing paths.
4. **Why are GPUs and FPGAs relevant?**
   They give compute acceleration; FPGAs can be reprogrammed in the field and are often more energy efficient.
