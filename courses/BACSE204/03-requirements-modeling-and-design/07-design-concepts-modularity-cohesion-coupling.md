---
title: "Design Concepts, Cohesion, Coupling and Detailed Design"
summary: "Core design ideas and principles, the cohesion and coupling scales, and component level design."
---

# Design Concepts, Cohesion, Coupling and Detailed Design

## The idea in plain language

**Design** turns "what" into "how". A good design is easy to understand, change and test. The main tool is splitting into modules that are each focused and only loosely tied to others.

## Design concepts

| Concept | Meaning |
|---|---|
| Abstraction | Hide detail: procedural (a named operation) and data (a named collection) |
| Architecture | The overall structure of components and connections |
| Patterns | Proven solutions to recurring problems |
| Separation of concerns | Split a problem into independent parts |
| Modularity | Divide software into named, addressable components |
| Information hiding | A module reveals an interface, hides decisions |
| Functional independence | Each module has one purpose and little interaction |
| Refinement | Elaborate step by step from high level to detail |
| Refactoring | Improve internal structure without changing behaviour |
| Design classes | Refined analysis classes with implementation detail |

**Quality guidelines:** a design should implement all explicit requirements, be readable, and give a complete picture. The classic triple is **firmness** (no bugs), **commodity** (fit for purpose), **delight** (pleasant).

## Modularity and effort

Splitting reduces the complexity of each piece but adds integration effort. There is a middle number of modules with minimum total cost: too few and each is complex, too many and interfaces dominate.

## Cohesion (inside a module), from worst to best

| Level | Meaning | Example |
|---|---|---|
| Coincidental | Unrelated parts | `misc_utils` doing print, tax, logging |
| Logical | Related by category, chosen by a flag | `input(kind)` reading keyboard or file |
| Temporal | Done at the same time | `startup()` |
| Procedural | Follow an execution order | check permission then open file |
| Communicational | Work on the same data | print and archive the same report |
| Sequential | Output of one is input of next | parse then validate the parsed data |
| Functional | Exactly one well defined task | `compute_tax(amount)` |

**Aim high.**

## Coupling (between modules), from worst to best

| Level | Meaning |
|---|---|
| Content | One modifies or jumps into another's internals |
| Common | Share global data |
| External | Share an externally imposed format or device |
| Control | Pass a flag that steers the other's logic |
| Stamp | Pass a whole record when only part is needed |
| Data | Pass only the elementary data needed |

**Aim low.** Message passing with no parameters is the loosest form in OO.

## Worked example 1: improve coupling and cohesion

**Before** (control and common coupling, logical cohesion):

```python
# not runnable: fragment
settings = {}                      # global, shared
def process(order, mode):          # flag decides behaviour
    if mode == "price":
        return order["qty"] * settings["rate"]
    elif mode == "email":
        return send(settings["smtp"], order)
```

**After:**

```python
def price(quantity, rate):
    return quantity * rate

def confirmation_text(order_id, amount):
    return f"Order {order_id}: {amount}"

amount = price(3, 40)
print(confirmation_text(7, amount))
```

Output:

```text
Order 7: 120
```

Each function has functional cohesion, and only data is passed.

## Worked example 2: classify

| Situation | Answer |
|---|---|
| Module B reads and writes A's local variable | Content coupling |
| Three modules use one global config | Common coupling |
| `save(record)` receives a Student record but uses only the roll number | Stamp coupling |
| `init()` opens log, sets timers, clears screen | Temporal cohesion |

## Principles for component level (detailed) design

| Principle | Meaning |
|---|---|
| Single responsibility | One reason to change |
| Open closed | Open for extension, closed for modification |
| Liskov substitution | A subclass can replace its parent safely |
| Interface segregation | Many small interfaces over one large |
| Dependency inversion | Depend on abstractions, not concretes |

The first letters spell **SOLID**.

## Detailed design steps

1. Identify design classes from the analysis model and the infrastructure (database, UI).
2. Elaborate each: attributes, types, operations, visibility.
3. Define interfaces and message details.
4. Describe the processing of each operation with activity diagrams or PDL.
5. Design persistent data.
6. Add state behaviour where needed.
7. Review and refactor.

Example of PDL for one operation:

```text
OPERATION PaperBuilder.generate(student)
  pool = QuestionBank.byTopic(exam.topics)
  FOR EACH level IN blueprint
      pick blueprint[level] questions at random from pool[level]
  shuffle the chosen questions using a seed tied to student and exam
  save and return the paper
```

## Functional independence, measured by eye

Two questions for any module:

1. Can I say what it does in one sentence without "and" or "or"? If not, cohesion is weak.
2. If I change its internals, how many other modules must change? If many, coupling is strong.

## Refinement example

| Step | Description |
|---|---|
| 1 | Conduct exam |
| 2 | Load paper; take answers; submit |
| 3 | Load paper: check session, fetch questions, shuffle |
| 4 | Shuffle: seed from student and exam ids, permute the list |

Each step adds detail to the previous one.

## Aspects and refactoring

A crosscutting concern (logging) spread over many modules lowers cohesion. Moving it into one aspect or decorator improves it. Refactoring also removes duplication, unused code, long methods and data clumps.

## Common mistakes

- Mixing up directions: high cohesion, low coupling.
- Calling any parameter passing "control coupling"; only flags that steer logic.
- Splitting into very tiny modules and increasing coupling.

## Exam notes

**Memorise**

- [ ] 7 cohesion levels, 6 coupling levels in order
- [ ] Design concepts list
- [ ] SOLID

**Likely questions**

1. **Best and worst cohesion?**
   Functional best, coincidental worst.
2. **Best and worst coupling?**
   Data best, content worst.
3. **What is information hiding?**
   Keeping a module's design decisions invisible to other modules.
4. **Difference between refinement and abstraction?**
   Abstraction suppresses detail; refinement adds it.
