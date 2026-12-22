---
title: "Architectural Design and Architectural Styles"
summary: "What architecture is, the main styles, and mapping data flow diagrams by transform and transaction analysis."
---

# Architectural Design and Architectural Styles

## The idea in plain language

**Software architecture** is the structure of a system: its components, their externally visible properties and the relationships among them. It is decided early and is expensive to change. It determines most quality attributes.

## Architectural decisions

- **Context**: how the system interacts with other systems (superordinate, subordinate, peers, actors).
- **Archetypes**: core abstractions (for example Node, Detector, Indicator, Controller).
- **Components**: refine archetypes and add infrastructure (communication, user management, data).
- Record each decision and the reason.

## Styles

A style is a family of systems with a vocabulary of components, connectors and constraints.

| Style | Idea | Example | Good | Bad |
|---|---|---|---|---|
| Data centred (repository) | Components share a central store | IDE, bookstore catalogue | Easy to add clients | Store is bottleneck |
| Data flow (pipe and filter) | Data transforms through stages | Compiler, ETL | Reuse, simple | Poor for interactive use |
| Call and return | Main program calls subprograms, or remote calls | Structured programs | Clear | Changes ripple |
| Object oriented | Objects send messages | Many applications | Encapsulation | Object identity coupling |
| Layered | Each layer serves the one above | OS, network stack | Replaceable layers | Performance overhead |
| Client server | Clients ask a server | Web app | Central control | Server failure |
| MVC | Model, view, controller | Web frameworks | UI separate | More classes |
| Microservices | Small independently deployed services | Large food delivery platform | Scale and deploy separately | Network and data complexity |
| Event driven | Components publish and subscribe to events | Order notifications | Loose coupling | Hard to trace |

```mermaid
flowchart TD
  U["Presentation layer"] --> B["Business logic layer"] --> D["Data access layer"] --> S[("Database")]
```

```mermaid
flowchart LR
  A["Read"] --> B["Validate"] --> C["Compute"] --> D["Format"]
```

## Choosing and assessing

**ATAM** (architecture trade off analysis method): collect scenarios, describe styles, evaluate each quality attribute, find sensitivity and trade off points.

## Mapping DFD to architecture

Structured design turns a DFD into a module hierarchy.

### Transform mapping

Used when flow has incoming, transform and outgoing parts.

1. Review the fundamental system model.
2. Refine the DFD.
3. Decide it is transform flow.
4. Mark the **incoming** and **outgoing** boundaries; the middle is the transform centre.
5. **First level factoring**: a main controller with input, transform and output controllers.
6. **Second level factoring**: each process becomes a module under its controller.
7. Refine using cohesion and coupling.

```mermaid
flowchart TD
  M["Main controller"] --> I["Input controller"]
  M --> T["Transform controller"]
  M --> O["Output controller"]
  I --> I1["Read order"]
  I --> I2["Validate order"]
  T --> T1["Compute total"]
  T --> T2["Apply discount"]
  O --> O1["Print bill"]
  O --> O2["Send confirmation"]
```

### Transaction mapping

Used when one process (the **transaction centre**) looks at input and chooses one of several action paths.

1. Find the transaction centre and the paths.
2. Map to a **reception** branch and a **dispatch** branch.
3. The dispatcher calls one action controller per transaction type.
4. Factor each path.

```mermaid
flowchart TD
  C["Transaction controller"] --> R["Read and classify request"]
  C --> D["Dispatcher"]
  D --> A1["Place order path"]
  D --> A2["Cancel order path"]
  D --> A3["Track order path"]
```

| Point | Transform | Transaction |
|---|---|---|
| Flow shape | One stream through a centre | One input, many possible paths |
| Structure | Input, transform, output | Reception and dispatch |
| Example | Payroll computation | ATM menu |

## Worked example 1: architecture for the food delivery platform

| Component | Responsibility |
|---|---|
| Customer app, restaurant app, partner app | Presentation |
| API gateway | Routing, authentication |
| Order, payment, tracking, restaurant services | Business |
| Message queue | Events such as "order paid" |
| Databases | One per service |

Style: microservices with event driven notification. A small first version could be a **layered monolith** and split later.

## Worked example 2: complexity of architectural modules

Card and Glass metrics: structural complexity $S(i) = f_{out}^2(i)$, data complexity $D(i) = v(i)/(f_{out}(i)+1)$, system complexity $C(i) = S(i) + D(i)$, where $v$ is the number of input and output variables.

| Module | $f_{out}$ | $v$ | $S$ | $D$ | $C$ |
|---|---|---|---|---|---|
| Controller | 4 | 3 | 16 | 0.6 | 16.6 |
| Validate | 2 | 6 | 4 | 2.0 | 6.0 |
| Report | 1 | 9 | 1 | 4.5 | 5.5 |
| Leaf | 0 | 4 | 0 | 4.0 | 4.0 |

The controller's high fan out makes it the riskiest.

## Worked example 3: which mapping?

| Description | Flow | Why |
|---|---|---|
| Read marks, compute grades, print report | Transform | One stream through a central computation |
| ATM reads a choice: balance, withdraw, transfer | Transaction | One centre selects a path |
| Order system reads request type, and each path computes and prints | Transaction, with transform flow inside each path | Common mix |

## Architecture and quality attributes

| Need | Tactic | Cost |
|---|---|---|
| Availability | Redundant servers, health checks | Money, data sync |
| Performance | Caching, queues | Stale data |
| Security | Layered access, encryption | Latency, key handling |
| Modifiability | Clear interfaces, layers | Some overhead |

No style maximises everything; record which attribute you favoured and why.

## Common mistakes

- Calling a technology (MySQL) a style.
- Choosing microservices for a small team without need.
- Applying transform mapping when there is a clear dispatcher.
- Ignoring non-functional requirements when picking a style.

## Exam notes

**Memorise**

- [ ] Five classic styles: data centred, data flow, call and return, object oriented, layered
- [ ] Transform versus transaction mapping steps

**Likely questions**

1. **Which style for a compiler?**
   Pipe and filter.
2. **What is the transaction centre?**
   The process that reads input and dispatches one of several paths.
3. **One weakness of layered style?**
   Overhead from passing through layers.
4. **What is factoring?**
   Splitting modules into a control hierarchy.
