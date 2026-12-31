---
title: "Overview of System Engineering"
summary: "Computer based systems, the system hierarchy, and where software engineering fits."
---

# Overview of System Engineering

## The idea in plain language

Software never works alone. **System engineering** looks at the whole thing (hardware, software, people, data, procedures, documentation) and decides what each part must do, before software engineers build their share.

A **computer based system** is a set of elements organised to accomplish a goal by processing information.

| Element | Example in an automatic toll plaza |
|---|---|
| Software | Billing and barrier control |
| Hardware | Camera, tag reader, barrier motor |
| People | Attendant, auditor |
| Database | Vehicle accounts |
| Documentation | Operator manual |
| Procedures | What to do when a tag fails |

## The system hierarchy

```mermaid
flowchart TB
  W["World view: the business or product domain"] --> D["Domain view: one area of interest"]
  D --> E["Element view: hardware, software, people, data"]
  E --> C["Detailed view: construction of each element"]
```

Work moves **top down** to narrow the focus, then **bottom up** to integrate and check.

## System engineering process

1. **Requirements definition**: functional needs, system properties (reliability, safety) and things the system must never do.
2. **System design**: partition requirements among subsystems and define interfaces.
3. **Subsystem development**: software, hardware and mechanical teams work in parallel.
4. **System integration**: assemble, preferably incrementally.
5. **Installation and evolution**.
6. **Decommissioning**.

System engineering for a business is called **business process engineering**; for a product it is **product engineering**.

### Emergent properties

Some properties appear only when parts are combined: reliability, safety, security, usability. No single module has them, so they must be planned at system level.

## System modeling

A system model shows inputs, processing, outputs, interfaces and self test. The **system context diagram** puts the system in the middle and its external actors around it. The **system flow** diagram then splits it into major subsystems.

## Worked example: allocate requirements

**Requirement:** the toll plaza must pass a tagged vehicle within 2 seconds and charge it exactly once.

| Sub requirement | Allocated to | Time budget (s) |
|---|---|---|
| Read tag | Reader hardware | 0.4 |
| Look up account and charge | Software and database | 0.9 |
| Raise barrier | Motor | 0.6 |
| Margin | Reserved | 0.1 |

Total $0.4 + 0.9 + 0.6 + 0.1 = 2.0$ seconds. "Exactly once" is a software rule: give every passage a unique id and reject a repeat. Trade off: a faster motor costs more but frees time for a slower network.

## System engineering against software engineering

| Aspect | System engineering | Software engineering |
|---|---|---|
| Scope | Whole system | Software part |
| Disciplines | Electrical, mechanical, human factors, software | Computing |
| Starts | Earlier | After allocation |
| Change | Hardware change is costly | Software often absorbs changes |

Because software is the easiest part to change, late hardware problems are often pushed onto it, which raises software cost and risk.

## Engineering hierarchy for a product

```mermaid
flowchart TB
  P["Product engineering: requirements engineering"] --> C["Component engineering"]
  C --> S["Software"]
  C --> H["Hardware"]
  C --> D["Data"]
  C --> Pe["People"]
  S --> B["Construction and integration"]
  H --> B
```

## Feasibility and trade-off matrix

When two allocations are possible, score them. Weights: cost 0.4, speed 0.4, flexibility 0.2. Scores are out of 10.

| Option | Cost | Speed | Flexibility | Weighted score |
|---|---|---|---|---|
| Image recognition in hardware | 4 | 9 | 3 | 5.8 |
| Image recognition in software | 8 | 6 | 9 | 7.4 |

$0.4(4) + 0.4(9) + 0.2(3) = 5.8$ and $0.4(8) + 0.4(6) + 0.2(9) = 7.4$, so software wins unless the 2 second limit cannot be met.

## Systems that combine disciplines

A system engineer negotiates between specialists who use different words. The written interface specification (data format, timing, error behaviour) is what keeps them aligned.

## Common mistakes

- Treating system engineering as another name for software engineering.
- Forgetting people and procedures as system elements.
- Assigning a safety property to one module only.

## Exam notes

**Memorise**

- [ ] Six system elements
- [ ] World, domain, element, detailed views
- [ ] Meaning of emergent property

**Likely questions**

1. **What is an emergent property?**
   A property of the whole system, such as reliability.
2. **What is business process engineering?**
   System engineering applied to a business.
3. **Why does software get late changes?**
   It is easier to alter than hardware.
