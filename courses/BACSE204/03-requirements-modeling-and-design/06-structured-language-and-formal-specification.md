---
title: "Structured Language and Formal Specification"
summary: "Structured English, decision tables and trees, pseudocode, and mathematical specification with invariants and Z."
---

# Structured Language and Formal Specification

## The idea in plain language

Ordinary English is ambiguous. We can narrow it (**structured language**) or replace it with mathematics (**formal specification**). The cost rises with the precision, so use the level the risk deserves.

## Structured language

Restricted English with a few constructs: sequence, decision (IF, CASE), repetition (FOR EACH, WHILE). Terms come from the data dictionary.

### Worked example 1: order pricing process

```text
PROCESS Compute total
  total = 0
  FOR EACH item IN order
      total = total + item.price * item.quantity
  END FOR
  IF total >= 500 THEN
      delivery_fee = 0
  ELSE
      delivery_fee = 40
  END IF
  RETURN total + delivery_fee
END PROCESS
```

For an order of 2 items at 180 and 1 at 90: total $= 2(180) + 90 = 450 < 500$, fee 40, amount 490.

### Decision table and tree

Use when many conditions combine (see the black box testing topic). A tree form:

```mermaid
flowchart TD
  A{"Member?"} -->|"yes"| B{"Total at least 1000?"}
  A -->|"no"| C["No discount"]
  B -->|"yes"| D["10 percent"]
  B -->|"no"| E["5 percent"]
```

### Other semi formal options

- **PDL** (program design language): pseudocode with language like syntax.
- Numbered use case steps.
- Tables: state tables, decision tables.

## Formal specification

Uses **sets, logic and functions**. Three building blocks:

| Concept | Meaning |
|---|---|
| Precondition | True before an operation |
| Postcondition | True after it |
| Invariant | Always true for the system state |

Notation styles: **model based** (Z, VDM, B), **property based** (algebraic), **process algebra** (CSP), and **OCL** for UML.

### Worked example 2: seat booking in Z style

State: a set of seats $S$, a set of booked seats $B$, capacity $N$.

Invariant: $B \subseteq S \;\land\; |S| = N$

Operation Book(seat):

| Part | Condition |
|---|---|
| Precondition | $seat \in S \land seat \notin B$ |
| Postcondition | $B' = B \cup \{seat\}$ |
| Unchanged | $S' = S$ |

A primed name ($B'$) is the value after. From the precondition and postcondition we can prove the invariant holds: $seat \in S$ and $B \subseteq S$ give $B' \subseteq S$, and $S$ is unchanged.

Because $seat \notin B$, $|B'| = |B| + 1$ and two bookings of the same seat are impossible.

### The same invariant in OCL

```text
context Train
inv: self.booked->size() <= self.seats->size()

context Train::book(s : Seat)
pre:  self.seats->includes(s) and not self.booked->includes(s)
post: self.booked = self.booked@pre->including(s)
```

`@pre` means the value before the operation.

### Checking the invariant in code

```python
seats = set(range(1, 6))
booked = set()

def book(seat):
    assert seat in seats and seat not in booked, "precondition failed"
    old = set(booked)
    booked.add(seat)
    assert booked == old | {seat}          # postcondition
    assert booked <= seats                 # invariant

book(2)
book(4)
try:
    book(2)
except AssertionError as e:
    print("second booking of seat 2:", e)
print("booked:", sorted(booked))
```

Output:

```text
second booking of seat 2: precondition failed
booked: [2, 4]
```

## Comparison

| Level | Ambiguity | Cost | Readers |
|---|---|---|---|
| Natural language | High | Low | Everyone |
| Structured language | Medium | Low | Most |
| Formal | Very low | High | Trained |

Benefits of formality: consistency and completeness can be checked, and proofs are possible. Limits: specifying the wrong thing precisely is still wrong, and NFRs such as usability are hard to formalise.

## Worked example 3: decision table in a specification

Discount rule: members get 5 percent, and 10 percent if the total is at least 1000. Non members get none.

| Condition | R1 | R2 | R3 |
|---|---|---|---|
| Member | Y | Y | N |
| Total at least 1000 | Y | N | - |
| Discount | 10% | 5% | 0% |

The table forces a decision for every combination, which prose often leaves out.

## When formal specification pays off

| Situation | Worth it? |
|---|---|
| Interlocking signals, medical dose limits | Yes |
| Payment double charge rule | For that rule, yes |
| Colour of a button | No |

A common practical approach is **lightweight formality**: write invariants and pre and post conditions for the few critical operations, check them with assertions and tests, and keep everything else in structured English.

## Algebraic style

Instead of state, give equations between operations. For a stack:

$$top(push(s, x)) = x \qquad pop(push(s, x)) = s \qquad empty(new) = true$$

Any implementation satisfying these behaves as a stack.

## Common mistakes

- Vague words inside structured English ("handle appropriately").
- Leaving an ELSE branch out.
- Confusing pre and post conditions.
- Claiming formal specification guarantees correct requirements.

## Exam notes

**Memorise**

- [ ] Precondition, postcondition, invariant
- [ ] Z, VDM, B, OCL names
- [ ] Structured English constructs

**Likely questions**

1. **Define invariant.**
   A property that is true before and after every operation.
2. **What does $B'$ mean in Z?**
   The value of $B$ after the operation.
3. **One advantage and one limit of formal methods?**
   Removes ambiguity; costly and needs skill.
4. **What is structured English for?**
   Describing process logic in restricted, precise language.
