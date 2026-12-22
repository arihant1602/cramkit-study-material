---
title: "Regression Testing and Debugging"
summary: "Keeping old behaviour working after changes, prioritising tests, and systematic debugging strategies."
---

# Regression Testing and Debugging

## The idea in plain language

Every change can break something that used to work. **Regression testing** reruns tests to catch that. **Debugging** finds and fixes the cause once a test fails.

Testing finds the **failure**; debugging finds the **fault**.

| Term | Meaning |
|---|---|
| Error | Human mistake |
| Fault (bug, defect) | The flaw in code |
| Failure | Wrong behaviour seen when running |

## Regression testing

Run after bug fixes, new features, configuration or environment changes.

| Approach | Idea | Trade off |
|---|---|---|
| Retest all | Run everything | Safe, slow |
| Selective | Run tests affected by the change | Needs traceability |
| Prioritised | Most valuable first | Finds problems sooner |
| Progressive | New tests for new behaviour plus old | |

A regression suite should contain: a representative sample of all functions, tests of functions likely affected by the change, and tests of the changed components.

**Automate** it and run it in continuous integration on every commit.

### Test prioritisation metric: APFD

Average percentage of faults detected:

$$APFD = 1 - \frac{TF_1 + TF_2 + \dots + TF_m}{n\,m} + \frac{1}{2n}$$

$n$ tests, $m$ faults, $TF_i$ = position of the first test that reveals fault $i$. Higher is better.

### Worked example 1

Five tests, eight faults:

| Test | Faults found |
|---|---|
| T1 | 1 |
| T2 | 2, 3 |
| T3 | 1, 4, 5, 6 |
| T4 | 7 |
| T5 | 8, 2 |

Order T1, T2, T3, T4, T5: first positions for faults 1 to 8 are 1, 2, 2, 3, 3, 3, 4, 5, sum 23. $APFD = 1 - 23/40 + 1/10 = 0.525$.

Order T3, T5, T2, T4, T1: positions 1, 2, 3, 1, 1, 1, 4, 2, sum 15. $APFD = 1 - 15/40 + 0.1 = 0.725$.

The second order finds faults earlier.

## Debugging

```mermaid
flowchart TD
  F["Failure seen"] --> R["Reproduce"] --> L["Locate cause"] --> H["Form hypothesis"] --> T["Test it"]
  T -->|"wrong"| L
  T -->|"right"| X["Fix"] --> G["Rerun tests and regression suite"]
```

Outcomes: the cause is found and fixed, or not found, in which case you suspect a cause and design a test to confirm it.

### Why bugs are hard

Symptom and cause may be far apart; symptom vanishes when another bug is fixed; timing and load matter; hard to reproduce; caused by rounding.

### Strategies

| Strategy | How |
|---|---|
| Brute force | Logs, dumps, prints everywhere. Last resort |
| Backtracking | Start at the symptom and trace code backwards |
| Cause elimination | List hypotheses, test and discard them (induction, deduction) |
| Binary search | Halve the input or the history (`git bisect`) |

Before fixing ask: is the same fault elsewhere? Could the fix add a new one? How could we have prevented it?

### Worked example 2: binary search through history

A bug appeared somewhere in 1000 commits. Checking the middle commit halves the range each time, so at most $\lceil \log_2 1000 \rceil = 10$ builds are needed.

```python
first_bad = 737                      # unknown to the searcher
lo, hi, checks = 1, 1000, 0          # commit 1000 is known bad
while lo < hi:
    mid = (lo + hi) // 2
    checks += 1
    if mid >= first_bad:             # "this build fails"
        hi = mid
    else:
        lo = mid + 1
print(f"first bad commit {lo} after {checks} builds")
```

Output:

```text
first bad commit 737 after 10 builds
```

## Selecting regression tests from traceability

A change to the refund rule affects requirement R8. From the RTM:

| Requirement | Tests | Rerun? |
|---|---|---|
| R8 refund | T14, T15, T16 | yes, directly changed |
| R7 cancellation (calls refund) | T12, T13 | yes, dependent |
| R1 login | T1, T2 | smoke only |

## Debugging walkthrough

Failure: an order of 3 items at 100 shows total 200.

1. **Reproduce** with the smallest cart: 2 items shows 100, 1 item shows 0.
2. **Hypothesis**: the first item is skipped.
3. **Check**: the loop starts at index 1.
4. **Fix**: iterate over all items.
5. **Prevent**: add a one item test to the regression suite.

The smallest failing input made the cause obvious.

## Psychology

Debugging is hard partly because the author believes the code is right. Explaining it line by line to someone else, or taking a break, often exposes the wrong assumption.

## Common mistakes

- Running only the new tests after a change.
- Fixing the symptom instead of the cause.
- Changing many things at once while debugging.
- Not adding a test for a fixed bug.

## Exam notes

**Memorise**

- [ ] Error, fault, failure
- [ ] Retest all, selective, prioritised
- [ ] Debugging strategies

**Likely questions**

1. **What is regression testing?**
   Rerunning tests to confirm that changes did not break existing behaviour.
2. **Difference between testing and debugging?**
   Testing reveals failures; debugging locates and removes the cause.
3. **Name three debugging approaches.**
   Brute force, backtracking, cause elimination.
4. **Why prioritise tests?**
   To find important faults earlier when time is limited.
