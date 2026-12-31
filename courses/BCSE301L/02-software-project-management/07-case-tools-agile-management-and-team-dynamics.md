---
title: "CASE Tools, Agile Project Management and Team Dynamics"
summary: "CASE tool types, agile estimation and tracking, and how to manage teams and communication."
---

# CASE Tools, Agile Project Management and Team Dynamics

## The idea in plain language

**CASE** (Computer Aided Software Engineering) is software that helps build software. **Agile project management** plans in short cycles and tracks working features instead of a long fixed plan.

## CASE tools

| Class | Supports | Examples |
|---|---|---|
| Upper CASE | Planning, analysis, design | Enterprise Architect, draw.io, Lucidchart |
| Lower CASE | Coding, testing, maintenance | IDEs, compilers, debuggers |
| Integrated (I-CASE) | Whole life cycle with a shared repository | IBM Rational suite |

| By function | Examples |
|---|---|
| Project planning and tracking | Jira, Microsoft Project |
| Requirements | Jira, IBM DOORS |
| Version control | Git, Subversion |
| Build and CI | Jenkins, GitHub Actions |
| Testing | JUnit, Selenium |
| Static analysis | SonarQube |

**Benefits:** consistency, automatic checks, less repetitive work, traceability. **Limits:** cost, learning time, and a tool cannot fix a poor process.

## Agile project management

Planning happens in layers.

```mermaid
flowchart LR
  V["Vision"] --> R["Release plan"] --> S["Sprint plan"] --> D["Daily plan"]
```

### User stories and story points

A story is estimated in **story points**, a relative size (Fibonacci 1, 2, 3, 5, 8, 13). **Planning poker**: each member shows a card at once, the highest and lowest explain, then vote again.

Good stories follow **INVEST**: independent, negotiable, valuable, estimable, small, testable.

### Velocity

**Velocity** is the points completed per sprint. Only finished ("done") stories count.

**Worked example.** Sprints complete 24, 30 and 27 points. Average velocity $= 81/3 = 27$. A backlog of 162 points needs $162/27 = 6$ sprints, or 12 weeks with 2 week sprints.

### Burndown chart

Remaining points against time.

```mermaid
xychart-beta
  title "Sprint burndown"
  x-axis "Day" [0, 1, 2, 3, 4, 5]
  y-axis "Points left" 0 --> 30
  line [30, 24, 18, 12, 6, 0]
  line [30, 29, 22, 19, 9, 3]
```

The first line is ideal, the second actual. Actual above ideal means behind.

A **burnup** chart shows completed work and total scope, so scope growth is visible. A **Kanban board** (To do, Doing, Done) limits work in progress.

## Traditional against agile management

| | Traditional | Agile |
|---|---|---|
| Plan | Detailed up front | Rolling |
| Scope | Fixed, time and cost flex | Time and cost fixed, scope flexes |
| Tracking | Gantt, percent complete | Burndown, velocity |
| Manager | Directs and assigns | Facilitates and removes obstacles |

## Managing team dynamics and communication

Software is built by people who must share understanding. A good plan fails in a team that does not talk.

## Stages of team growth (Tuckman)

| Stage | Behaviour | Manager's job |
|---|---|---|
| Forming | Polite, unsure | Set goals and roles |
| Storming | Disagreement | Resolve conflict, clarify |
| Norming | Agreed ways of working | Support and delegate |
| Performing | Self directed, productive | Remove obstacles |
| Adjourning | Project ends | Record lessons, recognise people |

## Team organisation

| Structure | Communication | Good for | Risk |
|---|---|---|---|
| Democratic decentralised | Everyone with everyone, consensus | Difficult, long problems | Slow with large teams |
| Controlled decentralised | Leader plus sub-groups | Medium projects | Coordination between groups |
| Controlled centralised (chief programmer) | Through the leader | Well understood, urgent work | Bottleneck, single point of failure |

## Communication paths

With $n$ people there are $\dfrac{n(n-1)}{2}$ possible pairs.

| People | 4 | 8 | 12 |
|---|---|---|---|
| Paths | 6 | 28 | 66 |

Tripling the team from 4 to 12 multiplies paths by 11. This is why small teams (often 5 to 9) are preferred and why adding people late slows a project (**Brooks's law**).

## Leadership and motivation

A leader needs **motivation** (encourage best effort), **organisation** (shape the process) and **ideas or innovation**. (the **MOI** model). Motivators include meaningful work, autonomy, mastery and recognition. Maslow's ladder runs from basic needs through safety, belonging and esteem to self fulfilment.

A **jelled team** (DeMarco and Lister) has strong identity, ownership and trust. "Teamicide" is caused by defensive management, bureaucracy, fragmented time, poor quality demands, false deadlines and breaking up cliques.

## Communication methods

| Method | Use | Weakness |
|---|---|---|
| Face to face | Complex or sensitive matters | No record |
| Meetings and reviews | Decisions | Costly if unfocused |
| Written documents | Reference, contracts | Slow feedback |
| Chat and mail | Quick queries | Misreading |
| Issue tracker | Traceable requests | Needs discipline |

A simple **communication plan** records who needs what information, how often, in what form and from whom.

## Conflict handling

Withdraw, smooth, compromise, force, or **collaborate** (solve the underlying problem). Collaboration usually lasts; forcing suits emergencies.

## Worked example: two developers clash over design

Programmer A wants microservices, B wants one application. Storming stage.

1. State the shared goal: ship in 4 months with 5 people.
2. List criteria: delivery risk, operations skill, expected load.
3. Each presents evidence; run a 3 day spike if unclear.
4. Decide, record the reason, set a review date.

They agree on a modular single application with clear interfaces, which can be split later. The team moves to norming.

## Common mistakes

- Converting story points directly into hours for every team.
- Comparing velocity between teams.
- Counting half finished stories.
- Treating the daily stand-up as a status report to a boss.
- Assuming more people means proportionally more speed.
- Ignoring remote members in decisions.
- Confusing team structure with process model.

## Exam notes

**Memorise**

- [ ] Upper, lower, integrated CASE
- [ ] INVEST, velocity, burndown
- [ ] Forming, storming, norming, performing, adjourning
- [ ] $n(n-1)/2$
- [ ] Three team structures

**Likely questions**

1. **Give one lower CASE tool.**
   A debugger or compiler.
2. **Velocity 20, backlog 90: sprints?**
   $90/20 = 4.5$, so 5 sprints.
3. **What does a flat burndown mean?**
   No stories finished: blocked or stories too large.
4. **Paths in a team of 10?**
   45.
5. **Best structure for a hard research problem?**
   Democratic decentralised.
