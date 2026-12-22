---
title: "Choosing a Process Model: Case Studies"
summary: "A repeatable way to select a process model, worked on an online examination platform and other scenarios."
---

# Choosing a Process Model: Case Studies

## The idea in plain language

No model is best. The right one follows from the project: how clear the needs are, how risky it is, how often the customer can give feedback, and what the deadline and team look like.

## A step by step method

1. List the project's facts (requirements stability, risk, size, deadline, customer access, team skill, regulation).
2. Score each candidate model on those factors.
3. Weight the factors.
4. Pick the best, and state how you will cover its weaknesses.

## Selection guide

| If | Lean towards |
|---|---|
| Requirements fixed and clear | Waterfall or V |
| Requirements unclear | Prototyping |
| Risk high, project large | Spiral |
| Value needed early, core is known | Incremental |
| Change frequent, customer available | Scrum or XP |
| Safety critical | V model, formal methods |
| Reusable parts available | Component based |

## Worked example 1: online examination platform

**Facts from the scenario**

- Secure login, randomised papers, auto grading of objective questions, manual grading of subjective answers, reports.
- **Pilot** with a small group before full rollout.
- **Five months**, with room to include feedback during testing.
- Faculty and IT staff collaborate throughout.

**Scoring** (1 poor to 5 good; weights add to 1). The scores are a judgement, shown so the reasoning is visible.

| Factor | Weight | Waterfall | Spiral | Incremental Scrum |
|---|---|---|---|---|
| Handles feedback | 0.30 | 1 | 4 | 5 |
| Fits 5 month deadline | 0.25 | 3 | 2 | 4 |
| Supports pilot release | 0.20 | 2 | 3 | 5 |
| Uses ongoing collaboration | 0.15 | 1 | 4 | 5 |
| Risk control (security, load) | 0.10 | 2 | 5 | 3 |
| **Weighted total** | 1.00 | **1.80** | **3.40** | **4.55** |

Check for Scrum: $0.3(5) + 0.25(4) + 0.2(5) + 0.15(5) + 0.1(3) = 1.5 + 1.0 + 1.0 + 0.75 + 0.3 = 4.55$.

**Decision:** an **incremental, agile (Scrum) process**, plus spiral style risk work for security and peak load.

**Plan of increments**

| Sprints (2 weeks) | Increment |
|---|---|
| 1 to 2 | Authentication, roles, question bank; security and load spike |
| 3 to 4 | Randomised paper generation, exam taking with autosave |
| 5 to 6 | Auto grading, manual evaluation screen |
| 7 | Reports |
| 8 | **Pilot** with one department |
| 9 to 10 | Fixes from pilot, load test, full deployment |

10 sprints of 2 weeks are 20 weeks, inside five months.

```mermaid
flowchart LR
  A["Sprints 1-4: core"] --> B["Sprints 5-7: grading and reports"] --> C["Sprint 8: pilot"] --> D["Sprints 9-10: harden and launch"]
  C -. "feedback" .-> B
```

**Mitigating weaknesses:** keep a short architecture and data model up front, automate tests, record decisions for auditors.

## Worked example 2: other scenarios

| Scenario | Model | Why |
|---|---|---|
| National bank online platform | Incremental with spiral risk loops and V style testing | Regulation, security, many integrations |
| Railway ticket booking with peak load | Spiral then incremental | Performance risk must be proved early |
| Food delivery startup | Scrum | Market feedback drives priorities |
| Restaurant online ordering, small chain | Incremental | Core ordering first, delivery tracking later |
| University course registration | Incremental with prototype UI | Stable rules, usability unknown |

## Worked example 3: when the facts change

Take the exam platform and change one fact at a time.

| Changed fact | New choice | Reason |
|---|---|---|
| Requirements are fixed by regulation, no pilot | V model | Full traceability, little change expected |
| Nobody has built online proctoring before | Spiral for that part | Technical risk needs prototypes |
| Deadline is two months | Incremental with a smaller first release | Ship login, objective exams and grading first |
| Faculty available only once at the start | Prototype early, then incremental | Cannot rely on continuous feedback |

## How to write the answer in an exam

1. Quote two or three facts from the scenario.
2. Name the model.
3. Link each fact to a property of the model.
4. Name one rejected model and why.
5. State one risk of your choice and how you handle it.

Short model answer: "The platform has a five month deadline, a pilot, and ongoing faculty input, so an incremental Scrum process fits: each sprint gives a usable increment and feedback. Waterfall is rejected because the pilot findings would arrive too late to absorb. The risk of weak security design is handled by an early architecture and security spike."

## Common mistakes

- Naming a model without tying it to facts in the scenario.
- Saying "agile is best" without mentioning its weaknesses.
- Ignoring the deadline and the pilot requirement.
- Treating a scoring table as objective truth. It only documents judgement.

## Exam notes

**Memorise**

- [ ] Factors: requirement clarity, risk, size, deadline, customer access, team, regulation
- [ ] One line reason for each model choice

**Likely questions**

1. **Which model for the exam platform and why?**
   Incremental Scrum: five months, pilot release, feedback and faculty collaboration; add early risk work for security and load.
2. **Why not waterfall there?**
   It delivers working software late and cannot absorb pilot feedback cheaply.
3. **When would you choose spiral over Scrum?**
   When technical or business risk is large and must be analysed formally before committing funds.
