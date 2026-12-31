---
title: "System Modelling: Context and Data Flow Diagrams"
summary: "Kinds of system models, DFD notation, levels, balancing and a worked food delivery model."
---

# System Modelling: Context and Data Flow Diagrams

## The idea in plain language

A **model** is a simplified picture that helps people agree on the system. Common views: **context** (what is outside), **interaction**, **structural** and **behavioural**. A **data flow diagram (DFD)** shows how data moves and changes.

## DFD notation

| Symbol | Meaning | Named with |
|---|---|---|
| External entity (rectangle) | Source or sink outside the system | Noun |
| Process (circle or rounded box) | Transforms data | Verb phrase, numbered |
| Data store (open box) | Data at rest | Noun |
| Arrow | Data flow | Name of the data |

## Rules

- Every process has at least one input and one output.
- Data cannot move entity to entity, entity to store or store to store without a process.
- Arrows are **data**, not control: no decisions or loops.
- **Balancing**: inputs and outputs of a parent process equal those of its child diagram.
- Aim for about 3 to 7 processes per diagram.

## Levels

- **Level 0 (context)**: one process for the whole system, with external entities. No data stores.
- **Level 1**: major processes and stores.
- **Level 2**: detail of one process (2.1, 2.2).

## Worked example: food delivery

**Level 0**

```mermaid
flowchart LR
  C["Customer"] -- "order, payment details" --> S(("0 Food delivery system"))
  S -- "confirmation, status" --> C
  S -- "order ticket" --> R["Restaurant"]
  R -- "accept or ready" --> S
  S -- "pickup job" --> A["Delivery agent"]
  A -- "location, delivered" --> S
  S -- "charge request" --> G["Payment gateway"]
  G -- "payment result" --> S
```

**Level 1**

```mermaid
flowchart LR
  C["Customer"] -- "order" --> P1(("1 Take order"))
  P1 -- "order record" --> D1[("D1 Orders")]
  P1 -- "amount" --> P2(("2 Take payment"))
  C -- "payment details" --> P2
  P2 -- "charge request" --> G["Payment gateway"]
  G -- "payment result" --> P2
  P2 -- "paid flag" --> D1
  P2 -- "confirmation" --> C
  D1 -- "paid order" --> P3(("3 Manage preparation"))
  P3 -- "ticket" --> R["Restaurant"]
  R -- "ready" --> P3
  P3 -- "ready order" --> P4(("4 Dispatch delivery"))
  P4 -- "job" --> A["Delivery agent"]
  A -- "location, delivered" --> P4
  P4 -- "status" --> C
```

**Balancing check:** the customer sends order and payment details (processes 1 and 2) and receives confirmation and status (processes 2 and 4), matching level 0. Restaurant, agent and gateway flows match too.

**Justification of split:** each process changes on a different trigger and has one owner (ordering, money, kitchen, logistics). **Reducing clutter:** repeat an external entity or store (mark it) instead of crossing lines, keep detail for level 2.

## DFD dictionary entry

`order = order_id + customer_id + {item_id + quantity} + address + total`. Braces mean repetition, `+` means "and", `[a | b]` means either.

## DFD against flowchart

| DFD | Flowchart |
|---|---|
| Data movement | Control flow |
| No loops or decisions | Loops and decisions |
| Analysis | Design of logic |

## Level 2 example: expanding process 2

```mermaid
flowchart LR
  A["Customer"] -- "payment details" --> P21(("2.1 Validate details"))
  P21 -- "valid request" --> P22(("2.2 Authorise"))
  P22 -- "charge request" --> G["Payment gateway"]
  G -- "payment result" --> P23(("2.3 Record result"))
  P23 -- "paid flag" --> D[("D1 Orders")]
  P23 -- "confirmation" --> A
  D -- "amount" --> P21
```

The flows that cross the boundary of this diagram (details, amount, charge request, result, paid flag, confirmation) are those of process 2 in level 1, so it is **balanced**.

## Second example: library

Level 0: Member sends a borrow request and receives a due date or error; the librarian sends book details. Level 1: 1 Check member (reads members and fines), 2 Check availability (reads books), 3 Issue loan (writes loans, updates book status), 4 Send notice.

## Other system model views

| Perspective | Model |
|---|---|
| Context | Context diagram |
| Interaction | Use case, sequence |
| Structural | Class, ER |
| Behavioural | State, activity, DFD |

## Common mistakes

- Data stores in the context diagram.
- Processes with inputs but no outputs ("black hole") or outputs from nothing ("miracle").
- Unlabelled arrows.

## Exam notes

**Memorise**

- [ ] Four symbols
- [ ] Balancing
- [ ] Level 0 has one process

**Likely questions**

1. **What is balancing?**
   Child flows match the parent's flows.
2. **Can data flow store to store?**
   No, a process is needed.
3. **Why number processes?**
   To show the decomposition hierarchy.
