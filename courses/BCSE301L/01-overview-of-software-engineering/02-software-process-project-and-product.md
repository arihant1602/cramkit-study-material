---
title: "Software Process, Project and Product"
summary: "The difference between process, project and product, the framework activities and the umbrella activities."
---

# Software Process, Project and Product

## The idea in plain language

- **Product**: what you deliver (programs, data, documents).
- **Project**: the one-time effort, with a start, an end, a budget and a team, that builds it.
- **Process**: the way of working the project follows.

A bakery analogy: the cake is the product, today's order is the project, the recipe is the process.

| Aspect | Process | Project | Product |
|---|---|---|---|
| Nature | Repeatable framework | Temporary undertaking | Deliverable |
| Lifetime | Across many projects | Start to end date | Until retired |
| Measured by | Defect removal, cycle time | Cost, schedule, effort | Size, defects, reliability |
| Who cares most | Process and quality group | Project manager | User and customer |

## The process framework

A **software process** is a set of activities, actions and tasks performed to create a work product. Pressman's generic framework has **five framework activities**.

| Activity | Purpose | Typical work product |
|---|---|---|
| Communication | Understand goals and gather requirements | Requirement list, user stories |
| Planning | Estimate, schedule, identify risks | Project plan |
| Modeling | Analyse and design | Diagrams, design document |
| Construction | Code and test | Source code, test results |
| Deployment | Deliver, support, get feedback | Installed release |

Process flow says how the activities are ordered: **linear** (one after another), **iterative** (repeat some before moving on), **evolutionary** (go round the loop, each time a fuller version) or **parallel** (some at the same time).

```mermaid
flowchart LR
  C["Communication"] --> P["Planning"] --> M["Modeling"] --> K["Construction"] --> D["Deployment"]
  D -. "feedback" .-> C
```

## Umbrella activities

These run **across the whole project**, not in one phase:

1. Software project tracking and control
2. Risk management
3. Software quality assurance
4. Technical reviews
5. Measurement
6. Software configuration management
7. Reusability management
8. Work product preparation and production

### Are they spread evenly?

They are present throughout but their **intensity varies**. Risk management is heaviest at planning and early modeling. Reviews peak at requirements, design and code. Configuration management grows as more items are baselined and peaks during construction and deployment. Measurement runs steadily.

## Process adaptation

The framework is the same for all projects, but it is **tailored**: the flow, the depth of each task, the roles, the amount of documentation and how much the customer is involved.

## Worked example: framework for a patient monitoring system

A start-up builds software that watches patient vitals and must follow changing medical rules.

| Activity | What happens here | Umbrella emphasis |
|---|---|---|
| Communication | Talk to doctors, nurses, regulator consultant | Risk identification |
| Planning | Short iterations, safety risks ranked | Risk management, tracking |
| Modeling | Alarm states, data flow, architecture | Technical reviews |
| Construction | Code with unit and integration tests | SQA, configuration management |
| Deployment | Pilot ward, collect incidents | Measurement, change control |

Because a missed alarm can harm someone, reviews, SQA and configuration management get **more** weight than in a shopping app.

## Task sets

Each framework activity is made of **actions**, and each action has a **task set**: the tasks, work products, quality assurance points and milestones. A small change needs a short task set for communication (one phone call and a note); a large project needs elicitation meetings, negotiation and a formal specification.

| Activity | Small project task set | Large project task set |
|---|---|---|
| Communication | Call the user, write requirements, get an e-mail yes | Stakeholder list, workshops, elaboration, negotiation, review |
| Planning | Rough estimate and date | WBS, COCOMO or FP, network diagram, risk table |

## Process patterns and assessment

A **process pattern** describes a recurring process problem and a proven solution (name, forces, type: stage, task or phase pattern). **Process assessment** checks how good the process is, for example with SCAMPI for CMMI or ISO/IEC 33000 (SPICE).

## Worked example: classify items

| Item | Process, project or product |
|---|---|
| "Every change is reviewed before merge" | Process |
| "Release the hostel app by 30 June with 4 developers" | Project |
| The hostel app and its user manual | Product |
| Defects per KLOC in the app | Product measure |
| Review yield across all teams | Process measure |

## Common mistakes

- Calling umbrella activities "phases".
- Mixing up measurement of product (defects) with measurement of process (how well we remove defects).
- Saying one process fits all projects.

## Exam notes

**Memorise**

- [ ] Five framework activities
- [ ] Eight umbrella activities
- [ ] Process, project, product differences

**Likely questions**

1. **Name the framework activities.**
   Communication, planning, modeling, construction, deployment.
2. **Give four umbrella activities.**
   Risk management, SQA, configuration management, technical reviews.
3. **Why adapt a process?**
   Projects differ in size, risk, stability of requirements and team.
