---
title: "Modularity, Cohesion and Coupling"
summary: "Why modules, the levels of cohesion and coupling from best to worst, and how to identify them."
---

# Modularity, Cohesion and Coupling

## The idea in plain language

Split a system into **modules** you can understand separately. Too few and each is huge; too many and integration cost explodes. There is a region of minimum total cost.

- **Cohesion**: how strongly the things **inside** a module belong together. Want it **high**.
- **Coupling**: how much modules **depend on each other**. Want it **low**.

## Cohesion, best to worst

| Level | Meaning | Example |
|---|---|---|
| Functional | Does exactly one task | `computeTax` |
| Sequential | Output of one step feeds the next | read record, validate, format |
| Communicational | Parts work on the same data | get customer, discount customer, welcome customer |
| Procedural | Steps in a fixed order, data may differ | open file, print banner, check permission |
| Temporal | Done at the same time | start-up initialisation |
| Logical | Similar kind, chosen by a flag | `readInput(type)` for file, database or API |
| Coincidental | No relation | "utilities" dumping ground |

Temporal cohesion is useful when actions really must happen together (start-up, shutdown), but keep each action in its own function and let the module only call them.

## Coupling, best to worst

| Level | Meaning | Example |
|---|---|---|
| Data | Passes only needed elementary values | `tax(price, rate)` |
| Stamp | Passes a whole structure but uses part | pass `Customer` to get the email |
| Control | Passes a flag that steers the other's logic | `print(report, isSummary)` |
| External | Both depend on an outside format or device | shared file format |
| Common | Share global data | global configuration variable |
| Content | One reaches inside another | changing another module's private field or table |

Event based (publish and subscribe) communication is very loose: the publisher does not know who listens. It is often called message or event coupling, and it is looser than direct calls.

## Worked identification

| Situation | Answer | Reason |
|---|---|---|
| `InputHandler` picks file, DB or API reader from a type flag | Logical cohesion (callers have control coupling) | Related by category, selected by flag |
| Module fetches, discounts and welcomes one customer | Communicational cohesion | Same data |
| Order module edits a private stock counter of inventory | Content coupling | Bypasses the interface |
| `tax(price, rate)` returns a number | Data coupling, functional cohesion | Only needed values |
| Order service publishes `OrderPlaced`, shipping listens | Loose event coupling | Neither knows the other |
| Borrow steps: check, record, update stock, notify, in order | Sequential (procedural if no data passes) | Order with data flow |

**Tip:** justify with the *reason*, not just the name. If two answers are defensible, say which test you used.

## Improving a design

```python
# before: control coupling, two jobs
def report(data, as_total):
    return sum(data) if as_total else max(data)

# after: two functional modules
def total(data): return sum(data)
def peak(data):  return max(data)

d = [4, 9, 2]
print(report(d, True), total(d), peak(d))
```

Output:

```text
15 15 9
```

## Fan-in and fan-out

**Fan-in**: number of modules calling this one (high is good reuse). **Fan-out**: number it calls (high means it coordinates too much). Henry and Kafura's information flow complexity is $length \times (fan_{in} \times fan_{out})^2$.

## Tabulating coupling in a sensor system

| Interaction | Likely coupling | Justification |
|---|---|---|
| Sensor sends one reading to a collector | Data | Single value |
| Collector passes a whole reading record to the synchroniser, which uses two fields | Stamp | Extra structure shared |
| Collector passes a "use calibration mode" flag | Control | Steers the other module |
| Poller and synchroniser both read an agreed external API format | External | Shared outside format |
| Evaluator and tracker write the same global alert log | Common | Shared global data |

The type depends on **what is actually passed**, so state your assumption about the data.

## Measuring cohesion by description

Write one sentence for the module. "Computes tax" is functional. A sentence with "and", "then", "also" or "depending on" suggests weaker cohesion: "reads the file **and** prints a banner" is procedural or coincidental.

## Cost of modularity

More modules lower the cost per module but raise integration cost. The goal is neither extreme.

## Common mistakes

- Reversing: high coupling is bad, high cohesion is good.
- Calling database sharing "data coupling"; shared tables are common or content coupling.
- Treating stamp coupling as data coupling.

## Exam notes

**Memorise**

- [ ] Seven cohesion levels in order
- [ ] Six coupling levels in order

**Likely questions**

1. **Best cohesion and coupling?**
   Functional and data.
2. **Global variables give?**
   Common coupling.
3. **Why low coupling?**
   Changes stay local and testing is easier.
