---
title: "Planning, Scope, Work Breakdown, Milestones and Deliverables"
summary: "The project plan, software scope, building a WBS, and telling milestones from deliverables."
---

# Planning, Scope, Work Breakdown, Milestones and Deliverables

## The idea in plain language

**Project planning** decides what will be built, by whom, by when, at what cost and with what risks. It is revisited all through the project.

### The four Ps

| P | Meaning |
|---|---|
| People | Team, stakeholders, leadership |
| Product | What is to be built, its scope |
| Process | Framework activities chosen |
| Project | Plan, tracking and control |

A useful checklist is Boehm's **W5HH**: why is the system built, what will be done, when, who is responsible, where are they organisationally, how will the job be done, how much of each resource is needed.

## Planning steps

1. Establish scope. 2. Check feasibility. 3. Analyse risks. 4. Define resources (people, reusable components, tools and hardware). 5. Estimate cost and effort. 6. Schedule. 7. Write the plan.

## Software scope

**Scope** describes functions and features delivered to users, data input and output, content, performance, constraints, interfaces and reliability. It must be bounded and measurable: "fast search" is not scope; "search returns within 2 seconds for 100,000 records" is.

Feasibility has four faces: **technical** (can we build it), **financial** (can we afford it), **time** (can we meet the date), **resource** (do we have the people). Operational and legal feasibility are also often checked.

## Work breakdown structure (WBS)

A **WBS** is a tree that splits the project into smaller pieces until each can be estimated and assigned. The **100 percent rule**: children together cover all of the parent's work, and nothing more.

It can be organised by **product** (modules) or by **process** (activities).

```text
1 Online food delivery app
  1.1 Requirements
      1.1.1 Stakeholder interviews
      1.1.2 User stories and prioritisation
  1.2 Design
      1.2.1 Architecture
      1.2.2 Screen designs
  1.3 Construction
      1.3.1 Ordering module
      1.3.2 Payment integration
      1.3.3 Delivery tracking
  1.4 Testing
      1.4.1 Integration testing
      1.4.2 Acceptance testing
  1.5 Deployment
      1.5.1 Release
      1.5.2 Training and support
```

The lowest level items are **work packages**. A common guide is that a package takes between 8 and 80 hours.

## Milestones and deliverables

- **Milestone**: a checkpoint in time with **zero duration** marking a significant event ("design approved").
- **Deliverable**: a tangible work product handed over ("design document", "release 1").

A milestone is often marked by the acceptance of a deliverable.

### Worked example: hospital management system

| WBS component | Milestone | Deliverable | Target week |
|---|---|---|---|
| Requirements | Requirements signed off | SRS document | 4 |
| Design | Design review passed | Architecture and database design | 8 |
| Registration and billing | Module integration complete | Tested build 1 | 16 |
| System testing | Exit criteria met | Test report | 20 |
| Deployment | Go live | Installed system and manuals | 22 |

## Parallel work

Tasks with no dependency between them run in parallel. For an online course registration system, after requirements are signed off, database design, screen design and test planning can all proceed at once, then meet at integration.

## The project plan document

| Section | Content |
|---|---|
| Introduction | Objectives and constraints |
| Organisation | Team and roles |
| Risk analysis | Risk table and plans |
| Resources | Hardware, software, people |
| Work breakdown | Activities, milestones, deliverables |
| Schedule | Network and Gantt chart |
| Monitoring | Reports and reviews |

## Worked example: WBS with effort roll up

| Package | Effort (person-days) |
|---|---|
| 1.1 Requirements | 12 |
| 1.2 Design | 18 |
| 1.3.1 Ordering module | 25 |
| 1.3.2 Payment integration | 15 |
| 1.3.3 Delivery tracking | 20 |
| 1.4 Testing | 22 |
| 1.5 Deployment | 8 |

Construction (1.3) rolls up to $25+15+20 = 60$, and the project to $12+18+60+22+8 = 120$ person-days. With 4 people working 20 days a month that is $120/80 = 1.5$ months at minimum, before dependencies are considered.

## Tracking against the plan

Report at each milestone: planned date, actual date, reason for variance and corrective action. A binary rule (a package is either done or not done) avoids the "90 percent complete" trap.

## Common mistakes

- A WBS that lists a sequence of dates: it is a decomposition of work, not a schedule.
- Vague milestones ("coding mostly done").
- Calling every deliverable a milestone.
- Levels that do not add up to the whole (breaking the 100 percent rule).

## Exam notes

**Memorise**

- [ ] 4 Ps and W5HH
- [ ] WBS, work package, 100 percent rule
- [ ] Milestone against deliverable

**Likely questions**

1. **Define software scope.**
   The bounded statement of functions, data, performance, constraints and interfaces.
2. **Milestone against deliverable?**
   Event with no duration against a produced item.
3. **Why build a WBS?**
   To estimate, assign and track work and avoid omissions.
