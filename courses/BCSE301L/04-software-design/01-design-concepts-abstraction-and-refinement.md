---
title: "Design Concepts: Abstraction, Refinement and Principles"
summary: "What design produces, the core design concepts, abstraction and stepwise refinement, and design principles."
---

# Design Concepts: Abstraction, Refinement and Principles

## The idea in plain language

**Design** turns requirements (what) into a blueprint (how) before code is written.

The design model has four parts: **data or class design**, **architectural design**, **interface design** and **component level design**.

## Quality attributes (FURPS)

Functionality, Usability, Reliability, Performance, Supportability. A good design implements all requirements, is readable and gives a complete picture.

## Core concepts

| Concept | Meaning |
|---|---|
| Abstraction | Show what matters, hide the rest |
| Refinement | Add detail step by step |
| Modularity | Split into named parts |
| Information hiding | A module hides its design decisions behind an interface |
| Functional independence | High cohesion, low coupling |
| Architecture | The overall structure |
| Pattern | Proven solution to a recurring problem |
| Separation of concerns | Handle each concern separately |
| Aspects | Concerns cutting across modules (logging, security) |
| Refactoring | Improve structure without changing behaviour |

## Abstraction

- **Procedural abstraction**: a named sequence of actions, `openDoor()` hides walking, grasping and pushing.
- **Data abstraction**: a named collection, `Door` with type, swing direction, weight.

## Stepwise refinement

Start with a general statement and decompose it until each step is easy to code (Wirth).

```text
Level 0: process payroll
Level 1: read employees; compute pay for each; print slips
Level 2: compute pay:
           gross = basic + allowances
           tax = tax_for(gross)
           net = gross - tax
```

Abstraction and refinement are complementary: abstraction suppresses detail, refinement reveals it.

### Worked example: two ways to design payments

**Way 1.** A general `Payment` type with subclasses `CardPayment`, `UpiPayment`, `WalletPayment`. This is **abstraction**: callers use `Payment` only.

**Way 2.** A single `PaymentProcessor` later split into a handler per method. This is **refinement**: a broad module decomposed into detail.

**Which is better for new methods?** Way 1. Adding one means adding a class, not editing existing code (open/closed principle).

```python
class Payment:
    def pay(self, amount):
        raise NotImplementedError

class CardPayment(Payment):
    def pay(self, amount):
        return round(amount * 1.02, 2)   # 2 percent fee

class UpiPayment(Payment):
    def pay(self, amount):
        return amount

def checkout(method: Payment, amount):
    return method.pay(amount)

print(checkout(CardPayment(), 500), checkout(UpiPayment(), 500))
```

Output:

```text
510.0 500
```

## Design principles (Davis, summarised)

Do not suffer tunnel vision; trace design to analysis; do not reinvent; minimise the gap between software and the real problem; stay uniform and integrated; accommodate change; degrade gently; design is not coding; assess quality while designing; review for semantic errors.

**SOLID:** Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion. Also **DRY** (do not repeat yourself) and **KISS**.

## The design model at a glance

| Design element | Comes from | Contains |
|---|---|---|
| Data or class design | Class and ER models | Classes, data structures, schemas |
| Architectural design | Flow and class models, styles | Components and connectors |
| Interface design | Use cases and context | User, system and component interfaces |
| Component design | Behaviour models | Algorithms inside each module |

## Design quality guidelines

A design should show a recognisable architecture, be modular, separate data, architecture and interfaces, use appropriate data structures, have independent components and interfaces that reduce connection complexity, and use a notation that communicates its meaning.

## Information hiding in practice

A `Stack` offers `push` and `pop`. Whether it uses an array or a linked list is hidden, so the choice can change without touching callers. That is the payoff of information hiding: **the blast radius of a change is one module**.

## Mapping analysis to design

Every requirement should be traceable to some design element, and every design element should have a reason in the requirements or constraints.

## Common mistakes

- Calling any inheritance "abstraction" without hiding detail.
- Designing for imagined future needs.
- Refining into code before the structure is settled.

## Exam notes

**Memorise**

- [ ] Four design models
- [ ] Procedural and data abstraction
- [ ] SOLID

**Likely questions**

1. **Abstraction against refinement?**
   Hiding detail against adding detail.
2. **What is information hiding?**
   Keeping internal decisions invisible to other modules.
3. **What is an aspect?**
   A concern that cuts across many modules.
