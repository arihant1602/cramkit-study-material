---
title: "Flow Oriented Modeling: Context Diagram and DFD"
summary: "DFD notation, rules, levelling and balancing, with a restaurant ordering system from context to level 2."
---

# Flow Oriented Modeling: Context Diagram and DFD

## The idea in plain language

A **data flow diagram (DFD)** shows how data enters a system, is transformed by processes, is stored, and leaves. It is functional modeling. It does **not** show order of execution or decisions.

## Notation

| Element | Yourdon and DeMarco | Gane and Sarson | In these diagrams |
|---|---|---|---|
| External entity | Rectangle | Square | rectangle |
| Process | Circle | Rounded box | rounded box |
| Data store | Two parallel lines | Open ended box | cylinder |
| Data flow | Arrow | Arrow | labelled arrow |

## Levels

- **Context diagram (level 0)**: one process for the whole system and the external entities.
- **Level 1**: main processes and stores.
- **Level 2 and below**: explode one process.

## Rules

- Every process has at least one input and one output (no **black hole**: input only; no **miracle**: output only; no **grey hole**: inputs that cannot produce the outputs).
- Data cannot move entity to entity, store to store, or entity to store without a process.
- **Balancing**: flows in and out of a process must equal those of its child diagram.
- Name processes with verb phrases, flows with noun phrases.
- Do not draw control logic (loops, if).

## Worked example 1: restaurant chain online ordering

**Entities:** Customer, Restaurant staff, Delivery person, Payment gateway.

### Context diagram

```mermaid
flowchart LR
  C["Customer"] -->|"order, payment details"| S("0 Food ordering system")
  S -->|"menu, confirmation, status"| C
  S -->|"order ticket"| R["Restaurant staff"]
  R -->|"menu changes, order status"| S
  S -->|"delivery assignment"| D["Delivery person"]
  D -->|"delivery status"| S
  S -->|"payment request"| G["Payment gateway"]
  G -->|"payment result"| S
```

### Level 1

```mermaid
flowchart LR
  C["Customer"] -->|"menu request"| P1("1 Browse menu")
  R["Staff"] -->|"menu changes"| P1
  P1 <-->|"items"| D1[("D1 Menu")]
  P1 -->|"menu"| C
  C -->|"order"| P2("2 Place order")
  D1 -->|"prices"| P2
  P2 -->|"order record"| D2[("D2 Orders")]
  P2 -->|"amount"| P3("3 Process payment")
  P3 <-->|"request and result"| G["Gateway"]
  P3 -->|"confirmation"| C
  P3 -->|"paid status"| D2
  D2 -->|"paid order"| P4("4 Prepare order")
  P4 -->|"ticket"| R
  R -->|"ready"| P4
  P4 -->|"ready order"| P5("5 Deliver order")
  P5 -->|"assignment"| V["Delivery person"]
  V -->|"status"| P5
  P5 -->|"delivery status"| D2
  P5 -->|"status"| C
```

| Process | Inputs | Outputs |
|---|---|---|
| 1 Browse menu | menu request, menu changes | menu, updated D1 |
| 2 Place order | order, prices from D1 | order record, amount |
| 3 Process payment | amount, gateway result | payment request, confirmation, paid status |
| 4 Prepare order | paid order, ready | ticket, ready order |
| 5 Deliver order | ready order, delivery status | assignment, status |

### Level 2 of process 2

```mermaid
flowchart LR
  C["Customer"] -->|"order"| A("2.1 Validate items")
  D1[("D1 Menu")] -->|"prices"| A
  A -->|"valid order"| B("2.2 Compute total")
  B -->|"total"| E("2.3 Save order")
  E -->|"order record"| D2[("D2 Orders")]
  B -->|"amount"| P3("3 Process payment")
```

Balancing check: the inputs are order and prices, the outputs are order record and amount. These match process 2 at level 1.

## Worked example 2: find the errors

| Flaw | Why wrong | Fix |
|---|---|---|
| "Store order" process with input only | Black hole | Give it an output to a store |
| Customer arrow straight into D2 | No process | Route through "Place order" |
| "Send report" process with no input | Miracle | Show the data it reads |
| Level 1 shows a new flow "coupon" not in context | Unbalanced | Add it to the context diagram |

## Data dictionary entry

`order = orderId + customerId + 1{itemId + quantity}n + address + paymentMode`

Notation: `+` and, `[ | ]` either, `{}` repetition, `()` optional.

## Transform and transaction flow

DFDs help derive architecture. A **transform flow** has input paths, a central transform and output paths. A **transaction flow** has a centre that reads a request and sends it down one of several action paths. The mapping steps are in the architectural design topic.

## Levelling and numbering

| Level | Processes | Example |
|---|---|---|
| Context | 0 | Food ordering system |
| 1 | 1, 2, 3 | 2 Place order |
| 2 | 2.1, 2.2 | 2.1 Validate items |
| 3 | 2.1.1 | 2.1.1 Check item exists |

Stop when a process can be described in a few lines of structured English, called its **process specification**:

```text
PROCESS 2.1 Validate items
  FOR EACH item IN order
      IF item not on menu OR item sold out THEN reject item
  END FOR
  IF no item remains THEN reject order
```

## DFD versus flowchart versus ERD

| Diagram | Question answered |
|---|---|
| DFD | Where does data go and what changes it? |
| Flowchart | In what order do steps and decisions happen? |
| ERD | What data is stored and how is it related? |

## Common mistakes

- Drawing a flowchart with decisions and calling it a DFD.
- Missing labels on flows.
- Numbering child processes without the parent number (2.1, 2.2).
- Unbalanced levels.

## Exam notes

**Memorise**

- [ ] Four symbols, context diagram = one process
- [ ] Balancing, black hole, miracle
- [ ] No direct entity to store flow

**Likely questions**

1. **What is a context diagram?**
   The level 0 DFD showing the whole system as one process with its external entities.
2. **What is balancing?**
   Child diagram inputs and outputs match the parent process.
3. **Can two external entities exchange data directly on a DFD?**
   No; it is outside the system's scope or must pass through a process.
4. **Does a DFD show sequence?**
   No.
