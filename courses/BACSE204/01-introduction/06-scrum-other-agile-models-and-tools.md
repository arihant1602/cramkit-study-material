---
title: "Scrum, Other Agile Models and Agile Tools"
summary: "Scrum roles, events and artifacts, then Kanban, DSDM, Crystal, FDD, Lean, ASD and the tools teams use."
---

# Scrum, Other Agile Models and Agile Tools

## The idea in plain language

**Scrum** organises work into fixed length **sprints**. At the end of each, there is a usable increment and a chance to change direction.

## Scrum team

| Role (accountability) | Job |
|---|---|
| Product Owner | Owns the product backlog and its order; maximises value |
| Scrum Master | Helps the team follow Scrum, removes obstacles, coaches |
| Developers | Plan the sprint and build the increment |

The Scrum Guide (2020) describes a small team, typically 10 or fewer, that is self managing and cross functional.

## Events

| Event | Time box (1 month sprint) | Purpose |
|---|---|---|
| Sprint | 1 month or less | Container for all other events |
| Sprint Planning | 8 hours | Why, what and how for this sprint |
| Daily Scrum | 15 minutes | Developers inspect progress toward the sprint goal |
| Sprint Review | 4 hours | Show the increment, adapt the backlog |
| Retrospective | 3 hours | Improve the way of working |

```mermaid
flowchart LR
  PB["Product backlog"] --> SP["Sprint planning"] --> SB["Sprint backlog"] --> S["Sprint with daily scrum"] --> I["Increment"]
  I --> RV["Review"] --> RT["Retrospective"] --> SP
  RV --> PB
```

## Artifacts and commitments

| Artifact | Commitment |
|---|---|
| Product Backlog | Product Goal |
| Sprint Backlog | Sprint Goal |
| Increment | Definition of Done |

A **burndown chart** plots remaining work against days.

## Other agile models

| Model | Core idea |
|---|---|
| Kanban | Visual board, limit work in progress, continuous flow, no fixed sprints |
| DSDM | Fixed time and resources, flexible scope; MoSCoW priorities (Must, Should, Could, Won't); timeboxes |
| Crystal (Cockburn) | A family of methods; weight depends on team size and criticality (Clear, Yellow, Orange, Red) |
| Feature Driven Development | Develop by small client valued features, named "action result object", for example "calculate total of order" |
| Lean Software Development | Eliminate waste, learn, decide late, deliver fast, respect people, build quality in, see the whole |
| Adaptive Software Development | Cycle of speculate, collaborate, learn |
| Agile Unified Process | UP phases with agile practices inside |
| DevOps | Joins development and operations: automated build, test, deploy and monitoring |

## Agile tools

| Need | Common tools |
|---|---|
| Backlog and boards | Jira, Azure Boards, Trello, GitHub Projects |
| Version control | Git with GitHub or GitLab |
| Continuous integration | Jenkins, GitHub Actions, GitLab CI |
| Communication | Slack, Microsoft Teams |
| Testing | pytest, JUnit, Selenium |

The tool serves the team. A board nobody updates is worse than a wall of cards.

## Worked example 1: burndown

A 10 day sprint starts with 40 story points. Ideal burn is $40/10 = 4$ per day.

| Day | 0 | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|
| Ideal remaining | 40 | 32 | 24 | 16 | 8 | 0 |
| Actual remaining | 40 | 36 | 31 | 20 | 11 | 3 |

```mermaid
xychart-beta
  title "Sprint burndown, actual remaining points"
  x-axis "Day" [0, 2, 4, 6, 8, 10]
  y-axis "Points" 0 --> 40
  line [40, 36, 31, 20, 11, 3]
```

At day 4 the team is 7 points behind the ideal line. At the end, 3 points are unfinished and go back to the product backlog. Velocity is $40 - 3 = 37$ points.

## Worked example 2: Little's law on a Kanban board

For a stable flow: $\text{average lead time} = \dfrac{\text{average work in progress}}{\text{average throughput}}$.

- A support team has 12 items in progress and finishes 4 per day: lead time $= 12/4 = 3$ days.
- Setting a WIP limit of 8 with the same throughput: lead time $= 8/4 = 2$ days.

## Scrum, XP and Kanban compared

| Point | Scrum | XP | Kanban |
|---|---|---|---|
| Cadence | Sprints up to a month | Short iterations, often 1 to 2 weeks | Continuous |
| Roles | Three defined | Customer, developers, coach | None required |
| Change mid cycle | Sprint goal protected | Can swap stories of equal size | Any time, within WIP limit |
| Engineering practices | Not prescribed | Central | Not prescribed |

## A sprint, start to finish

Food delivery team, 2 week sprint, capacity 20 points.

| Step | What happens |
|---|---|
| Planning | Goal: "a customer can pay online". Stories: card payment (8), UPI (5), receipt (3), retry on failure (3). Total $8+5+3+3 = 19$ |
| Daily | Each day developers check progress to the goal and replan |
| Review | Demonstrate a real test payment to the product owner |
| Retrospective | Testing started late; next sprint write tests with each story |

## Definition of Done, example

- Code reviewed and merged.
- Unit and acceptance tests pass in CI.
- No open serious defect.
- User documentation updated.

A story that is "coded but not tested" is not done and counts zero points.

## Kanban board, example

| To do | In progress (limit 3) | Review (limit 2) | Done |
|---|---|---|---|
| Coupon bug | Map screen | Refund API | Login fix |
| Export report | Push alerts | | Menu cache |
| | Search filter | | |

"In progress" is full, so nobody pulls new work. They help finish what is there.

## Common mistakes

- Calling the Scrum Master a project manager who assigns tasks.
- Treating the daily scrum as a status report to a boss.
- Saying Kanban has sprints.
- Changing the sprint goal mid sprint.

## Exam notes

**Memorise**

- [ ] 3 roles, 5 events, 3 artifacts with commitments
- [ ] MoSCoW; WIP limit; Crystal colours
- [ ] Little's law

**Likely questions**

1. **Who orders the product backlog?**
   The Product Owner.
2. **How long is the Daily Scrum?**
   15 minutes.
3. **Difference between Scrum and Kanban?**
   Scrum uses time boxed sprints and defined roles; Kanban uses continuous flow with WIP limits.
4. **What is MoSCoW?**
   A priority scheme: Must have, Should have, Could have, Won't have this time.
