---
title: "Agility, the Agile Manifesto and Principles"
summary: "What agile means, the manifesto values, all twelve principles and the cost of change."
---

# Agility, the Agile Manifesto and Principles

## The idea in plain language

**Agility** is the ability to respond to change quickly and usefully. Agile methods deliver working software in short cycles, with the customer close to the team.

## The Manifesto (2001)

| We value more | Over |
|---|---|
| Individuals and interactions | Processes and tools |
| Working software | Comprehensive documentation |
| Customer collaboration | Contract negotiation |
| Responding to change | Following a plan |

The right column still has value; the left has **more**.

## Cost of change

In a traditional process the cost of a change rises steeply the later it arrives. Agile methods aim to **flatten** the curve with small increments, continuous testing and refactoring.

## The twelve principles

| # | Principle | In practice |
|---|---|---|
| 1 | Satisfy the customer through early and continuous delivery of valuable software | Release a usable slice early |
| 2 | Welcome changing requirements, even late | Re-order the backlog each sprint |
| 3 | Deliver working software frequently (weeks rather than months) | 2 week iterations |
| 4 | Business people and developers work together daily | Product owner in the team |
| 5 | Build projects around motivated individuals and trust them | Self organising team |
| 6 | Face to face conversation is the most effective communication | Stand-ups, pairing |
| 7 | Working software is the primary measure of progress | Demo, not percentages |
| 8 | Sustainable development at a constant pace | No permanent overtime |
| 9 | Continuous attention to technical excellence and good design | Reviews, refactoring |
| 10 | Simplicity, maximising work not done, is essential | Build only what is needed |
| 11 | Best architectures and designs emerge from self organising teams | Team owns design |
| 12 | Regularly reflect and adjust behaviour | Retrospectives |

## Worked example: apply six principles to smart waste collection

A city wants fill sensors on bins, dynamic truck routes and a dashboard.

| Principle | Strategy |
|---|---|
| Early delivery | Sprint 1 shows fill levels for 20 pilot bins |
| Welcome change | Route rules live in the backlog and are re-prioritised after each pilot week |
| Collaboration | A sanitation supervisor joins planning and review |
| Working software as progress | Each review demonstrates live routes, not slides |
| Sustainable pace | Plan to measured velocity |
| Technical excellence | Automated tests with simulated sensor feeds, because faulty readings are common |

## Agile and quality

Agile can be **quality focused**: automated tests, continuous integration, pair programming, definition of done and refactoring are quality practices built into daily work. "We can fix it in a later increment" is wrong, because later increments are built **on** earlier ones, so defects spread and rework grows (**technical debt**).

## Agile against plan driven

| Aspect | Plan driven | Agile |
|---|---|---|
| Requirements | Fixed early | Evolve |
| Delivery | Once or few | Frequent |
| Documentation | Heavy | Just enough |
| Customer | At start and end | Continuous |
| Best for | Stable, regulated, large distributed | Changing, small to medium co-located |

## Agile process models at a glance

| Method | Central idea |
|---|---|
| XP | Engineering practices pushed to the limit |
| Scrum | Time boxed sprints with fixed roles |
| Kanban | Visual flow with work in progress limits |
| DSDM | Time boxes; deliver 80 percent of the value early |
| Crystal | Choose method weight by team size and criticality |
| FDD | Build a feature list, then design and build by feature |

## Worked example: agile or not?

| Project | Verdict | Why |
|---|---|---|
| Student event app, requirements change weekly, 5 co-located developers | Agile | Change is normal and feedback is easy |
| Reactor protection firmware under certification | Plan driven (V), with agile practices such as test automation | Evidence and traceability are mandatory |
| Three vendors, fixed price contract | Plan driven at contract level | Scope is contractual |

## Agility factors (Boehm and Turner)

Compare **size**, **criticality**, **dynamism** (rate of change), **personnel skill** and **culture**. Small, changing, skilled and comfortable with freedom favours agile; large, critical and stable favours planning.

## Common mistakes

- "Agile means no documentation or no planning." Planning happens every iteration.
- Listing manifesto values when the question asks for principles.
- Listing principles without applying them to the scenario.

## Exam notes

**Memorise**

- [ ] Four values
- [ ] At least eight of the twelve principles
- [ ] Cost of change argument

**Likely questions**

1. **What is the primary measure of progress?**
   Working software.
2. **Is agile compatible with quality?**
   Yes, through testing, integration, pairing and refactoring every iteration.
3. **When is agile a poor fit?**
   Fixed, heavily regulated contracts or very large dispersed teams without customer access.
