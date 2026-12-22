---
title: "First-Order Logic"
summary: "Objects, relations, functions and quantifiers, translating English into FOL, quantifier rules, and Skolemisation and CNF conversion."
---

# First-Order Logic (FOL)

Propositional logic speaks of facts. **First-order logic** speaks of **objects**, their **properties** and the **relations** between them, and can make statements about all or some of them.

---

## 1. Syntax

| Element | Meaning | Examples |
| :--- | :--- | :--- |
| Constant | A particular object | `Ravi`, `Room101` |
| Variable | Stands for any object | `x`, `y` |
| Function | Maps objects to an object | `Mother(x)` |
| Predicate | A relation that is true or false | `Parent(x, y)`, `Red(x)` |
| Equality | Same object | `x = y` |
| Quantifiers | For all, there exists | $\forall$, $\exists$ |

- **Term:** constant, variable or function applied to terms.
- **Atomic sentence:** predicate applied to terms.
- **Ground** term or sentence: no variables.

## 2. Semantics

A **model** has a set of objects (the domain) and says which tuples each predicate holds for and what each function returns.

- $\forall x\, P(x)$ is true if $P$ holds for **every** object.
- $\exists x\, P(x)$ is true if it holds for **at least one**.

---

## 3. Quantifier Rules

**Pair $\forall$ with $\Rightarrow$, and $\exists$ with $\wedge$.**

| English | Correct | Wrong, and what it says |
| :--- | :--- | :--- |
| All students are smart | $\forall x\, Student(x) \Rightarrow Smart(x)$ | $\forall x\, Student(x) \wedge Smart(x)$: everything is a smart student |
| Some student is smart | $\exists x\, Student(x) \wedge Smart(x)$ | $\exists x\, Student(x) \Rightarrow Smart(x)$: true if anything is not a student |

**Negation (De Morgan for quantifiers):**

$$\lnot \forall x\, P(x) \equiv \exists x\, \lnot P(x) \qquad \lnot \exists x\, P(x) \equiv \forall x\, \lnot P(x)$$

**Order matters when the quantifiers differ:**

- $\forall x\, \exists y\, Loves(x, y)$: everyone loves someone.
- $\exists y\, \forall x\, Loves(x, y)$: one person is loved by everyone.

---

## 4. Worked Example 1: English to FOL

| Sentence | FOL |
| :--- | :--- |
| Every parent of a parent is a grandparent | $\forall x,y,z\; Parent(x,y) \wedge Parent(y,z) \Rightarrow Grandparent(x,z)$ |
| Not every bird can fly | $\exists x\; Bird(x) \wedge \lnot Fly(x)$ |
| Everyone has exactly one mother | $\forall x\, \exists y\; Mother(y,x) \wedge \forall z\, (Mother(z,x) \Rightarrow z = y)$ |
| No one likes every dish | $\lnot \exists x\, \forall d\; (Dish(d) \Rightarrow Likes(x,d))$ |
| Siblings share a parent and are different | $\forall x,y\; Sibling(x,y) \Leftrightarrow x \neq y \wedge \exists p\, (Parent(p,x) \wedge Parent(p,y))$ |

## 5. Worked Example 2: Checking Truth in a Model

Domain: Asha, Ravi, Meena, Kiran. $Parent$ holds for (Asha, Ravi), (Ravi, Meena), (Ravi, Kiran).

```python
people = ['Asha', 'Ravi', 'Meena', 'Kiran']
parent = {('Asha', 'Ravi'), ('Ravi', 'Meena'), ('Ravi', 'Kiran')}

grand = [(x, z) for x in people for z in people
         if any((x, y) in parent and (y, z) in parent for y in people)]
print("Grandparent pairs:", grand)
print("forall x exists y Parent(y, x):",
      all(any((y, x) in parent for y in people) for x in people))
print("exists y forall x (x != y -> Parent(y, x)):",
      any(all((y, x) in parent for x in people if x != y) for y in people))
```

Output:

```text
Grandparent pairs: [('Asha', 'Meena'), ('Asha', 'Kiran')]
forall x exists y Parent(y, x): False
exists y forall x (x != y -> Parent(y, x)): False
```

- "Everyone has a parent" is false: Asha has none.
- "Someone is a parent of everyone else" is false: nobody has all three others as children.

---

## 6. Instantiation

| Rule | From | To | Condition |
| :--- | :--- | :--- | :--- |
| Universal instantiation | $\forall x\, P(x)$ | $P(A)$ | Any ground term $A$ |
| Existential instantiation | $\exists x\, P(x)$ | $P(C)$ | $C$ is a **new** constant |

**Generalised modus ponens:** if $p_i'\theta = p_i\theta$ for all $i$, then from $p_1', \dots, p_n'$ and $p_1 \wedge \dots \wedge p_n \Rightarrow q$ infer $q\theta$. Here $\theta$ is a substitution.

**Definite clause:** exactly one positive literal. These are what forward and backward chaining use.

Entailment in FOL is **semi-decidable**: a proof is found if the sentence is entailed, but a procedure may run for ever if it is not.

---

## 7. Converting FOL to CNF

1. Remove $\Leftrightarrow$ and $\Rightarrow$.
2. Move $\lnot$ inward, flipping quantifiers.
3. **Standardise apart:** give each quantifier its own variable name.
4. **Skolemise:** remove each $\exists$. Replace its variable by a new constant, or by a new function of the enclosing universal variables.
5. Drop the $\forall$ quantifiers.
6. Distribute $\vee$ over $\wedge$.

### Worked conversion

"Everyone who loves all animals is loved by someone."

$$\forall x\, [\forall y\, Animal(y) \Rightarrow Loves(x,y)] \Rightarrow [\exists y\, Loves(y,x)]$$

1. $\forall x\, \lnot[\forall y\, \lnot Animal(y) \vee Loves(x,y)] \vee [\exists y\, Loves(y,x)]$
2. $\forall x\, [\exists y\, Animal(y) \wedge \lnot Loves(x,y)] \vee [\exists y\, Loves(y,x)]$
3. $\forall x\, [\exists y\, Animal(y) \wedge \lnot Loves(x,y)] \vee [\exists z\, Loves(z,x)]$
4. $\forall x\, [Animal(F(x)) \wedge \lnot Loves(x,F(x))] \vee Loves(G(x),x)$
5. and 6. Two clauses:

$$Animal(F(x)) \vee Loves(G(x), x)$$
$$\lnot Loves(x, F(x)) \vee Loves(G(x), x)$$

$F$ and $G$ are **Skolem functions**: which animal and which admirer depend on $x$.

## 8. Comparison

| | Propositional | First-order |
| :--- | :--- | :--- |
| Talks about | Facts | Objects and relations |
| Quantifiers | None | $\forall, \exists$ |
| Entailment | Decidable | Semi-decidable |
| Size for $n$ similar objects | Grows with $n$ | One rule covers all |

## 9. Common Mistakes

- $\forall$ with $\wedge$, or $\exists$ with $\Rightarrow$.
- Skolem **constant** where a **function** is needed (inside a $\forall$).
- Reusing one variable name for two quantifiers.
- Treating a function like a predicate: `Mother(x)` names a person, it is not true or false.

## Exam notes

**Memorise**

- $\forall$ goes with $\Rightarrow$; $\exists$ goes with $\wedge$.
- CNF steps with Skolemisation.
- Semi-decidability.

**Likely questions**

1. **Translate "some cats are black".** $\exists x\, Cat(x) \wedge Black(x)$.
2. **What is Skolemisation?** Removing existential quantifiers by naming the object with a new constant or function.
3. **Negate $\forall x\, \exists y\, P(x,y)$.** $\exists x\, \forall y\, \lnot P(x,y)$.
4. **Why is FOL more expressive than propositional logic?** It has objects, relations and quantifiers.
