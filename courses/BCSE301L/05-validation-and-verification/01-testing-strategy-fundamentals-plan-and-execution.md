---
title: "Testing Strategy, Fundamentals, Test Plan and Execution"
summary: "Levels of testing, core terms, the test plan, running tests and managing defects."
---

# Testing Strategy, Fundamentals, Test Plan and Execution

## The idea in plain language

**Testing** runs software to find defects. It can show that defects exist, never that none remain (Dijkstra).

- **Verification**: are we building the product right? (reviews, unit tests)
- **Validation**: are we building the right product? (acceptance tests)

## The strategic approach

Do technical reviews first; test from the smallest piece outward; use different techniques at different points; developers test units and an **independent test group** tests the whole; testing and **debugging** are different activities (debugging finds the cause and fixes it).

```mermaid
flowchart LR
  U["Unit testing: code"] --> I["Integration testing: design"] --> V["Validation testing: requirements"] --> S["System testing: whole system"]
```

| Level | Tests | By |
|---|---|---|
| Unit | One module, its interface, data, paths, error handling | Developer |
| Integration | Module interactions | Developer, tester |
| Validation / acceptance | Meets requirements (alpha, beta) | Customer |
| System | Recovery, security, stress, performance, deployment | Testers |

**Integration approaches:** **big bang** (all at once, hard to locate faults), **top down** (uses **stubs** for lower modules), **bottom up** (uses **drivers**), **sandwich** (both), and **smoke testing** (daily quick check of a build). **Alpha** testing is at the developer's site; **beta** at the users'.

## Fundamental terms

| Term | Meaning |
|---|---|
| Error | Human mistake |
| Fault / defect | The flaw in code or document |
| Failure | Wrong behaviour when run |
| Test case | Inputs, preconditions and expected result |
| Test suite | Collection of test cases |
| Test oracle | Source of the expected result |

**Principles:** exhaustive testing is impossible; test early; defects cluster; repeating the same tests stops finding new defects (pesticide paradox); testing depends on context.

### Is high coverage enough?

No. Coverage says code was executed, not that results are right, and it cannot show **missing** features. A suite with no assertions can reach full coverage and check nothing.

## An optimal test suite

Each case targets a distinct risk, includes boundaries and invalid input, is traceable to a requirement, independent, repeatable and fast; remove redundant cases.

## Test plan

| Section | Content |
|---|---|
| Identifier and scope | What is and is not tested |
| Objectives | What testing must show |
| Approach | Levels, types, techniques, automation |
| Entry and exit criteria | When to start and stop |
| Environment | Hardware, software, data |
| Roles and schedule | Who and when |
| Risks and contingencies | What could block testing |
| Deliverables | Cases, logs, report |

(IEEE 829 is a well known template, now superseded by ISO/IEC/IEEE 29119.)

### Worked example: clothing store website

| Area | Test | Entry | Exit |
|---|---|---|---|
| Functional | Browse, cart, checkout, track | Build deployed | All critical cases pass |
| Usability | 5 users complete a purchase | Screens stable | Task success 90 percent |
| Security | Input injection, session expiry, HTTPS | Staging ready | No high severity defects |
| Performance | 2,000 concurrent users | Test data loaded | p95 under 2 s |

## Test execution and defect management

**Test execution** runs the designed tests in a prepared environment, records what happened and reports defects.

## Test life cycle

```mermaid
flowchart LR
  A["Requirement analysis"] --> B["Test planning"] --> C["Test design"] --> D["Environment setup"] --> E["Execution"] --> F["Closure"]
```

## Executing a cycle

1. Check entry criteria and the build.
2. Run a smoke test.
3. Run test cases in priority order.
4. Mark each **pass, fail, blocked, not run**.
5. Log defects with steps to reproduce.
6. Retest fixes and run regression.
7. Report and check exit criteria.

### Test case record

| Field | Example |
|---|---|
| ID | TC-CART-03 |
| Precondition | Logged in, cart empty |
| Steps | Add 2 items, remove 1 |
| Test data | Item codes A12, B07 |
| Expected | Cart shows 1 item, total updated |
| Actual, status | Total unchanged, fail |

## Defect report

Title, steps, expected and actual, environment, severity, priority, evidence.

## Life cycle of a defect

```mermaid
stateDiagram-v2
  [*] --> New
  New --> Assigned
  Assigned --> Fixed
  Fixed --> Retest
  Retest --> Closed: pass
  Retest --> Reopened: fail
  Reopened --> Assigned
  New --> Rejected: not a defect or duplicate
  Closed --> [*]
  Rejected --> [*]
```

## Severity against priority

**Severity** is technical impact; **priority** is urgency to fix.

| Case | Severity | Priority |
|---|---|---|
| Crash in a rarely used report | High | Low |
| Company name misspelt on home page | Low | High |
| Payment fails for all users | High | High |

## Worked example: measuring a test cycle

200 cases planned, 180 executed, 162 passed, 18 failed. 45 defects found in testing, 5 found after release.

| Measure | Value |
|---|---|
| Execution progress | $180/200 = 90\%$ |
| Pass rate | $162/180 = 90\%$ |
| Defect removal efficiency | $45/(45+5) = 90\%$ |
| Failures per executed case | $18/180 = 0.10$ |

## When to stop

Exit criteria met: planned coverage, no open critical defects, defect arrival rate falling, or time and budget exhausted (state the remaining risk). **Defect seeding**: inject $S$ known faults; if testing finds $s$ of them and $n$ real ones, the estimated total real defects is $N = n \cdot S / s$. With $S=20$, $s=16$, $n=40$, $N = 50$, so about 10 remain.

## Common mistakes

- Calling a plan a list of test cases.
- No exit criteria.
- Developers testing only the happy path.
- No steps to reproduce.
- Closing a defect without retesting.
- Using pass rate alone as quality.

## Exam notes

**Memorise**

- [ ] Verification against validation
- [ ] Stub against driver
- [ ] Test plan sections
- [ ] Defect states
- [ ] Severity against priority
- [ ] DRE and seeding formulas

**Likely questions**

1. **Test case against test suite?**
   One check against a set of checks.
2. **Which integration needs stubs?**
   Top down.
3. **When to stop testing?**
   When exit criteria are met.
4. **What is a blocked test?**
   One that cannot run because of another problem.
5. **Retest against regression?**
   Checking a fix against checking nothing else broke.
