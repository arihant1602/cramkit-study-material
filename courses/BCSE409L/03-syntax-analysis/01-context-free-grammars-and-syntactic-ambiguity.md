---
title: "Context Free Grammars and Syntactic Ambiguity"
summary: "CFG definition, derivations and parse trees, and the kinds of ambiguity that arise in parsing."
---

# Context Free Grammars and Syntactic Ambiguity

## The idea in plain language

Words group into units called **constituents**: "the red car" acts as one block. A grammar lists how blocks are built. **Parsing** finds the tree that shows how a sentence was built. When more than one tree fits, the sentence is syntactically ambiguous.

## Context free grammar

A **CFG** is $G = (N, \Sigma, R, S)$:

| Part | Meaning |
|---|---|
| $N$ | non-terminals such as S, NP, VP |
| $\Sigma$ | terminals (words) |
| $R$ | rules $A \rightarrow \beta$, with a single non-terminal on the left |
| $S$ | start symbol |

"Context free" means $A$ can be rewritten wherever it appears, whatever surrounds it.

## Worked example: derivation

```text
S  -> NP VP
NP -> Det N | NP PP | 'I'
VP -> V NP | VP PP
PP -> P NP
Det -> 'the' | 'a'
N  -> 'dog' | 'man' | 'telescope'
V  -> 'saw'
P  -> 'with'
```

Leftmost derivation of "I saw the dog":

$$S \Rightarrow NP\ VP \Rightarrow I\ VP \Rightarrow I\ V\ NP \Rightarrow I\ saw\ NP \Rightarrow I\ saw\ Det\ N \Rightarrow I\ saw\ the\ N \Rightarrow I\ saw\ the\ dog$$

## Attachment ambiguity: two trees

"I saw the man with a telescope."

**Tree 1 (I used the telescope):**

```text
(S (NP I)
   (VP (VP (V saw) (NP (Det the) (N man)))
       (PP (P with) (NP (Det a) (N telescope)))))
```

**Tree 2 (the man has it):**

```text
(S (NP I)
   (VP (V saw)
       (NP (NP (Det the) (N man))
           (PP (P with) (NP (Det a) (N telescope))))))
```

## Kinds of syntactic ambiguity

| Kind | Example | Readings |
|---|---|---|
| Attachment | "He shot an elephant in his pyjamas" | who wore the pyjamas |
| Coordination | "fresh fruit and vegetables" | is the vegetables part fresh? |
| Local (garden path) | "The horse raced past the barn fell" | `raced` looks like the main verb until `fell` |
| Global | "Visiting relatives can be tiring" | whole sentence keeps two readings |
| POS driven | "Time flies like an arrow" | `flies` verb or noun |

## How bad can it get?

With $k$ prepositional phrases after a verb and object, the number of parses follows the Catalan numbers:

| PPs | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Parses | 2 | 5 | 14 | 42 | 132 |

So listing all trees is impractical. Parsers share sub-results (dynamic programming) and rank trees with probabilities.

## Resolving ambiguity

- **Probabilistic CFG:** pick the most probable tree.
- **Lexical preferences:** `saw ... with` favours an instrument reading.
- **Semantics and world knowledge:** elephants do not wear pyjamas.
- **Dependency parsers** trained on treebanks learn these preferences.

## Coordination example

With `NP -> NP Conj NP` and `NP -> Adj NP`, the phrase "old men and women" has two trees:

```text
(NP (NP (Adj old) (NP men)) (Conj and) (NP women))
(NP (Adj old) (NP (NP men) (Conj and) (NP women)))
```

In the first only the men are old; in the second both groups are.

## Common mistakes

- Drawing only one tree for an ambiguous sentence.
- Attaching a PP to S when the grammar has no such rule.
- Using rules that the given grammar does not contain.

## Exam notes

**Memorise**

- The four tuple of a CFG.
- Attachment and coordination ambiguity.

**Likely questions**

1. *Draw both parse trees for a PP attachment sentence and explain.* Show VP attachment and NP attachment and state each meaning.
2. *Why is syntactic ambiguity a problem?* The number of trees grows very fast and meaning depends on the tree.
3. *How can it be resolved?* Probabilities, lexical and semantic preferences.
