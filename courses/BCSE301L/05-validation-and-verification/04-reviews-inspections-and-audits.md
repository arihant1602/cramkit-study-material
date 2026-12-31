---
title: "Reviews, Inspections and Audits"
summary: "Static verification: walkthroughs, technical reviews, Fagan inspection, audits and review metrics."
---

# Reviews, Inspections and Audits

## The idea in plain language

**Static verification** examines work products **without running them**. It finds defects early, when they are cheapest, in requirements, design, code and test documents.

| Type | Led by | Formality | Purpose |
|---|---|---|---|
| Informal review | Author | None | Quick feedback |
| Walkthrough | Author | Low | Share understanding |
| Technical review | Trained leader | Medium | Judge technical soundness |
| Inspection | Moderator | High, with checklists and records | Find and remove defects |
| Audit | Independent auditor | Formal | Check conformance to standards and process |

## Fagan inspection steps

Planning, overview, individual **preparation**, inspection meeting (find, do not fix), rework, follow up.

Roles: moderator, author, reader, inspectors, recorder. Keep the group small (about 4 to 6) and the meeting under 2 hours. Review the product, not the producer.

## Code inspection checklist

Data declared and initialised; loop bounds; off by one; error handling; resource release; security (input checks); naming, comments and coding standard.

Errors reviews catch well: missing or wrong comments, poor readability, logic flaws, standard violations, bad names, missing documentation, missing requirements.

## Audits

An **audit** checks that the process and records comply with standards, contracts and law. **Software configuration audits** ask whether baselined items are correct and complete (functional and physical configuration audit).

### Why audits matter when code is machine generated

| Concern | Audit benefit | Example |
|---|---|---|
| Compliance gap | Checks licence and regulation | Copied licensed snippet found |
| Ethics | Checks bias and data use | Scoring rule uses a protected attribute |
| Maintainability | Checks documentation and structure | Undocumented 300 line function |

**Testing cannot replace audits**: tests show only behaviour for chosen inputs, and do not judge licensing, readability, process records or missing requirements.

## Review metrics

$$\text{Defect density} = \frac{\text{defects}}{\text{size}} \qquad \text{Inspection efficiency} = \frac{\text{defects found}}{\text{effort}}$$

**Example:** 4 reviewers spend 2 hours each preparing plus a 1.5 hour meeting: $4 \times 2 + 4 \times 1.5 = 14$ person-hours. They find 21 defects in 1,500 lines. Efficiency $= 21/14 = 1.5$ per hour; density $= 21/1.5 = 14$ per KLOC. If each would cost 6 hours to fix after release against 1 hour now, saving $= 21 \times 5 = 105$ hours, minus 14 spent $= 91$ net.

## Unrecorded results

If an audit finds undocumented test results and informal notes: record them, assign IDs and owners, make review minutes and sign-offs mandatory, and store evidence under version control. Long term: accountability, repeatability, fewer escaped defects.

## Walkthrough against inspection

| Point | Walkthrough | Inspection |
|---|---|---|
| Driver | Author | Moderator |
| Preparation | Little | Required |
| Records | Optional | Defect log and metrics |
| Outcome | Understanding | Verified rework |

## Review record

| No. | Location | Defect | Type | Severity | Status |
|---|---|---|---|---|---|
| 1 | Line 14 | Loop runs one step too far | Logic | Major | Fixed |
| 2 | SRS 3.2 | Response limit missing | Omission | Major | Open |

## Formal technical review guidelines

Set an agenda, limit debate, state problems without solving them, take written notes, limit the number of people, and review the review.

## Common mistakes

- Fixing defects during the meeting.
- Using review results to appraise people.
- Confusing audit with testing.

## Exam notes

**Memorise**

- [ ] Fagan steps
- [ ] Review types by formality

**Likely questions**

1. **Who leads an inspection?**
   A moderator, not the author.
2. **Two benefits of manual inspection?**
   Early defect detection and shared knowledge.
3. **What does an audit verify?**
   Conformance to standards and process.
