---
title: "Requirements Specification and Validation"
summary: "Structure of an SRS, ways of writing requirements, validation checks and techniques."
---

# Requirements Specification and Validation

## The idea in plain language

**Specification** writes requirements down so everyone reads the same thing. **Validation** checks that what is written is what the customer needs.

## Ways to specify

| Way | Notes |
|---|---|
| Natural language | Easy, but ambiguous |
| Structured template | Id, description, inputs, outputs, pre and post conditions |
| Graphical models | UML, DFD |
| Formal notation | Precise (Z, VDM), costly, for safety critical parts |

## SRS outline (IEEE 830 style)

1. Introduction: purpose, scope, definitions, references, overview.
2. Overall description: product perspective, functions, users, constraints, assumptions.
3. Specific requirements: external interfaces, functional, performance, design constraints, quality attributes.
4. Appendices and index.

IEEE 830 has been superseded by ISO/IEC/IEEE 29148, but the outline above is still widely taught.

## Worked example: detailed specification

**FR-1 Account registration**

| Item | Content |
|---|---|
| Input | Email, password |
| Sub requirements | FR-1.1 reject duplicate email. FR-1.2 password at least 8 characters with a digit. FR-1.3 send a confirmation link valid 24 hours |
| Output | Account in "pending" state |
| Postcondition | Account becomes "active" when the link is used |

**FR-2 Order tracking.** FR-2.1 show status. FR-2.2 notify on each change.

**NFR-1 Performance.** Product pages load within 2 s for 95 percent of requests at 2,000 users.

**NFR-2 Security.** Card data is handled only by the payment gateway.

## Validation checks

| Check | Question |
|---|---|
| Validity | Is this really needed? |
| Consistency | Do any conflict? |
| Completeness | Anything missing? |
| Realism | Can it be built within limits? |
| Verifiability | Can we test it? |

## Validation techniques

- **Requirements reviews**: a team reads the document systematically.
- **Prototyping**: users try a model.
- **Test case generation**: if a test cannot be written, the requirement is weak.
- **Automated consistency analysis** of models.

## Worked example: find the defects

| Requirement text | Problem | Fix |
|---|---|---|
| "Customers can return items within 30 days." | Incomplete: from purchase or delivery? which items? | "within 30 days of delivery, excluding perishable items" |
| "Support must respond promptly." | Ambiguous | "Chat within 2 minutes; email within 24 hours" |
| R3 "Account needs email verification" and R7 "Buyers may order immediately after registering" | Inconsistent | Allow browsing before verification, ordering only after |
| "Show prices in multiple currencies." | Incomplete: which, rate source | List currencies and the daily rate source |

## Validation plan

| Step | Technique | Who | Exit |
|---|---|---|---|
| 1 | Review meeting with checklist | Analyst, managers, tester | All major issues logged |
| 2 | Clickable prototype walkthrough | 5 customers | Key tasks completed |
| 3 | Write acceptance tests | Tester | Every requirement has a test |
| 4 | Sign off and baseline | Customer | Signed |

**Validation** asks "are we building the right product?"; **verification** asks "are we building it right?".

## Structured natural language template

| Field | Entry |
|---|---|
| Function | Compute late fee |
| Inputs | Due date, return date |
| Outputs | Fee in rupees |
| Precondition | Loan exists |
| Action | Fee = 5 rupees per day late, maximum 200 |
| Postcondition | Fee recorded against the member |
| Side effects | None |

For 12 days late the fee is 60; for 60 days it is capped at 200.

## Review checklist

- Does each requirement have one meaning?
- Are units, limits and error cases stated?
- Is each one traceable to a source?
- Do any two contradict?
- Can each be tested?

## Verification against validation in one line

Verification checks an artifact against its **specification**; validation checks it against **user needs**. A perfectly verified system can still be the wrong system.

## Common mistakes

- Using "etc.", "user friendly", "as appropriate".
- Validating only after coding.
- Mixing design decisions into requirements.

## Exam notes

**Memorise**

- [ ] SRS sections
- [ ] Five checks
- [ ] Ambiguity, inconsistency, incompleteness

**Likely questions**

1. **What makes a requirement verifiable?**
   A measurable pass or fail criterion.
2. **Name two validation techniques.**
   Reviews and prototyping.
3. **Cost of an error found late?**
   Far higher than during requirements, because design and code must be redone.
