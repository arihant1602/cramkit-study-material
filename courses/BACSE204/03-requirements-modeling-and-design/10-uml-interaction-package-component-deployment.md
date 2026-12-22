---
title: "UML Interaction, Package, Component and Deployment Models"
summary: "Sequence and communication diagrams for appointment booking, and package, component and deployment views of a bank."
---

# UML Interaction, Package, Component and Deployment Models

## The idea in plain language

**Interaction diagrams** show how objects cooperate to do one job. **Package**, **component** and **deployment** diagrams show how the system is organised, built and placed on machines.

## Interaction diagrams

| Diagram | Emphasis |
|---|---|
| Sequence | Time order, top to bottom |
| Communication | Links between objects, messages numbered |
| Interaction overview | Activity flow of interactions |
| Timing | State changes against time |

### Sequence elements

Lifeline, activation bar, synchronous call (solid arrow), return (dashed), asynchronous message (open arrow), and **combined fragments**: `alt` (if else), `opt` (if), `loop`, `par` (parallel).

## Worked example 1: healthcare appointment booking

### Book Appointment

```mermaid
sequenceDiagram
  actor P as Patient
  participant UI as App
  participant S as AppointmentService
  participant D as Schedule
  participant N as NotificationService
  actor Dr as Doctor
  P->>UI: search by specialty
  UI->>S: findDoctors(specialty)
  S-->>UI: doctor list
  P->>UI: choose slot
  UI->>S: book(patient, doctor, slot)
  S->>D: isFree(slot)
  alt slot free
    D-->>S: yes
    S->>D: hold(slot)
    S->>Dr: approval request
    Dr-->>S: approve
    S->>N: notify(patient, confirmed)
    N-->>P: email or SMS
  else slot taken
    D-->>S: no
    S-->>UI: choose another slot
  end
```

### Cancel Appointment

```mermaid
sequenceDiagram
  actor P as Patient
  participant S as AppointmentService
  participant D as Schedule
  participant N as NotificationService
  P->>S: cancel(appointmentId)
  S->>S: check cancellation rule
  opt allowed
    S->>D: release(slot)
    S->>N: notify(patient and doctor)
  end
  S-->>P: result
```

**Communication diagram form** (same as booking): 1 App to Service: book; 1.1 Service to Schedule: isFree; 1.2 Service to Schedule: hold; 1.3 Service to Notification: notify.

## Package diagram

A **package** groups related elements. Dashed arrows are dependencies; avoid cycles.

```mermaid
flowchart TD
  UI["Package: ui (web, mobile)"] --> APP["Package: services"]
  APP --> DOM["Package: domain"]
  APP --> INF["Package: infrastructure (database, gateway)"]
  SEC["Package: security"] --> DOM
  APP --> SEC
```

## Component diagram

A **component** is a replaceable unit with **provided** interfaces (lollipop) and **required** interfaces (socket).

### Worked example 2: national bank

| Component | Provides | Requires |
|---|---|---|
| Web app, mobile app | user screens | API |
| API gateway | REST API | Authentication |
| Authentication | verify identity | User store |
| Account service | balance, statements | Core banking |
| Transfer and bill service | transfer, pay | Account service, payment gateway |
| Fraud detection | score transaction | Transaction events |
| Audit log | record events | Append only store |
| Admin console | manage users | Authentication, audit |

```mermaid
flowchart LR
  W["Web app"] --> G["API gateway"]
  M["Mobile app"] --> G
  G --> A["Authentication"]
  G --> AC["Account service"]
  G --> T["Transfer service"]
  T --> AC
  T --> F["Fraud detection"]
  T --> PG["Third party payment gateway"]
  AC --> DB[("Core database")]
  T --> AU["Audit log"]
  AC --> AU
```

## Deployment diagram

Shows **nodes** (hardware or execution environments) and the **artifacts** placed on them, with communication paths.

```mermaid
flowchart TD
  B["Device: browser"] -->|"HTTPS"| LB["Node: load balancer and web firewall"]
  P["Device: phone app"] -->|"HTTPS"| LB
  LB --> A1["Node: app server 1, service artifacts"]
  LB --> A2["Node: app server 2, service artifacts"]
  A1 --> DBP[("Node: primary database")]
  A2 --> DBP
  DBP -->|"replication"| DBS[("Node: standby database")]
  A1 -->|"TLS"| PG["External: payment gateway"]
```

| Node | Artifacts | Notes |
|---|---|---|
| Load balancer | routing, firewall | Public zone |
| App servers (2) | service containers | Private zone |
| Database primary and standby | data | Restricted zone |
| External gateway | third party | Over TLS |

Security zones and two app servers support availability and protection, both non-functional requirements.

## Choosing a diagram

| Question | Diagram |
|---|---|
| Who calls whom, in what order? | Sequence |
| How is code organised? | Package |
| What are the replaceable parts? | Component |
| Where does it run? | Deployment |

## Combined fragments in one example

```mermaid
sequenceDiagram
  participant S as BankService
  participant F as FraudCheck
  participant L as AuditLog
  loop for each pending transfer
    S->>F: score(transfer)
    F-->>S: score
    alt score low
      S->>L: record(approved)
    else score high
      S->>L: record(held for review)
    end
  end
```

| Fragment | Meaning |
|---|---|
| loop | Repeat while the condition holds |
| alt | Exactly one branch runs |
| opt | Runs only if the guard is true |
| par | Branches run concurrently |

## Component versus package versus node

| Term | Exists | Example |
|---|---|---|
| Package | In the model or source tree | `bank.transfers` |
| Component | As a replaceable unit with interfaces | Transfer service |
| Node | As hardware or runtime | App server |

One component's artifact can be deployed on several nodes.

## Common mistakes

- Mixing hardware nodes into component diagrams.
- Sequence diagrams with no return or no alternative flow for failure.
- Cyclic package dependencies.
- Drawing a database as an actor.

## Exam notes

**Memorise**

- [ ] alt, opt, loop, par
- [ ] Provided and required interfaces
- [ ] Node and artifact

**Likely questions**

1. **Sequence versus communication diagram?**
   Same information; sequence shows time, communication shows links with numbered messages.
2. **What is a deployment diagram?**
   It shows the physical nodes and the artifacts deployed on them.
3. **What is an artifact?**
   A physical piece of software such as a file, jar or container image.
4. **Why package diagrams?**
   To show organisation and dependencies of large models.
