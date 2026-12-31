---
title: "First-Order Forward and Backward Chaining"
summary: "Chaining with variables using unification, traced on an ancestor knowledge base."
---

# First-Order Forward and Backward Chaining

## The idea in plain language

The same two strategies as in propositional logic, but rules now have variables, so each step needs **unification**.

## First-order definite clauses

A clause with exactly one positive literal: a fact, or $p_1 \land \dots \land p_n \Rightarrow q$. Variables are universally quantified. An existential sentence must first be Skolemised: "Nono owns a missile" becomes $Owns(Nono, M_1)$ and $Missile(M_1)$.

A **Datalog** KB is definite clauses with no function symbols; chaining on it always terminates.

## Knowledge base

| | Sentence |
|---|---|
| R1 | $Parent(x,y) \Rightarrow Ancestor(x,y)$ |
| R2 | $Parent(x,y) \land Ancestor(y,z) \Rightarrow Ancestor(x,z)$ |
| R3 | $Male(x) \land Ancestor(x,y) \Rightarrow Forefather(x,y)$ |
| F1 | $Parent(Ravi, Meena)$ |
| F2 | $Parent(Meena, Kiran)$ |
| F3 | $Male(Ravi)$ |

Query: $Forefather(Ravi, Kiran)$.

## Forward chaining

Repeatedly apply every rule to all known facts; add conclusions that are new; stop when the query appears or nothing new is produced (a **fixed point**).

| Iteration | Rule and substitution | New fact |
|---|---|---|
| 1 | R1 {x/Ravi, y/Meena} | Ancestor(Ravi, Meena) |
| 1 | R1 {x/Meena, y/Kiran} | Ancestor(Meena, Kiran) |
| 2 | R2 {x/Ravi, y/Meena, z/Kiran} | Ancestor(Ravi, Kiran) |
| 2 | R3 {x/Ravi, y/Meena} | Forefather(Ravi, Meena) |
| 3 | R3 {x/Ravi, y/Kiran} | **Forefather(Ravi, Kiran)** |

(Each iteration uses only the facts known at its start.)

Improvements: **incremental** forward chaining (only rules that match a newly added fact), indexing of facts, conjunct ordering, and the Rete network.

## Backward chaining

Prove the goal by finding a rule whose head unifies with it, then prove the premises left to right, passing the substitution along. This is depth first search and is how **Prolog** works.

```text
Forefather(Ravi, Kiran)
  by R3 {x/Ravi, y/Kiran}
    Male(Ravi)                    fact F3
    Ancestor(Ravi, Kiran)
      try R1: Parent(Ravi, Kiran)          fails
      try R2 {x/Ravi, z/Kiran}
        Parent(Ravi, y)                    F1 gives {y/Meena}
        Ancestor(Meena, Kiran)
          by R1: Parent(Meena, Kiran)      fact F2
  proved
```

The same program in Prolog:

```prolog
parent(ravi, meena).
parent(meena, kiran).
male(ravi).
ancestor(X, Y) :- parent(X, Y).
ancestor(X, Z) :- parent(X, Y), ancestor(Y, Z).
forefather(X, Y) :- male(X), ancestor(X, Y).
```

The query `?- forefather(ravi, kiran).` succeeds.

## Pitfalls of backward chaining

If R2 were written $Ancestor(x,y) \land Parent(y,z) \Rightarrow Ancestor(x,z)$, depth first search would call $Ancestor$ again immediately and **loop forever**. Order the premises so that facts are matched first, or use memoisation (tabling).

## Comparison

| | FOL forward chaining | FOL backward chaining |
|---|---|---|
| Sound | Yes | Yes |
| Complete for definite clauses | Yes; may not terminate with functions if query is not entailed | Not with plain depth first search |
| Space | Stores all derived facts | Linear in proof size |
| Use | Production rule systems, databases | Logic programming, queries |

## Second example: reachability

Rules: $Edge(x,y) \Rightarrow Path(x,y)$ and $Edge(x,y) \land Path(y,z) \Rightarrow Path(x,z)$. Facts: $Edge(A,B)$, $Edge(B,C)$, $Edge(C,D)$.

| Forward iteration | New facts |
|---|---|
| 1 | Path(A,B), Path(B,C), Path(C,D) |
| 2 | Path(A,C), Path(B,D) |
| 3 | Path(A,D) |
| 4 | nothing new: fixed point |

A chain of $n$ edges gives $n(n+1)/2$ path facts, here 6. Backward chaining for $Path(A,D)$ instead follows only A to B to C to D: it tries the first rule (no direct edge), then the second, at each node.

If the graph had an edge back from D to A, forward chaining would still terminate, because there are only finitely many $Path$ facts. Plain depth first backward chaining could circle round the loop for ever when asked about a node that is not reachable.

## Common mistakes

- Not applying the current substitution to remaining premises.
- Adding a renamed copy of an existing fact as new.
- Applying these algorithms to clauses with negated premises or disjunctive conclusions.

## Exam notes

**Memorise**

- [ ] Definite clause, fixed point, Datalog
- [ ] BC is depth first with unification

**Likely questions**

1. **When does FC terminate for sure?** Datalog, since there are finitely many ground facts.
2. **Why can BC loop?** Left recursive rules.
3. **What if a KB has "A or B"?** It is not definite; use resolution.
4. **What is Rete?** A network that stores partial rule matches to avoid rework.
