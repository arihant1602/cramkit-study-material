---
title: "Probabilistic CFGs and Probabilistic CYK"
summary: "Rule probabilities, tree probability and a full probabilistic CYK that resolves an ambiguity."
---

# Probabilistic CFGs and Probabilistic CYK

## The idea in plain language

A plain CFG says which trees are possible. A **probabilistic CFG (PCFG)** also says which is likely, by giving each rule a probability.

## Definition

Each rule $A \rightarrow \beta$ has $P(A \rightarrow \beta \mid A)$, and for every non-terminal the probabilities of its rules sum to 1.

$$P(T) = \prod_{\text{rules used in } T} P(A \rightarrow \beta) \qquad P(\text{sentence}) = \sum_{T} P(T)$$

From a treebank: $P(A \rightarrow \beta) = C(A \rightarrow \beta) / C(A)$.

## Probabilistic CYK

Each cell keeps, for every non-terminal, the best probability and a backpointer:

$$P[i,j,A] = \max_{k,\,A \rightarrow BC} P(A \rightarrow BC)\, P[i,k,B]\, P[k+1,j,C]$$

## Worked example

| Rule | Prob | Rule | Prob |
|---|---|---|---|
| S → NP VP | 1.0 | Det → the | 0.6 |
| NP → Det N | 0.6 | Det → a | 0.4 |
| NP → NP PP | 0.2 | N → girl | 0.5 |
| NP → she | 0.2 | N → bird | 0.3 |
| VP → V NP | 0.7 | N → lens | 0.2 |
| VP → VP PP | 0.3 | V → saw | 1.0 |
| PP → P NP | 1.0 | P → with | 1.0 |

Sentence: `she(1) saw(2) the(3) bird(4) with(5) a(6) lens(7)`

**Length 1:** NP[1] = 0.2, V[2] = 1.0, Det[3] = 0.6, N[4] = 0.3, P[5] = 1.0, Det[6] = 0.4, N[7] = 0.2.

**Longer spans:**

| Cell | Computation | Value |
|---|---|---|
| NP[3,4] | 0.6 × 0.6 × 0.3 | 0.108 |
| NP[6,7] | 0.6 × 0.4 × 0.2 | 0.048 |
| VP[2,4] | 0.7 × 1.0 × 0.108 | 0.0756 |
| PP[5,7] | 1.0 × 1.0 × 0.048 | 0.048 |
| S[1,4] | 1.0 × 0.2 × 0.0756 | 0.01512 |
| NP[3,7] | 0.2 × 0.108 × 0.048 | 0.0010368 |
| VP[2,7] via V NP | 0.7 × 1.0 × 0.0010368 | 0.00072576 |
| VP[2,7] via VP PP | 0.3 × 0.0756 × 0.048 | **0.00108864** |
| S[1,7] | 1.0 × 0.2 × 0.00108864 | **0.000217728** |

The VP attachment wins: she used the lens.

```text
(S (NP she)
   (VP (VP (V saw) (NP (Det the) (N bird)))
       (PP (P with) (NP (Det a) (N lens)))))
```

The other tree has probability $0.2 \times 0.00072576 = 0.000145152$, so the total sentence probability is $0.00036288$.

## Weaknesses of PCFGs

| Problem | Explanation | Fix |
|---|---|---|
| No lexical dependence | VP versus NP attachment is decided by rule probabilities, not by the actual words | Lexicalised PCFG (rules carry head words) |
| Independence assumption | A pronoun NP is more likely as subject than object, which the PCFG cannot express | Parent annotation, split categories |

In the example, replacing `lens` with another noun would never change which attachment wins.

## Estimating rule probabilities from a treebank

If a treebank expands VP 10 times, as `V NP` 6 times, `VP PP` 3 times and `V` once:

| Rule | Probability |
|---|---|
| VP → V NP | 6/10 = 0.6 |
| VP → VP PP | 3/10 = 0.3 |
| VP → V | 1/10 = 0.1 |

The unit rule `VP -> V` is not in CNF, so before CYK it is replaced by lexical rules: $P(VP \rightarrow w) = 0.1 \times P(w \mid V)$.

## Common mistakes

- Forgetting to multiply in the rule probability itself.
- Adding instead of maximising for the best parse.
- Leaving out lexical rule probabilities.

## Exam notes

**Memorise**

- Tree probability is the product of rule probabilities; sentence probability is the sum over trees.

**Likely questions**

1. *Parse with a PCFG and report the probability.* Fill the chart with max values and give the tree.
2. *Is the sentence valid and how many parses?* Valid if S covers the whole sentence; count the distinct back pointer chains.
3. *Name two weaknesses.* Lexical insensitivity and structural independence.
