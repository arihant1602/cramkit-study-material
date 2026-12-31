---
title: "Inference Problems: Did Curiosity Kill the Cat?"
summary: "The classic puzzle translated into first-order logic, converted to CNF and proved by resolution."
---

# Inference Problems: Did Curiosity Kill the Cat?

## The problem

- Everyone who loves all animals is loved by someone.
- Anyone who kills an animal is loved by no one.
- Jack loves all animals.
- Either Jack or Curiosity killed the cat, who is named Tuna.
- Cats are animals (background knowledge that must be added).

**Question:** did Curiosity kill the cat?

## Step 1: first-order logic

| | Sentence |
|---|---|
| S1 | $\forall x\, [\forall y\, Animal(y)\Rightarrow Loves(x,y)] \Rightarrow [\exists y\, Loves(y,x)]$ |
| S2 | $\forall x\, [\exists z\, Animal(z)\land Kills(x,z)] \Rightarrow [\forall y\, \lnot Loves(y,x)]$ |
| S3 | $\forall x\, Animal(x)\Rightarrow Loves(Jack,x)$ |
| S4 | $Kills(Jack,Tuna)\lor Kills(Curiosity,Tuna)$ |
| S5 | $Cat(Tuna)$ |
| S6 | $\forall x\, Cat(x)\Rightarrow Animal(x)$ |
| Negated goal | $\lnot Kills(Curiosity,Tuna)$ |

## Step 2: convert S1 to CNF

1. Remove implications: $\forall x\, \lnot[\forall y\, \lnot Animal(y)\lor Loves(x,y)] \lor [\exists y\, Loves(y,x)]$
2. Push negation: $\forall x\, [\exists y\, Animal(y)\land\lnot Loves(x,y)] \lor [\exists y\, Loves(y,x)]$
3. Standardise: rename the second $y$ to $z$.
4. Skolemise: $y = F(x)$, $z = G(x)$, both functions of $x$: $[Animal(F(x))\land\lnot Loves(x,F(x))]\lor Loves(G(x),x)$
5. Distribute: two clauses (C1, C2 below).

## Step 3: all clauses

| No. | Clause |
|---|---|
| C1 | $Animal(F(x))\lor Loves(G(x),x)$ |
| C2 | $\lnot Loves(x,F(x))\lor Loves(G(x),x)$ |
| C3 | $\lnot Loves(y,x)\lor\lnot Animal(z)\lor\lnot Kills(x,z)$ |
| C4 | $\lnot Animal(x)\lor Loves(Jack,x)$ |
| C5 | $Kills(Jack,Tuna)\lor Kills(Curiosity,Tuna)$ |
| C6 | $Cat(Tuna)$ |
| C7 | $\lnot Cat(x)\lor Animal(x)$ |
| C8 | $\lnot Kills(Curiosity,Tuna)$ |

## Step 4: resolution proof

| No. | Resolvent | Parents | Unifier |
|---|---|---|---|
| 9 | $Animal(Tuna)$ | C6, C7 | {x/Tuna} |
| 10 | $Kills(Jack,Tuna)$ | C5, C8 | {} |
| 11 | $\lnot Loves(y,x)\lor\lnot Kills(x,Tuna)$ | 9, C3 | {z/Tuna} |
| 12 | $\lnot Loves(y,Jack)$ | 10, 11 | {x/Jack} |
| 13 | $Animal(F(Jack))$ | 12, C1 | {x/Jack, y/G(Jack)} |
| 14 | $\lnot Loves(Jack,F(Jack))$ | 12, C2 | {x/Jack, y/G(Jack)} |
| 15 | $Loves(Jack,F(Jack))$ | 13, C4 | {x/F(Jack)} |
| 16 | $\square$ | 14, 15 | {} |

The contradiction shows the negated goal is false. **Curiosity killed the cat.**

```mermaid
flowchart TD
  C6["Cat(Tuna)"] --> N9["9: Animal(Tuna)"]
  C7["C7"] --> N9
  C5["C5"] --> N10["10: Kills(Jack,Tuna)"]
  C8["C8"] --> N10
  N9 --> N11["11"]
  C3["C3"] --> N11
  N10 --> N12["12: not Loves(y,Jack)"]
  N11 --> N12
  N12 --> N13["13: Animal(F(Jack))"]
  C1["C1"] --> N13
  N12 --> N14["14: not Loves(Jack,F(Jack))"]
  C2["C2"] --> N14
  N13 --> N15["15: Loves(Jack,F(Jack))"]
  C4["C4"] --> N15
  N14 --> N16["empty clause"]
  N15 --> N16
```

## The argument in words

Suppose Curiosity did not do it. Then Jack killed Tuna, who is an animal, so no one loves Jack. But Jack loves all animals, so someone must love Jack. Contradiction.

## Why resolution is needed

S4 is a disjunction, so the KB is **not** a set of definite clauses. Forward and backward chaining cannot handle it.

## Common mistakes

- Forgetting "cats are animals". Without it no proof exists.
- Using a Skolem constant for $F(x)$ or $G(x)$.
- Using the same variable $y$ for both existentials in S1.

## Exam notes

**Memorise**

- [ ] The six sentences, the two clauses from S1, the order of the proof

**Likely questions**

1. **Why add $Cat(x)\Rightarrow Animal(x)$?** It is common knowledge needed to apply the rules about animals.
2. **Why two clauses from S1?** Distributing $\lor$ over $\land$.
3. **What is $F(x)$?** An animal that $x$ does not love, if $x$ does not love all animals.
4. **What is $G(x)$?** Someone who loves $x$.
