---
title: "Requirements Engineering Process"
summary: "The seven tasks of requirements engineering, feasibility, and managing change."
---

# Requirements Engineering Process

## The idea in plain language

**Requirements engineering** is the work of discovering, analysing, writing down, checking and maintaining requirements. It is iterative, not a single step.

## The tasks (Pressman)

| Task | What happens | Output |
|---|---|---|
| Inception | Understand the problem, stakeholders and vision | Project brief |
| Elicitation | Draw requirements out of people and documents | Raw requirements |
| Elaboration | Build analysis models | Use cases, diagrams |
| Negotiation | Resolve conflicts, set priorities | Agreed list |
| Specification | Write them down | SRS, models, prototype |
| Validation | Check they are right | Review record |
| Management | Control change and traceability | Updated baseline |

```mermaid
flowchart LR
  A["Inception"] --> B["Elicitation"] --> C["Elaboration"] --> D["Negotiation"] --> E["Specification"] --> F["Validation"]
  F -- "problems found" --> B
  F --> G["Management"]
```

Sommerville presents it as a spiral of **elicitation and analysis, specification and validation**, preceded by a **feasibility study**.

## Feasibility study

Answers: does the system support business objectives? Can it be built with current technology and budget? Can it be integrated with existing systems? The answer is go or no go.

## Negotiation

Stakeholders want conflicting things. Use **win-win**: identify key stakeholders, find each one's win conditions, negotiate a set that works for all.

### MoSCoW prioritisation

Must have, should have, could have, will not have (this time).

## Worked example: conflicting branch managers

A bookstore chain has three branches. Manager 1 wants loyalty points, manager 2 wants stock sync, manager 3 wants analytics; budget allows about two.

| Feature | Value (1-5) | Effort (points) | Value per point |
|---|---|---|---|
| Stock sync | 5 | 13 | 0.38 |
| Loyalty points | 3 | 5 | 0.60 |
| Analytics | 2 | 8 | 0.25 |

Ratios: $5/13 = 0.38$, $3/5 = 0.60$, $2/8 = 0.25$. Stock sync is a **must** despite a lower ratio, since stock mismatch is the stated business problem. Loyalty is **should**, analytics **could**. The reason is recorded so the decision can be revisited.

## Requirements management

Requirements change. Give each an **id**, keep a **baseline**, analyse impact before accepting a change, and keep a **traceability matrix**.

| Requirement | Design | Code | Test |
|---|---|---|---|
| R1 Login | Auth component | auth module | TC1, TC2 |
| R2 Search | Catalog service | search module | TC3 |

**Forward** traceability goes from requirement to test; **backward** goes from a piece of code to the requirement that justifies it.

## Analysis steps in elicitation (Sommerville)

1. **Discovery** from stakeholders and documents.
2. **Classification and organisation** of related items.
3. **Prioritisation and negotiation**.
4. **Specification** and repeat.

## Worked example: change impact

The team changes "R2 Search" to add filtering. The traceability row for R2 lists the catalog service, the search module and TC3, so the estimate covers those three. A test for filtering is new (TC7), and the matrix is updated.

| Requirement | Design | Code | Test | Status |
|---|---|---|---|---|
| R2 Search with filters | Catalog service | search module | TC3, TC7 | Changed |

## Volatile and stable requirements

**Stable** requirements come from the core business (a bank has accounts). **Volatile** ones depend on policy, market or technology (tax rates, offers). Put volatile rules behind configuration or separate modules.

## Outputs to hand over

Glossary, stakeholder list, requirements list with priorities, models, and the baseline that all later changes are measured against.

## Common mistakes

- Treating elicitation as a one time interview.
- Skipping negotiation and writing contradictory requirements.
- Changing a baselined requirement without impact analysis.

## Exam notes

**Memorise**

- [ ] Seven tasks in order
- [ ] Feasibility questions
- [ ] MoSCoW, traceability

**Likely questions**

1. **What is inception?**
   The first understanding of problem and stakeholders.
2. **What is elaboration?**
   Refining requirements into analysis models.
3. **Purpose of a traceability matrix?**
   To find what a change affects and what is untested.
