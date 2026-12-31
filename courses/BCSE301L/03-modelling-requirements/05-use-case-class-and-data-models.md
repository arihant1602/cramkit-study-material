---
title: "Use Case, Class and Data Models"
summary: "Use case diagrams and descriptions, class relationships and multiplicity, and ER modelling."
---

# Use Case, Class and Data Models

## The idea in plain language

**Use cases** show who does what. **Class diagrams** show the things and how they relate. **ER diagrams** show the data to store.

## Use case diagrams

Actors (stick figures) are roles outside the system; use cases (ovals) are goals inside the system boundary.

| Relationship | Meaning | Arrow |
|---|---|---|
| Association | Actor takes part | Plain line |
| Include | Base always uses the other | Dashed, base to included, «include» |
| Extend | Optional behaviour added under a condition | Dashed, extension to base, «extend» |
| Generalisation | Child is a kind of parent | Hollow triangle |

```mermaid
flowchart LR
  Cu["Customer"] --- U1(["Search books"])
  Cu --- U2(["Place order"])
  Ad["Branch manager"] --- U5(["Update inventory"])
  Pg["Payment gateway"] --- U3(["Make payment"])
  U2 -. "include" .-> U3
  U4(["Apply coupon"]) -. "extend" .-> U2
  An["Accountant"] --- U6(["View sales report"])
```

### Use case description template

| Field | Content for "Place order" |
|---|---|
| Actor | Customer |
| Precondition | Logged in, cart not empty |
| Main flow | Confirm address, pay, receive confirmation |
| Alternate flow | Payment fails: retry or cancel |
| Postcondition | Order saved, stock reserved |

## Class diagrams

A class box has name, attributes and operations. `+` public, `-` private, `#` protected.

| Relationship | Meaning | Example |
|---|---|---|
| Association | Knows about | Student enrols in Course |
| Aggregation (hollow diamond) | Has, parts survive | Department has Professors |
| Composition (filled diamond) | Owns, parts die with it | Order has OrderLines |
| Generalisation | Is a | Professor is a User |
| Dependency (dashed) | Uses temporarily | Report uses Formatter |

```mermaid
classDiagram
  User <|-- Student
  User <|-- Professor
  Student "0..*" --> "0..4" Offering : registers
  Professor "1" --> "0..*" Offering : teaches
  Course "1" *-- "1..*" Offering
  Department o-- Professor
```

**Multiplicity** `1`, `0..1`, `0..*`, `1..*`. Cardinality decides implementation: one-to-many becomes a list or a foreign key; many-to-many needs a link table or association class (here `Registration` holding grade and date).

## Entity relationship modelling

Entities (rectangles), attributes (ovals, key underlined), relationships (diamonds) with cardinality 1:1, 1:N, M:N.

### Worked example: electricity billing

| Entity | Key and attributes |
|---|---|
| Customer | cust_id, name, address |
| Connection | conn_id, type (domestic or commercial), cust_id |
| MeterReading | reading_id, conn_id, date, units |
| Bill | bill_id, reading_id, amount, status |
| Payment | pay_id, bill_id, mode, date |

Relationships: Customer 1:N Connection, Connection 1:N MeterReading, MeterReading 1:1 Bill, Bill 1:N Payment (retries).

```mermaid
flowchart LR
  C["Customer"] ---|"1 : N"| N["Connection"] ---|"1 : N"| M["MeterReading"] ---|"1 : 1"| B["Bill"] ---|"1 : N"| P["Payment"]
```

## Worked example: course registration

Actors: Student, Professor, Registrar, Billing system (an external actor). Use cases: Register course, Drop course, Offer course, View class list, Send billing data, Log in.

"Register course" **includes** "Log in". "Join waiting list" **extends** "Register course" when the offering is full.

```mermaid
classDiagram
  class Student {
    -regNo
    +register(offering)
    +drop(offering)
  }
  class Offering {
    -slot
    -capacity
    +isFull()
  }
  class Registration {
    -date
    -grade
  }
  Student "1" --> "0..*" Registration
  Offering "1" --> "0..*" Registration
  Course "1" *-- "0..*" Offering
  Course "0..*" --> "0..*" Course : prerequisite
```

The reflexive association on `Course` models prerequisites. `Registration` turns the many-to-many link into two one-to-many links.

## Mapping ER to tables

Each entity becomes a table; a 1:N relationship puts the parent key in the child table; M:N needs a third table with both keys; a 1:1 relationship puts a unique foreign key on either side.

## Common mistakes

- Making a database or a button an actor.
- Reversing the include and extend arrows.
- Using composition where parts can exist on their own.

## Exam notes

**Memorise**

- [ ] Include against extend
- [ ] Aggregation against composition
- [ ] Cardinalities

**Likely questions**

1. **Is extend mandatory?**
   No, it is conditional.
2. **Order and OrderLine?**
   Composition.
3. **How to store M:N?**
   With a junction table.
