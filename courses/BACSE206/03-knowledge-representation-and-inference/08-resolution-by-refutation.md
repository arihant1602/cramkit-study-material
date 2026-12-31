---
title: "Resolution by Refutation in First-Order Logic"
summary: "Conversion to CNF, Skolemisation, the lifted resolution rule and a complete proof."
---

# Resolution by Refutation in First-Order Logic

## The idea in plain language

To prove something, **assume it is false** and derive a contradiction. Resolution does this mechanically for any FOL knowledge base, not only Horn ones.

## The rule

Two clauses with complementary literals that unify with $\theta$:

$$\frac{\ell \lor \alpha, \qquad \lnot m \lor \beta, \qquad \ell\theta = m\theta}{(\alpha \lor \beta)\theta}$$

With **factoring** (merging literals in one clause that unify), resolution is **refutation complete**: if the KB entails $\alpha$, the empty clause can be derived.

## Converting to CNF

1. Remove $\Leftrightarrow$ and $\Rightarrow$.
2. Push $\lnot$ inward ($\lnot\forall$ becomes $\exists\lnot$).
3. Standardise variables (different names for each quantifier).
4. **Skolemise**: replace each $\exists$ variable by a new constant, or by a new **function of the universal variables that enclose it**.
5. Drop universal quantifiers.
6. Distribute $\lor$ over $\land$.

Skolem examples: $\exists y\, P(y)$ becomes $P(C_1)$; $\forall x\, \exists y\, Loves(x,y)$ becomes $Loves(x, F(x))$.

## Procedure

1. Convert the KB to clauses.
2. Negate the query and add it.
3. Resolve until $\square$ appears.

## Worked example 1

Every student who works passes. Whoever passes is happy. Asha is a student who works. Prove **someone is happy**.

FOL:

- $\forall x\, Student(x) \land Works(x) \Rightarrow Passes(x)$
- $\forall y\, Passes(y) \Rightarrow Happy(y)$
- $Student(Asha) \land Works(Asha)$
- Goal $\exists z\, Happy(z)$; negation $\forall z\, \lnot Happy(z)$

| No. | Clause | From | $\theta$ |
|---|---|---|---|
| 1 | $\lnot Student(x)\lor\lnot Works(x)\lor Passes(x)$ | KB | |
| 2 | $\lnot Passes(y) \lor Happy(y)$ | KB | |
| 3 | $Student(Asha)$ | KB | |
| 4 | $Works(Asha)$ | KB | |
| 5 | $\lnot Happy(z)$ | negated goal | |
| 6 | $\lnot Passes(y)$ | 5, 2 | {z/y} |
| 7 | $\lnot Student(x)\lor\lnot Works(x)$ | 6, 1 | {y/x} |
| 8 | $\lnot Works(Asha)$ | 7, 3 | {x/Asha} |
| 9 | $\square$ | 8, 4 | {} |

The bindings show that the happy one is **Asha** (answer extraction).

## Worked example 2: Skolem function

"Everyone who has a pet cat is kind to some animal."

$$\forall x\, \big[\exists c\, (Cat(c) \land Has(x,c))\big] \Rightarrow \exists a\, (Animal(a) \land KindTo(x,a))$$

- Remove implication and push negation: $\forall x\, \big[\forall c\, (\lnot Cat(c)\lor\lnot Has(x,c))\big] \lor \exists a\, (Animal(a)\land KindTo(x,a))$
- Skolemise: $a$ depends on $x$ only, because $\exists a$ is in the scope of $\forall x$ but not of $\forall c$: $a = G(x)$.
- Clauses:
  - $\lnot Cat(c)\lor\lnot Has(x,c)\lor Animal(G(x))$
  - $\lnot Cat(c)\lor\lnot Has(x,c)\lor KindTo(x,G(x))$

## Strategies to control search

| Strategy | Rule |
|---|---|
| Unit preference | Prefer clauses with one literal |
| Set of support | Each step uses the negated goal or its descendants |
| Input resolution | One parent is from the original KB (complete for Horn) |
| Linear resolution | One parent may be an ancestor |
| Subsumption | Delete clauses more specific than others |

## Worked example 3: reasoning by cases

Everyone in the lab is a student or a faculty member. All students have an ID. All faculty have an ID. Ravi is in the lab. Prove that Ravi has an ID.

| No. | Clause | From |
|---|---|---|
| 1 | $\lnot Lab(x)\lor Student(x)\lor Faculty(x)$ | KB |
| 2 | $\lnot Student(y)\lor HasID(y)$ | KB |
| 3 | $\lnot Faculty(z)\lor HasID(z)$ | KB |
| 4 | $Lab(Ravi)$ | KB |
| 5 | $\lnot HasID(Ravi)$ | negated goal |
| 6 | $\lnot Student(Ravi)$ | 2, 5 with {y/Ravi} |
| 7 | $\lnot Faculty(Ravi)$ | 3, 5 with {z/Ravi} |
| 8 | $Student(Ravi)\lor Faculty(Ravi)$ | 1, 4 with {x/Ravi} |
| 9 | $Faculty(Ravi)$ | 8, 6 |
| 10 | $\square$ | 9, 7 |

Clause 1 has two positive literals, so it is not Horn: chaining could not do this proof.

## Common mistakes

- Forgetting to negate the goal.
- Using a Skolem constant where a function is needed.
- Resolving two literals at once.
- Not renaming variables between clauses.
- Negating the KB sentences too.

## Exam notes

**Memorise**

- [ ] Six CNF steps
- [ ] Refutation: KB plus negated goal gives $\square$

**Likely questions**

1. **What is Skolemisation?** Removing existential quantifiers with new constants or functions.
2. **Is resolution complete?** Refutation complete (with factoring); it may not terminate if the goal does not follow.
3. **What is factoring?** Unifying and merging two literals of the same clause.
4. **Why negate the goal?** To seek a contradiction.
