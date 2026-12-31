---
title: "Re-engineering, Reverse Engineering and Software Reuse"
summary: "Recovering design from code, restructuring legacy systems, and reusing software at many levels."
---

# Re-engineering, Reverse Engineering and Software Reuse

## The idea in plain language

- **Reverse engineering**: study a system to recover its design and requirements.
- **Re-engineering**: rebuild an existing system in a better form.
- **Reuse**: use existing assets rather than write new ones.

**Forward engineering** goes from requirements to code; reverse goes the other way. **Restructuring** reorganises without changing function.

## Re-engineering process model (Pressman)

```mermaid
flowchart LR
  A["Inventory analysis"] --> B["Document restructuring"] --> C["Reverse engineering"] --> D["Code restructuring"] --> E["Data restructuring"] --> F["Forward engineering"] --> A
```

It is a cycle; not every step runs each time. **Re-engineering** is cheaper and lower risk than full replacement when the system has value.

Sommerville's steps: source code translation, reverse engineering, structure improvement, modularisation, data re-engineering.

## Reverse engineering

Levels of abstraction recovered: implementation, structural, functional, domain. Quality factors are **abstraction level**, **completeness** and **directionality** (one way or two way). Tools: static analysers, call graph and class diagram generators, decompilers. It may target **data** (schema), **processing** (logic) or **user interfaces**.

### Worked example: a 15 year old billing system

1. Inventory: list programs, age, change frequency.
2. Choose the billing module (changed often, business critical).
3. Reverse: draw its DFD and data schema from code and database.
4. Restructure: remove duplicated rules, replace globals.
5. Data: move flat files to a relational database.
6. Forward: rewrite the module in the new language, run old and new in parallel and compare bills.

## Software reuse

| Level | Example |
|---|---|
| Function or object | Library routine |
| Component | Payment module |
| Application framework | Web framework |
| Product line | Family of related apps |
| COTS / whole system | Off the shelf ERP |
| Design | Patterns and architectures |

**Benefits:** faster delivery, lower cost, tested parts, standards. **Problems:** finding and understanding assets, integration mismatch, no source or support, "not invented here", maintenance of shared parts.

**Component based development:** search, qualify, adapt (wrap), compose, update.

### Reuse economics

Writing a component costs 20 PM. Making it reusable costs 1.5 times (30 PM). Each reuse costs 4 PM instead of 20, saving 16 PM. Extra cost 10 PM is recovered by the first reuse; after 3 reuses the net saving is $3 \times 16 - 10 = 38$ PM.

## Restructuring against re-engineering

**Code restructuring** removes tangled control flow while keeping the same language and behaviour. **Data restructuring** cleans the data model, often the most valuable step. **Re-engineering** may also change language or platform, but not the functions delivered.

## Cost benefit of re-engineering

| | Per year |
|---|---|
| Maintenance of old system | 40 PM |
| Maintenance after re-engineering | 22 PM |
| Saving | 18 PM |

If re-engineering costs 45 PM, payback is $45/18 = 2.5$ years. It is worth doing if the system will live longer than that.

## Reuse with a product line

Keep a shared core architecture and configure variants: one billing core used for a gym, a library and a clinic, with plug-in rules for each.

## Common mistakes

- Calling reverse engineering the same as re-engineering.
- Rewriting everything without understanding old rules.
- Assuming reused code needs no testing.

## Exam notes

**Memorise**

- [ ] Six re-engineering activities
- [ ] Reuse levels

**Likely questions**

1. **Output of reverse engineering?**
   Design and specification information.
2. **Why parallel run?**
   To confirm the new system gives the same results.
3. **One reuse obstacle?**
   Adapting components to fit interfaces.
