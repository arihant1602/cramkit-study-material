---
title: "Test Design: Black Box Techniques"
summary: "Equivalence partitioning, boundary value analysis, decision tables and state based testing with tables."
---

# Test Design: Black Box Techniques

## The idea in plain language

**Black box testing** designs tests from the specification, without looking at code. There are far too many inputs, so choose smart representatives.

## Equivalence class partitioning (ECP)

Divide inputs into classes that the program should treat alike; test one from each. For a range $[a,b]$: one valid class and two invalid (below, above). For a set of values: valid member and invalid. For a boolean: both.

## Boundary value analysis (BVA)

Faults hide at edges. For $[a,b]$ test $a-1, a, a+1, b-1, b, b+1$ (some syllabi add a nominal value).

## Worked example 1: transfer funds

Amount must be 1 to 10,000 and no more than the balance (0 to 15,000).

**ECP**

| Class | Sample (amount, balance) | Expected |
|---|---|---|
| Valid amount within balance | 500, 2000 | Success |
| Amount below 1 | 0, 2000 | Reject: invalid amount |
| Amount above 10,000 | 12000, 15000 | Reject: limit |
| Amount above balance | 3000, 2000 | Reject: insufficient funds |

**BVA on amount** (balance 15,000): 0 reject, 1 accept, 2 accept, 9,999 accept, 10,000 accept, 10,001 reject.

**BVA on balance** (amount 100): balance 99 reject, 100 accept, 101 accept.

## Worked example 2: leap year

Classes: not divisible by 4 (2023, false); divisible by 4 not by 100 (2024, true); by 100 not by 400 (1900, false); by 400 (2000, true). Invalid: 0 or negative, text input (define the expected error).

## Decision table testing

For combined conditions, such as borrowing a library book.

| Condition | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| Book available | Y | Y | N | N |
| No unpaid fees | Y | N | Y | N |
| **Action** | Lend, show due date | Error: fees | Error: unavailable | Error: both |

Add a fifth test for an invalid card number.

## State transition testing

Test each valid transition and some invalid ones: an ATM card state: idle, card inserted, authenticated, blocked after 3 wrong PINs.

## Worked example 3: threshold pricing

A yearly fee is 100 per user (basic) or 150 (premium), with 10 percent (basic) or 15 percent (premium) discount when users are **more than** 100.

```python
def cost(users, plan):
    if plan not in ("basic", "premium") or users < 0:
        raise ValueError("invalid input")
    rate = 100 if plan == "basic" else 150
    disc = (0.10 if plan == "basic" else 0.15) if users > 100 else 0
    return users * rate * (1 - disc)

for args in [(50, "basic"), (100, "basic"), (101, "basic"),
             (101, "premium"), (0, "premium")]:
    print(args, round(cost(*args), 2))
```

Output:

```text
(50, 'basic') 5000
(100, 'basic') 10000
(101, 'basic') 9090.0
(101, 'premium') 12877.5
(0, 'premium') 0
```

Add invalid cases: users -1 and plan `None` must raise an error.

## Other black box methods

Orthogonal array testing (cover pairs of parameters with few tests), comparison testing, and graph based testing.

## Worked example 4: borrow book test suite

| ID | Input | Expected |
|---|---|---|
| T1 | Valid card, book available, no fees | Loan recorded, due date shown |
| T2 | Valid card, book available, fees due | Error: outstanding fees |
| T3 | Valid card, book already on loan | Error: not available |
| T4 | Unknown card number | Error: invalid card |
| T5 | Unknown book code | Error: book not found |
| T6 | Empty card field | Error: card required |

## Choosing techniques

| Input type | Technique |
|---|---|
| Numeric range | ECP and BVA |
| Several conditions | Decision table |
| Workflow with modes | State transition |
| Many independent options | Orthogonal or pairwise testing |

For 3 parameters with 3 values each, all combinations are $3^3 = 27$ tests, while a pairwise set can cover every pair in 9.

## Common mistakes

- Missing invalid classes.
- Testing only the boundary and not one step outside.
- Giving inputs without expected outputs.

## Exam notes

**Memorise**

- [ ] ECP, BVA rules
- [ ] Table format: input, expected, class

**Likely questions**

1. **BVA values for 18 to 60?**
   17, 18, 19, 59, 60, 61.
2. **How many rules for 2 boolean conditions?**
   4.
3. **Is black box enough?**
   No, untested internal paths remain.
