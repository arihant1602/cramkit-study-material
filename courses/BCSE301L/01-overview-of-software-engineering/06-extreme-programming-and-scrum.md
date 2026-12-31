---
title: "Extreme Programming and the Agile Development Framework"
summary: "XP values, process and practices, pair programming, plus the Scrum framework."
---

# Extreme Programming and the Agile Development Framework

## The idea in plain language

**Extreme Programming (XP)**, by Kent Beck, takes good practices to the extreme: if reviews are good, review all the time (pair programming); if testing is good, write tests first.

## Five XP values

Communication, simplicity, feedback, courage, respect.

## The XP process

```mermaid
flowchart LR
  P["Planning: user stories, values, release plan"] --> D["Design: simple design, CRC cards, spikes"]
  D --> C["Coding: pair programming, unit tests first, continuous integration"]
  C --> T["Testing: unit and acceptance tests"]
  T --> P
```

- **Planning**: customers write **user stories** and give each a value; developers estimate cost. The team commits to a release. **Project velocity** (stories finished per release) guides later plans.
- **Design**: keep it simple (KIS), use CRC cards, build a **spike solution** (throwaway prototype) for hard problems, refactor.
- **Coding**: unit tests are written **before** code; two people share a workstation; code is integrated many times a day.
- **Testing**: unit tests are automated; **acceptance tests** are defined by the customer from stories.

## Key XP practices

| Practice | Meaning |
|---|---|
| Planning game | Scope of releases decided together |
| Small releases | Frequent, usable versions |
| Metaphor | A shared story of how the system works |
| Simple design | Only what is needed now |
| Test first | Failing test, then code |
| Refactoring | Improve structure, same behaviour |
| Pair programming | Driver writes, navigator reviews, swap often |
| Collective ownership | Anyone may improve any code |
| Continuous integration | Merge and test many times a day |
| Sustainable pace | About 40 hour weeks |
| On-site customer | Available to answer questions |
| Coding standards | One agreed style |

**Industrial XP** adds readiness assessment, project chartering and continuous learning for larger organisations.

### Worked example: XP for web banking

| Banking need | XP practice |
|---|---|
| Money must never be wrong | Test first on transfer and interest rules |
| Security sensitive code | Pair programming as live review |
| Frequent regulation changes | Small releases, on-site compliance person |
| Many developers on shared code | Coding standards, continuous integration |

**Is the move suitable?** Partly. XP helps with change and defects, but banking also needs audit trails and documented approvals, so add them to the definition of done. Start with one module rather than the whole bank.

### Pair programming against iterative cycles

Short feedback cycles address **changing requirements**; pairing addresses **code quality**. They are complementary. For a mission critical financial app use both: iterations for customer involvement, pairing plus automated tests for reliability.

## Scrum, the common agile framework

| Element | Items |
|---|---|
| Roles | Product owner, Scrum master, developers |
| Events | Sprint, sprint planning, daily scrum (15 minutes), sprint review, retrospective |
| Artifacts | Product backlog, sprint backlog, increment |

The product owner orders the backlog; the Scrum master removes obstacles and coaches; developers decide how to build.

### Moving a waterfall team to agile: challenges and fixes

| Challenge | Response |
|---|---|
| Resistance to daily visibility | Train, start with a pilot team |
| Customer too busy | Name a product owner with authority |
| Quality slips under time boxes | Definition of done with tests and review |
| Scope creep mid sprint | Freeze sprint goal; new items go to backlog |

Other agile methods: **Kanban** (limit work in progress), **DSDM** (time boxed, 80 percent rule), **Feature Driven Development**, **Crystal** (method weight depends on team size and criticality), **Adaptive Software Development** (speculate, collaborate, learn).

## Estimating with stories: a worked release plan

A team has stories worth 3, 5, 8, 5, 13 and 8 points (total 42) and a velocity of 14 points per iteration. $42/14 = 3$ iterations. If the customer can only fund 2, capacity is 28 points, so the customer chooses the most valuable stories that fit, for example 13, 8 and 5 (26 points).

## XP debate

| Issue raised against XP | Concern |
|---|---|
| Requirements volatility | Scope never settles |
| Conflicting customer needs | One on-site customer may not speak for all |
| Informal requirements | Hard to audit |
| Weak formal design | Large systems may suffer structural problems |

A good exam answer mentions the answer to each: a clear product owner, acceptance tests as living specification, and continuous refactoring with some up-front architecture.

## Test first in one minute

1. Write `assert interest(1000, 5) == 50`. It fails because the function is missing.
2. Write the smallest code that passes: `return principal * rate / 100`.
3. Refactor, and keep the test forever as a regression check.

## Common mistakes

- Saying the Scrum master assigns tasks.
- Writing tests after the code and calling it test first.
- Listing XP practices with no link to the scenario.

## Exam notes

**Memorise**

- [ ] XP values and four framework activities
- [ ] Scrum roles, events, artifacts
- [ ] Velocity, spike, refactoring

**Likely questions**

1. **What is a user story?**
   A short description of value: As a (role), I want (goal), so that (benefit).
2. **What is a spike?**
   A small experiment to reduce a technical risk.
3. **Two benefits of pair programming?**
   Continuous review and shared knowledge.
