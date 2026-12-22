---
title: "Object Oriented Analysis and Design: Use Case and Class Models"
summary: "Actors, use cases, class identification and relationships, using a university course registration system."
---

# Object Oriented Analysis and Design: Use Case and Class Models

## The idea in plain language

**OOA** describes the problem as objects that hold data and behaviour. **OOD** decides how those objects are built and cooperate. A **use case** says who wants what from the system; a **class diagram** says what things exist.

## Object basics

Class (blueprint), object (instance), **encapsulation** (data with operations, hidden), **inheritance** (subclass reuses parent), **polymorphism** (same message, different behaviour).

## Use case model

| Element | Meaning |
|---|---|
| Actor | Role outside the system: person, device or system |
| Use case | A goal the actor achieves |
| Association | Actor takes part |
| include | A use case always uses another |
| extend | Optional behaviour added under a condition |
| Generalisation | A specialised actor or use case |

### Worked example 1: course registration

**Actors:** Student, Faculty, Administrator, plus the mail service.

```mermaid
flowchart LR
  S["Student"] --- U1(["Log in"])
  S --- U2(["View courses"])
  S --- U3(["Register course"])
  S --- U4(["Drop course"])
  S --- U5(["View schedule"])
  F["Faculty"] --- U6(["Manage offering"])
  F --- U7(["Approve enrolment"])
  F --- U8(["Message students"])
  A["Administrator"] --- U9(["Manage roles"])
  A --- U10(["Generate report"])
  U3 -. "include" .-> U11(["Check prerequisites"])
  U12(["Join waiting list"]) -. "extend" .-> U3
```

| Actor | Use cases |
|---|---|
| Student | Log in, view courses, register, drop, view schedule |
| Faculty | Manage offerings, approve enrolment, message students |
| Administrator | Manage roles, generate reports |

### Use case description: Register course

| Field | Content |
|---|---|
| Actor | Student |
| Precondition | Logged in; registration window open |
| Main flow | 1 choose course. 2 system checks prerequisites and clashes. 3 system checks seats. 4 request goes to faculty. 5 student is notified |
| Alternate | No seats: offer waiting list |
| Exception | Prerequisite missing: reject with reason |
| Postcondition | Enrolment recorded as pending or approved |

## Finding classes

1. **Noun and verb analysis** of the use cases.
2. Categories: external entities, things, events, roles, places, structures.
3. Keep a class if it has data to remember, needed services and more than one attribute.
4. **CRC cards**: Class, Responsibility, Collaborator.

| Class | Responsibilities | Collaborators |
|---|---|---|
| Student | Hold profile; request enrolment | Enrolment |
| Course | Hold code, prerequisites | Offering |
| Offering | Track seats and timetable | Course, Faculty |
| Enrolment | Hold status | Student, Offering |

## Class diagram notation

| Relationship | Meaning | Example |
|---|---|---|
| Association | Objects linked | Faculty teaches Offering |
| Aggregation | Whole and part, part can live alone | Department has Faculty |
| Composition | Part dies with whole | Offering has TimeSlots |
| Generalisation | is-a | Student is a User |
| Dependency | Uses temporarily | Report uses Offering |
| Realisation | Implements an interface | EmailSender realises Notifier |

Multiplicity: `1`, `0..1`, `*`, `1..*`. Visibility: `+` public, `-` private, `#` protected.

```mermaid
classDiagram
  class User { -userId +login() }
  class Student { -cgpa +register() +drop() }
  class Faculty { -department +approve() }
  class Course { -code -credits }
  class Offering { -seats -term +hasSeat() }
  class Enrolment { -status +approve() }
  User <|-- Student
  User <|-- Faculty
  Course "1" --> "*" Offering
  Faculty "1" --> "*" Offering : teaches
  Student "1" --> "*" Enrolment
  Offering "1" *-- "*" Enrolment
```

| Class | Attributes | Operations |
|---|---|---|
| User | userId | login |
| Student (User) | cgpa | register, drop |
| Faculty (User) | department | approve |
| Course | code, credits | none |
| Offering | seats, term | hasSeat |
| Enrolment | status | approve |

Enrolment is an **association class** between Student and Offering.

### Worked example 2: inheritance and polymorphism

```python
class User:
    def __init__(self, name):
        self.name = name
    def menu(self):
        return ["log in"]

class Student(User):
    def menu(self):
        return super().menu() + ["register"]

class Faculty(User):
    def menu(self):
        return super().menu() + ["approve"]

for u in (Student("A"), Faculty("B")):
    print(type(u).__name__, u.menu())
```

Output:

```text
Student ['log in', 'register']
Faculty ['log in', 'approve']
```

## OOD steps

Refine classes into design classes, add boundary, control and entity classes, define interfaces, assign responsibilities (high cohesion), and apply patterns.

| Stereotype | Role |
|---|---|
| Boundary | Talks to actors (screens) |
| Control | Coordinates a use case |
| Entity | Holds lasting data |

## Activity view of one use case

```mermaid
flowchart TD
  A["Choose course"] --> B{"Prerequisites met?"}
  B -->|"no"| X["Reject with reason"]
  B -->|"yes"| C{"Seat free?"}
  C -->|"no"| W["Offer waiting list"]
  C -->|"yes"| D["Create pending enrolment"] --> E["Faculty approves"] --> F["Notify student"]
```

Each decision here becomes a test case: missing prerequisite, full course and the normal path.

## Analysis class versus design class

| Point | Analysis | Design |
|---|---|---|
| Attributes | Names | Types and visibility |
| Operations | Responsibilities | Signatures |
| Extra classes | Domain only | Repositories, controllers, screens |

## Common mistakes

- Arrow direction for generalisation: the hollow triangle points to the parent.
- Using include for optional behaviour (use extend).
- Making every noun a class.
- Actors as internal objects.

## Exam notes

**Memorise**

- [ ] include versus extend
- [ ] Aggregation versus composition
- [ ] CRC, boundary, control, entity

**Likely questions**

1. **What is an actor?**
   An external role that interacts with the system.
2. **Composition versus aggregation?**
   In composition the part cannot outlive the whole.
3. **When to use include?**
   For behaviour always needed by several use cases.
4. **What is a CRC card?**
   A card listing a class, its responsibilities and collaborators.
