---
title: "Propositional Logic: Syntax, Semantics and Entailment"
summary: "Sentences, truth tables, models, entailment, validity, satisfiability and equivalences."
---

# Propositional Logic: Syntax, Semantics and Entailment

## The idea in plain language

Propositional logic works with whole statements that are true or false, such as "it is raining", combined with *not*, *and*, *or*, *if then*. **Syntax** says which strings are sentences. **Semantics** says when they are true.

## Syntax

- **Atomic sentences**: symbols such as $P, Q$, and the constants True and False.
- **Connectives**, by precedence: $\lnot$, $\land$, $\lor$, $\Rightarrow$, $\Leftrightarrow$.
- A **literal** is a symbol or its negation. A **clause** is a disjunction of literals.

$\lnot P \lor Q \land R \Rightarrow S$ means $((\lnot P) \lor (Q \land R)) \Rightarrow S$.

## Semantics

A **model** assigns true or false to every symbol. With $n$ symbols there are $2^n$ models.

| $P$ | $Q$ | $\lnot P$ | $P \land Q$ | $P \lor Q$ | $P \Rightarrow Q$ | $P \Leftrightarrow Q$ |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |

$P \Rightarrow Q$ is false only when $P$ is true and $Q$ false. It claims nothing when $P$ is false, and needs no cause and effect link.

## Key notions

| Term | Meaning |
|---|---|
| **Entailment** $KB \models \alpha$ | $\alpha$ is true in every model where KB is true |
| **Valid** (tautology) | True in all models, e.g. $P \lor \lnot P$ |
| **Satisfiable** | True in at least one model |
| **Unsatisfiable** | True in none, e.g. $P \land \lnot P$ |
| **Equivalent** $\alpha \equiv \beta$ | Same truth value in all models |

- **Deduction theorem**: $\alpha \models \beta$ iff $(\alpha \Rightarrow \beta)$ is valid.
- **Refutation**: $\alpha \models \beta$ iff $\alpha \land \lnot\beta$ is unsatisfiable.

## Inference and its qualities

$KB \vdash_i \alpha$ means procedure $i$ derives $\alpha$. **Sound**: derives only entailed sentences. **Complete**: derives every entailed sentence.

## Important equivalences

| Name | Equivalence |
|---|---|
| Implication elimination | $\alpha \Rightarrow \beta \equiv \lnot\alpha \lor \beta$ |
| Contraposition | $\alpha \Rightarrow \beta \equiv \lnot\beta \Rightarrow \lnot\alpha$ |
| Biconditional | $\alpha \Leftrightarrow \beta \equiv (\alpha\Rightarrow\beta) \land (\beta\Rightarrow\alpha)$ |
| De Morgan | $\lnot(\alpha\land\beta) \equiv \lnot\alpha\lor\lnot\beta$ and $\lnot(\alpha\lor\beta) \equiv \lnot\alpha\land\lnot\beta$ |
| Distribution | $\alpha\lor(\beta\land\gamma) \equiv (\alpha\lor\beta)\land(\alpha\lor\gamma)$ |
| Double negation | $\lnot\lnot\alpha \equiv \alpha$ |

## Worked example 1: entailment by truth table

$KB = (P \Rightarrow Q) \land (Q \Rightarrow R) \land P$. Does $KB \models R$?

| P | Q | R | $P\Rightarrow Q$ | $Q\Rightarrow R$ | KB | R |
|---|---|---|---|---|---|---|
| T | T | T | T | T | **T** | **T** |
| T | T | F | T | F | F | F |
| T | F | T | F | T | F | T |
| T | F | F | F | T | F | F |
| F | T | T | T | T | F | T |
| F | T | F | T | F | F | F |
| F | F | T | T | T | F | T |
| F | F | F | T | T | F | F |

KB is true in exactly one model and R is true there, so **$KB \models R$**. Truth table enumeration is sound and complete, with time $O(2^n)$.

## Worked example 2: convert to CNF

**Conjunctive normal form** is an AND of clauses. Convert $P \Leftrightarrow (Q \lor R)$.

1. Remove $\Leftrightarrow$: $(P \Rightarrow (Q\lor R)) \land ((Q \lor R) \Rightarrow P)$
2. Remove $\Rightarrow$: $(\lnot P \lor Q \lor R) \land (\lnot(Q\lor R) \lor P)$
3. Move $\lnot$ inward: $(\lnot P\lor Q\lor R) \land ((\lnot Q \land \lnot R) \lor P)$
4. Distribute: $(\lnot P\lor Q\lor R) \land (\lnot Q\lor P) \land (\lnot R\lor P)$

## Translating English

| English | Logic |
|---|---|
| P only if Q | $P \Rightarrow Q$ |
| P if Q | $Q \Rightarrow P$ |
| P unless Q | $\lnot Q \Rightarrow P$ |
| P is sufficient for Q | $P \Rightarrow Q$ |
| P is necessary for Q | $Q \Rightarrow P$ |

## Common mistakes

- Reading "only if" backwards.
- Treating $P \Rightarrow Q$ with false $P$ as false.
- Confusing $\models$ (entailment, about meaning) with $\Rightarrow$ (a connective).

## Exam notes

**Memorise**

- [ ] Entailment, validity, satisfiability, soundness, completeness
- [ ] CNF conversion steps

**Likely questions**

1. **Is $(P\Rightarrow Q) \lor (Q \Rightarrow P)$ valid?** Yes: if $Q$ is true the first holds, otherwise the second holds.
2. **Define model.** A truth assignment to all symbols.
3. **What is SAT?** Deciding satisfiability; it is NP-complete.
4. **Why refutation?** Proving $KB\land\lnot\alpha$ unsatisfiable proves entailment.
