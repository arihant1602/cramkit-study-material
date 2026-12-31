---
title: "Object Oriented Design"
summary: "OO concepts, finding classes, CRC cards, design steps and a worked ride sharing model."
---

# Object Oriented Design

## The idea in plain language

**Object oriented design** models the system as cooperating **objects**, each holding data and the operations on it.

## Key concepts

| Concept | Meaning |
|---|---|
| Class and object | Template and instance |
| Encapsulation | Data hidden behind methods |
| Inheritance | Subclass reuses and extends a parent |
| Polymorphism | Same call, behaviour depends on the object |
| Association, aggregation, composition | Relationships between objects |
| Message | Request to run a method |

## Design steps

1. Identify classes from requirements: **nouns** are candidates, **verbs** suggest operations.
2. Assign responsibilities and collaborators (**CRC cards**).
3. Define attributes, methods, relationships and visibility.
4. Model interactions with sequence diagrams.
5. Apply patterns and check cohesion and coupling.

Analysis classes come in three kinds: **entity** (data), **boundary** (interface) and **control** (coordination).

## Worked example: ride sharing

| Class | Responsibility | Collaborators |
|---|---|---|
| Rider | Request and rate rides | Ride |
| Driver | Accept rides, update location | Ride, Vehicle |
| Ride | Track status and fare | FareStrategy, Payment |
| Matcher | Find a nearby driver | Driver |
| Payment | Charge the rider | Gateway |

```mermaid
classDiagram
  User <|-- Rider
  User <|-- Driver
  Driver "1" --> "1" Vehicle
  Rider "1" --> "0..*" Ride
  Driver "1" --> "0..*" Ride
  Ride --> FareStrategy
  FareStrategy <|-- NormalFare
  FareStrategy <|-- SurgeFare
  Ride "1" *-- "1" Payment
```

```mermaid
sequenceDiagram
  Rider->>Matcher: requestRide(pickup, drop)
  Matcher->>Driver: offer(ride)
  Driver-->>Matcher: accept
  Matcher-->>Rider: driver details
  Driver->>Ride: complete()
  Ride->>Payment: charge(fare)
```

### Principles in this design

```python
class FareStrategy:
    def fare(self, km):
        raise NotImplementedError

class NormalFare(FareStrategy):
    def fare(self, km):
        return 50 + 12 * km

class SurgeFare(NormalFare):
    def fare(self, km):
        return 1.5 * super().fare(km)

class Ride:
    def __init__(self, km, strategy):
        self._km, self._strategy = km, strategy   # encapsulated
    def total(self):
        return self._strategy.fare(self._km)      # polymorphic call

print(Ride(8, NormalFare()).total(), Ride(8, SurgeFare()).total())
```

Output:

```text
146 219.0
```

Inheritance: `Rider` and `Driver` share `User`. Encapsulation: ride fields are private by convention. Polymorphism: any fare strategy works.

## Common patterns

**Singleton** (one instance), **Factory** (creates objects), **Observer** (notify subscribers), **Strategy** (swap algorithms, used above), **Adapter** (convert an interface).

## Function oriented against object oriented

| | Function oriented | Object oriented |
|---|---|---|
| Unit | Function | Class |
| Data | Shared, passed around | Inside objects |
| Models | DFD, structure chart | UML |
| Reuse | Limited | Inheritance and composition |

## CRC card example

| Class: Ride | |
|---|---|
| Responsibilities | Hold pickup and drop, track status, compute fare |
| Collaborators | Driver, FareStrategy, Payment |

## Design heuristics

- Favour **composition over inheritance** when behaviour varies independently.
- Program to an interface.
- Keep each class to one reason to change.
- Liskov substitution: a subclass must work wherever its parent does. A `Penguin` that subclasses a `Bird` with `fly()` breaks it.

## Worked example: noun extraction

"A member borrows a book copy; the librarian records the loan and charges a fine for late return."

Candidates: member, book, copy, librarian, loan, fine. `Book` (title data) and `Copy` (physical item) differ; `fine` can be an attribute of `Loan` unless it has its own behaviour and payments.

## Common mistakes

- Turning every noun into a class.
- Deep inheritance where composition is clearer.
- Classes with only getters and setters.

## Exam notes

**Memorise**

- [ ] Four OO pillars
- [ ] CRC: class, responsibility, collaborator

**Likely questions**

1. **Encapsulation against abstraction?**
   Hiding data against showing only essentials.
2. **What is polymorphism?**
   One interface, many behaviours.
3. **Which pattern notifies many objects?**
   Observer.
