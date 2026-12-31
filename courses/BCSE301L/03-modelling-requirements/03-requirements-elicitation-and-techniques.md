---
title: "Requirements Elicitation and Its Techniques"
summary: "Why elicitation is hard and how interviews, workshops, observation, prototypes, scenarios and QFD work."
---

# Requirements Elicitation and Its Techniques

## The idea in plain language

**Elicitation** means finding out what people need. It is more than asking: users often do not know, cannot explain, or disagree.

## Why it is hard

| Problem | Meaning |
|---|---|
| Scope | Boundaries are unclear |
| Understanding | Users are unsure, omit "obvious" facts, speak in jargon |
| Volatility | Needs change over time |
| Conflict | Stakeholders want different things |

## Techniques

| Technique | How | Best when | Weakness |
|---|---|---|---|
| Interview | Structured or open questions | Deep individual knowledge | Time, bias |
| Questionnaire | Written questions to many | Large, scattered users | Shallow, low response |
| Workshop / JAD | Joint session with a facilitator | Conflicts, fast agreement | Hard to schedule |
| Brainstorming | Free idea generation then sorting | New product | Needs filtering |
| Observation (ethnography) | Watch people work | Unspoken habits | Slow, people act differently |
| Document analysis | Study forms, reports, old system | Replacement projects | May be outdated |
| Prototyping | Show a mock-up | Unclear interfaces | Raises expectations |
| Scenarios and use cases | Describe interactions | Functional behaviour | Misses some non-functional needs |

## Collaborative requirements gathering

Meetings with developers and customers, a facilitator, rules of participation, a product request written beforehand, lists of objects, services and constraints, then mini specifications and priorities.

## Quality Function Deployment (QFD)

Turns customer needs into technical targets.

- **Normal** requirements: stated by the customer.
- **Expected** requirements: so obvious they are not said (no crashes).
- **Exciting** requirements: beyond expectation.

## Viewpoints

Collect requirements from each stakeholder class separately, then merge and resolve conflicts.

## Worked example: an online bookstore

Choose **two** techniques and justify.

1. **Interviews** with branch managers, legal and IT: few people with deep and conflicting knowledge, including GST and server limits.
2. **Prototyping** the search and checkout screens with real customers: customers cannot describe a good checkout but can judge one.

Sample interview questions: Which task takes longest today? What happens when stock differs between branches? Which legal fields must appear on an invoice?

Output of an elicitation meeting:

| Kind | Items |
|---|---|
| Objects | Book, customer, order, branch |
| Services | Search, order, sync stock, issue invoice |
| Constraints | GST compliant, payment via gateway |
| Performance | Handle sale season peak |

## Use cases as an elicitation tool

A use case describes an actor's goal and the steps. It is **not** enough when behaviour is heavily computational (a tax calculation), has no actor (a nightly batch job), or is a quality (availability). Use formulas, state models or NFR statements for those.

## Interview structure

| Part | Aim |
|---|---|
| Opening | Explain purpose, build trust |
| Context-free questions | Who uses it, what is the value |
| Detail questions | Walk through a real day or case |
| Closing | Confirm notes, ask who else to see |

Context-free examples: Who will use the solution? What happens today when it goes wrong? Is there anything I should have asked?

## Combining techniques

| Project | Combination | Reason |
|---|---|---|
| Hospital records | Observation plus interviews | Ward habits are unspoken |
| New consumer app | Brainstorming plus prototyping | No existing process to study |
| Replacement ledger | Document analysis plus workshop | Old rules live in reports |

## Worked example: user stories from interview notes

Note: "Parents keep phoning to ask if fees are paid."
Story: As a parent, I want to see the fee status so that I need not phone the office. Criterion: status is updated within 1 hour of payment.

## Common mistakes

- Only asking managers, never actual users.
- Leading questions ("You want a dashboard, right?").
- Recording solutions instead of needs.

## Exam notes

**Memorise**

- [ ] Four difficulties
- [ ] Five techniques with one advantage each
- [ ] QFD three kinds

**Likely questions**

1. **Technique for unclear interfaces?**
   Prototyping.
2. **What is an exciting requirement?**
   A feature users did not expect but value.
3. **Limit of use cases?**
   Weak for non-functional and algorithmic requirements.
