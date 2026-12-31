---
title: "First-Order Predicate Logic: Syntax and Semantics"
summary: "Objects, relations, functions and quantifiers, interpretations, and translating English."
---

# First-Order Predicate Logic: Syntax and Semantics

## The idea in plain language

Propositional logic cannot say "**every** student has an ID" without one sentence per student. **First-order logic (FOL)** talks about **objects**, their **properties** and **relations**, and can quantify over them.

## Syntax

| Element | Meaning | Example |
|---|---|---|
| Constant | A particular object | Asha, Room101 |
| Variable | Stands for any object | $x, y$ |
| Function | Maps objects to an object | $Mother(x)$ |
| Predicate | A property or relation, true or false | $Teaches(x,y)$ |
| Connectives | As in propositional logic | $\land \lor \lnot \Rightarrow \Leftrightarrow$ |
| Quantifiers | All, some | $\forall, \exists$ |
| Equality | Same object | $=$ |

A **term** denotes an object: constant, variable or $f(t_1,\dots)$. An **atomic sentence** is $P(t_1,\dots)$ or $t_1 = t_2$. A **ground** term or sentence has no variables.

## Semantics

A **model** has a **domain** of objects and an **interpretation** mapping constants to objects, predicates to relations and functions to functions. $P(a, b)$ is true if the objects named stand in that relation.

- $\forall x\, P(x)$ is true if $P$ holds for **every** object.
- $\exists x\, P(x)$ is true if it holds for **at least one**.

## Quantifier rules

$$\forall x\, \lnot P(x) \equiv \lnot\exists x\, P(x) \qquad \lnot\forall x\, P(x) \equiv \exists x\, \lnot P(x)$$

- With $\forall$ use $\Rightarrow$: $\forall x\; Student(x) \Rightarrow Smart(x)$.
- With $\exists$ use $\land$: $\exists x\; Student(x) \land Smart(x)$.
- **Order matters**: $\forall x\, \exists y\, Loves(x,y)$ (everyone loves someone) differs from $\exists y\, \forall x\, Loves(x,y)$ (one person is loved by all).

## Worked example 1: translation

| English | FOL |
|---|---|
| All dogs are animals | $\forall x\, Dog(x) \Rightarrow Animal(x)$ |
| Some students failed | $\exists x\, Student(x) \land Failed(x)$ |
| No teacher likes cheating | $\forall x\, Teacher(x) \Rightarrow \lnot Likes(x, Cheating)$ |
| Not every bird flies | $\exists x\, Bird(x) \land \lnot Flies(x)$ |
| Every student takes some course | $\forall x\, Student(x) \Rightarrow \exists y\, (Course(y) \land Takes(x,y))$ |
| Asha has exactly one brother | $\exists x\, Brother(x,Asha) \land \forall y\, (Brother(y,Asha) \Rightarrow y = x)$ |
| Siblings share a parent | $\forall x, y\, Sibling(x,y) \Leftrightarrow x \ne y \land \exists p\, (Parent(p,x) \land Parent(p,y))$ |

## Worked example 2: evaluate in a model

Domain {1, 2, 3}; $Less(x,y)$ means $x<y$.

| Sentence | Value | Reason |
|---|---|---|
| $\forall x\, \exists y\, Less(x,y)$ | False | For 3 there is no larger element |
| $\exists x\, \forall y\, \lnot Less(y,x)$ | True | $x=1$ has nothing smaller |
| $\exists x\, \exists y\, Less(x,y)$ | True | 1 < 2 |

## Inference preview

- **Universal instantiation**: from $\forall x\, P(x)$ infer $P(t)$ for any ground term $t$.
- **Existential instantiation (Skolemisation)**: from $\exists x\, P(x)$ infer $P(C_1)$ for a **new** constant.

Reducing to propositional logic this way is called propositionalisation. FOL entailment is **semi-decidable**: a proof is found if the sentence is entailed, but the search may never end if it is not.

## Propositional versus first-order

| | Propositional | First-order |
|---|---|---|
| World has | Facts | Objects, relations, functions |
| Quantifiers | No | Yes |
| Decidability | Decidable | Semi-decidable |
| Compactness of rules | Poor | Good |

## Common mistakes

- Writing $\forall x\, Student(x) \land Smart(x)$, which says everything is a smart student.
- Writing $\exists x\, Student(x) \Rightarrow Smart(x)$, which is true if anything is not a student.
- Using a predicate as a term, such as $Teaches(Dog(x))$.

## Exam notes

**Memorise**

- [ ] Term, atomic sentence, ground
- [ ] $\forall$ with $\Rightarrow$, $\exists$ with $\land$
- [ ] De Morgan for quantifiers

**Likely questions**

1. **Why is FOL more expressive?** It has objects and quantifiers.
2. **Negate "all students pass".** $\exists x\, Student(x) \land \lnot Pass(x)$.
3. **Function versus predicate?** A function returns an object; a predicate is true or false.
4. **Is FOL decidable?** No, only semi-decidable.
