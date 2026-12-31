---
title: "Propositional Inference: Modus Ponens and Other Rules"
summary: "Inference rules, proofs as search, and a propositional resolution refutation."
---

# Propositional Inference: Modus Ponens and Other Rules

## The idea in plain language

Rather than test every model, apply **inference rules** that are guaranteed to preserve truth, and chain them into a **proof**.

## Main rules

| Rule | From | Infer |
|---|---|---|
| **Modus ponens** | $\alpha\Rightarrow\beta$, $\alpha$ | $\beta$ |
| Modus tollens | $\alpha\Rightarrow\beta$, $\lnot\beta$ | $\lnot\alpha$ |
| And elimination | $\alpha\land\beta$ | $\alpha$ |
| And introduction | $\alpha$, $\beta$ | $\alpha\land\beta$ |
| Or introduction | $\alpha$ | $\alpha\lor\beta$ |
| Hypothetical syllogism | $\alpha\Rightarrow\beta$, $\beta\Rightarrow\gamma$ | $\alpha\Rightarrow\gamma$ |
| Disjunctive syllogism | $\alpha\lor\beta$, $\lnot\alpha$ | $\beta$ |
| Resolution | $\alpha\lor\beta$, $\lnot\beta\lor\gamma$ | $\alpha\lor\gamma$ |

Modus ponens is sound: in every model where $\alpha \Rightarrow \beta$ and $\alpha$ are true, the truth table forces $\beta$ true.

**Two fallacies**, not valid rules:

- Affirming the consequent: from $P\Rightarrow Q$ and $Q$ do not infer $P$.
- Denying the antecedent: from $P\Rightarrow Q$ and $\lnot P$ do not infer $\lnot Q$.

## Worked example 1: a natural deduction proof

Given: (1) $R \Rightarrow W$ (rain makes the road wet), (2) $W \land C \Rightarrow S$ (wet and cold makes it slippery), (3) $R$, (4) $C$. Prove $S$.

| Step | Sentence | Reason |
|---|---|---|
| 5 | $W$ | Modus ponens on 1, 3 |
| 6 | $W \land C$ | And introduction on 5, 4 |
| 7 | $S$ | Modus ponens on 2, 6 |

## Proof as search

State = the current KB; actions = applying any rule; goal = a KB containing the query. Logic is **monotonic**: adding sentences never removes conclusions.

## Resolution

Resolution works on CNF clauses: two clauses containing **complementary literals** merge, dropping that pair. To prove $\alpha$:

1. Convert $KB \land \lnot\alpha$ to CNF.
2. Resolve pairs, adding new clauses.
3. If the **empty clause** $\square$ appears, $KB \models \alpha$. If no new clauses can be made, it does not.

Resolution is **refutation complete**.

## Worked example 2

KB: $P\lor Q$, $P\Rightarrow R$, $Q\Rightarrow R$. Prove $R$.

| No. | Clause | From |
|---|---|---|
| 1 | $P \lor Q$ | KB |
| 2 | $\lnot P \lor R$ | KB |
| 3 | $\lnot Q \lor R$ | KB |
| 4 | $\lnot R$ | negated goal |
| 5 | $\lnot P$ | 2, 4 |
| 6 | $\lnot Q$ | 3, 4 |
| 7 | $Q$ | 1, 5 |
| 8 | $\square$ | 7, 6 |

So $R$ follows. This is reasoning by cases.

```mermaid
flowchart TD
  c2["not P or R"] --> c5["not P"]
  c4["not R"] --> c5
  c3["not Q or R"] --> c6["not Q"]
  c4 --> c6
  c1["P or Q"] --> c7["Q"]
  c5 --> c7
  c7 --> c8["empty clause"]
  c6 --> c8
```

Resolve only **one** complementary pair at a time. From $A\lor B$ and $\lnot A\lor\lnot B$ you cannot derive the empty clause; you get tautologies.

## Model checking alternatives

- **DPLL**: backtracking with early termination, pure symbol and unit clause heuristics.
- **WalkSAT**: local search that flips symbols; finds models but cannot prove there are none.

## Comparison

| Method | Sound | Complete | Restriction |
|---|---|---|---|
| Truth table | Yes | Yes | $O(2^n)$ |
| Modus ponens chaining | Yes | Yes for Horn KBs | Horn clauses |
| Resolution | Yes | Refutation complete | CNF |

## Worked example 3: from English

"If the server is down then the site is unreachable. If the site is unreachable then orders fail. Orders did not fail." What follows?

With $D$, $U$, $F$: $D\Rightarrow U$, $U\Rightarrow F$, $\lnot F$.

| Step | Sentence | Rule |
|---|---|---|
| 1 | $\lnot U$ | Modus tollens on $U\Rightarrow F$, $\lnot F$ |
| 2 | $\lnot D$ | Modus tollens on $D\Rightarrow U$, $\lnot U$ |

The server is not down.

## Common mistakes

- Forgetting to negate the goal.
- Removing two literal pairs in one step.
- Using the fallacies above.

## Exam notes

**Memorise**

- [ ] Modus ponens and modus tollens; resolution rule
- [ ] Refutation procedure

**Likely questions**

1. **State modus ponens.** From $\alpha\Rightarrow\beta$ and $\alpha$ infer $\beta$.
2. **Is modus ponens alone complete?** No; it is complete only for restricted forms such as Horn clauses.
3. **What does the empty clause mean?** A contradiction.
4. **What is monotonicity?** New facts never invalidate old conclusions.
