---
title: "Requirements Engineering and Elicitation"
summary: "The requirements engineering tasks and the techniques used to draw requirements out of stakeholders."
---

# Requirements Engineering and Elicitation

## The idea in plain language

Building the wrong system perfectly is still failure. **Requirements engineering** is the work of finding out what is needed, writing it clearly, checking it and keeping it up to date.

A **requirement** is a condition or capability the system must have to solve a user's problem or satisfy a contract.

## The seven tasks

| Task | Goal |
|---|---|
| Inception | Understand the problem, stakeholders and scope at a high level |
| Elicitation | Draw out requirements |
| Elaboration | Refine into analysis models |
| Negotiation | Resolve conflicting wants and set priorities |
| Specification | Write them down: documents, models, prototypes |
| Validation | Check they are right and complete |
| Management | Control changes through the project |

```mermaid
flowchart LR
  I["Inception"] --> E["Elicitation"] --> B["Elaboration"] --> N["Negotiation"] --> S["Specification"] --> V["Validation"]
  V -->|"defects found"| E
  V --> M["Management of change"]
```

### Inception questions

- Who is behind the request? Who will use it?
- What benefit is expected?
- What problem does this solve, and in what environment?
- Are we talking to the right people? Is anything missing?

### Negotiation: win-win

Identify key stakeholders, find each one's "win conditions", and negotiate to a set that everyone accepts.

## Why elicitation is hard

- **Scope**: the boundary is vague.
- **Understanding**: users are unsure, omit the obvious, use jargon.
- **Volatility**: needs change over time.

## Elicitation techniques

| Technique | Use | Weakness |
|---|---|---|
| Interview (open or structured) | Deep individual knowledge | Time consuming, biased |
| Questionnaire | Many users | Shallow, low response |
| Workshop (JAD) or collaborative requirements gathering | Agree quickly with a facilitator | Dominant voices |
| Observation (ethnography) | Real work practice | Slow |
| Document analysis | Existing forms, rules | May be out of date |
| Prototyping | Vague user interface needs | Can raise false expectations |
| Use cases and user stories | Behaviour from the user's view | Misses non functional needs |
| Brainstorming | New ideas | Needs filtering |

## Quality Function Deployment (QFD)

QFD ties requirements to customer value. Three kinds:

- **Normal**: stated goals. Missing them disappoints.
- **Expected**: so basic nobody says them (no data loss). Missing them causes rejection.
- **Exciting**: beyond expectation, delights when present.

## Elicitation work products

A statement of need and feasibility, scope, list of stakeholders, technical environment, list of requirements, usage scenarios and prototypes.

## Worked example 1: online exam platform

| Stakeholder | Technique | Requirement found |
|---|---|---|
| Faculty | Interview | Weighted marks per question; manual grading for essays |
| Students | Survey | Autosave; show remaining time |
| IT staff | Workshop | Login through the university directory |
| Exam office | Document analysis | Keep answer records for a fixed period |

**Conflict:** faculty want to edit questions until the exam starts; IT wants a freeze 24 hours before to load test. **Negotiated:** freeze 24 hours before, with a logged emergency correction by the exam office.

## Worked example 2: normal, expected, exciting for food delivery

| Kind | Requirement |
|---|---|
| Normal | Browse restaurants, place order, pay online |
| Expected | Money is not taken twice; order survives a network drop |
| Exciting | Predicts your usual order and estimates arrival to the minute |

A question list for the first interview: "Walk me through the last time an order went wrong. What did you do next?" Concrete past events give better facts than "what do you want?".

## Collaborative requirements gathering

Steps of a facilitated workshop:

1. Stakeholders write a one page product request beforehand.
2. Each person lists objects, services, constraints and performance criteria.
3. Lists are combined on a board; duplicates merged, nothing rejected yet.
4. Small groups write mini specifications for listed items.
5. Participants vote on priorities and record open issues.

A neutral facilitator keeps time and stops one voice dominating.

## Usage scenario

A scenario tells one story of use: "Meena logs in at 9:55, sees the exam starts at 10:00, waits, answers 30 questions, loses Wi-Fi for two minutes, reconnects and finds her answers intact." It exposes requirements (server time, autosave, resume) that a feature list misses.

## Common mistakes

- Treating the first meeting's notes as final.
- Asking leading questions.
- Talking only to managers and never end users.
- Writing solutions ("use MySQL") as requirements when the need is behaviour.

## Exam notes

**Memorise**

- [ ] Seven tasks in order
- [ ] QFD: normal, expected, exciting
- [ ] At least five elicitation techniques
- [ ] Three problems: scope, understanding, volatility

**Likely questions**

1. **List the requirements engineering tasks.**
   Inception, elicitation, elaboration, negotiation, specification, validation, management.
2. **Which technique suits users who cannot describe their needs?**
   Prototyping or observation.
3. **What is JAD?**
   A facilitated joint workshop of users and developers to agree requirements quickly.
4. **What is an expected requirement?**
   One implicit in the product, so basic that the customer does not state it.
