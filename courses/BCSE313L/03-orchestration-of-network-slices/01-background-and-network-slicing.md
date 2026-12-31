---
title: "Network Slicing: Introduction and Background (5G, SDN, NFV)"
summary: "What a network slice is, the 5G service families, SDN and NFV as building blocks, and the layered slicing framework."
---

# Network Slicing: Introduction and Background

## The idea in plain language

One physical network must serve very different users: people streaming video, millions of tiny sensors and a remote surgeon. **Network slicing** cuts the shared network into several **virtual networks**, each behaving as if it were built for one purpose.

## Definition

A **network slice** is an isolated, end-to-end logical network running on shared physical infrastructure, with its own virtual resources, topology, traffic handling, management policies and protocols, tailored to an application, use case or tenant.

## The three 5G service families

| Family | Needs | Examples |
|---|---|---|
| **eMBB** (enhanced mobile broadband) | Very high data rate | 4K video, AR and VR |
| **mMTC** (massive machine-type communications) | Huge number of low-rate devices, low energy | Smart meters, sensors |
| **uRLLC** (ultra-reliable low-latency communications) | Very low delay and very high reliability | Remote surgery, vehicle safety, factory control |

One design cannot satisfy all three cheaply, hence slices.

## Building block 1: SDN

SDN separates the **control plane** from the **data plane**. A logically centralised controller programs the switches.

**Role in cloud computing:** programmable virtual networks for each tenant, traffic engineering and load balancing, quick reconfiguration when VMs move, central policy and security, and bandwidth guarantees.

## Building block 2: NFV

**Network Function Virtualisation** turns functions such as firewalls, NAT and VPN, traditionally in dedicated boxes, into software called **Virtual Network Functions (VNFs)** on general servers. Chaining VNFs in order gives a **Service Function Chain (SFC)**. This reduces cost and lets capacity grow or shrink.

## How SDN and NFV complement each other

| | SDN | NFV |
|---|---|---|
| Virtualises or separates | Control from forwarding | Function from hardware |
| Gives a slice | Its own paths and forwarding rules | Its own firewall, gateway, detector instances |
| Without the other | Functions remain fixed boxes | Traffic cannot be steered flexibly through them |

**Example:** for a hospital slice, NFV starts a virtual firewall and a virtual anomaly detector on a fog server, and SDN installs rules that force monitor traffic through both, on a reserved path.

## Generic 5G slicing framework

```mermaid
flowchart TB
    S["Service and application layer: vehicles, AR and VR, mobile devices"]
    N["Network function and virtualisation layer: VNF life cycle, SDN, NFV"]
    I["Infrastructure layer: radio access, edge cloud, core network, cloud"]
    M["Slice management and orchestration (MANO)"]
    S --> N --> I
    M --- S
    M --- N
    M --- I
```

MANO (1) creates virtual network instances on the physical network, (2) maps network functions to them to form service chains, and (3) maintains communication with applications to manage life cycle and scaling.

## Benefits and difficulties

Benefits: customisation, isolation (a fault or congestion in one slice does not spread), lower capital and operating cost. Difficulties: sharing resources among slices with changing demand, mobility, virtualising radio resources and end-to-end orchestration.

## Worked example: slicing a smart surveillance link

A 100 Mbps uplink carries 12 cameras at 4 Mbps each, alarm signals and software updates.

| Slice | Type | Reserve | Priority |
|---|---|---|---|
| Alarms | uRLLC-like | 5 Mbps | Highest |
| Video | eMBB-like | $12 \times 4 = 48$ Mbps | Medium |
| Updates | Best effort | The rest, $100 - 48 - 5 = 47$ Mbps | Lowest |

If video bursts, it may borrow unused update bandwidth, but it can never take the 5 Mbps reserved for alarms. Updates can be throttled with no harm.

## The supporting computing layers

Slicing in 5G reaches beyond the radio network into computing:

- **Cloud Radio Access Network (C-RAN)** splits a base station into a **Remote Radio Head** at the mast and a pool of **Baseband Units** centralised in the cloud.
- **Fog RAN** uses fog resources to form such pools closer to the users.
- **MEC** places servers at base stations and access points for latency-sensitive services.
- **Software-Defined Clouds** virtualise compute, storage and network in data centres.

An end-to-end slice therefore crosses radio access, edge, core network and cloud, each of which has to reserve its share. A slice is only as good as its weakest segment: a low-latency radio slice is wasted if its traffic then queues behind bulk transfers in the core.

## Common mistakes

- Treating a slice as only a bandwidth limit. It includes compute, storage, functions and policies.
- Saying SDN and NFV are the same.
- Forgetting isolation and end-to-end in the definition.

## Exam notes

**Memorise**

- [ ] eMBB, mMTC, uRLLC
- [ ] SDN, NFV, VNF, SFC, MANO
- [ ] Three layers plus MANO

**Likely questions**

1. **What is the role of SDN in cloud computing?**
   Central, programmable control of the data centre network for tenants, traffic engineering and migration.
2. **How do SDN and NFV enable slicing?**
   NFV provides per-slice virtual functions; SDN steers each slice's traffic through them on isolated paths.
3. **Give an example of a uRLLC slice.**
   Vehicle collision warnings.
