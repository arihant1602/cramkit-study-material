---
title: "Pragmatics and Anaphora Resolution"
summary: "Pragmatic analysis, reference types, constraints, Hobbs' algorithm and coreference models."
---

# Pragmatics and Anaphora Resolution

## The idea in plain language

**Pragmatics** is meaning in context. One central job is working out what words like *he*, *it* and *this* refer to.

## Pragmatic analysis

| Concept | Meaning | Example |
|---|---|---|
| Deixis | meaning depends on speaker, time, place | I, here, tomorrow |
| Speech act | action done by speaking | "I promise" |
| Implicature | implied meaning | "Some passed" suggests not all did |
| Presupposition | assumed background | "He stopped smoking" assumes he smoked |

## Reference terms

| Term | Meaning |
|---|---|
| Mention | an expression that refers to an entity |
| Antecedent | earlier mention an expression points back to |
| Anaphor | expression that depends on an antecedent |
| Cataphora | pronoun comes before its referent: "Before **she** left, **Tara** ate" |
| Coreference chain | all mentions of one entity |
| Singleton | entity mentioned only once |

## Constraints and preferences

| Constraint | Example |
|---|---|
| Number | "The boys ... **he**" cannot refer to the boys |
| Gender | "Ravi ... **she**" is ruled out |
| Person | "I" cannot corefer with "they" |
| Binding | in "John likes him", `him` is not John; in "John likes himself" it is |
| Recency | nearer antecedents are preferred |
| Grammatical role | subjects are preferred over objects |
| Parallelism | a subject pronoun prefers a subject antecedent |
| Selectional restriction | "She ate the cake on the plate and washed **it**": it = plate |

## Hobbs' algorithm

A syntax tree search for pronoun antecedents, without any training:

1. Start at the NP node directly above the pronoun.
2. Go up to the first NP or S node. Call it X and remember the path p.
3. Search the branches below X to the **left** of p, left to right, breadth first. Propose any NP that has another NP or S between it and X.
4. If X is the highest S of the sentence, search the **previous sentences**, most recent first, each tree left to right, breadth first; propose the first agreeing NP. Otherwise continue.
5. Go up from X to the next NP or S; call it X.
6. If X is an NP and the path did not pass through its head noun phrase (Nominal), propose X.
7. Search below X to the left of p, breadth first, proposing any NP.
8. If X is an S, search the branches to the **right** of p but do not go below any NP or S; propose any NP.
9. Return to step 4.

A proposed NP is accepted only if it agrees in number and gender.

### Worked example

S1: "Meena visited the old man in the village." S2: "She gave him a shawl."

```text
S1: (S (NP Meena)
       (VP (V visited)
           (NP (NP (Det the) (Adj old) (N man))
               (PP (P in) (NP (Det the) (N village))))))
S2: (S (NP She) (VP (V gave) (NP him) (NP (Det a) (N shawl))))
```

**She:** NP above `She`, go up to S (root). Nothing lies left of the path. Search S1 breadth first: the NPs in order are `Meena` (depth 1), `the old man in the village` (depth 2), then `the old man`, `the village`. `Meena` agrees (female, singular). **She = Meena.**

**Him:** NP above `him`; up to S. Left of the path is the NP `She`, but no NP or S lies between it and S, so step 3 does not propose it (and binding forbids it). Search S1: `Meena` fails on gender; next is `the old man in the village`. **him = the old man.**

Rewritten: "Meena gave the old man a shawl."

## Data driven coreference

Pipeline: detect mentions, then link them.

| Model | Idea | Weakness |
|---|---|---|
| Mention-pair | binary classifier: are (anaphor, candidate) coreferent? | decides each pair alone, needs clustering afterwards |
| Mention-ranking | score all candidates for one anaphor together and pick the best, or a dummy "no antecedent" | still local |
| Entity based | compare a mention with a whole cluster | more complex |

### Training pairs for mention-pair

"Asha took the key from the drawer and lost **it**."

| Pair | Label | Reason |
|---|---|---|
| (it, key) | positive | true antecedent |
| (it, drawer) | negative | a mention between antecedent and anaphor |
| (it, Asha) | usually not generated | a person cannot be "it"; agreement filter |

A common sampling rule takes the closest true antecedent as positive and the mentions **between** it and the anaphor as negatives, to limit class imbalance. So mentions before the antecedent are left out.

### Singletons

"Kiran sat in the garden reading a novel. He finished it at noon." Mentions: Kiran, the garden, a novel, He, it, noon. Chains: {Kiran, He}, {a novel, it}. `the garden` and `noon` are singletons. In mention-ranking, every later mention can choose the dummy antecedent; a mention that chooses the dummy and is chosen by nobody forms a singleton and can be dropped.

## Evaluation

MUC (links), B-cubed (per mention), CEAF (entity alignment); CoNLL F1 averages the three.

## Common mistakes

- Picking the nearest noun without checking agreement.
- Ignoring binding (`him` versus `himself`).
- Treating pleonastic "it" ("it is raining") as referential.

## Exam notes

**Memorise**

- Constraints, Hobbs search order, mention-pair versus ranking.

**Likely questions**

1. *Resolve pronouns with Hobbs.* Draw both trees, list the NPs in breadth first order, check agreement.
2. *Give positive and negative training pairs.* As in the table.
3. *What is a singleton?* An entity with one mention.
