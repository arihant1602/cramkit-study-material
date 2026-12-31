---
title: "Inference Problems: Knights and Knaves"
summary: "Encoding truth teller and liar puzzles in propositional logic and solving them by cases and by code."
---

# Inference Problems: Knights and Knaves

## The idea in plain language

On an island, **knights always tell the truth** and **knaves always lie**. From what people say, work out who is who.

## The key encoding

Let $A$ mean "A is a knight". If A says sentence $S$, then A is a knight exactly when $S$ is true:

$$A \Leftrightarrow S$$

This one biconditional covers both cases. To solve: conjoin all of them and find the satisfying models.

Impossible statement: nobody can say "I am a knave", since $A \Leftrightarrow \lnot A$ is unsatisfiable.

## Puzzle 1

A says: "At least one of us is a knave." (A and B)

Encode: $A \Leftrightarrow (\lnot A \lor \lnot B)$.

| A | B | $\lnot A\lor\lnot B$ | $A \Leftrightarrow$ it |
|---|---|---|---|
| T | T | F | F |
| T | F | T | **T** |
| F | T | T | F |
| F | F | T | F |

Only one model: **A is a knight, B is a knave.**

## Puzzle 2

A says: "B and I are the same type." B says: "A and I are different types."

$$A \Leftrightarrow (A \Leftrightarrow B), \qquad B \Leftrightarrow \lnot(A \Leftrightarrow B)$$

The first simplifies to $B$ being true. Then $B$ knight means $A \ne B$, so $A$ is false. **A is a knave, B is a knight.**

## Puzzle 3 (three people)

- A: "B is a knave."
- B: "A and C are of the same type."
- C: "A is a knight."

$$A\Leftrightarrow\lnot B,\quad B\Leftrightarrow(A\Leftrightarrow C),\quad C\Leftrightarrow A$$

From the third, $C = A$. Then $(A \Leftrightarrow C)$ is true, so $B$ is true. Then $A$ is false, so $C$ is false. **A knave, B knight, C knave.**

## Puzzle 4: counting statements

- A: "All three of us are knaves."
- B: "Exactly one of us is a knight."
- C says nothing.

If A were a knight, A would be a knave by their own statement: contradiction. So A is a knave and the statement is false: at least one of B, C is a knight. Suppose B is a knave; then C must be the knight, so exactly one knight, which makes B's statement true, contradiction. So B is a knight, and exactly one knight means C is a knave. **A knave, B knight, C knave.**

## Method by hand

1. Assume one speaker is a knight.
2. Follow the consequences.
3. If contradiction, that speaker is a knave.
4. Check the final assignment against every statement.

## Code: model checking

```python
from itertools import product

def solve(names, statements):
    for values in product([True, False], repeat=len(names)):
        w = dict(zip(names, values))
        if all(w[p] == claim(w) for p, claim in statements):
            print({k: "knight" if v else "knave" for k, v in w.items()})

solve("ABC", [("A", lambda w: not w["B"]),
              ("B", lambda w: w["A"] == w["C"]),
              ("C", lambda w: w["A"])])
```

Output: `{'A': 'knave', 'B': 'knight', 'C': 'knave'}`.

This checks all $2^n$ models, which is exactly truth table inference.

## Resolution view of puzzle 1

$A \Leftrightarrow (\lnot A\lor\lnot B)$ in CNF: from left to right, $\lnot A \lor \lnot A \lor \lnot B$, that is $\lnot A\lor\lnot B$. From right to left, $(A \lor A) \land (B \lor A)$, that is $A$ and $A\lor B$. So the clauses are $\lnot A\lor\lnot B$, $A$, $A\lor B$. Resolving $A$ with $\lnot A\lor\lnot B$ gives $\lnot B$. Hence A knight, B knave.

## Common mistakes

- Encoding a statement as just $S$, ignoring who said it.
- Using $A \Rightarrow S$ only; a knave's statement must also be false.
- Stopping at the first consistent case without checking for others.

## Exam notes

**Memorise**

- [ ] "A says S" becomes $A \Leftrightarrow S$

**Likely questions**

1. **A says "B is a knight", B says "we are different types". Who is who?** $A\Leftrightarrow B$ and $B\Leftrightarrow(A\ne B)$. With $A = B$, the right side is false, so B is a knave, and A too.
2. **Can anyone say "I am a knave"?** No.
3. **What method is complete?** Truth table enumeration.
4. **What does "we are both knaves" from A imply?** A is a knave and B is a knight.
