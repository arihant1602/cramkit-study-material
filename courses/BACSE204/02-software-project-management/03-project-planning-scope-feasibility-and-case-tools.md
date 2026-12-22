---
title: "Project Planning, Feasibility, Resources, Milestones and CASE Tools"
summary: "The planning process, software scope and feasibility study, resources, milestones, deliverables and tool support."
---

# Project Planning, Feasibility, Resources, Milestones and CASE Tools

## The idea in plain language

A project plan is a promise about scope, time, cost and resources, made before everything is known. Good planning states the assumptions and updates the promise as facts arrive.

## The project planning process

1. Establish **scope**.
2. Check **feasibility**.
3. Analyse **risks**.
4. Define **resources** needed.
5. **Estimate** size, effort and cost.
6. Develop the **schedule**.
7. Set up tracking, and revise.

```mermaid
flowchart TD
  A["Scope"] --> B["Feasibility"] --> C["Risk analysis"] --> D["Resources"] --> E["Estimation"] --> F["Schedule"] --> G["Track and revise"]
  G -.-> E
```

## Software scope

Scope describes functions and features, the data input and output, the content presented to users, performance, constraints, interfaces and reliability. Get it by talking to stakeholders: ask who the customer is, what benefit is expected, what problem is solved, and what the environment is.

## Feasibility

| Type | Question |
|---|---|
| Technical | Can we build it with available technology and skills? |
| Economic | Are benefits greater than costs? |
| Legal | Is it permitted: privacy, licences, contracts? |
| Operational | Will people use it, and does it fit how they work? |
| Schedule | Can it be done in the time? |

A mnemonic for these five is **TELOS**.

### Economic feasibility numbers

- **Payback period**: time until cumulative benefit covers cost.
- **ROI** $= \dfrac{\text{total benefit} - \text{total cost}}{\text{total cost}}$.
- **NPV** $= \sum_t \dfrac{CF_t}{(1+r)^t}$.

## Resources

| Resource | Notes |
|---|---|
| Human | Skills, numbers, when needed |
| Reusable software components | Off the shelf; full experience (from a similar past project); partial experience (needs change); new |
| Environment | Hardware, software, network, test devices |

Each resource is described by name, availability, time needed and duration.

## Milestones and deliverables

- **Milestone**: a point that marks a significant event, with no work product necessarily handed over. It has a date and a yes or no test.
- **Deliverable**: a tangible work product given to the customer.

| Milestone | Deliverable |
|---|---|
| Requirements signed off | Requirements specification |
| Architecture baselined | Design document |
| Code complete | Executable build |
| Acceptance passed | Released system and manuals |

A good milestone is **verifiable**: "all login tests pass", not "coding 80 percent done".

## CASE tools

**Computer Aided Software Engineering** tools automate parts of the process.

| Class | Covers | Examples |
|---|---|---|
| Upper CASE | Planning, requirements, design | Modeling tools such as StarUML, Enterprise Architect |
| Lower CASE | Coding, testing, maintenance | Compilers, debuggers, test runners |
| Integrated CASE | Across the life cycle with a shared repository | IDE plus tracker plus CI suite |

Other categories: project planning (MS Project), configuration management (Git), documentation, prototyping and testing tools. Benefits: consistency, speed, fewer manual errors. Costs: licence, training, lock in.

## Worked example 1: feasibility for a food delivery startup

Assume (illustrative) cost 1200000 to build and yearly net benefit 500000 for 4 years, discount rate 10 percent.

- Cumulative benefit after year 2: 1000000, after year 3: 1500000. Payback $= 2 + 200000/500000 = 2.4$ years.
- ROI over 4 years $= (2000000 - 1200000)/1200000 = 66.7\%$.
- NPV $= \dfrac{500000}{1.1} + \dfrac{500000}{1.21} + \dfrac{500000}{1.331} + \dfrac{500000}{1.4641} - 1200000 = 1584933 - 1200000 = 384933$.

NPV is positive, so the project is economically feasible under these assumptions.

## Worked example 2: milestones for the exam platform

| Week | Milestone | Test | Deliverable |
|---|---|---|---|
| 3 | Scope agreed | Faculty sign | Requirements document |
| 6 | Architecture proven | Load spike at 500 users passes | Design document |
| 14 | Core complete | All use case tests pass | Build 0.9 |
| 18 | Pilot done | Pilot issues closed | Pilot report |
| 21 | Go live | Acceptance passed | Release and manuals |

## Feasibility study report

A short report answers: should we go on?

| Section | Content for the exam platform |
|---|---|
| Problem | Paper exams are slow to set and mark |
| Options | Buy a product, adapt open source, build |
| Technical | 500 concurrent users is achievable with common web stacks; must be proved by load test |
| Economic | Saves printing and marking hours; costs staff and hosting |
| Legal | Student data protection, record retention |
| Operational | Needs faculty training and a fallback for network failure |
| Recommendation | Proceed, with a load test as the first milestone |

## Break even, worked

Assume (illustrative) manual exams cost 90 per student per session and the platform costs 600000 once plus 15 per student. With $n$ student sessions, it breaks even when $600000 + 15n = 90n$, so $n = 600000/75 = 8000$. With 2000 students and 2 sessions a term, that is two terms.

## Resource table example

| Resource | Needed | From | For |
|---|---|---|---|
| Backend developers | 2 | week 1 | 20 weeks |
| Tester | 1 | week 6 | 15 weeks |
| Load test tool and servers | 1 setup | week 4 | 2 weeks and again before launch |
| Reused login library | 1 | week 2 | full experience |

## Common mistakes

- Calling a deliverable a milestone and vice versa.
- Planning before scope is written.
- Ignoring legal feasibility, for example data protection of students.
- Buying a CASE tool to fix a broken process.

## Exam notes

**Memorise**

- [ ] TELOS, planning steps
- [ ] Four classes of reusable components
- [ ] Milestone versus deliverable
- [ ] Upper, lower, integrated CASE

**Likely questions**

1. **What are the types of feasibility?**
   Technical, economic, legal, operational, schedule.
2. **Differentiate milestone and deliverable.**
   A milestone marks an achieved event; a deliverable is a product handed over.
3. **What is upper CASE?**
   Tools for early activities: planning, analysis and design.
4. **What is included in software scope?**
   Functions, data, performance, constraints, interfaces and reliability.
