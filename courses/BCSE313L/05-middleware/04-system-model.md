---
title: "Middleware System Model"
summary: "The entities, execution environment, task types and the modules of a fog and edge middleware architecture."
---

# Middleware System Model

## The idea in plain language

The system model lists **what exists** (devices and servers), **what runs** (tasks) and **which middleware modules** tie them together.

## Entities

| Layer | Members | Role |
|---|---|---|
| Embedded sensors and actuators | Cameras, wearables, environment sensors | Produce data, act |
| Personal and user devices | Phones, tablets, laptops | Sense, compute, may volunteer |
| Fog servers and cloudlets | Local servers, gateways, base stations | Heavier processing and coordination |
| Cloud | Data centres | Storage, global analysis |

## Execution environment

Applications are split into tasks. Devices register, advertise capability, receive code and data, execute and return results. Devices can be **task initiators**, **participants** or both.

## Task types

| Nature | Meaning | Example |
|---|---|---|
| Quick response | Short, deadline driven | Obstacle alert |
| Stream | Continuous flow | Video analytics |
| Batch | Large, delay tolerant | Nightly report |
| Divisible or dependent | Parallel parts, or a chain | Image tiles, or detect then recognise |

## Architecture modules

```mermaid
flowchart TB
    APP["Application interface (API)"]
    APP --> SEC["Security: authentication, privacy, encryption"]
    SEC --> DD["Device discovery"]
    DD --> CTX["Context monitoring and prediction"]
    CTX --> SEL["Selection of participating devices"]
    SEL --> SCH["Task scheduling and resource management"]
    SCH --> EXE["Execution management"]
    EXE --> DA["Data analytics"]
    SCH --> NET["Network and mobility management"]
    EXE --> RES["Sensors, actuators, compute, storage"]
```

| Module | Does |
|---|---|
| API | Lets apps submit tasks and requirements |
| Security | Admits trusted devices, protects data and code |
| Device discovery | Finds and tracks resources |
| Context monitoring and prediction | Battery, location, load, signal and their likely future |
| Selection | Picks participants meeting requirements |
| Scheduling and resources | Maps tasks, reserves capacity, balances load |
| Execution management | Deploys code, monitors, recovers, collects results |
| Data analytics | Filters, aggregates, infers |
| Network and mobility | Chooses links, handles handover |

## Request flow

1. App submits a task with deadline and resource needs.
2. Discovery provides candidates.
3. Context module filters those likely to stay and afford it.
4. Scheduler assigns.
5. Execution manager runs and watches; reassigns on failure.
6. Results are aggregated and returned.

## Worked example: selecting a participant

A task needs 2 s on a reference device and must finish within 5 s. Transfer adds 1 s.

| Device | Speed factor | Battery | Expected stay | Time | Eligible |
|---|---|---|---|---|---|
| A | 1.0 | 60% | 30 s | $1 + 2/1.0 = 3$ s | Yes |
| B | 2.0 | 8% | 60 s | $1 + 1 = 2$ s | No: battery below 20% limit |
| C | 0.4 | 90% | 90 s | $1 + 5 = 6$ s | No: misses deadline |
| D | 2.0 | 70% | 1.5 s | 2 s | No: leaves before finishing |

Choose A. The fastest device is not automatically the best.

## Centralised and distributed control

| | Centralised middleware | Distributed middleware |
|---|---|---|
| Who decides | A server or fog controller | Devices negotiate among themselves |
| View | Global | Local |
| Failure | Single point unless replicated | Degrades gracefully |
| Overhead | Reporting to the centre | Messages between peers |

A common compromise is hierarchical: a controller in each area decides locally and reports summaries upward.

## Security duties inside the model

Authenticate devices before they receive tasks; encrypt task data in transit; run received code in a **sandbox** so it cannot read the owner's files; give volunteers only the data they need; and check results, for example by sending the same task to two devices and comparing, when participants are not fully trusted.

## Common mistakes

- Omitting security or context from the diagram.
- Scheduling before discovering and filtering.
- Ignoring task dependencies.

## Exam notes

**Memorise**

- [ ] Entity layers; task natures
- [ ] Modules in order

**Likely questions**

1. **Draw the middleware architecture.**
   API, security, discovery, context, selection, scheduling, execution, analytics, network.
2. **What does the context module do?**
   Monitors and predicts device state for adaptive decisions.
3. **What happens when a participant fails?**
   Execution management reschedules from the last checkpoint.
