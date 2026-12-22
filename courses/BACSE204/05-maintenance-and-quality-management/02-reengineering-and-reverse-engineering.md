---
title: "Re-Engineering and Reverse Engineering"
summary: "The reengineering process model, reverse engineering levels, restructuring, forward engineering and cost benefit."
---

# Re-Engineering and Reverse Engineering

## The idea in plain language

An old system is valuable but painful to change. **Reengineering** rebuilds it to be easier to maintain, usually keeping what it does. **Reverse engineering** is the step of working out what an existing system does and how, from its code and data.

| Term | Meaning |
|---|---|
| Forward engineering | Requirements to design to code |
| Reverse engineering | Code back to design and requirements |
| Restructuring | Same level, cleaner form |
| Reengineering | Reverse engineering plus change plus forward engineering |

## The reengineering process model

```mermaid
flowchart LR
  I["Inventory analysis"] --> D["Document restructuring"] --> R["Reverse engineering"] --> C["Code restructuring"] --> A["Data restructuring"] --> F["Forward engineering"] --> I
```

It is cyclic; not every system needs every step.

| Step | Work |
|---|---|
| Inventory analysis | List applications with size, age, business criticality; pick candidates |
| Document restructuring | Decide what documentation to leave, partly create or fully redo |
| Reverse engineering | Recover design, data and process views |
| Code restructuring | Replace tangled logic with structured code |
| Data restructuring | Clean data models, remove redundancy, move databases |
| Forward engineering | Rebuild using modern design, with improved quality |

Candidates: high business value, poor quality, long expected life.

## Reverse engineering

Properties of the output:

- **Abstraction level**: how high the recovered view is (code, design, requirements).
- **Completeness**: how much detail at that level.
- **Interactivity**: how much a human must help tools.
- **Directionality**: one way (information only) or two way (also feeds a change).

```mermaid
flowchart TD
  S["Source code, unstructured"] --> C["Clean code"] --> P["Extract procedural and data design"] --> M["Refine and simplify"] --> Spec["Final specification"]
```

**To understand:** data (internal structures, database schema), processing (functions, call graph, logic) and user interfaces (screens and flows).

## Restructuring

- **Code**: eliminate jumps, simplify conditions, split large functions (refactoring).
- **Data**: standardise names and types, normalise tables, convert files to a database.

Restructuring keeps external behaviour, so protect it with tests first.

## Worked example 1: recover design and restructure

Legacy code:

```python
def p(a, t):
    r = 0
    if t == 1:
        for x in a:
            if x[1] > 0:
                r = r + x[0] * x[1]
    if t == 2:
        for x in a:
            if x[1] > 0:
                r = r + x[0] * x[1]
        r = r * 0.9
    return r

def order_total(lines, member):
    total = sum(price * qty for price, qty in lines if qty > 0)
    return total * 0.9 if member else total

cart = [(120, 2), (80, 1), (50, 0)]
assert p(cart, 1) == order_total(cart, False) == 320
assert p(cart, 2) == order_total(cart, True)
print(order_total(cart, False), order_total(cart, True))
```

Output:

```text
320 288.0
```

Reverse engineering found that `a` is a list of (price, quantity) and `t = 2` means a member discount. The assertions check that behaviour is unchanged.

## Cost benefit of reengineering

A model attributed to Sneed:

$$C_{maint} = [P_3 - (P_1 + P_2)] \times L$$

$$C_{reeng} = [P_6 - (P_4 + P_5)] \times (L - P_8) - (P_7 \times P_9)$$

$$\text{Benefit} = C_{reeng} - C_{maint}$$

| Symbol | Meaning |
|---|---|
| $P_1, P_2, P_3$ | current annual maintenance cost, operations cost, business value |
| $P_4, P_5, P_6$ | the same three after reengineering |
| $P_7, P_8, P_9$ | reengineering cost, time in years, risk factor (1.0 nominal) |
| $L$ | expected remaining life in years |

### Worked example 2

$P_1=40000$, $P_2=10000$, $P_3=60000$, $P_4=20000$, $P_5=8000$, $P_6=80000$, $P_7=34000$, $P_8=0.5$, $P_9=1.2$, $L=5$.

- $C_{maint} = (60000-50000) \times 5 = 50000$.
- $C_{reeng} = (80000-28000) \times 4.5 - 34000 \times 1.2 = 234000 - 40800 = 193200$.
- Benefit $= 193200 - 50000 = 143200$. Reengineer.

## Alternatives

Keep and maintain, wrap with a new interface, migrate to a new platform, replace with a package, or retire.

## Reverse engineering the data

Data is often the most reliable record of a system's meaning.

1. List tables or files and their fields.
2. Find candidate keys and fields that refer to other tables.
3. Draw an ERD from what you found.
4. Ask users about unclear codes (what does status 7 mean?).

## Reverse engineering the user interface

Record every screen, the actions available and where each leads. This gives a behaviour model that the new interface must still support, even if it looks different.

## Economics of restructuring

| Effect | Benefit |
|---|---|
| Simpler structure | Faster understanding and fewer defects |
| Better documents | Less dependence on particular people |
| Modern platform | Cheaper hosting and hiring |

Compare these with the cost and the risk of breaking behaviour that nobody wrote down.

## Common mistakes

- Treating reverse engineering as copying someone else's product. In this course it means understanding your own system (legal limits apply elsewhere).
- Adding new features during restructuring and losing the ability to compare behaviour.
- Ignoring data conversion, often the hardest part.

## Exam notes

**Memorise**

- [ ] Six reengineering steps in order
- [ ] Reverse versus forward engineering
- [ ] Abstraction, completeness, interactivity, directionality

**Likely questions**

1. **What is reverse engineering?**
   Analysing a system to recover its design and specification.
2. **Difference between restructuring and reengineering?**
   Restructuring improves form at the same level; reengineering recovers and rebuilds.
3. **Which systems are good candidates?**
   Important, costly to maintain and expected to live long.
4. **What is forward engineering?**
   Building from the recovered design with new technology.
