---
title: "Black Box Testing: Partitioning, Boundary Values and Decision Tables"
summary: "Test design from the specification using equivalence partitioning, boundary value analysis and decision tables."
---

# Black Box Testing: Partitioning, Boundary Values and Decision Tables

## The idea in plain language

**Black box** testing treats the program as a sealed box: choose inputs from the specification, check outputs. We cannot try every input, so we pick a few that are likely to expose errors.

It finds: incorrect or missing functions, interface errors, data access errors, behaviour and performance errors, initialisation and termination errors.

## Equivalence partitioning (EP)

Split inputs into classes that the program should treat the same. Test **one** value per class, including invalid classes.

| Input condition | Classes |
|---|---|
| Range 1 to 6 | one valid, below, above |
| Specific value | that value, less, more |
| Member of a set | in set, not in set |
| Boolean | true, false |

## Boundary value analysis (BVA)

Errors cluster at edges, so test **at, just below and just above** each boundary.

For one range: min-1, min, min+1, nominal, max-1, max, max+1.

| Variant | Number of tests for $n$ variables |
|---|---|
| Basic BVA (min, min+, nom, max-, max) | $4n+1$ |
| Robust (adds min- and max+) | $6n+1$ |
| Worst case (all combinations of 5 values) | $5^n$ |

For $n = 3$: basic 13, robust 19, worst case 125.

### Worked example 1: tickets per booking, 1 to 6

```python
LOW, HIGH = 1, 6     # tickets allowed in one booking

def book(n):
    return "accept" if isinstance(n, int) and LOW <= n <= HIGH else "reject"

bva = [LOW - 1, LOW, LOW + 1, (LOW + HIGH) // 2, HIGH - 1, HIGH, HIGH + 1]
ep = {"below range": -3, "in range": 4, "above range": 40, "not an integer": "two"}
print("boundary values:")
for n in bva:
    print(f"  n={n}: {book(n)}")
print("equivalence classes:")
for name, n in ep.items():
    print(f"  {name:15s} n={n!r}: {book(n)}")
```

Output:

```text
boundary values:
  n=0: reject
  n=1: accept
  n=2: accept
  n=3: accept
  n=5: accept
  n=6: accept
  n=7: reject
equivalence classes:
  below range     n=-3: reject
  in range        n=4: accept
  above range     n=40: reject
  not an integer  n='two': reject
```

Notice the invalid type test ("two"): requirements rarely mention it, but users send it.

### Worked example 2: two variables

Marks 0 to 100 and attendance 0 to 100. Basic BVA gives $4 \times 2 + 1 = 9$ tests: hold one at nominal (50) and vary the other over 0, 1, 99, 100, plus (50, 50).

| # | Marks | Attendance |
|---|---|---|
| 1 | 0 | 50 |
| 2 | 1 | 50 |
| 3 | 99 | 50 |
| 4 | 100 | 50 |
| 5 | 50 | 0 |
| 6 | 50 | 1 |
| 7 | 50 | 99 |
| 8 | 50 | 100 |
| 9 | 50 | 50 |

## Decision tables

Use when **combinations** of conditions matter. Layout: conditions on top, actions below, one column per rule. With $n$ yes or no conditions there are $2^n$ rules before simplifying.

### Worked example 3: railway refund

Rules (assumed for the exercise): if the train is cancelled, refund 100 percent. Otherwise a waitlisted (not confirmed) ticket gets 95 percent. A confirmed ticket cancelled early gets 75 percent, late 25 percent.

```python
from itertools import product

def refund(confirmed, early, train_cancelled):
    if train_cancelled:
        return "100%"
    if not confirmed:
        return "95%"
    return "75%" if early else "25%"

print("train_cancelled confirmed early -> refund")
for c, k, e in product([True, False], repeat=3):
    print(f"{'Y' if c else 'N':^15s} {'Y' if k else 'N':^9s} {'Y' if e else 'N':^5s} -> {refund(k, e, c)}")
```

Output:

```text
train_cancelled confirmed early -> refund
       Y            Y       Y   -> 100%
       Y            Y       N   -> 100%
       Y            N       Y   -> 100%
       Y            N       N   -> 100%
       N            Y       Y   -> 75%
       N            Y       N   -> 25%
       N            N       Y   -> 95%
       N            N       N   -> 95%
```

Collapse columns where a condition does not matter (shown as a dash):

| Condition / rule | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Train cancelled | Y | N | N | N |
| Confirmed | - | N | Y | Y |
| Early | - | - | Y | N |
| **Refund** | 100% | 95% | 75% | 25% |

Check: R1 covers 4 combinations, R2 covers 2, R3 1, R4 1, total $4+2+1+1 = 8 = 2^3$. Four tests cover all rules.

## Other black box techniques

- **State transition testing**: each transition and each invalid event.
- **Pairwise (orthogonal array)**: cover every pair of parameter values. For 3 parameters with 3 values each, full testing is 27 cases and an L9 orthogonal array covers all pairs in 9.
- **Graph based**: objects and relationships.
- **Use case testing**: main and alternate flows.
- **Error guessing**: experience.

## State transition testing, worked

A login locks after 3 wrong passwords.

| Test | Events | Expected |
|---|---|---|
| 1 | correct | Logged in |
| 2 | wrong, correct | Logged in, counter reset |
| 3 | wrong, wrong, correct | Logged in |
| 4 | wrong, wrong, wrong, correct | Locked |

Tests 3 and 4 sit on the boundary of the rule.

## Designing a test set for one field

"Password: 8 to 16 characters, at least one digit."

| Case | Input length | Digit | Expected |
|---|---|---|---|
| below minimum | 7 | yes | reject |
| minimum | 8 | yes | accept |
| maximum | 16 | yes | accept |
| above maximum | 17 | yes | reject |
| no digit | 10 | no | reject |
| empty | 0 | no | reject |

One invalid condition per test, so the cause of a rejection is known.

## Common mistakes

- Testing several invalid values in one test, so one error hides another.
- Forgetting the invalid classes.
- Boundary tests only at valid edges.
- Collapsing rules with different actions.

## Exam notes

**Memorise**

- [ ] EP one representative per class
- [ ] BVA values and $4n+1$, $6n+1$, $5^n$
- [ ] Decision table layout and $2^n$

**Likely questions**

1. **For age 18 to 60, list boundary values.**
   17, 18, 19, 59, 60, 61.
2. **How many rules for 4 binary conditions?**
   16.
3. **Difference between EP and BVA?**
   EP picks a representative per class; BVA picks the edges of classes.
4. **When use decision tables?**
   When outputs depend on combinations of conditions.
