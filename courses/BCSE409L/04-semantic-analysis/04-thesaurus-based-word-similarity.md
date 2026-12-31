---
title: "Word Similarity Using a Thesaurus"
summary: "Path, Leacock-Chodorow, Wu-Palmer, Resnik, Lin and Jiang-Conrath measures over a hierarchy."
---

# Word Similarity Using a Thesaurus

## The idea in plain language

Two words are similar if their concepts sit close together in a hierarchy such as WordNet. A `dog` is nearer to a `cat` than to a `car`.

**Similarity** (cat, dog) differs from **relatedness** (car, petrol): hierarchy based measures capture similarity.

## Terms

| Term | Meaning |
|---|---|
| pathlen | number of edges on the shortest path between two senses |
| LCS | lowest common subsumer: the most specific shared ancestor |
| $P(c)$ | probability that a random corpus word is an instance of concept $c$ or its descendants |
| $IC(c)$ | information content $= -\ln P(c)$ |

## Measures

| Measure | Formula |
|---|---|
| Path | $1 / (1 + pathlen)$ |
| Leacock-Chodorow | $-\ln \dfrac{pathlen + 1}{2D}$ ($D$ = maximum depth in nodes) |
| Wu-Palmer | $\dfrac{2\, depth(LCS)}{depth(c_1) + depth(c_2)}$ |
| Resnik | $IC(LCS)$ |
| Lin | $\dfrac{2\, IC(LCS)}{IC(c_1) + IC(c_2)}$ |
| Jiang-Conrath | $\dfrac{1}{IC(c_1) + IC(c_2) - 2\, IC(LCS)}$ (distance inverted) |

For two words, take the maximum over all pairs of their senses.

## Worked example

Hierarchy with corpus counts for each concept itself:

```mermaid
flowchart TD
  E["entity 0"] --> A["animal 10"]
  E --> V["vehicle 0"]
  A --> M["mammal 10"]
  A --> B["bird 5"]
  M --> D["dog 30"]
  M --> C["cat 20"]
  B --> S["sparrow 5"]
  V --> R["car 20"]
```

A concept's total includes its descendants: mammal $= 10+30+20 = 60$, animal $= 80$, vehicle $= 20$, entity $= N = 100$.

| Concept | entity | animal | mammal | dog | cat | bird | sparrow | car |
|---|---|---|---|---|---|---|---|---|
| $P$ | 1.00 | 0.80 | 0.60 | 0.30 | 0.20 | 0.10 | 0.05 | 0.20 |
| $IC$ | 0 | 0.223 | 0.511 | 1.204 | 1.609 | 2.303 | 2.996 | 1.609 |

Depths (entity = 1): dog, cat, sparrow are 4; car is 3. $D = 4$.

| Pair | LCS | pathlen | Path | LCh | Wu-Palmer | Resnik | Lin | JC |
|---|---|---|---|---|---|---|---|---|
| dog, cat | mammal | 2 | 0.333 | 0.981 | 0.750 | 0.511 | 0.363 | 0.558 |
| dog, sparrow | animal | 4 | 0.200 | 0.470 | 0.500 | 0.223 | 0.106 | 0.266 |
| dog, car | entity | 5 | 0.167 | 0.288 | 0.286 | 0 | 0 | 0.355 |

Check Lin for dog, cat: $2 \times 0.511 / (1.204 + 1.609) = 0.363$.

## How hierarchy and statistics affect results

- Path measures treat every edge as equal, but edges high in the tree span bigger meaning gaps.
- Information content fixes this: sharing a rare, specific ancestor counts for more than sharing `entity`.
- $P(c)$ depends on the corpus, so Resnik and Lin change with the corpus; path measures do not.
- Note the JC row: `dog, car` scores above `dog, sparrow` because `sparrow` is very rare and has high $IC$, which enlarges the distance. Measures can disagree.

## Limitations

| Limitation | Result |
|---|---|
| Needs a hand built thesaurus | missing languages and new words |
| Mostly nouns and verbs | weak for adjectives |
| Cross part of speech pairs | no shared hierarchy |

Distributional methods avoid these.

## Procedure for an exam question

1. Draw the hierarchy and mark both concepts.
2. Walk up from each until the paths meet: that node is the LCS.
3. Count edges for $pathlen$; count nodes from the root for depths.
4. If corpus counts are given, add each node's descendants, divide by the total, take $-\ln$.
5. Substitute into the requested formula and say what a higher value means.

## Common mistakes

- Using the node count in the path formula that expects edges.
- Forgetting to add descendant counts before computing $P(c)$.
- Choosing any common ancestor instead of the **lowest**.

## Exam notes

**Memorise**

- All six formulas and the LCS definition.

**Likely questions**

1. *Compute similarity of two words in a hierarchy.* Find LCS, then apply the formula asked.
2. *Why use information content?* It weights specific shared ancestors more heavily.
3. *Thesaurus versus distributional methods?* Curated structure versus usage statistics.
