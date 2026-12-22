---
title: "Agility and Extreme Programming"
summary: "The agile manifesto, its principles, and the XP values, activities and practices."
---

# Agility and Extreme Programming

## The idea in plain language

Requirements change. Agile methods accept this: deliver small working pieces often, talk to the customer constantly, and adjust.

**Agility** is the ability to respond to change quickly and at low cost while keeping quality.

## The Agile Manifesto (2001)

Four values. The left side is valued **more**, the right side still has value.

| Valued more | over |
|---|---|
| Individuals and interactions | processes and tools |
| Working software | comprehensive documentation |
| Customer collaboration | contract negotiation |
| Responding to change | following a plan |

## The twelve principles (in short)

1. Satisfy the customer by early and continuous delivery.
2. Welcome changing requirements, even late.
3. Deliver working software frequently.
4. Business people and developers work together daily.
5. Build around motivated individuals and trust them.
6. Face to face conversation is the best communication.
7. Working software is the primary measure of progress.
8. Keep a sustainable pace.
9. Attend continually to technical excellence.
10. Simplicity: maximise the work not done.
11. The best designs come from self organising teams.
12. Reflect regularly and adjust.

## Cost of change

In a traditional process the cost of a change rises steeply as the project advances. A well run agile process aims to **flatten** the curve using short increments, automated tests and continuous integration. It does not make change free.

## Extreme Programming (XP)

XP (Kent Beck) takes good practices to the extreme: if testing is good, test all the time; if review is good, review constantly by pairing.

**Values:** communication, simplicity, feedback, courage, respect.

### XP activities

```mermaid
flowchart LR
  P["Planning: stories"] --> D["Design: simple, CRC, spikes"] --> C["Coding: tests first, pairs"] --> T["Testing: unit and acceptance"] --> R["Release"]
  R --> P
```

| Activity | What happens |
|---|---|
| Planning | Customer writes **user stories** and gives each a priority; team estimates each in points; team commits to a release |
| Design | Keep it simple; CRC cards to find classes; **spike** (a small experiment) for hard problems; **refactor** |
| Coding | Write unit tests first; pair programming; integrate continuously |
| Testing | Unit tests run on every change; customer defined acceptance tests |

### Key XP practices

| Practice | Meaning |
|---|---|
| Planning game | Customer and developers agree scope of a release |
| Small releases | Ship often |
| Simple design | Only what is needed now |
| Test first | Write the test before the code |
| Refactoring | Improve structure without changing behaviour |
| Pair programming | Two people, one machine: one types, one reviews |
| Collective ownership | Anyone may improve any code |
| Continuous integration | Merge and test many times a day |
| On site customer | A real user available to the team |
| Sustainable pace | No routine overtime |
| Coding standard | Same style everywhere |
| Metaphor | A shared simple picture of how the system works |

### Industrial XP

A variant for larger organisations adds readiness assessment, project community, chartering, test driven management, retrospectives and continuous learning.

## Project velocity

**Velocity** is the number of story points completed per iteration. It is used to forecast.

## Worked example 1: velocity forecast

The food delivery app backlog has 120 points. The first three iterations completed 18, 22 and 20 points.

- Velocity $= (18 + 22 + 20) / 3 = 20$ points per iteration.
- Remaining $= 120 - 60 = 60$ points.
- Iterations needed $= 60 / 20 = 3$. With 2 week iterations that is 6 more weeks.

If the customer adds 15 points, remaining is 75 and needs $\lceil 75/20 \rceil = 4$ iterations.

## Worked example 2: a user story with test first

**Story:** "As a customer I want a delivery fee shown so that I know the total before paying."
**Acceptance criterion:** orders of 500 or more deliver free; otherwise the fee is 40.

The test is written first, then the smallest code that passes:

```python
def total_with_fee(amount):
    return amount if amount >= 500 else amount + 40

assert total_with_fee(499) == 539
assert total_with_fee(500) == 500
print("all acceptance checks pass")
```

Output:

```text
all acceptance checks pass
```

The test-driven cycle is **red** (test fails), **green** (make it pass), **refactor**.

## When agile is weaker

- Very large, distributed teams need extra coordination.
- Fixed price contracts with fixed scope clash with changing requirements.
- Safety critical systems need documentation that agile teams must add on purpose.
- Success depends on skilled, motivated people and an available customer.

## Agile process in general

Any agile process rests on three assumptions:

1. It is hard to predict which requirements will stay the same.
2. Design and construction are interleaved; you learn the design by building.
3. Analysis, design, construction and testing are not as predictable as we would like.

So an agile process must be **adaptable**, and it must adapt **incrementally**, using customer feedback on working software.

## Human factors

Agile depends on people with competence, a common focus, collaboration, decision making ability, mutual trust, self organisation and the ability to handle unclear problems.

## A CRC card from XP design

| Class: Order | |
|---|---|
| **Responsibilities** | **Collaborators** |
| Hold items and quantities | MenuItem |
| Compute total | PriceRule |
| Track status | Kitchen |

## Refactoring, shown

```python
def bill_before(q, p):
    return q * p + (0 if q * p >= 500 else 40)

def delivery_fee(amount):
    return 0 if amount >= 500 else 40

def bill_after(quantity, price):
    amount = quantity * price
    return amount + delivery_fee(amount)

for q, p in [(2, 100), (5, 100), (10, 80)]:
    assert bill_before(q, p) == bill_after(q, p)
    print(q, p, bill_after(q, p))
```

Output:

```text
2 100 240
5 100 500
10 80 800
```

The behaviour is identical; the structure is clearer. The assertions are the safety net that makes refactoring safe.

## Common mistakes

- "Agile means no documentation and no planning". Agile plans often and documents what is useful.
- Listing manifesto items as if the right side were worthless.
- Calling velocity a measure for comparing teams. Points are team specific.
- Confusing refactoring with adding features.

## Exam notes

**Memorise**

- [ ] Four manifesto values
- [ ] XP values and the four activities
- [ ] Pair programming, test first, refactoring, spike, CRC

**Likely questions**

1. **What is a spike solution?**
   A small throwaway experiment that reduces risk about a hard design problem.
2. **What is project velocity?**
   Story points completed per iteration, used for planning.
3. **Why does XP use pair programming?**
   Continuous review, shared knowledge and fewer defects.
4. **Define refactoring.**
   Changing internal structure without changing external behaviour.
