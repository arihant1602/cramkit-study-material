---
title: "Nature of Software and Software Engineering"
summary: "What software is, why it deteriorates, its categories, and what software engineering means."
---

# Nature of Software and Software Engineering

## The idea in plain language

**Software** is more than code. It is the programs, the data they work on, and the documents that explain how to use and change them. **Software engineering** is the discipline of building that whole package in a planned, measurable way, so that it works, arrives on time and can be changed later.

IEEE definition: software engineering is the application of a **systematic, disciplined, quantifiable** approach to the development, operation and maintenance of software.

## How software differs from hardware

| Property | Hardware | Software |
|---|---|---|
| How it is made | Manufactured | Engineered (developed), copying is free |
| Wear | Wears out | Does not wear out, but **deteriorates** through change |
| Spare parts | Exist | None, a failure is a design or coding error |
| Reuse | Standard components are common | Component reuse is growing but much is still custom |

## Failure curves

Hardware follows the **bathtub curve**: many early failures (manufacturing defects), a long low stable period, then a rise as parts wear out.

Ideal software would start high (undiscovered defects), fall as they are fixed, and stay flat. Real software gets **changed**, each change injects new defects, and before the rate settles another change arrives. So the minimum level slowly rises. That is **deterioration**.

```mermaid
flowchart LR
  A["Release: high failure rate"] --> B["Defects fixed: rate falls"]
  B --> C["Change request"]
  C --> D["Spike: side effects"]
  D --> B
  D --> E["Baseline failure rate creeps up"]
```

For **civil** projects (bridges, roads) failures cluster at construction and then from ageing and load; **electrical** equipment behaves like hardware, with insulation and component wear. Mitigation: testing and burn-in early for hardware, inspection and maintenance for civil and electrical, regression testing and refactoring for software.

### How to slow deterioration

1. Put every change through **change control** with impact analysis.
2. Run an automated **regression suite** on every change.
3. **Refactor** regularly so structure does not decay.
4. Keep design documents and code in step, under version control.

## The seven categories of software

| Category | What it does | Example |
|---|---|---|
| System software | Serves other programs | OS, compiler, driver |
| Application software | Solves a specific business need | Billing, hospital records |
| Engineering and scientific | Heavy numerical work | Simulation, weather modeling |
| Embedded | Lives inside a product and controls it | Car braking, washing machine |
| Product line | Common core reused across a family of products | Inventory and accounting suites |
| Web and mobile apps | Network centred applications | Online banking, delivery app |
| Artificial intelligence | Non numerical methods for complex problems | Speech recognition, game playing |

**Worked classification.** A bedside monitor reads sensors, sounds alarms and sends data to a ward dashboard. The part inside the device is **embedded** (real time, safety critical), the dashboard is a **web application**, and anomaly detection is **AI**. When a question asks for *the most suitable* category, choose the one that carries the critical constraint (here embedded) and justify with that constraint: fixed hardware, timing, reliability.

**Legacy software** is old software that is still essential to a business. It is often poorly documented and hard to change, and it evolves to meet new environments, standards and interoperation needs.

## Essence of software engineering practice

Polya's problem solving steps applied to software:

1. **Understand the problem** (communication and analysis).
2. **Plan a solution** (modeling and design).
3. **Carry out the plan** (code).
4. **Examine the result** (testing and quality assurance).

## Software myths

| Myth | Reality |
|---|---|
| Add programmers when late | New people need training, the project gets later (Brooks's law) |
| A general objective is enough to start coding | Unclear requirements are a main cause of failure |
| Change is cheap because software is soft | Cost of change rises steeply late in the project |
| The job is done once it runs | Much of the total effort comes after first delivery |

## Characteristics of good software

| Attribute | Meaning |
|---|---|
| Maintainability | Can be changed as needs change |
| Dependability and security | Does not cause harm, resists attack |
| Efficiency | Does not waste processor, memory or time |
| Acceptability | Understandable, usable and compatible for its users |

## Software engineering as a layered technology

```mermaid
flowchart TB
  T["Tools"] --> M["Methods"] --> P["Process"] --> Q["A quality focus (foundation)"]
```

Each layer rests on the one below. **Quality focus** is the bedrock. **Process** holds the others together and defines what is delivered and when. **Methods** say how to do requirements, design, coding and testing. **Tools** automate process and methods.

## Seven principles of practice (Hooker)

The reason it exists; keep it simple; maintain the vision; what you produce, others will consume; be open to the future; plan ahead for reuse; think.

## Common mistakes

- Saying software "wears out". It deteriorates because of change.
- Treating software as only source code.
- Listing categories without examples.

## Exam notes

**Memorise**

- [ ] IEEE definition
- [ ] Bathtub curve against idealised and actual software curves
- [ ] Seven categories with one example each

**Likely questions**

1. **Why does software deteriorate?**
   Changes introduce side effects faster than they are removed, so the failure rate baseline rises.
2. **Software against hardware failure?**
   Hardware wears out, software has design defects only.
3. **Which category is an antilock braking system?**
   Embedded, real time and safety critical.
