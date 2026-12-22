---
title: "Functional and Non-Functional Requirements, Traceability and Validation"
summary: "How to write testable requirements, build a traceability matrix and validate the set."
---

# Functional and Non-Functional Requirements, Traceability and Validation

## The idea in plain language

**Functional requirements** say what the system does. **Non-functional requirements (NFRs)** say how well it does it, and under what limits.

| Aspect | Functional | Non-functional |
|---|---|---|
| Says | Services and behaviour | Quality and constraints |
| Example | "The system shall let a student submit an exam" | "Submission shall complete within 3 s for 500 concurrent students" |
| Tested by | Functional tests | Performance, security, usability tests |
| Failure | A feature is missing | System is unusable even though features exist |

### NFR categories

- **Product**: usability, reliability, performance, security, portability.
- **Organisational**: standards, delivery, implementation language.
- **External**: legal, ethical, interoperability.

A memory aid is **FURPS+**: functionality, usability, reliability, performance, supportability, plus constraints.

## Writing good requirements

- **Correct, unambiguous, complete, consistent, verifiable, traceable, feasible, prioritised.**
- One requirement per sentence, with an identifier.
- Replace vague words: "fast", "user friendly", "secure".

| Weak | Better |
|---|---|
| The system should be fast | Search results appear within 2 s for 95 percent of requests with 500 users |
| Easy to use | A first time user books a ticket within 5 minutes without help, in 9 of 10 trials |
| Secure | Lock an account for 15 minutes after 5 failed logins |

## Requirements Traceability Matrix (RTM)

A table linking each requirement to its source, design, code and tests.

- **Forward** traceability: requirement to design, code, test. Answers "was it built and tested?"
- **Backward**: test or code to requirement. Answers "why does this exist?" (catches gold plating).
- **Bidirectional**: both.

| ID | Requirement | Source | Design | Code | Test case |
|---|---|---|---|---|---|
| R1 | Secure login | IT | AuthService | auth.py | TC1, TC2 |
| R2 | Random paper | Faculty | PaperBuilder | paper.py | none yet |
| R3 | Auto grading | Faculty | Grader | grade.py | TC3 |
| R4 | Result reports | Exam office | none | none | none |

A small script can find gaps:

```python
reqs = {"R1": "login", "R2": "random paper", "R3": "auto grading", "R4": "reports"}
design = {"R1": ["AuthService"], "R2": ["PaperBuilder"], "R3": ["Grader"]}
tests = {"R1": ["TC1", "TC2"], "R3": ["TC3"]}

print(f"{'req':4s}{'design':14s}{'tests':10s}status")
for r in reqs:
    d, t = design.get(r, []), tests.get(r, [])
    gap = [w for w, v in (("no design", d), ("no test", t)) if not v]
    print(f"{r:4s}{','.join(d) or '-':14s}{','.join(t) or '-':10s}{'; '.join(gap) or 'ok'}")
```

Output:

```text
req design        tests     status
R1  AuthService   TC1,TC2   ok
R2  PaperBuilder  -         no test
R3  Grader        TC3       ok
R4  -             -         no design; no test
```

## Validating requirements

Validation asks: are we building the right thing?

### Checklist

- Consistent with the system objective?
- Right level of abstraction, not a design decision?
- Really necessary?
- Bounded and unambiguous?
- Has a source (attribution)?
- Conflicting with any other?
- Achievable in the technical environment?
- Testable?

### Techniques

| Technique | Idea |
|---|---|
| Reviews and inspections | Stakeholders and engineers read and mark defects |
| Prototyping | Users try it |
| Test case generation | If you cannot write a test, the requirement is weak |
| Model analysis | Check models for contradictions and gaps |

**Requirement management** controls change: each change has an impact analysis using the RTM, approval, and a version.

## Worked example 1: split a mixed statement

"Students should be able to take the exam quickly and safely."

- FR1: A student shall start, answer and submit a timed exam.
- NFR1 (performance): each answer save shall complete in under 1 s.
- NFR2 (security): the server shall check the session on every request.
- NFR3 (reliability): after a network drop, answers up to the last save shall be restored.

## Worked example 2: impact analysis

Change: "Allow negative marking." In the RTM it touches R3, so Grader (design), grade.py (code) and TC3 (test). Reports that show marks must also be checked. Estimate the change at these four places before approving.

## Priorities and conflicts

Not everything can be built first. Label each requirement:

| Label | Meaning | Exam platform example |
|---|---|---|
| Must | Release fails without it | Submit answers |
| Should | Important, has a workaround | Bulk question import |
| Could | Nice if time permits | Dark mode |
| Won't (now) | Agreed to leave out | Video proctoring |

NFRs often **conflict**: stronger security (more checks) can slow response; portability can cost performance. State the trade off and the agreed number.

## Verifiability test

For each requirement ask: what test would show it fails? "Response within 2 s for 95 percent of requests at 500 users" fails a load test with a 95th percentile of 2.6 s. "Fast" can never fail, so it is not a requirement.

## Common mistakes

- NFRs without numbers.
- Confusing verification (built right) with validation (right thing).
- RTM built once and never updated.
- Calling "use Java" a functional requirement. It is a constraint.

## Exam notes

**Memorise**

- [ ] FR versus NFR with examples
- [ ] Forward and backward traceability
- [ ] Qualities of good requirements

**Likely questions**

1. **What is an RTM used for?**
   To ensure every requirement is designed, built and tested, and to analyse change impact.
2. **Make "the app must be reliable" testable.**
   "The service shall be available 99.9 percent of each month."
3. **Name two validation techniques.**
   Reviews and prototyping.
4. **Is security functional or not?**
   Usually a non-functional quality; a specific feature such as login is functional.
