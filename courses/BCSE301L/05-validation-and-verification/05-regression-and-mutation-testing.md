---
title: "Regression Testing and Mutation Testing"
summary: "Choosing what to retest after change, and measuring test strength with mutants."
---

# Regression Testing and Mutation Testing

## The idea in plain language

**Regression testing** re-runs tests after a change to make sure old behaviour still works. **Mutation testing** deliberately breaks the code to see whether the tests notice.

## Regression testing

### Choosing what to re-run

| Strategy | What runs | Note |
|---|---|---|
| Retest all | Entire suite | Safe, expensive |
| Selective | Tests touching changed and dependent parts | Needs impact analysis |
| Prioritised | Highest risk first | Good when time is short |

### Impact analysis

Suppose a new "filter products" feature broke cart and payment pages. Trace dependencies: filter changed the shared product query, which cart pricing and checkout also use. Re-run filter, cart, pricing, checkout and payment tests, then a smoke suite. Automate them and run on every commit.

A suite should contain: representative tests of all functions, tests of changed areas, and tests of parts likely affected.

## Mutation testing

A **mutant** is a copy with one small change (`>=` to `>`). If some test fails on it, the mutant is **killed**; if all pass, it **survives**.

$$\text{Mutation score} = \frac{\text{killed}}{\text{total} - \text{equivalent}}$$

An **equivalent mutant** behaves exactly like the original and can never be killed.

### Worked example

```python
def can_vote(age):
    return age >= 18

mutants = {
    ">":     lambda a: a > 18,
    "==":    lambda a: a == 18,
    "<=":    lambda a: a <= 18,
    ">= 17": lambda a: a >= 17,
}

for tests in ([10, 30], [10, 18, 30], [10, 17, 18, 30]):
    killed = [name for name, m in mutants.items()
              if any(m(a) != can_vote(a) for a in tests)]
    print(tests, killed, len(killed) / len(mutants))
```

Output:

```text
[10, 30] ['==', '<='] 0.5
[10, 18, 30] ['>', '==', '<='] 0.75
[10, 17, 18, 30] ['>', '==', '<=', '>= 17'] 1.0
```

The surviving mutants point to missing **boundary** tests (18 and 17).

## Using them together

Regression keeps behaviour stable on every change; mutation testing, run periodically, checks that the regression suite is strong enough to catch faults. Add a test for each surviving mutant to the suite.

| | Regression | Mutation |
|---|---|---|
| Question | Did we break something? | Are tests good enough? |
| Changes code | No (real changes already made) | Yes, artificial |
| Cost | Grows with suite | Very high, many mutants |

## Prioritising a regression suite

| Test | Fail probability | Impact (1-10) | Risk score |
|---|---|---|---|
| Payment | 0.3 | 10 | 3.0 |
| Cart | 0.5 | 6 | 3.0 |
| Profile photo | 0.4 | 2 | 0.8 |

Run payment and cart first. With equal scores choose the higher impact (payment).

## Mutation operators

| Operator | Original to mutant |
|---|---|
| Relational | `>` to `>=` |
| Arithmetic | `+` to `-` |
| Logical | `and` to `or` |
| Constant | `10` to `11` |
| Statement deletion | Remove a call |

An equivalent mutant example: changing `i < n` to `i != n` in a loop where `i` increases by 1 from 0 behaves identically for $n \ge 0$.

## Common mistakes

- Retesting only the fixed defect.
- Counting equivalent mutants as survivors.
- Never removing obsolete tests.

## Exam notes

**Memorise**

- [ ] Selective, prioritised, retest all
- [ ] Mutation score formula

**Likely questions**

1. **45 killed of 50, 5 equivalent: score?**
   $45/45 = 1.0$.
2. **Why automate regression?**
   It runs often and repetitively.
3. **What does a surviving mutant show?**
   A weakness in the tests (or an equivalent mutant).
