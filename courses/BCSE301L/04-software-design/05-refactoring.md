---
title: "Refactoring of Designs"
summary: "Refactoring, code and design smells, common refactorings and doing it safely."
---

# Refactoring of Designs

## The idea in plain language

**Refactoring** changes the internal structure of software **without changing what it does** (Martin Fowler). It fights design decay so later changes stay cheap.

It is not a bug fix or a new feature. Keep those in separate commits.

## What to look for: smells

| Smell | Refactoring |
|---|---|
| Duplicated code | Extract method |
| Long method | Extract method |
| Large class | Extract class |
| Long parameter list | Introduce parameter object |
| Feature envy (uses another class's data heavily) | Move method |
| Switch on type repeated | Replace conditional with polymorphism |
| Magic numbers | Replace with named constant |
| Unclear names | Rename |
| Dead code | Delete |

## The safe cycle

1. Make sure tests pass (write them if missing).
2. Make one **small** change.
3. Run the tests.
4. Commit. Repeat.

XP does this continuously: red (failing test), green (make it pass), refactor.

## Worked example

```python
def bill_before(items, member):
    t = 0
    for p, q in items:
        t += p * q
    if member:
        t = t - t * 0.1
    return t + t * 0.18

MEMBER_DISCOUNT = 0.10
TAX_RATE = 0.18

def subtotal(items):
    return sum(price * qty for price, qty in items)

def apply_discount(amount, member):
    return amount * (1 - MEMBER_DISCOUNT) if member else amount

def add_tax(amount):
    return amount * (1 + TAX_RATE)

def bill_after(items, member):
    return add_tax(apply_discount(subtotal(items), member))

cart = [(200, 2), (50, 3)]
for m in (True, False):
    print(round(bill_before(cart, m), 2), round(bill_after(cart, m), 2))
```

Output:

```text
584.1 584.1
649.0 649.0
```

Same results, but each rule now has a name and can be tested alone.

## Design level refactoring

- Break a **god class** into cohesive classes.
- Break **cyclic dependencies** by introducing an interface.
- Move from a monolith toward layers.

## When to refactor

Before adding a feature that the current design resists, when fixing a bug reveals confusion, after a review. The **rule of three**: the third copy of similar code gets refactored. Do not refactor code you must soon rewrite, or without any tests under a deadline.

## Benefits and risks

| Benefits | Risks |
|---|---|
| Readability, fewer defects | Introducing bugs without tests |
| Easier extension | Time not visible to customers |
| Lower technical debt | Large rewrites disguised as refactoring |

**Technical debt** is the future cost of a quick solution; refactoring repays it.

## Before and after: replace conditional with polymorphism

```python
# before
def area(shape):
    if shape["type"] == "rect":
        return shape["w"] * shape["h"]
    return 3.14159 * shape["r"] ** 2

# after
class Rect:
    def __init__(self, w, h): self.w, self.h = w, h
    def area(self): return self.w * self.h

class Circle:
    def __init__(self, r): self.r = r
    def area(self): return 3.14159 * self.r ** 2

print(area({"type": "rect", "w": 3, "h": 4}), Rect(3, 4).area())
print(round(area({"type": "circle", "r": 2}), 2), round(Circle(2).area(), 2))
```

Output:

```text
12 12
12.57 12.57
```

Adding a triangle now means adding one class.

## Code smells against design smells

Code smells are local (long method). **Design smells** are structural: rigidity (one change forces many), fragility (changes break distant parts), immobility (hard to reuse), needless complexity.

## Common mistakes

- Changing behaviour during refactoring.
- One enormous change.
- Treating performance tuning as refactoring.

## Exam notes

**Memorise**

- [ ] Definition
- [ ] Five smells with fixes
- [ ] Red, green, refactor

**Likely questions**

1. **Does refactoring add features?**
   No.
2. **What makes it safe?**
   An automated regression test suite.
3. **Fix for duplicated code?**
   Extract method.
