---
title: "Implementation Guidelines and Testing Fundamentals"
summary: "Coding guidelines, testing principles, verification and validation, and static versus dynamic testing."
---

# Implementation Guidelines and Testing Fundamentals

## The idea in plain language

Good code is easier to test, and testing shows where code is not good. **Testing** is running a program, or examining it, to find defects before users do.

## Software implementation guidelines

### Coding principles

**Before coding:** understand the problem and design, choose a language and environment, plan unit tests.

**While coding:**

- Follow structured programming; keep functions short with one purpose.
- Use meaningful names and one consistent style.
- Avoid deep nesting; return early.
- Handle errors explicitly and validate input.
- Comment the why, not the obvious what.
- Do not repeat code; reuse.

**After coding:** walk through the code, run unit tests, fix errors, refactor, commit.

| Bad | Better |
|---|---|
| `def f(a,b): return a*b*0.18` | `def gst_amount(price, qty): return price * qty * GST_RATE` |
| `except: pass` | catch a specific error and log it |

## Testing principles

1. All tests should be traceable to requirements.
2. Plan tests before testing.
3. **Pareto**: most defects cluster in a few modules.
4. Start small (units), grow to large.
5. **Exhaustive testing is impossible**.
6. Testing shows the presence of defects, not their absence (Dijkstra).
7. Testers should be independent of authors where possible.

**Testability** features: operability, observability, controllability, decomposability, simplicity, stability, understandability.

## Verification and validation

| | Verification | Validation |
|---|---|---|
| Question | Are we building the product right? | Are we building the right product? |
| Against | Specification | Customer needs |
| Methods | Reviews, inspection, static analysis, unit tests | Acceptance tests, user trials |

## Testing strategy: the spiral

Start at the centre with **unit testing** (code), move out to **integration** (design), **validation** (requirements) and **system** testing (whole system).

```mermaid
flowchart LR
  U["Unit (code)"] --> I["Integration (design)"] --> V["Validation (requirements)"] --> S["System (with other elements)"]
```

## Static testing

Examines work products **without executing** them.

| Technique | Formality | Led by | Purpose |
|---|---|---|---|
| Informal review | Low | Author | Quick feedback |
| Walkthrough | Medium | Author | Explain, learn, find issues |
| Technical review | Medium to high | Trained lead | Agree technical soundness |
| Inspection | High, with roles, checklists and metrics | Moderator | Find defects systematically |
| Static analysis | Automated | Tool | Unused variables, null access, style |

**Inspection steps:** planning, overview, preparation, meeting, rework, follow up. Roles: moderator, author, reader, recorder, inspectors. Review 3 to 5 people, limit a session to about 2 hours, and review the product, not the person.

## Dynamic testing

Runs the software with inputs and compares outputs with expected results. It is split into **black box** (from the specification) and **white box** (from the code).

| Point | Static | Dynamic |
|---|---|---|
| Code executed | No | Yes |
| When | Early, even on requirements | After code exists |
| Finds | Ambiguity, standard violations, logic slips | Failures, performance problems |
| Cost per defect | Low | Higher |

## A test case

| Field | Example |
|---|---|
| ID | TC-LOGIN-02 |
| Precondition | User exists |
| Steps | Enter id, wrong password, submit |
| Test data | a registered id |
| Expected | Error shown, attempt counted |
| Actual, status | filled when run |

## Worked example 1: a code review finds what tests might miss

```python
# not runnable: fragment for review
def average(marks):
    total = 0
    for i in range(1, len(marks)):
        total += marks[i]
    return total / len(marks)
```

Inspection finds: the loop starts at 1 (skips the first mark), and an empty list divides by zero. A test with `[0, 50]` would give 25 and hide the first bug only by luck.

## Worked example 2: defect amplification

Assume (illustrative) 10 design defects. A review that catches 60 percent leaves $10 \times 0.4 = 4$ to flow into code. Testing that catches 80 percent of those leaves $4 \times 0.2 = 0.8$ for users. Without the review, $10 \times 0.2 = 2$ reach users, 2.5 times as many.

## Review metrics

Let $E_{review}$ be errors found in reviews and $PS$ the size of the product reviewed.

$$\text{Error density} = \frac{E_{review}}{PS}$$

Example: 18 errors in 30 pages gives 0.6 per page. If past design documents averaged 0.6 and a new 32 page document shows only 6 (0.19 per page), either it is very good or the review was weak. Check which.

## Static analysis tools

Linters (pylint, ESLint), type checkers (mypy) and security scanners find unused variables, type mismatches, unreachable code and risky calls before any test runs. Run them in the build so that nobody has to remember.

## From requirement to test

| Requirement | Test idea | Type |
|---|---|---|
| Lock after 5 failed logins | Try 4 then 5 wrong passwords | Dynamic, boundary |
| Code follows naming standard | Linter run | Static |
| Response under 2 s | Load test | Dynamic, non-functional |

## Common mistakes

- Saying testing proves there are no bugs.
- Calling a walkthrough an inspection.
- Testing only the happy path.
- Writing test cases with no expected result.

## Exam notes

**Memorise**

- [ ] Verification versus validation
- [ ] Static versus dynamic
- [ ] Testing principles
- [ ] Review types and inspection roles

**Likely questions**

1. **What is static testing?**
   Evaluating artifacts without executing code.
2. **Define verification and validation.**
   Verification: built right. Validation: right thing built.
3. **Why is exhaustive testing impossible?**
   The number of inputs and paths is too large.
4. **Who leads an inspection?**
   A trained moderator, not the author.
