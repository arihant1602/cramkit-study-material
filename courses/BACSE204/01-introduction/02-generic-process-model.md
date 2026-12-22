---
title: "Generic Process Model and Process Flow"
summary: "The five framework activities, umbrella activities, task sets, process flows and process patterns."
---

# Generic Process Model and Process Flow

## The idea in plain language

Almost every software project, whatever its style, does the same kinds of work: talk, plan, model, build, deliver. The **generic process model** names these, and a specific model decides their order and weight.

## The five framework activities

| Activity | What happens | Typical work products |
|---|---|---|
| Communication | Meet stakeholders, understand goals, gather requirements | Scope statement, user stories |
| Planning | Estimate, schedule, identify risks and resources | Project plan, risk list |
| Modeling | Create analysis and design models | Use cases, ERD, architecture |
| Construction | Coding and testing | Source code, test results |
| Deployment | Deliver, support, collect feedback | Release, user manual, feedback log |

```mermaid
flowchart LR
  C["Communication"] --> P["Planning"] --> M["Modeling"] --> K["Construction"] --> D["Deployment"]
  D -. "feedback" .-> C
```

## Umbrella activities

These run across the whole project, not in one phase:

- Project tracking and control
- Risk management
- Software quality assurance
- Technical reviews
- Measurement
- Software configuration management
- Reusability management
- Work product preparation and production

Remember them as the things that "cover" the framework like an umbrella.

## Task sets

Each action is defined by a **task set**: the tasks, work products, quality points and milestones needed to finish it. The size of the task set depends on the project.

| Elicitation for a small change | Elicitation for a large system |
|---|---|
| Call the stakeholder | List stakeholders |
| Note the need | Run workshops and interviews |
| Email it back for confirmation | Write use cases, prioritise, resolve conflicts, review and sign off |

## Process flow

A process flow states how activities are organised in order and time.

| Flow | Shape | Use when |
|---|---|---|
| Linear | Each activity once, in sequence | Requirements are stable |
| Iterative | Repeat one or more activities before moving on | An activity needs refinement |
| Evolutionary | Loop through all five, each loop gives a more complete version | Requirements grow with feedback |
| Parallel | Some activities overlap | Different parts can proceed together |

```mermaid
flowchart LR
  subgraph "Evolutionary flow"
    c["Communication"] --> p["Planning"] --> m["Modeling"] --> k["Construction"] --> d["Deployment"] --> c
  end
```

## Process patterns

A **process pattern** describes a process problem that comes up often, the context, and a proven solution. It has:

- **Name**: for example "RequirementsUnclear".
- **Forces**: the constraints and pressures.
- **Type**: task pattern, stage pattern or phase pattern.
- **Initial context**: what must already be true.
- **Problem** and **solution**.
- **Resulting context**: what is true afterwards.

## Process assessment and improvement

Having a process does not mean it is good. It can be assessed with methods such as SCAMPI for CMMI or ISO/IEC 33000 (formerly SPICE). See the CMMI topic in Module 5.

## Worked example 1: mapping the exam platform to the five activities

| Activity | Exam platform work | Weeks in a 5 month plan |
|---|---|---|
| Communication | Faculty and IT interviews | 2 |
| Planning | Estimate, risk list, sprint plan | 1 |
| Modeling | Use cases, ERD, architecture | 4 |
| Construction | Login, question bank, grading, reports, tests | 11 |
| Deployment | Pilot with a small group, fix, full launch | 4 |

Check: $2 + 1 + 4 + 11 + 4 = 22$ weeks. Five months is roughly 21.7 weeks, so a strictly sequential plan slightly overshoots. The activities must overlap, for example planning alongside the last interviews.

Umbrella work in parallel: weekly tracking, code reviews, Git for configuration management, risk review every two weeks.

## Worked example 2: a process pattern

- **Name**: CustomerCannotState
- **Initial context**: communication has started; the customer says "I will know it when I see it".
- **Problem**: requirements cannot be written down.
- **Forces**: delivery date is fixed; users are busy.
- **Solution**: build a throwaway prototype of the three most used screens, review with users, record the agreed changes.
- **Resulting context**: a validated list of requirements; prototype code is discarded.
- **Type**: stage pattern.

## Comparing the four flows on one feature

The same feature, "student takes an exam", under each flow:

| Flow | How the work goes | What the faculty sees |
|---|---|---|
| Linear | All requirements, then all design, then code, then test | Nothing runnable until near the end |
| Iterative | Design of autosave is repeated three times before coding | Better design, still one delivery |
| Evolutionary | Loop 1: take exam. Loop 2: add timer and autosave. Loop 3: add randomisation | A working version after each loop |
| Parallel | One group writes tests and screens while another builds the server | Shorter calendar time, more coordination |

## Work products and who checks them

Each activity ends in something that can be reviewed. This is how tracking works without guessing.

| Activity | Work product | Checked by |
|---|---|---|
| Communication | List of requirements | Stakeholders sign off |
| Planning | Schedule and risk list | Sponsor |
| Modeling | Design models | Technical review |
| Construction | Tested build | Test lead |
| Deployment | Release notes and feedback | Users |

## Adapting the process

Two projects can use the same model and still differ in:

- the overall flow of activities and how they depend on each other,
- how much detail each work product needs,
- how formal quality assurance and tracking are,
- how involved customers are,
- how much independence the team has.

## Common mistakes

- Treating umbrella activities as a sixth phase after deployment. They run throughout.
- Calling testing a separate framework activity in this model. It sits inside construction.
- Believing the generic model is linear. It only names activities; the flow chooses the order.
- Skipping deployment feedback, which is what drives the next loop.

## Exam notes

**Memorise**

- [ ] Five activities: communication, planning, modeling, construction, deployment
- [ ] Umbrella activities (at least six)
- [ ] Four process flows
- [ ] Parts of a process pattern

**Likely questions**

1. **List the framework activities.**
   Communication, planning, modeling, construction, deployment.
2. **What are umbrella activities? Give three.**
   Work spanning the whole project, such as risk management, SQA and configuration management.
3. **How does evolutionary flow differ from iterative flow?**
   Iterative repeats selected activities; evolutionary repeats the full cycle to produce successive versions.
4. **What is a task set?**
   The tasks, work products, milestones and quality points needed to complete an action.
