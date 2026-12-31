---
title: "Behavioural Models: Sequence, Activity and State Diagrams"
summary: "Showing message order, workflow and state changes, with worked diagrams and event tables."
---

# Behavioural Models: Sequence, Activity and State Diagrams

## The idea in plain language

Behavioural models show the system **over time**.

| Diagram | Question answered |
|---|---|
| Sequence | Which object sends which message, in what order? |
| Communication | Same messages, laid out by links, numbered |
| Activity | What is the workflow, with decisions and parallel work? |
| State | How does one object react to events? |

## Sequence diagram

Lifelines are vertical dashed lines, activation bars show work, solid arrows are calls, dashed arrows are returns. Frames: `alt` (choice), `opt` (optional), `loop`, `par` (parallel).

```mermaid
sequenceDiagram
  participant S as Student
  participant A as Meeting app
  participant M as Meeting server
  participant U as University account server
  S->>A: join(meetingId)
  A->>U: authenticate(email, password)
  alt valid
    U-->>A: token
    A->>M: join(meetingId, token)
    M-->>A: stream
    A-->>S: show class
  else invalid
    U-->>A: error
    A-->>S: ask to retry
  end
```

## Activity diagram

Start (filled circle), actions, **decision** diamond with guards, **merge**, **fork** bar (start parallel flows), **join** bar (wait for all), end. **Swimlanes** show who performs each action.

```mermaid
flowchart TB
  S(("start")) --> F["fork"]
  F --> T["Calibrate temperature"]
  F --> H["Normalise humidity"]
  F --> P["Format pressure"]
  T --> J["join: fuse record"]
  H --> J
  P --> J
  J --> D{"Threshold exceeded?"}
  D -- "no" --> L["Log record"]
  D -- "yes" --> A["Raise alert, store, notify"]
  L --> E(("idle"))
  A --> E
```

**Forks** express that the three sensor streams are processed independently; **swimlanes** would separate sensor side, processing and alerting so responsibility is visible.

## State diagram

States, transitions labelled `event [guard] / action`, initial and final states.

### Worked example: event, state, action table

| State | Event | Guard | Action | Next state |
|---|---|---|---|---|
| Idle | timer | | read sensors | Collecting |
| Collecting | all data in | complete | fuse | Evaluating |
| Collecting | timeout | missing | log error | Idle |
| Evaluating | compare | within limits | log | Idle |
| Evaluating | compare | exceeds | store, notify | Alerting |
| Alerting | notified | | update panel | Idle |

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Collecting: timer
  Collecting --> Evaluating: all data in
  Collecting --> Idle: timeout
  Evaluating --> Idle: within limits
  Evaluating --> Alerting: threshold exceeded
  Alerting --> Idle: users notified
```

## Choosing a diagram

- Interaction among **several objects** for one scenario: sequence.
- **Business process** with branches and parallel work: activity.
- **One object's lifecycle** (order: placed, paid, shipped): state.

## Communication diagram

It shows the same interaction as a sequence diagram, but objects are linked and messages are numbered: `1: join()`, `2: authenticate()`, `3: join(token)`. Use it to show **who is connected**; use a sequence diagram to show **timing**.

## Worked example: order life cycle

```mermaid
stateDiagram-v2
  [*] --> Placed
  Placed --> Paid: payment ok
  Placed --> Cancelled: cancel or timeout
  Paid --> Preparing: restaurant accepts
  Paid --> Refunded: restaurant rejects
  Preparing --> OutForDelivery: agent picks up
  OutForDelivery --> Delivered: handover
  Delivered --> [*]
```

A test from this diagram: try "agent picks up" while the order is only Placed; the system must refuse it.

## Building an activity table first

List **events**, the **states** they happen in and the **actions** taken, then draw. The table catches missing cases (what if data never arrives?) that a diagram hides.

## Common mistakes

- Join without a matching fork.
- State names that are actions ("sending") when they should be conditions.
- Missing guards on decision branches.

## Exam notes

**Memorise**

- [ ] Fork, join, decision, merge
- [ ] `event [guard] / action`
- [ ] Lifeline, activation, return

**Likely questions**

1. **Purpose of a swimlane?**
   To show who does each activity.
2. **Fork against decision?**
   All branches run against one branch runs.
3. **Which diagram for message order?**
   Sequence.
