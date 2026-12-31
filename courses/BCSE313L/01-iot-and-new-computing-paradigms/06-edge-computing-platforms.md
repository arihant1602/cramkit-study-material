---
title: "Edge Computing Platforms"
summary: "Commercial and open platforms for running fog and edge applications, and how to choose between them."
---

# Edge Computing Platforms

## The idea in plain language

A platform is the software that turns a router, gateway or small server into a place where you can **deploy and run your own code**. It gives a runtime (VM or container), connects devices, and links the node to the cloud.

## What a platform should provide

1. A runtime for isolated applications.
2. Device connectivity and protocol support (MQTT, XMPP, CoAP, HTTP).
3. Stream processing close to the data.
4. Deployment, update and removal from a central place.
5. Security: identity, access control, isolation.

## Platforms discussed in the textbook

| Platform | Origin | Virtualisation or core | Good for | Limitation |
|---|---|---|---|---|
| **Cisco IOx** | Commercial (Cisco) | Applications on Cisco routers and gateways | Industrial networking | Tied to the vendor |
| **OpenStack++** | Carnegie Mellon University | VM-based cloudlets on ordinary x86 machines | Mobile application offloading | Too heavy for routers and hubs |
| **WSO2 IoT Server** | Open source, built on the WSO2 server | Device integration, MQTT and XMPP, embedded Siddhi stream engine | Real-time processing on outer-edge devices | Partial deployment support |
| **Apache Edgent** (formerly Quarks) | Contributed by IBM | Stream runtime for edge devices, works with Spark, Storm, Flink in the cloud | Moving analytics between cloud and edge | Stream analytics only |

The textbook's verdict: the open platforms are **at an early stage**, and none yet deploys and manages applications across **all** layers of the edge hierarchy. The reason is largely the inflexibility of existing commercial devices, which is also an opportunity for vendors.

> [!WARNING]
> This list reflects the textbook's time of writing. Apache Edgent has since been retired by the Apache project. For exams, answer with the textbook platforms; for real projects, check current support.

Other widely used options outside the textbook list include lightweight Kubernetes distributions such as K3s, KubeEdge, AWS IoT Greengrass and Azure IoT Edge.

## VMs or containers on the edge?

| Factor | Virtual machine | Container |
|---|---|---|
| Image size | Gigabytes | Often tens to hundreds of MB |
| Start time | Tens of seconds or more | About a second or less to a few seconds |
| Isolation | Strong (own kernel) | Weaker (shared kernel) |
| Fit on small devices | Poor | Good |

The trend in edge platforms is towards **containers** (such as Docker), because edge hardware is small.

## Worked example: how many services fit on a gateway?

A gateway has 4 GB of RAM, with 1 GB used by the operating system.

- Each VM-based service needs 768 MB: $\lfloor 3072 / 768 \rfloor = 4$ services.
- Each container-based service needs 150 MB: $\lfloor 3072 / 150 \rfloor = 20$ services.

Containers give five times the density here, ignoring CPU limits.

## Worked example: choosing a platform

| Requirement | Choice | Why |
|---|---|---|
| Offload AR rendering from phones to a server in a lab | OpenStack++ | VM cloudlet on x86 |
| Filter sensor streams on a small device and continue analysis in Spark | Apache Edgent | Edge stream runtime |
| Onboard Arduino, Raspberry Pi and phones into one system with event rules | WSO2 IoT Server | Device integration plus Siddhi |
| Run apps inside existing industrial routers | Cisco IOx | Built into the router |

## Anatomy of an edge application on a platform

```mermaid
flowchart LR
    D["Devices"] -->|"MQTT"| A["Protocol adapter"]
    A --> S["Stream rules and analytics"]
    S --> L["Local actuation"]
    S -->|"summaries"| C["Cloud services"]
    C -->|"new versions of the app"| S
```

A platform supplies the adapter, the runtime for the middle box, and the path by which new versions arrive. The developer writes mainly the rules.

## Example of an event rule

Stream engines such as Siddhi, or a few lines of code on any runtime, express rules like "if the average vibration of a motor over the last 10 seconds is above the limit, stop the motor and report". Only the report goes to the cloud. With a sensor sampling at 100 Hz, a 10 s window holds 1000 samples, yet the message sent upward is a single small record.

## Common mistakes

- Saying OpenStack++ suits routers. It targets x86 machines with VMs.
- Forgetting Siddhi when describing WSO2 IoT Server.
- Writing that current platforms fully cover the hierarchy. They do not.

## Exam notes

**Memorise**

- [ ] Cisco IOx, OpenStack++, WSO2 IoT Server, Apache Edgent
- [ ] One strength and one limit each
- [ ] Why containers are preferred

**Likely questions**

1. **What is OpenStack++?**
   A CMU framework providing VM-based cloudlets on x86 computers for mobile offloading.
2. **What does Apache Edgent do?**
   Distributed stream processing across edge and cloud, with migration of analytics between them.
3. **State one common limitation of current platforms.**
   No deployment and management support across all edge layers.
4. **Why containers on edge nodes?**
   Small footprint and quick start.
