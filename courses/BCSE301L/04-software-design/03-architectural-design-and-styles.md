---
title: "Architectural Design and Styles"
summary: "Architecture decisions, the main styles, control styles and how to pick and justify one."
---

# Architectural Design and Styles

## The idea in plain language

**Architecture** is the large scale structure: the components, the **connectors** between them and the constraints. It decides performance, security, availability and ease of change, and is expensive to alter later.

## Design steps

1. Put the system in **context** (external systems and users).
2. Identify **archetypes** (core abstractions).
3. Define components and refine them.
4. Instantiate and evaluate (for example with **ATAM**, which examines trade offs against quality scenarios).

## Styles

| Style | Idea | Good for | Trade off |
|---|---|---|---|
| Data centred (repository) | Components share a central store | IDEs, records systems | Store is bottleneck and single point of failure |
| Data flow (pipe and filter) | Data passes through transforms | Compilers, ETL | Poor for interaction |
| Call and return | Main program calls subprograms, or remote calls | Classic procedural | Changes ripple down |
| Object oriented | Objects pass messages | Domain rich systems | Must know object identity |
| Layered | Each layer uses the one below | Web and enterprise apps | Overhead, skipping layers breaks it |
| Client server | Clients request, servers provide | Shared services | Server dependency, network |
| MVC | Model, view, controller split | Interactive UI | More parts |
| Event driven | Components react to events | IoT, UI, async systems | Harder to trace and test |
| Microservices | Small independently deployed services | Large, scaling teams | Operational complexity |

## Layered against client server

| | Layered | Client server |
|---|---|---|
| Splits by | Level of abstraction (logical) | Who requests and who serves (physical) |
| Example | Presentation, business, data | Browser and web server |
| Strength | Replaceable layers | Central control |
| Weakness | Performance overhead | Server overload |

They combine: a three tier system is client server with layers.

## Control styles

**Centralised** (one component controls: call-return, or a manager in real time systems) and **event based** (broadcast, or interrupt driven where hardware events trigger handlers).

A microcontroller that samples sensors and sends updates suits **interrupt driven** control: the processor sleeps until a timer or sensor event, so it wastes no CPU polling.

## Worked example 1: mobile asset management

Field staff update asset records; several existing databases must be integrated. A **layered** architecture:

```mermaid
flowchart TB
  M["Mobile app and web UI"] --> A["API and authentication layer"]
  A --> B["Asset management services"]
  B --> I["Integration layer: adapters per legacy database"]
  I --> D[("Buildings DB")]
  I --> E[("Vehicles DB")]
  I --> F[("Equipment DB")]
```

Justify: the integration layer isolates each old schema; adding a database means adding an adapter. Offline use needs a local cache and sync on the device.

## Worked example 2: repository for weather alerts

Sensor collectors, synchroniser, threshold evaluator and admin panel read and write one central store. **Good:** components are independent, data is consistent. **Disadvantages for real time:** store latency, contention, a single point of failure; fix with replication or a publish and subscribe channel for urgent alerts.

## Architecture and quality attributes

| Need | Design choice |
|---|---|
| Performance | Few large components, local communication |
| Security | Layers with the most sensitive assets innermost |
| Safety | Isolate safety functions in few components |
| Availability | Redundancy and failover |
| Maintainability | Fine grained replaceable components |

These conflict: large components help speed but hurt maintenance.

## Pipe and filter example

```text
source file -> lexer -> parser -> semantic check -> code generator -> object file
```

Each filter reads a stream and writes a stream, so one can be swapped or run in parallel.

## Worked example: collaborative editor

Need: many editors at once, chat, future AI help. A layered design (presentation, application services, data) with an **event channel** for live changes. Coupling choice: services exchange data through defined messages (data coupling); avoid common and content coupling. Cohesion: separate editing, versioning and chat services, each functionally cohesive.

## Three tier client server

Client (browser) calls the application server, which calls the database server. Each tier scales and is secured separately.

## Common mistakes

- Choosing a style without naming a quality it serves.
- Confusing tiers (deployment) with layers (logic).
- Drawing boxes with no connectors.

## Exam notes

**Memorise**

- [ ] Five classic styles and one trade off each
- [ ] Centralised against event driven control

**Likely questions**

1. **Style for a compiler?**
   Pipe and filter, often with a shared repository.
2. **Disadvantage of repository?**
   Single point of failure.
3. **Why layered for a growing app?**
   Changes stay within a layer.
