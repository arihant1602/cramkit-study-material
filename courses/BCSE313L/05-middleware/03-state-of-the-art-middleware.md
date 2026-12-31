---
title: "State-of-the-Art Middleware Infrastructures"
summary: "Representative middleware for fog and edge, how they differ, and what gaps remain."
---

# State-of-the-Art Middleware Infrastructures

## The idea in plain language

Several research systems show different answers to the same question: **who coordinates, and what resources are used?** You do not need their code, only their idea and how they differ.

## Representative systems

| System | Idea | Resources | Coordination |
|---|---|---|---|
| **FemtoClouds** | Idle phones and laptops in one place form a small cloud; a controller receives task requests and schedules them on capable idle devices | Co-located mobile devices | Central controller |
| **Serendipity** | A mobile device offloads parts of a job to other devices it meets opportunistically | Intermittently connected peers | Initiating device |
| **Cloudlet and OpenStack++** | VM-based offloading to a nearby server | Fixed x86 servers | Server side |
| **Nebula** | Decentralised edge cloud from **volunteer** nodes, keeping computation near the data it uses | Volunteer compute and storage nodes | Central management with compute pool and data store |
| **ParaDrop** | Multi-tenant platform running containerised services on Wi-Fi gateways | Gateways | Backend controller |
| **FocusStack** | Selects suitable edge devices by location and capability before deploying, built on cloud tooling | Mobile and IoT devices | Cloud side |
| **ContextAiDe** | Context-aware middleware for mobile crowdsensing that picks participants and optimises offloading | Phones, edge and cloud | Server assisted |

## Classifying them

| Question | Options |
|---|---|
| Where are resources? | Infrastructure (servers, gateways) or ad-hoc (user devices) |
| Who decides? | Centralised or distributed |
| What runs? | VMs, containers, functions or app tasks |
| Which applications? | Offloading, streaming, crowdsensing, batch |

```mermaid
flowchart TB
    M["Fog and edge middleware"] --> I["Infrastructure based: cloudlet, ParaDrop"]
    M --> V["Volunteer or peer based: Nebula, FemtoClouds, Serendipity"]
    M --> C["Context and selection aware: FocusStack, ContextAiDe"]
```

## Gaps that remain

- Few support **all** of discovery, context awareness, mobility, security and QoS together.
- Incentives and trust for volunteer devices.
- Interoperability between platforms.
- Predicting mobility and availability reliably.

## Worked example: volunteer capacity

A lab has 30 idle phones. Each contributes 2 units of compute but is present and willing with probability 0.6.

- Expected capacity: $30 \times 0.6 \times 2 = 36$ units.
- A critical task copied to 2 phones finishes if at least one stays: $1 - 0.4^2 = 0.84$. With 4 copies: $1 - 0.4^4 = 0.9744$.

Volunteer systems trade reliability for free capacity and pay for it with replication.

## Choosing for a scenario

| Scenario | Suitable style |
|---|---|
| Conference hall with many idle laptops | FemtoClouds-like |
| Home gateways hosting tenant services | ParaDrop-like |
| City crowdsensing | Context-aware participant selection |
| Data-heavy analysis with donated machines | Nebula-like |

## Comparing two in an answer

**FemtoClouds versus cloudlet:** both bring computation near the user. A cloudlet is a provisioned, powered, stationary server; a femto cloud is assembled from devices that happen to be present. The cloudlet is dependable but must be bought. The femto cloud is free and grows with the crowd but shrinks without warning, so its controller has to estimate how long each device will stay.

**Nebula versus commercial cloud:** Nebula relies on donated nodes near the data, which cuts data movement and cost but requires tolerance of unreliable and untrusted participants.

## Features to check in any middleware

1. How are devices discovered?
2. What context is monitored?
3. How are participants selected?
4. What happens on failure or departure?
5. How are code and data protected?
6. Which application types are supported?

## Common mistakes

- Treating all of them as cloud platforms.
- Ignoring that volunteer nodes can leave at any time.
- Giving names with no distinguishing idea.

## Exam notes

**Memorise**

- [ ] FemtoClouds, Serendipity, Nebula, ParaDrop, cloudlet
- [ ] Infrastructure versus volunteer, central versus distributed

**Likely questions**

1. **What is FemtoClouds?**
   A system that pools co-located idle mobile devices, with a controller scheduling tasks.
2. **What is Nebula?**
   An edge cloud built from volunteer nodes with data-aware placement.
3. **State one open gap.**
   Integrated handling of mobility, security and QoS.
