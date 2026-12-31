---
title: "Requirements Management in Agile"
summary: "Product backlog, user stories, acceptance criteria, refinement and handling mid sprint change."
---

# Requirements Management in Agile

## The idea in plain language

Agile keeps requirements as a **living, ordered list** (the product backlog) instead of one frozen document. Detail is added just before the work is done.

## Levels of requirement

| Level | Meaning |
|---|---|
| Epic | Large goal, spans sprints |
| Feature | Group of related stories |
| User story | Small piece of value |
| Task | Developer work for a story |

## User story and acceptance criteria

> As a shopper, I want to pay by UPI so that I can finish checkout quickly.

Criteria in **Given, When, Then** form:

- Given a cart total of ₹500, when UPI payment succeeds, then the order is marked paid.
- Given payment fails, when the shopper retries, then no second order is created.

## Backlog health: DEEP

Detailed appropriately, Estimated, Emergent, Prioritised.

- **Definition of Ready**: clear enough to start.
- **Definition of Done**: coded, reviewed, tested, documented, deployable.
- **Refinement**: the team regularly splits and estimates upcoming items.

## Prioritisation

MoSCoW, value against effort, or **WSJF** (cost of delay divided by job size).

| Item | Cost of delay | Size | WSJF |
|---|---|---|---|
| GST invoice | 20 | 5 | 4.0 |
| Recommendations | 8 | 8 | 1.0 |
| Wish list | 5 | 2 | 2.5 |

$20/5 = 4.0$, $8/8 = 1.0$, $5/2 = 2.5$, so the order is GST invoice, wish list, recommendations.

## Protecting sprint integrity

During a sprint the **sprint goal is fixed**. New requests go to the product backlog. The product owner decides priority. If a change is urgent and unavoidable, swap out equal sized work, or in rare cases cancel the sprint and re-plan.

### Worked example: two mid sprint requests

In sprint 2 the legal team requires GST invoices and a branch manager asks for recommendations.

| Request | Decision | Backlog entry |
|---|---|---|
| GST invoice | Legal obligation: assess urgency. If needed before release, swap for equal points; otherwise top of sprint 3 | "As a buyer, I want a GST invoice so that my purchase is compliant." Priority 1, 5 points, criteria: GSTIN, HSN code, tax split shown |
| Recommendations | Add to backlog, not the current sprint | "As a reader, I want suggested books so that I can discover titles." Priority 3, 8 points, criteria: at least 5 relevant books on a book page |

Say the sprint has 30 points with a 5 point wish list not started: remove it and add the GST story, keeping the total at 30.

## Agile against traditional requirements management

| | Traditional | Agile |
|---|---|---|
| Record | SRS baseline | Backlog |
| Change | Change control board | Product owner re-orders |
| Detail | Early | Just in time |
| Traceability | Matrix | Story to test links |
| Validation | Reviews and sign off | Each sprint review |

## Splitting an epic

Epic: "Online checkout." Split by workflow step: enter address; choose payment; pay by card; pay by UPI; view receipt. Each is small enough for one sprint and delivers visible value.

## Worked example: capacity planning

Velocity is 30 points. The backlog top is: 8, 5, 13, 5, 8. Pull in order until capacity: $8 + 5 + 13 = 26$; the next 5 would give 31, over capacity, so stop at 26 or take a smaller ready item worth 4 or less.

## Sprint review as validation

At the end of each sprint the increment is shown to stakeholders; feedback becomes new or changed backlog items. This is the agile form of requirements validation.

## Tools

Jira, Azure Boards and Trello hold the backlog; link each story to commits and tests to keep traceability without a separate matrix.

## Common mistakes

- Adding work to a sprint without removing any.
- Stories without acceptance criteria.
- Developers setting business priority alone.

## Exam notes

**Memorise**

- [ ] Story format and Given When Then
- [ ] Ready against Done
- [ ] Sprint goal protection

**Likely questions**

1. **Who orders the backlog?**
   The product owner.
2. **What is an epic?**
   A large story to be split.
3. **Where does a new mid sprint request go?**
   The product backlog, unless the owner swaps work for an urgent need.
